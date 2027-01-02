EX_BODY[5]={122:{x:"Find the largest entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"2.5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"2.5","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,116⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,116⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4xMiwxOS4xLDE5MS4wWzoieXAiLF0zMTAwMDUsMzEwMDUsMzEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6dHNlYiA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cXTBbYSA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWdyYWwgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},123:{x:"Where does the minimum first occur?",in:"One integer array A.",out:"Print its position.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
5`,"1"],["Tied minimum",`3
-1 0 -1`,"1"],["Last entry",`3
3 1 0`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"2","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"3","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"4","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 3 1 0","3","layout"],["One value on each line",`3
3
1
0`,"3","layout"],["The same numbers, written in unusual ways",`+3
003 +01 +0`,"3","odd"],["Text where a number should be",`3
3 1 hello`,0,"bad"],["Almost a number",`3
3 --4 0`,0,"bad"],["A number just below the limits",`3
-1000001 1 0`,0,"out"],["A number just above the limits",`3
3 1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,117⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
3 1`,0,"miss"],["A number with 31 digits",`3
3 1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 1 0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,117⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy42MSw1LjEsNzMxLjBbOiJ5cCIsXTQxMDAwNSwzMTAwNSwyMTA1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cMSB0YSB0cmF0cyBzbm9pdGlzb3AgIyAgICAgICAgICAgICAgKTEgKyB0c2ViKHRuaXJwblxpID0gdHNlYiAgICAgICAgblxzeWF0cyBtdW1pbmltIHRzcmlmIGVodCBvcyAscmVsbGFtcyB5bHRjaXJ0cyAjICAgICAgIDpddHNlYlthIDwgXWlbYSBmaSAgICBuXDopbiAsMShlZ25hciBuaSBpIHJvZm5cMCA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWxsYW1zIGVodCBmbyBub2l0aXNvcCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},124:{x:"Is any entry even and strictly below 2004?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["2004 itself is excluded",`1
2004`,"0"],["An even entry is strictly below 2004",`2
2002 2005`,"1"],["Zero and negative evens are allowed",`2
-2 0`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["At and around the threshold",`3
2003 2004 2005`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Both sides of the cutoff",`3
2004 2005 2002`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","2 -2 0","1","layout"],["One value on each line",`2
-2
0`,"1","layout"],["The same numbers, written in unusual ways",`+2
-02 -0`,"1","odd"],["Text where a number should be",`2
-2 ?`,0,"bad"],["Almost a number",`2
5a 0`,0,"bad"],["A number just below the limits",`2
-1000001 0`,0,"out"],["A number just above the limits",`2
-2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,118⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
-2`,0,"miss"],["A number with 31 digits",`2
-2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,118⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMzQuOCw2MTcuMCwxMzYwLjBbOiJ5cCIsXTQxMDAwMyw0MTAwMyw0MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZG51b2YodG5pcnBuXGhndW9uZSBzaSBlbm8gIyAgICAgICAgICAgICAgICBrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOjQwMDIgPCB2IGRuYSAwID09IDIgJSB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},125:{x:"Count prime entries below 100.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Unit",`1
1`,"0"],["Around 100",`2
97 101`,"1"],["A prime occurs at two different positions",`3
2 2 99`,"2"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"2","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 2 99","2","layout"],["One value on each line",`3
2
2
99`,"2","layout"],["The same numbers, written in unusual ways",`+3
002 +02 +99`,"2","odd"],["Text where a number should be",`3
2 2 five`,0,"bad"],["Almost a number",`3
2 2.0 99`,0,"bad"],["A number just below the limits",`3
-1000001 2 99`,0,"out"],["A number just above the limits",`3
2 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,119⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 2`,0,"miss"],["A number with 31 digits",`3
2 2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 2 99`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,119⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC40MSw3Mi4xLDcxMS4wWzoieXAiLF0xMTAwMDUsMDEwMDUsMDEwNVs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBhIG5pIHB1IGV1bGF2IGEgZ25pa29vTCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDpTRU1JUlAgbmkgdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cfTc5ICw5OCAsMzggLDk3ICwzNyAsMTcgLDc2ICwxNiAsOTUgLDM1ICw3NCAsMzQgLDE0ICw3MyAsMTMgLDkyICwzMiAsOTEgLDcxICwzMSAsMTEgLDcgLDUgLDMgLDJ7ID0gU0VNSVJQblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIjAwMSB3b2xlYiBzZW1pcnAgNTIgZWh0IHdvbksiOiJ0IntbOiJ0c2lsIns="},126:{x:"Sum only the negative entries.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-6"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-12"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-26.75","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-12.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-30000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-20000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.03","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-20.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-8","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 abc`,0,"bad"],["Almost a number",`5
2.5 0 1.2.3 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,120⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,120⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi40Miw3My4yLDYyMi4wWzoieXAiLF0zNDk5NDUsMTU5NDUsNTI1NVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6MCA8IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},127:{x:"Sort the array in nondecreasing order.",in:"One decimal array A.",out:"Print the sorted array.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-3 -1.5 -1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2 0 1 2.5 2.5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 0 1"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0 2 2 5"],["Both value limits occur",`2
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75 0 0.5 0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-12.25 -7.5 -3 -3 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5 -5 -2.5 0 2.5 5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000 10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000 -10000 10000 10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.02 -0.01 0 0.01 0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5 4.5 6.5 9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-9.5 -6.5 -4.5 2.5","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-4.5 -3.5 0 0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 0 3.5 5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2 0 1 2.5 2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2 0 1 2.5 2.5","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2 0 1 2.5 2.5","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,121⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,121⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNjcuNCw4MzQuMCw0MTQwLjBbOiJ5cCIsXTgwMDA0LDgwMDQsODA0Wzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBvdCBwdSBkbmEgLLWB4jAxID0gbiByb2Ygbm9pbGxpbSA3LjEgLHNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgOnJlZHJvIG5pIHlkYWVybGEgZXJhIHRhaHQgc3RyYXAgZWh0IHNlc3Ugb3NsYSB0YWh0IHRyb3MgZWdyZW0gYSBzaSB0cm9zIHMnbm9odHlQIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKSh0cm9zLmFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuaS10bGl1YiBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},128:{x:"Read and store the array.",in:"One decimal array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5 -3 -1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"2.5 0 -2 2.5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75 0 0.5 0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-7.5 -3 -12.25 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5 -5 0 -2.5 2.5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000 10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000 -10000 10000 -10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01 -0.01 0 0.02 -0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5 9.5 -2.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5 -9.5 2.5 -6.5","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0 -3.5 0 -4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 3.5 0 5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5 0 -2 2.5 1","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5 0 -2 2.5 1","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"2.5 0 -2 2.5 1","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,122⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,122⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOTkuMyw4ODMuMCwyMDQwLjBbOiJ5cCIsXTcwMDA0LDcwMDQsNzA0Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC55cnRuZSBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3JlYm11biBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},129:{x:"Read and store the array.",in:"One integer array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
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
5 0 -2 5 hello`,0,"bad"],["Almost a number",`5
5 0 --4 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,123⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,123⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDQuMywzMTMuMCw5MTMwLjBbOiJ5cCIsXTcwMDA4LDcwMDgsNzA4Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC55cnRuZSBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3JlYm11biBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},130:{x:"Write the array on one line.",in:"One decimal array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5 -3 -1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"2.5 0 -2 2.5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75 0 0.5 0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-7.5 -3 -12.25 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5 -5 0 -2.5 2.5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000 10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000 -10000 10000 -10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01 -0.01 0 0.02 -0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5 9.5 -2.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5 -9.5 2.5 -6.5","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0 -3.5 0 -4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 3.5 0 5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5 0 -2 2.5 1","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5 0 -2 2.5 1","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"2.5 0 -2 2.5 1","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 ?`,0,"bad"],["Almost a number",`5
2.5 0 3.5a 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,124⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,124⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOTAuNCwyOTMuMCw5OTMwLjBbOiJ5cCIsXTcwMDA0LDcwMDQsNzA0Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC55cnRuZSBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3JlYm11biBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},131:{x:"Write the array on one line.",in:"One integer array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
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
5 0 -2 5 five`,0,"bad"],["Almost a number",`5
5 0 2.0 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,125⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,125⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODIuMywzMTMuMCw1MjMwLjBbOiJ5cCIsXTcwMDA4LDcwMDgsNzA4Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC55cnRuZSBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3JlYm11biBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},132:{x:"List all even values.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"EMPTY"],["Only even values occur",`3
-2 0 4`,"-2 0 4"],["Mixed parity",`5
9 8 7 6 4`,"8 6 4"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"0 2"],["Decreasing",`4
9 8 7 6`,"8 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 2 0"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 9 8 7 6 4","8 6 4","layout"],["One value on each line",`5
9
8
7
6
4`,"8 6 4","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"8 6 4","odd"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,126⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,126⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMi4zLDg4Mi4wLDI5MjAuMFs6InlwIixdOTk4OTgsMDk5OCw3MDlbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXTAgPT0gMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IGRudW9mblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},133:{x:"List the positions of negative entries.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"EMPTY","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"1 2 3"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"3"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"1 2 3"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"1 2 3 4 5","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2 4 6","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1 2 3","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"2 4","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"2 5","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"3","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"1 2 4","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"2 4","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"EMPTY","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"3","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,127⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,127⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dOS4zMSwzLjEsNjIxLjBbOiJ5cCIsXTM4NzQyMiw4MTUyMiw1NDIyWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wIDwgXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxICsgaVsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},134:{x:"Find the largest entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"2.5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"2.5","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,128⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,128⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4yMiw4MC4yLDQ5MS4wWzoieXAiLF05MTAwMDUsNTEwMDUsNTEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6dHNlYiA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cXTBbYSA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWdyYWwgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},135:{x:"Find the first positive entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
0`,"-1","zero"],["Exactly one entry qualifies",`1
1.5`,"1.5"],["More than one entry qualifies",`4
-3 0 4 1`,"4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01","min"],["A single value",`1
-10000`,"-1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.5","zero"],["Everything on one line","4 -3 0 4 1","4","layout"],["One value on each line",`4
-3
0
4
1`,"4","layout"],["The same numbers, written in unusual ways",`+4
-3. 0. +4.0 1.`,"4","odd"],["Text where a number should be",`4
-3 0 4 hello`,0,"bad"],["Almost a number",`4
-3 --1.5 4 1`,0,"bad"],["A number just below the limits",`4
-10000.01 0 4 1`,0,"out"],["A number just above the limits",`4
-3 0 4 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,129⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-3 0 4`,0,"miss"],["A number too large for a float",`4
-3 0 4 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-3 0 4 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-3 0 4 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,129⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy43MSw3LjEsMTYxLjBbOiJ5cCIsXTQxMDAwMyw0MTAwMyw0MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},136:{x:"Find the last even entry.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"-1"],["Only even values occur",`3
-2 0 4`,"4"],["Mixed parity",`5
9 8 7 6 4`,"4"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-6"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 9 8 7 6 4","4","layout"],["One value on each line",`5
9
8
7
6
4`,"4","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"4","odd"],["Text where a number should be",`5
9 8 7 6 ?`,0,"bad"],["Almost a number",`5
9 8 5a 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,130⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,130⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMjguNyw0NTYuMCw1MzYwLjBbOiJ5cCIsXTIxMDAwMywyMTAwMywyMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAueWFycmEgZWh0IG5pIGVubyB0c2FsIGVodCBoY3RhbSB0c3JpZiBlaHQgc2VrYW0gZG5lIGVodCBtb3JmIGduaXRyYXRTIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOjAgPT0gMiAlIHYgZmkgICAgblxkbmUgZWh0IG1vcmYgIyAgICAgICAgOilhKGRlc3JldmVyIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbmUgZWh0IG1vcmYgaGNyYWVTIjoidCJ7WzoidHNpbCJ7"},137:{x:"Find the position of the smallest entry.",in:"One decimal array A.",out:"Print the first minimum position.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"2"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"2","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"5","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"3","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"4","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"1","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"3","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 ten`,0,"bad"],["Almost a number",`5
2.5 0 0.5. 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,131⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,131⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi40Miw5NC4yLDMzMi4wWzoieXAiLF0xMjAwMDUsODEwMDUsNDEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXDEgdGEgdHJhdHMgc25vaXRpc29wICMgICAgICAgICAgICAgICkxICsgdHNlYih0bmlycG5caSA9IHRzZWIgICAgICAgIG5cc3lhdHMgbXVtaW5pbSB0c3JpZiBlaHQgb3MgLHJlbGxhbXMgeWx0Y2lydHMgIyAgICAgICA6XXRzZWJbYSA8IF1pW2EgZmkgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB0c2VsbGFtcyBlaHQgZm8gbm9pdGlzb3AgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},138:{x:"Find the position of the first even entry.",in:"One integer array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"-1"],["Only even values occur",`3
-2 0 4`,"1"],["Mixed parity",`5
9 8 7 6 4`,"2"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"3"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"2"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","5 9 8 7 6 4","2","layout"],["One value on each line",`5
9
8
7
6
4`,"2","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"2","odd"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,132⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,132⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMjAuOCw1NzYuMCw1MzYwLjBbOiJ5cCIsXTgxMDAwMyw4MTAwMyw4MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblwxICsgaSA9IHJld3NuYSAgICAgICAgblw6MCA9PSAyICUgXWlbYSBmaSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMS0gPSByZXdzbmFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},139:{x:"Find the position of the last perfect number.",in:"One integer array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No perfect number",`3
0 1 -6`,"-1"],["Exactly one entry qualifies",`1
6`,"1"],["Repeated matches",`4
28 6 5 28`,"4"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"4"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"5"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","4 28 6 5 28","4","layout"],["One value on each line",`4
28
6
5
28`,"4","layout"],["The same numbers, written in unusual ways",`+4
0028 +06 +5 0028`,"4","odd"],["Text where a number should be",`4
28 6 5 x`,0,"bad"],["Almost a number",`4
28 3.5 5 28`,0,"bad"],["A number just below the limits",`4
-1000001 6 5 28`,0,"out"],["A number just above the limits",`4
28 6 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,133⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
28 6 5`,0,"miss"],["A number with 31 digits",`4
28 6 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
28 6 5 28`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,133⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNC42MSwyNi4xLDY0MS4wWzoieXAiLF0xMTAwMDYsMTEwMDYsMTEwNls6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXDEgKyBpID0gcmV3c25hICAgICAgICBuXDopXWlbYSh0Y2VmcmVwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgIDopMS0gLDEtICwxIC0gbihlZ25hciBuaSBpIHJvZm5cMS0gPSByZXdzbmFuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDc0MSw1LjQxWzoieXAiLF1sbHVuLDM5MTAyODYsNTE0Mzg2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXDEgKyBpID0gcmV3c25hICAgICAgICBuXDopXWlbYSh0Y2VmcmVwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgIDopMS0gLDEtICwxIC0gbihlZ25hciBuaSBpIHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},140:{x:"Find the smallest positive entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
0`,"-1","zero"],["Exactly one entry qualifies",`1
1.5`,"1.5"],["More than one entry qualifies",`4
-3 4 1 1`,"1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01","min"],["A single value",`1
-10000`,"-1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.5","zero"],["Everything on one line","4 -3 4 1 1","1","layout"],["One value on each line",`4
-3
4
1
1`,"1","layout"],["The same numbers, written in unusual ways",`+4
-3. 4. +1.0 1.`,"1","odd"],["Text where a number should be",`4
-3 4 1 two`,0,"bad"],["Almost a number",`4
-3 4..5 1 1`,0,"bad"],["A number just below the limits",`4
-10000.01 4 1 1`,0,"out"],["A number just above the limits",`4
-3 4 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,134⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-3 4 1`,0,"miss"],["A number too large for a float",`4
-3 4 1 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-3 4 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-3 4 1 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,134⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4zMiw5MS4yLDUxMi4wWzoieXAiLF03MTAwMDUsNDEwMDUsMjEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB5cnRuZSBldml0aXNvcCB0c2VsbGFtcyBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},141:{x:"Find the position of the smallest positive entry.",in:"One decimal array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
0`,"-1","zero"],["Exactly one entry qualifies",`1
1.5`,"1"],["More than one entry qualifies",`4
-3 4 1 1`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-10000 10000`,"2"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"3"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"1","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"1","min"],["A single value",`1
-10000`,"-1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"1","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"3","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"2","zero"],["Everything on one line","4 -3 4 1 1","3","layout"],["One value on each line",`4
-3
4
1
1`,"3","layout"],["The same numbers, written in unusual ways",`+4
-3. 4. +1.0 1.`,"3","odd"],["Text where a number should be",`4
-3 4 1 hello`,0,"bad"],["Almost a number",`4
-3 --1.5 1 1`,0,"bad"],["A number just below the limits",`4
-10000.01 4 1 1`,0,"out"],["A number just above the limits",`4
-3 4 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,135⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-3 4 1`,0,"miss"],["A number too large for a float",`4
-3 4 1 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-3 4 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-3 4 1 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,135⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC44Miw5LjIsNTcyLjBbOiJ5cCIsXTgxMDAwNSw2MTAwNSw0MTA1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKTEtIGVzbGUgMCA9PiB0c2ViIGZpIDEgKyB0c2ViKHRuaXJwblxpID0gdHNlYiAgICAgICAgblw6KV10c2ViW2EgPCBdaVthIHJvIDEtID09IHRzZWIoIGRuYSAwID4gXWlbYSBmaSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMS0gPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGV2aXRpc29wIHRzZWxsYW1zIGVodCBmbyBub2l0aXNvcCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},142:{x:"Find the smallest entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-3"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-6"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-12.25","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-9.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 ?`,0,"bad"],["Almost a number",`5
2.5 0 3.5a 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,136⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,136⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy4wMiw0MC4yLDE5MS4wWzoieXAiLF00MTAwMDUsMjEwMDUsMjEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6dHNlYiA8IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cXTBbYSA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWxsYW1zIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},143:{x:"Find the first even entry.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"-1"],["Only even values occur",`3
-2 0 4`,"-2"],["Mixed parity",`5
9 8 7 6 4`,"8"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-4"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"8"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"-1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 9 8 7 6 4","8","layout"],["One value on each line",`5
9
8
7
6
4`,"8","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"8","odd"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,137⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,137⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNzAuOCw3NzYuMCwxMzYwLjBbOiJ5cCIsXTIxMDAwMywyMTAwMywyMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID09IDIgJSB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},144:{x:"Find the first prime.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"-1"],["2 is the smallest prime",`1
2`,"2"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"3"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"97"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"3","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","6 4 3 2 3 11 9","3","layout"],["One value on each line",`6
4
3
2
3
11
9`,"3","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"3","odd"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,138⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,138⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS40MiwxLjUxLDUxWzoieXAiLF0zOTEyMDQsMzkxMjQsMzkxNls6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLraB4jAxID0gViByb2Ygbm9pbGxpbSAxLjIgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTczLjgsNTE3LjAsMzI3MC4wWzoieXAiLF00MjEwMDMsNDIxMDMsNDIxM1s6InNwZXRzIiwiLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyB0SSAutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},145:{x:"Find the first perfect number.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No perfect number",`3
0 1 -6`,"-1"],["Exactly one entry qualifies",`1
6`,"6"],["Repeated matches",`4
28 6 5 28`,"28"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"6"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"6"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","4 28 6 5 28","28","layout"],["One value on each line",`4
28
6
5
28`,"28","layout"],["The same numbers, written in unusual ways",`+4
0028 +06 +5 0028`,"28","odd"],["Text where a number should be",`4
28 6 5 x`,0,"bad"],["Almost a number",`4
28 3.5 5 28`,0,"bad"],["A number just below the limits",`4
-1000001 6 5 28`,0,"out"],["A number just above the limits",`4
28 6 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,139⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
28 6 5`,0,"miss"],["A number with 31 digits",`4
28 6 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
28 6 5 28`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,139⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMi4zMSw2NC4xLDgzMS4wWzoieXAiLF0zNzE5OTQsMTEwMDYsMTEwNls6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDc0MSw4LjQxWzoieXAiLF1sbHVuLDQ0NDU4NzYsMDMzMTg2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},146:{x:"Find the first negative entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No negatives",`1
0`,"-1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-4"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"-1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-7.5","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"-1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.01","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-3.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"-1","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,140⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,140⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODEsNTYuMSw5NTEuMFs6InlwIixdMjEwMDAzLDIxMDAzLDIxMDNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOjAgPCB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},147:{x:"Find the last positive entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
0`,"-1","zero"],["Exactly one entry qualifies",`1
1.5`,"1.5"],["More than one entry qualifies",`5
-3 4 0 1 -1`,"1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["A single value",`1
-10000`,"-1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"5.5","zero"],["Everything on one line","5 -3 4 0 1 -1","1","layout"],["One value on each line",`5
-3
4
0
1
-1`,"1","layout"],["The same numbers, written in unusual ways",`+5
-3. 4. +.0 1. -1.`,"1","odd"],["Text where a number should be",`5
-3 4 0 1 hello`,0,"bad"],["Almost a number",`5
-3 4 --1.5 1 -1`,0,"bad"],["A number just below the limits",`5
-10000.01 4 0 1 -1`,0,"out"],["A number just above the limits",`5
-3 4 0 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,141⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
-3 4 0 1`,0,"miss"],["A number too large for a float",`5
-3 4 0 1 1e400`,0,"over"],["nan, which stands for “not a number”",`5
-3 4 0 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-3 4 0 1 -1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,141⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS43MSw2Ny4xLDI2MS4wWzoieXAiLF0yMTAwMDMsNDEwMDMsMjEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnlhcnJhIGVodCBuaSBlbm8gdHNhbCBlaHQgaGN0YW0gdHNyaWYgZWh0IHNla2FtIGRuZSBlaHQgbW9yZiBnbml0cmF0UyAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID4gdiBmaSAgICBuXGRuZSBlaHQgbW9yZiAjICAgICAgICA6KWEoZGVzcmV2ZXIgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRuZSBlaHQgbW9yZiBoY3JhZVMiOiJ0IntbOiJ0c2lsIns="},148:{x:"Find the last prime.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"-1"],["2 is the smallest prime",`1
2`,"2"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"11"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"101"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"5","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","6 4 3 2 3 11 9","11","layout"],["One value on each line",`6
4
3
2
3
11
9`,"11","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"11","odd"],["Text where a number should be",`6
4 3 2 3 11 ?`,0,"bad"],["Almost a number",`6
4 3 5a 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,142⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,142⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy4zMiw2LjUxLDEuNDFbOiJ5cCIsXTcwMzIwNCw4NjIyNCw5OTE2Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgICAgIDopYShkZXNyZXZlciBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblxddltldmVpcyBkbmEgMSA+IHYgbnJ1dGVyICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblw6XWRbZXZlaXMgZmkgICAgblw6KTEgKyApNS4wICoqIHBvdCh0bmkgLDIoZWduYXIgbmkgZCByb2ZuXCkxIC0gcG90KCAqIF1ldXJUWyArIF1lc2xhRiAsZXNsYUZbID0gZXZlaXNuXCkxICwpYSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2ZWlzIGEgaHRpdyB0c3JpZiBzZW1pcnAgbGxhIGRuaUYiOiJ0InssfV0xMy44LDk4LjAsNzY5MC4wWzoieXAiLF01NjIxMDMsMzE2MzMsOTEzNFs6InNwZXRzIiwiLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyB0SSAutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblxkbmUgZWh0IG1vcmYgIyAgICAgICAgOilhKGRlc3JldmVyIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},149:{x:"Find the last perfect number.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No perfect number",`3
0 1 -6`,"-1"],["Exactly one entry qualifies",`1
6`,"6"],["Repeated matches",`4
28 6 5 28`,"28"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"8128"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","4 28 6 5 28","28","layout"],["One value on each line",`4
28
6
5
28`,"28","layout"],["The same numbers, written in unusual ways",`+4
0028 +06 +5 0028`,"28","odd"],["Text where a number should be",`4
28 6 5 five`,0,"bad"],["Almost a number",`4
28 2.0 5 28`,0,"bad"],["A number just below the limits",`4
-1000001 6 5 28`,0,"out"],["A number just above the limits",`4
28 6 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,143⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
28 6 5`,0,"miss"],["A number with 31 digits",`4
28 6 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
28 6 5 28`,0,"over"]],big:{tpl:`{n}
⟦i,{n},10000,1000000,143⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC4zMSwzMy4xLDYyMS4wWzoieXAiLF0xMTAwMDYsMTEwMDYsMTEwNls6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblxkbmUgZWh0IG1vcmYgIyAgICAgICAgOilhKGRlc3JldmVyIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblxuXFRDRUZSRVAgbmkgdiBucnV0ZXIgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblw2XjAxIG90IHB1IHJlYm11biB0Y2VmcmVwIHlyZXZlICMgICB9ODIxOCAsNjk0ICw4MiAsNnsgPSBUQ0VGUkVQblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQieyx9XWxsdW4sbGx1biwzLjkyWzoieXAiLF1sbHVuLGxsdW4sNDcyNTgzMVs6InNwZXRzIiwiLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgc3JpYXAgbmkgeXJ0bmUgZW5vIGZvIHNyb3NpdmlkIGVodCBnbmlkbmlGIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgICAgIDopYShkZXNyZXZlciBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},150:{x:"Find the largest negative entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No negatives",`1
0`,"-1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"-1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"-1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.01","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-3.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"-1","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 abc`,0,"bad"],["Almost a number",`5
2.5 0 1.2.3 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,144⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,144⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTIsMTMuMiw5MjIuMFs6InlwIixdMjIwMDA1LDcxMDA1LDQxMDVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAxLSh0bmlycG5cdiA9IHRzZWIgICAgICAgIG5cOil0c2ViID4gdiBybyBlbm9OIHNpIHRzZWIoIGRuYSAwIDwgdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdHNlYm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgeXJ0bmUgZXZpdGFnZW4gdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},151:{x:"Find the largest prime.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"-1"],["2 is the smallest prime",`1
2`,"2"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"11"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"101"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"101"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"5","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","6 4 3 2 3 11 9","11","layout"],["One value on each line",`6
4
3
2
3
11
9`,"11","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"11","odd"],["Text where a number should be",`6
4 3 2 3 11 x`,0,"bad"],["Almost a number",`6
4 3 3.5 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,145⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,145,0,s⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMjMsOC42MSwyLjUxWzoieXAiLF0zMzk1MDcsMTQ1MjcsODAyOVs6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLraB4jAxID0gViByb2Ygbm9pbGxpbSAxLjIgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAxLSh0bmlycG5cdiA9IHRzZWIgICAgICAgIG5cOil2KGVtaXJwX3NpIGRuYSApdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdHNlYm5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTY1MSw4LjQxLDg0LjFbOiJ5cCIsXTg1ODAyNDcsNTk1NTE3LDU2NTE3Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgMS0odG5pcnBuXHYgPSB0c2ViICAgICAgICBuXDopdihlbWlycF9zaSBkbmEgKXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},152:{x:"Find the smallest perfect number.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No perfect number",`3
0 1 -6`,"-1"],["Exactly one entry qualifies",`1
6`,"6"],["Repeated matches",`4
28 6 5 28`,"6"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"6"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"6"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","4 28 6 5 28","6","layout"],["One value on each line",`4
28
6
5
28`,"6","layout"],["The same numbers, written in unusual ways",`+4
0028 +06 +5 0028`,"6","odd"],["Text where a number should be",`4
28 6 5 two`,0,"bad"],["Almost a number",`4
28 1O 5 28`,0,"bad"],["A number just below the limits",`4
-1000001 6 5 28`,0,"out"],["A number just above the limits",`4
28 6 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,146⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
28 6 5`,0,"miss"],["A number with 31 digits",`4
28 6 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
28 6 5 28`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,146⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMS40MSwzNC4xLDczMS4wWzoieXAiLF0xMTAwMDYsMTEwMDYsMTEwNls6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hICl2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDU0MSw5LjQxWzoieXAiLF1sbHVuLDA1MzA4ODYsNjk5NTA3Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hICl2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},153:{x:"Find the smallest even entry.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"-1"],["Only even values occur",`3
-2 0 4`,"-2"],["Mixed parity",`5
9 8 7 6 4`,"4"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-6"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"-1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 9 8 7 6 4","4","layout"],["One value on each line",`5
9
8
7
6
4`,"4","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"4","odd"],["Text where a number should be",`5
9 8 7 6 hello`,0,"bad"],["Almost a number",`5
9 8 --4 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,147⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,147⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS40MSw5Mi4xLDQyMS4wWzoieXAiLF01MjAwMDUsMzIwMDUsNzEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPT0gMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIG5ldmUgdHNlbGxhbXMgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},154:{x:"Find the position of the smallest negative entry.",in:"One decimal array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No negatives",`1
0`,"-1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"2"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"3"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"-1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"-1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"2","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"5","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"3","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"4","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"-1","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"3","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 ?`,0,"bad"],["Almost a number",`5
2.5 0 3.5a 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,148⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,148⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC45NCwzNi4zLDcyLjBbOiJ5cCIsXTgxMDAwNSw4MTAwNSw1MTA1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKTEtIGVzbGUgMCA9PiB0c2ViIGZpIDEgKyB0c2ViKHRuaXJwblxpID0gdHNlYiAgICAgICAgblw6KV10c2ViW2EgPCBdaVthIHJvIDEtID09IHRzZWIoIGRuYSAwIDwgXWlbYSBmaSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMS0gPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGV2aXRhZ2VuIHRzZWxsYW1zIGVodCBmbyBub2l0aXNvcCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},155:{x:"Which entry is farthest from x?",in:"One decimal array A. Next line gives a decimal x.",out:"Print the first value in case of a tie.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
x = float(data[n + 1])
if not (1 <= n <= 10**5 and -10**4 <= x <= 10**4):
    raise ValueError("n or x is out of range")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["One entry",`1
5
5`,"5"],["Tied distance",`2
-3 3
0`,"-3"],["Last farthest",`3
-1 4.5 9
2`,"9"],["One positive entry",`1
1
0`,"1"],["One negative entry",`1
-1
1`,"-1"],["Two zero values",`2
0 0
0`,"0"],["Negative, zero and positive entries",`3
1 -1 0
-1`,"1"],["All entries are negative and even",`3
-4 -2 -6
-4`,"-2"],["All entries are copies of the same odd number",`3
5 5 5
5`,"5"],["Increasing from zero",`4
0 1 2 3
2`,"0"],["Decreasing",`4
9 8 7 6
8`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5
3`,"-3"],["Both value limits occur",`2
-10000 10000
0`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5
1`,"-3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3
-3`,"-12.25","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5
-3`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000
10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000
10000`,"-10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02
-10000`,"0.02","min"],["A single value",`1
-10000
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5
-2.5`,"9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5
-9.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0
0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5
0`,"-4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5
0`,"5.5","zero"],["A single zero",`1
0
0`,"0","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"-6","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"5","neg"],["Everything on one line","3 -1 4.5 9 2","9","layout"],["One value on each line",`3
-1
4.5
9
2`,"9","layout"],["The same numbers, written in unusual ways",`+3
-1. 4.500 +9.0
2.`,"9","odd"],["Text where a number should be",`3
-1 4.5 9
ten`,0,"bad"],["Almost a number",`3
-1 0.5. 9
2`,0,"bad"],["A number just below the limits",`3
-10000.01 4.5 9
2`,0,"out"],["A number just above the limits",`3
-1 4.5 9
10000.01`,0,"out"],["No numbers: the count is 0",`0
2`,0,"out"],["A negative count",`-1
2`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,149⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-1 4.5
2`,0,"miss"],["The last number is missing",`3
-1 4.5 9
`,0,"miss"],["A number too large for a float",`3
-1 4.5 9
1e400`,0,"over"],["nan, which stands for “not a number”",`3
-1 4.5 9
nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 4.5 9
2`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,149⟧
0.5`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTUsNzAuNSw2ODQuMFs6InlwIixdMzIwMDA1LDAyMDA1LDkxMDVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5sYXVxZSBldGl1cSB0b24gZXJhIDEuMCCSiOIgMy4wIGRuYSAzLjAgkojiIDUuMCAsc3Rhb2xmIHNhIDp0Y2F4ZSBzZWl0IGVrYW0gc2h0ZGVyZG51aCBlbG9oVyAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV10c2ViW2EodG5pcnBuXGkgPSB0c2ViICAgICAgICBuXDopeCAtICkwMDEgKiBddHNlYlthKGRudW9yKHNiYSA+ICl4IC0gKTAwMSAqIF1pW2EoZG51b3Ioc2JhIGZpICAgIG5cOiluICwxKGVnbmFyIG5pIGkgcm9mblwwID0gdHNlYm5cdGNheGUgZXJhIHNlaXQgdGFodCBvcyAsc2h0ZGVyZG51aCBlbG9odyBuaSBrcm93ICMgICAgICAgICAgICkwMDEgKiB4KGRudW9yID0geG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB4IHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCB4ID08IDQqKjAxLSBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMSArIG5bYXRhZCh0YW9sZiA9IHhuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIHRzZWh0cmFmIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},156:{x:"Which entry is closest to x?",in:"One decimal array A. Next line gives a decimal x.",out:"Print the first value in case of a tie.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
x = float(data[n + 1])
if not (1 <= n <= 10**5 and -10**4 <= x <= 10**4):
    raise ValueError("n or x is out of range")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["The array contains a single entry",`1
5
5`,"5"],["Tie",`2
-3 3
0`,"-3"],["Unequal distances",`3
-1 4.5 9
4`,"4.5"],["One positive entry",`1
1
0`,"1"],["One negative entry",`1
-1
1`,"-1"],["Two zero values",`2
0 0
0`,"0"],["Negative, zero and positive entries",`3
1 -1 0
-1`,"-1"],["All entries are negative and even",`3
-4 -2 -6
-4`,"-4"],["All entries are copies of the same odd number",`3
5 5 5
5`,"5"],["Increasing from zero",`4
0 1 2 3
2`,"2"],["Decreasing",`4
9 8 7 6
8`,"8"],["A value repeats after a gap",`5
2 -3 2 0 5
3`,"2"],["Both value limits occur",`2
-10000 10000
0`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5
1`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3
-3`,"-3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5
-3`,"-2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000
10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000
10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02
-10000`,"-0.02","min"],["A single value",`1
-10000
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5
-2.5`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5
-9.5`,"-9.5","neg"],["Only zeros",`4
0 0 0 0
0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5
0`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5
0`,"0","zero"],["A single zero",`1
0
0`,"0","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"0","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"-2","neg"],["Everything on one line","3 -1 4.5 9 4","4.5","layout"],["One value on each line",`3
-1
4.5
9
4`,"4.5","layout"],["The same numbers, written in unusual ways",`+3
-1. 4.500 +9.0
4.`,"4.5","odd"],["Text where a number should be",`3
-1 4.5 9
abc`,0,"bad"],["Almost a number",`3
-1 1.2.3 9
4`,0,"bad"],["A number just below the limits",`3
-10000.01 4.5 9
4`,0,"out"],["A number just above the limits",`3
-1 4.5 9
10000.01`,0,"out"],["No numbers: the count is 0",`0
4`,0,"out"],["A negative count",`-1
4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,150⟧
4`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-1 4.5
4`,0,"miss"],["The last number is missing",`3
-1 4.5 9
`,0,"miss"],["A number too large for a float",`3
-1 4.5 9
1e400`,0,"over"],["nan, which stands for “not a number”",`3
-1 4.5 9
nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 4.5 9
4`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,150⟧
0.5`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4wNSw3OS40LDg4NC4wWzoieXAiLF0yMjAwMDUsMDIwMDUsODEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmxhdXFlIGV0aXVxIHRvbiBlcmEgMS4wIJKI4iAzLjAgZG5hIDMuMCCSiOIgNS4wICxzdGFvbGYgc2EgOnRjYXhlIHNlaXQgZWthbSBzaHRkZXJkbnVoIGVsb2hXIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpXXRzZWJbYSh0bmlycG5caSA9IHRzZWIgICAgICAgIG5cOil4IC0gKTAwMSAqIF10c2ViW2EoZG51b3Ioc2JhIDwgKXggLSApMDAxICogXWlbYShkbnVvcihzYmEgZmkgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSB0c2Viblx0Y2F4ZSBlcmEgc2VpdCB0YWh0IG9zICxzaHRkZXJkbnVoIGVsb2h3IG5pIGtyb3cgIyAgICAgICAgICAgKTAwMSAqIHgoZG51b3IgPSB4blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHggcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTQqKjAxID08IHggPTwgNCoqMDEtIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0xICsgblthdGFkKHRhb2xmID0geG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgeXJ0bmUgdHNlc29sYyBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},157:{x:"Find the shortest closed interval [l, r] containing every entry.",in:"One decimal array A.",out:"Print l and r.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0 0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-3 -1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2 2.5"],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"-1 -1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 1"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5"],["Increasing from zero",`4
0 1 2 3`,"0 3"],["Decreasing",`4
9 8 7 6`,"6 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 5"],["Both value limits occur",`2
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75 0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-12.25 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5 5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.02 0.02","min"],["A single value",`1
-10000`,"-10000 -10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5 9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-9.5 2.5","neg"],["Only zeros",`4
0 0 0 0`,"0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-4.5 0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2 2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2 2.5","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2 2.5","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,151⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,151⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4yMiw5MC4yLDYwMi4wWzoieXAiLF02MjAwMDYsMDIwMDYsNjEwNls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCloZ2loICx3b2wodG5pcnBuXHYgPSBoZ2loICAgICAgICBuXDpoZ2loID4gdiBmaSAgICBuXHYgPSB3b2wgICAgICAgIG5cOndvbCA8IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cXTBbYSA9IGhnaWggPSB3b2xuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgdHNlZ3JhbCBlaHQgZG5hIHRzZWxsYW1zIGVodCBkbmlGIjoidCJ7WzoidHNpbCJ7"},158:{x:"Find the least x ≥ 0 for which [−x, x] contains every entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"3"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"2.5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"6"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"12.25","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["A single value",`1
-10000`,"10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"9.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"5.5","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"2.5","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,152⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,152⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy40MiwzLjIsOTIyLjBbOiJ5cCIsXTAyMDAwNSw4MTAwNSw1MTA1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXgodG5pcnBuXCl2KHNiYSA9IHggICAgICAgIG5cOnggPiApdihzYmEgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHhuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiMCBtb3JmIGVjbmF0c2lkIHRzZWdyYWwgZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},159:{x:"Find the first value above 2003.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
2003`,"-1"],["Exactly one entry qualifies",`1
2003.01`,"2003.01"],["More than one entry qualifies",`3
3 2005 2004`,"2005"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["At and around the threshold",`3
2003 2004 2005`,"2004"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"-1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-1"],["Both sides of the cutoff",`3
2004 2005 2002`,"2004"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-1","min"],["A single value",`1
-10000`,"-1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-1","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","3 3 2005 2004","2005","layout"],["One value on each line",`3
3
2005
2004`,"2005","layout"],["The same numbers, written in unusual ways",`+3
+3. 2005. +2004.0`,"2005","odd"],["Text where a number should be",`3
3 2005 hello`,0,"bad"],["Almost a number",`3
3 --1.5 2004`,0,"bad"],["A number just below the limits",`3
-10000.01 2005 2004`,0,"out"],["A number just above the limits",`3
3 2005 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,153⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
3 2005`,0,"miss"],["A number too large for a float",`3
3 2005 1e400`,0,"over"],["nan, which stands for “not a number”",`3
3 2005 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 2005 2004`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,153⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi43MSwzNi4xLDk1MS4wWzoieXAiLF0yMTAwMDMsMjEwMDMsMjEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6MzAwMiA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},160:{x:"Find the last value strictly between −1 and 0.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Both endpoints are excluded",`2
-1 0`,"-1"],["One entry is strictly inside",`1
-0.5`,"-0.5"],["The last matching position is required",`3
-0.3 -0.8 1`,"-0.8"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Both endpoints and two interior values",`4
-1 -0.99 -0.01 0`,"-0.01"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"-1"],["Decreasing",`4
9 8 7 6`,"-1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-10000 10000`,"-1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"-1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-1","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.02","min"],["A single value",`1
-10000`,"-1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-1","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","3 -0.3 -0.8 1","-0.8","layout"],["One value on each line",`3
-0.3
-0.8
1`,"-0.8","layout"],["The same numbers, written in unusual ways",`+3
-.30 -.800 +1.0`,"-0.8","odd"],["Text where a number should be",`3
-0.3 -0.8 ?`,0,"bad"],["Almost a number",`3
-0.3 3.5a 1`,0,"bad"],["A number just below the limits",`3
-10000.01 -0.8 1`,0,"out"],["A number just above the limits",`3
-0.3 -0.8 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,154⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-0.3 -0.8`,0,"miss"],["A number too large for a float",`3
-0.3 -0.8 1e400`,0,"over"],["nan, which stands for “not a number”",`3
-0.3 -0.8 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-0.3 -0.8 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},0,10000,154⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4zMiw0Mi4yLDMyLjBbOiJ5cCIsXTkwMDAwNSw5MDAwNSw5MDA1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAueWFycmEgZWh0IG5pIGVubyB0c2FsIGVodCBoY3RhbSB0c3JpZiBlaHQgc2VrYW0gZG5lIGVodCBtb3JmIGduaXRyYXRTIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOjAgPCB2IDwgMS0gZmkgICAgblxkbmUgZWh0IG1vcmYgIyAgICAgICAgOilhKGRlc3JldmVyIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbmUgZWh0IG1vcmYgaGNyYWVTIjoidCJ7WzoidHNpbCJ7"},161:{x:"Find the first value in [l, r].",in:"One decimal array A. Next line gives decimals l, r.",out:"Print the value or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ l ≤ r ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
l, r = map(float, data[n + 1:n + 3])
if not (1 <= n <= 10**5 and -10**4 <= l <= r <= 10**4):
    raise ValueError("n, l or r is out of range")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Outside",`1
1
2 3`,"-1"],["Point interval",`3
0 2 2
2 2`,"2"],["Endpoints",`4
-2 3 4 7
-2 4`,"-2"],["One positive entry",`1
1
1 1`,"1"],["One negative entry",`1
-1
-1 0`,"-1"],["Two zero values",`2
0 0
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0
-1 1`,"1"],["All entries are negative and even",`3
-4 -2 -6
-5 -2`,"-4"],["All entries are copies of the same odd number",`3
5 5 5
6 7`,"-1"],["Increasing from zero",`4
0 1 2 3
1 2`,"1"],["Decreasing",`4
9 8 7 6
5 9`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5
-3 0`,"-3"],["Both value limits occur",`2
-10000 10000
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5
0 1`,"0"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3
-10 -2`,"-7.5","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5
-10 -2`,"-5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000
-10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000
-10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02
-10000 -10000`,"-1","min"],["A single value",`1
-10000
-10000 10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5
-10 -2`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5
-10 -2`,"-4.5","neg"],["Only zeros",`4
0 0 0 0
-5 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5
-5 0`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5
-5 0`,"0","zero"],["A single zero",`1
0
-5 0`,"0","zero"],["From a negative number up to 0",`7
-5 5 0 -2 2 0 -6
-5 0`,"-5","zero"],["From 0 up to a positive number",`7
-5 5 0 -2 2 0 -6
0 5`,"5","zero"],["From 0 to 0",`7
-5 5 0 -2 2 0 -6
0 0`,"0","zero"],["Everything on one line","4 -2 3 4 7 -2 4","-2","layout"],["One value on each line",`4
-2
3
4
7
-2
4`,"-2","layout"],["The same numbers, written in unusual ways",`+4
-2. 3. +4.0 7.
-2. 4.0`,"-2","odd"],["Text where a number should be",`4
-2 3 4 7
-2 ten`,0,"bad"],["Almost a number",`4
-2 3 0.5. 7
-2 4`,0,"bad"],["A number just below the limits",`4
-10000.01 3 4 7
-2 4`,0,"out"],["A number just above the limits",`4
-2 3 4 7
-2 10000.01`,0,"out"],["l is larger than r",`4
-2 3 4 7
2.5 -1`,0,"out"],["No numbers: the count is 0",`0
-2 4`,0,"out"],["A negative count",`-1
-2 4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,155⟧
-2 4`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-2 3 4
-2 4`,0,"miss"],["The last number is missing",`4
-2 3 4 7
-2`,0,"miss"],["A number too large for a float",`4
-2 3 4 7
-2 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-2 3 4 7
-2 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 3 4 7
-2 4`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,155⟧
-100 100`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi43MSwyNi4xLDk2MS4wWzoieXAiLF03MDMwMDMsNzAzMDMsNzAzM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6ciA9PCB2ID08IGwgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgciBybyBsICxuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgciA9PCBsID08IDQqKjAxLSBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMyArIG46MSArIG5bYXRhZCAsdGFvbGYocGFtID0gciAsbG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},162:{x:"Find the first interior position i that satisfies the equality.",in:"One decimal array A.",out:"Print its position or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mn>1</mn><mo>&lt;</mo><mi>i</mi><mo>&lt;</mo><mi>n</mi><mo>,</mo><mspace width="2em"></mspace><msub><mi>a</mi><mi>i</mi></msub><mo>=</mo><msub><mi>a</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><msub><mi>a</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub></mrow></math>',real:1e-6,t:[["No interior",`2
1 2`,"-1"],["Exact match",`3
2 6 3`,"2"],["No match",`3
2 5 3`,"-1"],["One positive entry",`1
1`,"-1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Two matching centers",`4
1 2 2 1`,"2"],["Decreasing",`4
9 8 7 6`,"-1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-10000 10000`,"-1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"-1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-1","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-1","min"],["A single value",`1
-10000`,"-1","one"],["A product of decimals",`4
5 0.1 0.03 0.3`,"3","other"],["Two negative neighbours",`3
-0.5 1 -2`,"2","neg"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-1","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"2","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"-1","zero"],["A single zero",`1
0`,"-1","zero"],["Everything on one line","3 2 6 3","2","layout"],["One value on each line",`3
2
6
3`,"2","layout"],["The same numbers, written in unusual ways",`+3
+2. 6. +3.0`,"2","odd"],["Text where a number should be",`3
2 6 abc`,0,"bad"],["Almost a number",`3
2 1.2.3 3`,0,"bad"],["A number just below the limits",`3
-10000.01 6 3`,0,"out"],["A number just above the limits",`3
2 6 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,156⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 6`,0,"miss"],["A number too large for a float",`3
2 6 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 6 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 6 3`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,156⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4wNCw2OS4zLDg4My4wWzoieXAiLF02MDAwMDYsNjAwMDYsNjAwNls6InNwZXRzIiwiLnNyZWJtdW4gbiBmbyB0c2lsIGRub2NlcyBhIG5pICxzaHRkZXJkbnVoIG5pIHNrcm93IHRpIG9zICwzMC4wIHlsdGNheGUgdG9uIHNpIDMuMCC3wiAxLjAgLHN0YW9sZiBzQSAuaGN0YW0gdHNyaWYgZWh0IHRhIGduaXBwb3RzICx5cnRuZSBoY2FlIHJvZiBub3NpcmFwbW9jIGVubyBkbmEgbm9pdGFjaWxwaXRsdW0gZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXDEgKyBpID0gcmV3c25hICAgICAgICBuXDpdMSArIGlbaCAqIF0xIC0gaVtoID09IDAwMSAqIF1pW2ggZmkgICAgblw6KTEgLSBuICwxKGVnbmFyIG5pIGkgcm9mblwxLSA9IHJld3NuYW5cdGNheGUgZXJhIHN0Y3Vkb3JwIGVodCB0YWh0IG9zICxzaHRkZXJkbnVoIGVsb2h3ICMgICBdYSBuaSB2IHJvZiApMDAxICogdihkbnVvclsgPSBoblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBvd3QgbmVld3RlYiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},163:{x:"Find the first nonnegative square.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`2
-1 2`,"-1"],["Exactly one entry qualifies",`1
0`,"0","zero"],["More than one entry qualifies",`4
9 2 16 9`,"9"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"-1"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Zero and the largest square",`5
-1 0 1 999999 1000000`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","4 9 2 16 9","9","layout"],["One value on each line",`4
9
2
16
9`,"9","layout"],["The same numbers, written in unusual ways",`+4
009 +02 +16 009`,"9","odd"],["Text where a number should be",`4
9 2 16 x`,0,"bad"],["Almost a number",`4
9 3.5 16 9`,0,"bad"],["A number just below the limits",`4
-1000001 2 16 9`,0,"out"],["A number just above the limits",`4
9 2 16 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,157⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
9 2 16`,0,"miss"],["A number with 31 digits",`4
9 2 16 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 2 16 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,157⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi44LDYyOC4wLDY5OTAuMFs6InlwIixdNzg5MDAzLDc4OTAzLDc4OTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KGVyYXVxc19zaSBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblxuXHYgPT0gMiAqKiApdih0cnFzaS5odGFtIGRuYSAwID0+IHYgbnJ1dGVyICAgIG5cOil2KGVyYXVxc19zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwidG9vciBlbG9odyBzdGkgaHRpdyB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},164:{x:"Find the first nonnegative palindrome.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`2
-11 12`,"-1"],["Exactly one entry qualifies",`1
0`,"0","zero"],["More than one entry qualifies",`3
23 121 9`,"121"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"9"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"55"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","3 23 121 9","121","layout"],["One value on each line",`3
23
121
9`,"121","layout"],["The same numbers, written in unusual ways",`+3
0023 +0121 +9`,"121","odd"],["Text where a number should be",`3
23 121 two`,0,"bad"],["Almost a number",`3
23 1O 9`,0,"bad"],["A number just below the limits",`3
-1000001 121 9`,0,"out"],["A number just above the limits",`3
23 121 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,158⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
23 121`,0,"miss"],["A number with 31 digits",`3
23 121 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
23 121 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,158⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTguOCw5OTguMCwzNzEuMFs6InlwIixdMjQzMjAzLDI0MzIzLDI0MzVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6KXYoZW1vcmRuaWxhcF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblxuXF0xLTo6Wyl2KHJ0cyA9PSApdihydHMgZG5hIDAgPT4gdiBucnV0ZXIgICAgblw6KXYoZW1vcmRuaWxhcF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkZXNyZXZlciBmbGVzdGkgaHRpdyByZWJtdW4gaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},165:{x:"Find the first entry with an odd leading digit.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`1
0`,"-1","zero"],["Exactly one entry qualifies",`3
-21 11 49`,"11"],["More than one entry qualifies",`4
123 135 555 -5`,"123"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"9"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"55"],["Both value limits occur",`2
-1000000 1000000`,"-1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3","zero"],["Everything on one line","4 123 135 555 -5","123","layout"],["One value on each line",`4
123
135
555
-5`,"123","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"123","odd"],["Text where a number should be",`4
123 135 555 hello`,0,"bad"],["Almost a number",`4
123 --4 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,159⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,159⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOCw3NzYuMCw3MzYwLjBbOiJ5cCIsXTQxMDAwMyw0MTAwMyw0MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAudHNyaWYgZGVwcG9yZCBzaSBuZ2lzIGVoVCAuNyB0c29tIHRhIDpzdGlnaWQgZm8gcmVibXVuIHN0aSBzaSBkIGVyZWh3ICxzcGV0cyBkIHNla2F0IGVubyBmbyBzdGlnaWQgZWh0IHRhIGduaWtvb0wgLnNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOiJcOTc1MzEiXCBuaSBdMFspKXYoc2JhKHJ0cyBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},166:{x:"Find the first power of two present in the array.",in:"One integer array A.",out:"Print the value, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`2
0 -2`,"0"],["Exactly one entry qualifies",`1
1`,"1"],["More than one entry qualifies",`3
3 8 2`,"8"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"8"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 3 8 2","8","layout"],["One value on each line",`3
3
8
2`,"8","layout"],["The same numbers, written in unusual ways",`+3
003 +08 +2`,"8","odd"],["Text where a number should be",`3
3 8 ?`,0,"bad"],["Almost a number",`3
3 5a 2`,0,"bad"],["A number just below the limits",`3
-1000001 8 2`,0,"out"],["A number just above the limits",`3
3 8 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,160⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
3 8`,0,"miss"],["A number with 31 digits",`3
3 8 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 8 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,0,160⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4xMSwyMC4xLDEwMS4wWzoieXAiLF05MDAwMDUsOTAwMDUsOTAwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnRpIGVyb2ZlYiByZWJtdW4gZWh0IGh0aXcgbm9tbW9jIG5pIHRpYiBvbiBzYWggdGkgb3MgLHRpYiAxIGVsZ25pcyBhIHNhaCBvd3QgZm8gcmV3b3AgQSAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID09ICkxIC0gdiggJiB2IGRuYSAwID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gcmV3c25hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN0aWIgZWh0IHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},167:{x:"Find the largest entry with only odd digits.",in:"One integer array A.",out:"Print the value, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`1
0`,"0","zero"],["Exactly one entry qualifies",`3
-21 11 49`,"11"],["More than one entry qualifies",`4
123 135 555 -5`,"555"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"9"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"151"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["Only negative entries have odd digits only",`4
-13 -8 -7 20`,"-7","neg"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"5","zero"],["Everything on one line","4 123 135 555 -5","555","layout"],["One value on each line",`4
123
135
555
-5`,"555","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"555","odd"],["Text where a number should be",`4
123 135 555 five`,0,"bad"],["Almost a number",`4
123 2.0 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,161⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,161⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC43NCw3Ny40LDk1NC4wWzoieXAiLF03NTQ1MTksODM5MTksMjkxOVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnRzcmlmIGRlcHBvcmQgc2kgbmdpcyBlaFQgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAwKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZG5hICkpKXYoc2JhKHJ0cyBuaSBjIHJvZiAiXDk3NTMxIlwgbmkgYyhsbGEgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNlZ3JhbCBlaHQgcGVlayAsc3RpZ2lkIGVodCB0c2VUIjoidCJ7WzoidHNpbCJ7"},168:{x:"Find the largest power of five present in the array.",in:"One integer array A.",out:"Print the value, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`2
0 10`,"0"],["Exactly one entry qualifies",`1
1`,"1"],["More than one entry qualifies",`3
5 125 25`,"125"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 5 125 25","125","layout"],["One value on each line",`3
5
125
25`,"125","layout"],["The same numbers, written in unusual ways",`+3
005 +0125 +25`,"125","odd"],["Text where a number should be",`3
5 125 abc`,0,"bad"],["Almost a number",`3
5 12x 25`,0,"bad"],["A number just below the limits",`3
-1000001 125 25`,0,"out"],["A number just above the limits",`3
5 125 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,162⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
5 125`,0,"miss"],["A number with 31 digits",`3
5 125 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 125 25`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,162⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC43MSw4Ni4xLDUxLjBbOiJ5cCIsXTY4NDIxNyw4MDMxNywxNDE3Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuc25vaXNpdmlkIDkgdHNvbSB0YSBzZWthdCBlbm8gZ25pdHNldCBvcyAscmVsbGFtcyBzZW1pdCBldmlmIHJlYm11biBhIHNla2FtIG5vaXNpdmlkIGhjYUUgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2wgbihPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgMCh0bmlycG5cdiA9IHRzZWIgICAgICAgIG5cOil0c2ViID4gdiBybyBlbm9OIHNpIHRzZWIoIGRuYSApNSAsdihyZXdvcF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdHNlYm5cblxuXDEgPT0gdiBucnV0ZXIgICAgblxlc2FiID0vLyB2ICAgICAgICBuXDowID09IGVzYWIgJSB2IGRuYSAxID4gdiBlbGlodyAgICBuXDopZXNhYiAsdihyZXdvcF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuYWMgdW95IGVsaWh3IDUgeWIgZWRpdmlEIjoidCJ7WzoidHNpbCJ7"},169:{x:"Find the smallest even integer strictly above every entry.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Negative",`1
-3`,"-2"],["A single zero",`1
0`,"2","zero"],["Even maximum",`3
5 6 4`,"8"],["One positive entry",`1
1`,"2"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"2"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"6"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"10"],["A value repeats after a gap",`5
2 -3 2 0 5`,"6"],["Both value limits occur",`2
-1000000 1000000`,"1000002"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"30"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"6","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000002","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-999998","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000002","max"],["A single value",`1
-1000000`,"-999998","one"],["One negative value among positive ones",`4
4 9 -2 6`,"10","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"4","neg"],["Only zeros",`4
0 0 0 0`,"2","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"2","zero"],["Zeros and positive values",`4
0 3 0 5`,"6","zero"],["Everything on one line","3 5 6 4","8","layout"],["One value on each line",`3
5
6
4`,"8","layout"],["The same numbers, written in unusual ways",`+3
005 +06 +4`,"8","odd"],["Text where a number should be",`3
5 6 x`,0,"bad"],["Almost a number",`3
5 3.5 4`,0,"bad"],["A number just below the limits",`3
-1000001 6 4`,0,"out"],["A number just above the limits",`3
5 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,163⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
5 6`,0,"miss"],["A number with 31 digits",`3
5 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,163⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC41MSw4ODcuMCw1NTcwLjBbOiJ5cCIsXTgwMDAwNCw4MDAwNCw4MDA0Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGd1b25lIHNpIHRzZXQgZW5vICx0YWh0IHJldGZhIDt5cnRuZSB0c2VncmFsIGVodCBzZG5pZiBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpMiArIG0gZXNsZSAxID09IDIgJSBtIGZpIDEgKyBtKHRuaXJwblwpYSh4YW0gPSBtblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIHRzZWdyYWwgZWh0IG1vcmYgcHUgcGV0UyI6InQie1s6InRzaWwiew=="},170:{x:"Find the smallest prime strictly above every entry.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Nonpositive",`2
-3 0`,"2"],["2 is the smallest prime",`1
2`,"3"],["Composite maximum",`3
7 9 4`,"11"],["One positive entry",`1
1`,"2"],["One negative entry",`1
-1`,"2"],["Two zero values",`2
0 0`,"2"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"103"],["All entries are copies of the same odd number",`3
5 5 5`,"7"],["Increasing from zero",`4
0 1 2 3`,"5"],["Decreasing",`4
9 8 7 6`,"11"],["A value repeats after a gap",`5
2 -3 2 0 5`,"7"],["Both value limits occur",`2
-1000000 1000000`,"1000003"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"29"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"2","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"7","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000003","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"2","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000003","max"],["A single value",`1
-1000000`,"2","one"],["The largest entry is just above a long gap",`2
492113 5`,"492227","max"],["One negative value among positive ones",`4
4 9 -2 6`,"11","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3","neg"],["Only zeros",`4
0 0 0 0`,"2","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"2","zero"],["Zeros and positive values",`4
0 3 0 5`,"7","zero"],["A single zero",`1
0`,"2","zero"],["Everything on one line","3 7 9 4","11","layout"],["One value on each line",`3
7
9
4`,"11","layout"],["The same numbers, written in unusual ways",`+3
007 +09 +4`,"11","odd"],["Text where a number should be",`3
7 9 two`,0,"bad"],["Almost a number",`3
7 1O 4`,0,"bad"],["A number just below the limits",`3
-1000001 9 4`,0,"out"],["A number just above the limits",`3
7 9 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,164⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
7 9`,0,"miss"],["A number with 31 digits",`3
7 9 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
7 9 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,164⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNzEsMzIuMSwxMzEuMFs6InlwIixdMDMwMjA0LDQ2MDI0LDQ2MDZbOiJzcGV0cyIsIi5zbm9pc2l2aWQgMDAwLDEgdHNvbSB0YSBzZWthdCB0c2V0IGhjYWUgZG5hICw0MTEgbmFodCByZWdub2wgc2kgc2VtaXJwIG5lZXd0ZWIgcGFnIG9uIDMgKyC2geIwMSB3b2xlQiAuZW1pcnAgdHhlbiBlaHQgb3QgZWNuYXRzaWQgZWh0IGcgZG5hIHlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4mcgKyBuKE8iOiJlbWl0IiwiblwpZXRhZGlkbmFjKHRuaXJwblwxID0rIGV0YWRpZG5hYyAgICBuXDopZXRhZGlkbmFjKGVtaXJwX3NpIHRvbiBlbGlod25cKTIgLDEgKyApYSh4YW0oeGFtID0gZXRhZGlkbmFjblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSB0c2VncmFsIGVodCBtb3JmIHB1IHBldFMiOiJ0IntbOiJ0c2lsIns="},171:{x:"Find the nonnegative greatest common divisor of all entries.",in:"One integer array A.",out:"Print one integer.",lim:"1 ≤ n ≤ 100, −1000 ≤ aᵢ ≤ 1000. The GCD of all zeros is 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -1000 or max(a) > 1000:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Positive and negative values occur together",`2
-6 9`,"3"],["Includes zero",`3
4 0 8`,"4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000 1000`,"1000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Shared factor with signed inputs",`3
-21 35 -70`,"7"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000 1000 1000 1000`,"1000","max"],["Every value is the smallest allowed",`3
-1000 -1000 -1000`,"1000","min"],["Largest and smallest values in turn",`5
1000 -1000 1000 -1000 1000`,"1000","max"],["A single value",`1
-1000`,"1000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["Everything on one line","3 4 0 8","4","layout"],["One value on each line",`3
4
0
8`,"4","layout"],["The same numbers, written in unusual ways",`+3
004 -0 +8`,"4","odd"],["Text where a number should be",`3
4 0 hello`,0,"bad"],["Almost a number",`3
4 --4 8`,0,"bad"],["A number just below the limits",`3
-1001 0 8`,0,"out"],["A number just above the limits",`3
4 0 1001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,165⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
4 0`,0,"miss"],["A number with 31 digits",`3
4 0 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 0 8`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000,1000,165⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk0MzAuMCwzODEwLjAsMzAxMC4wWzoieXAiLF00MTgsNDE0LDQxMls6InNwZXRzIiwiLmxsYSBuaSBzZW1pdCBWIGdvbCB0dW9iYSBrbmlyaHMgeWxubyBuYWMgZyBkbmEgLHJlbGxhbXMgZyBzZWthbSB5cnRuZSBuYSByb2Ygb3d0IHRzcmlmIGVodCByZXRmYSBtaHRpcm9nbGEgcydkaWxjdUUgZm8gcGV0cyBoY2FFIC55cnRuZSBuYSBmbyBlemlzIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2wgKyBuKE8iOiJlbWl0IiwiblwpZyh0bmlycG5cdiAlIGcgLHYgPSB2ICxnICAgICAgICBuXDowID4gdiBlbGlodyAgICBuXCl2KHNiYSA9IHYgICAgblw6YSBuaSB2IHJvZm5cdiA9ICl2ICwwKGRjZyAjICAgICAgICAgICAgICAgICAgICAgICAgMCA9IGduXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDAxID4gKWEoeGFtIHJvIDAwMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSB5YiB5cnRuZSAsbWh0aXJvZ2xhIHMnZGlsY3VFIjoidCJ7WzoidHNpbCJ7"},172:{x:"Find the nonnegative least common multiple of all entries.",in:"One integer array A.",out:"Print one integer.",lim:"1 ≤ n ≤ 100, −1000 ≤ aᵢ ≤ 1000. The LCM is 0 when any input is 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -1000 or max(a) > 1000:
    raise ValueError("a number is out of range")
`,t:[["All zero",`1
0`,"0","zero"],["Coprime factors",`2
-5 7`,"35"],["Shared factor",`3
4 6 8`,"24"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"12"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"504"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000 1000`,"1000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"84"],["Shared factor with signed inputs",`3
-21 35 -70`,"210"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"84","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000 1000 1000 1000`,"1000","max"],["Every value is the smallest allowed",`3
-1000 -1000 -1000`,"1000","min"],["Largest and smallest values in turn",`5
1000 -1000 1000 -1000 1000`,"1000","max"],["A single value",`1
-1000`,"1000","one"],["Large entries without common factors",`6
997 991 983 977 971 967`,"890969009638765049","max"],["Two negative numbers",`2
-4 -6`,"12","neg"],["One negative value among positive ones",`4
4 9 -2 6`,"36","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"36","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","3 4 6 8","24","layout"],["One value on each line",`3
4
6
8`,"24","layout"],["The same numbers, written in unusual ways",`+3
004 +06 +8`,"24","odd"],["Text where a number should be",`3
4 6 ?`,0,"bad"],["Almost a number",`3
4 5a 8`,0,"bad"],["A number just below the limits",`3
-1001 6 8`,0,"out"],["A number just above the limits",`3
4 6 1001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,166⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
4 6`,0,"miss"],["A number with 31 digits",`3
4 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 6 8`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000,1000,166⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3MzAuMCw0ODEwLjAsODkwMC4wWzoieXAiLF0wMTcsMDYzLDU4MVs6InNwZXRzIiwiLjAwMyB0c29tIHRhIGV2aWcgc2VpcnRuZSAwMDEgdHViICxzdGlnaWQgMzM0IGZvIGVscGl0bHVtIG5vbW1vYyBhIGV2YWggMDAwMSBvdCAxIG1vcmYgc3JlYm11biBlaHQgOmdub2wgdGVnIG5hYyB0bHVzZXIgZWhUIC5oY2FlIHNwZXRzIFYgZ29sIHR1b2JhICx5cnRuZSBoY2FlIHJvZiByb3NpdmlkIG5vbW1vYyB0c2V0YWVyZyBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2wgbihPIjoiZW1pdCIsIm5cKXRsdXNlcih0bmlycG5cdiAqICl2ICx0bHVzZXIoZGNnLmh0YW0gLy8gdGx1c2VyID0gdGx1c2VyICAgIG5cKXYoc2JhID0gdiAgICBuXGthZXJiICAgICAgICBuXDAgc2kgMCBmbyBlbHBpdGx1bSB5cmV2ZSAjICAgICAgICAgICAwID0gdGx1c2VyICAgICAgICBuXDowID09IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMSA9IHRsdXNlcm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMDEgPiApYSh4YW0gcm8gMDAwMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJlbm8geWIgZW5vIG5pIHNlaXJ0bmUgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},173:{x:"Which of the digits present occurs least often?",in:"One integer array A.",out:"Print the smallest tied digit.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Frequency tie",`2
12 21`,"1"],["Repeated digits",`3
-111 20 0`,"2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"6"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"2","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3","zero"],["Everything on one line","3 -111 20 0","2","layout"],["One value on each line",`3
-111
20
0`,"2","layout"],["The same numbers, written in unusual ways",`+3
-0111 +020 +0`,"2","odd"],["Text where a number should be",`3
-111 20 five`,0,"bad"],["Almost a number",`3
-111 2.0 0`,0,"bad"],["A number just below the limits",`3
-1000001 20 0`,0,"out"],["A number just above the limits",`3
-111 20 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,167⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-111 20`,0,"miss"],["A number with 31 digits",`3
-111 20 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-111 20 0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,167⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dMS4yNCwzMS40LDQwNC4wWzoieXAiLF00NTY4MzgsMDQ4MzgsNDE0OFs6InNwZXRzIiwiLnNpIG4gcmV2ZXRhaHcgLGhndW9uZSBlcmEgc3JldG51b2MgbmVUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKXRzZWIodG5pcnBuXHRpZ2lkIHJlbGxhbXMgZWh0IHNwZWVrIGVpdCBhICMgICAgICAgICB0aWdpZCA9IHRzZWIgICAgICAgIG5cOilddHNlYltzdG51b2MgPCBddGlnaWRbc3RudW9jIHJvIDEtID09IHRzZWIoIGRuYSAwID4gXXRpZ2lkW3N0bnVvYyBmaSAgICBuXDopMDEoZWduYXIgbmkgdGlnaWQgcm9mblwxLSA9IHRzZWJuXDEgPSsgXSljKHRuaVtzdG51b2MgICAgICAgIG5cOikpdihzYmEocnRzIG5pIGMgcm9mICAgIG5cOmEgbmkgdiByb2ZuXDAxICogXTBbID0gc3RudW9jblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpZ2lkIGhjYWUgdG51b0MiOiJ0IntbOiJ0c2lsIns="},174:{x:"List all pairs of values from distinct positions, smaller value first.",in:"One decimal array A.",out:"Print one sorted pair per line in lexicographic order.",lim:"3 ≤ n ≤ 200, −10⁴ ≤ aᵢ ≤ 10⁴. All entries differ.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (3 <= n <= 200 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
if len(set(a)) != n:
    raise ValueError("two numbers are equal")
`,real:1e-6,t:[["Three entries",`3
3 1 2`,`1 2
1 3
2 3`],["Negative decimal",`3
-1.5 0 4`,`-1.5 0
-1.5 4
0 4`],["Four entries",`4
9 1 7 3`,`1 3
1 7
1 9
3 7
3 9
7 9`],["Consecutive values starting at zero",`3
0 1 2`,`0 1
0 2
1 2`],["Adjacent negatives have the same gap",`3
-3 -2 -1`,`-3 -2
-3 -1
-2 -1`],["Input order runs from high to low",`3
3 2 1`,`1 2
1 3
2 3`],["Unequal gaps between sorted values",`4
1 3 9 12`,`1 3
1 9
1 12
3 9
3 12
9 12`],["The two value limits are equally far from zero",`3
-10000 0 10000`,`-10000 0
-10000 10000
0 10000`],["Several close pairs appear out of order",`5
2 6 3 9 8`,`2 3
2 6
2 8
2 9
3 6
3 8
3 9
6 8
6 9
8 9`],["Negative and nonnegative values interleave",`4
-3 1 -2 0`,`-3 -2
-3 0
-3 1
-2 0
-2 1
0 1`],["Equal spacing on both sides of zero",`5
-4 -2 0 2 4`,`-4 -2
-4 0
-4 2
-4 4
-2 0
-2 2
-2 4
0 2
0 4
2 4`],["Every value is negative",`4
-7.5 -3 -12.25 -1`,`-12.25 -7.5
-12.25 -3
-12.25 -1
-7.5 -3
-7.5 -1
-3 -1`,"neg"],["Negative and positive values of the same size",`5
5 -5 0 -2.5 2.5`,`-5 -2.5
-5 0
-5 2.5
-5 5
-2.5 0
-2.5 2.5
-2.5 5
0 2.5
0 5
2.5 5`,"neg"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,`-0.02 -0.01
-0.02 0
-0.02 0.01
-0.02 0.02
-0.01 0
-0.01 0.01
-0.01 0.02
0 0.01
0 0.02
0.01 0.02`,"min"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,`-2.5 4.5
-2.5 6.5
-2.5 9.5
4.5 6.5
4.5 9.5
6.5 9.5`,"neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,`-9.5 -6.5
-9.5 -4.5
-9.5 2.5
-6.5 -4.5
-6.5 2.5
-4.5 2.5`,"neg"],["Zeros and negative values",`3
0 -3.5 -4.5`,`-4.5 -3.5
-4.5 0
-3.5 0`,"zero"],["Zeros and positive values",`3
0 3.5 5.5`,`0 3.5
0 5.5
3.5 5.5`,"zero"],["Everything on one line","4 9 1 7 3",`1 3
1 7
1 9
3 7
3 9
7 9`,"layout"],["One value on each line",`4
9
1
7
3`,`1 3
1 7
1 9
3 7
3 9
7 9`,"layout"],["The same numbers, written in unusual ways",`+4
+9. 1. +7.0 3.`,`1 3
1 7
1 9
3 7
3 9
7 9`,"odd"],["Text where a number should be",`4
9 1 7 abc`,0,"bad"],["Almost a number",`4
9 1.2.3 7 3`,0,"bad"],["A number just below the limits",`4
-10000.01 1 7 3`,0,"out"],["A number just above the limits",`4
9 1 7 10000.01`,0,"out"],["Two equal numbers",`4
9 1 7 9`,0,"out"],["Two numbers, but there must be more",`2
5 8`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`201
⟦i,201,0,9,168,0,u⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
9 1 7`,0,"miss"],["A number too large for a float",`4
9 1 7 1e400`,0,"over"],["nan, which stands for “not a number”",`4
9 1 7 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 1 7 3`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,168,0,u⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEwLjMsNTQ3LjAsODgxLjBbOiJ5cCIsXTkwNTAxLDk1NzIsOTU3Wzoic3BldHMiLCIucmVkcm8gbmkgdHVvIGVtb2Mgc3JpYXAgZWh0IGRuYSAsdHNyaWYgc2Vtb2Mgc3lhd2xhIHJpYXAgYSBmbyBldWxhdiByZWxsYW1zIGVodCAsZ25pdHJvcyByZXRmQSAuZWNubyBkZXRuaXJwIHNpIGhjYWUgZG5hICwwMDIgPSBuIHJvZiAwMDksOTEgLHNyaWFwIDIvKTEgkojiIG4obiBlcmEgZXJlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpXWpbYSAsXWlbYSh0bmlycCAgICAgICAgblw6KW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwpKHRyb3MuYW5cblwpIlxsYXVxZSBlcmEgc3JlYm11biBvd3QiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOm4gPSEgKSlhKHRlcyhuZWwgZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMiA9PCBuID08IDMoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJwdSByaWFwIG5laHQgLHRzcmlmIHRyb1MiOiJ0IntbOiJ0c2lsIns="},175:{x:"Find the pair from different positions with the smallest absolute difference.",in:"One decimal array A.",out:"Print the lexicographically first sorted pair.",lim:"3 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. All entries differ.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (3 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
if len(set(a)) != n:
    raise ValueError("two numbers are equal")
`,real:1e-6,t:[["Tie",`3
3 1 2`,"1 2"],["Negative pair",`3
-4 -3.5 2`,"-4 -3.5"],["Late closest pair",`4
10 0 2 9`,"9 10"],["Consecutive values starting at zero",`3
0 1 2`,"0 1"],["Adjacent negatives have the same gap",`3
-3 -2 -1`,"-3 -2"],["Input order runs from high to low",`3
3 2 1`,"1 2"],["Unequal gaps between sorted values",`4
1 3 9 12`,"1 3"],["The two value limits are equally far from zero",`3
-10000 0 10000`,"-10000 0"],["Several close pairs appear out of order",`5
2 6 3 9 8`,"2 3"],["Negative and nonnegative values interleave",`4
-3 1 -2 0`,"-3 -2"],["Equal spacing on both sides of zero",`5
-4 -2 0 2 4`,"-4 -2"],["Every value is negative",`4
-7.5 -3 -12.25 -1`,"-3 -1","neg"],["Negative and positive values of the same size",`5
5 -5 0 -2.5 2.5`,"-5 -2.5","neg"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.02 -0.01","min"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-6.5 -4.5","neg"],["Zeros and negative values",`3
0 -3.5 -4.5`,"-4.5 -3.5","zero"],["Zeros and positive values",`3
0 3.5 5.5`,"3.5 5.5","zero"],["Everything on one line","4 10 0 2 9","9 10","layout"],["One value on each line",`4
10
0
2
9`,"9 10","layout"],["The same numbers, written in unusual ways",`+4
+10. 0. +2.0 9.`,"9 10","odd"],["Text where a number should be",`4
10 0 2 x`,0,"bad"],["Almost a number",`4
10 2,5 2 9`,0,"bad"],["A number just below the limits",`4
-10000.01 0 2 9`,0,"out"],["A number just above the limits",`4
10 0 2 10000.01`,0,"out"],["Two equal numbers",`4
10 0 2 10`,0,"out"],["Two numbers, but there must be more",`2
5 8`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,169,0,u⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
10 0 2`,0,"miss"],["A number too large for a float",`4
10 0 2 1e400`,0,"over"],["nan, which stands for “not a number”",`4
10 0 2 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
10 0 2 9`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,169,0,u⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4yOSw3My44LDU5NC4wWzoieXAiLF03MDAwMDgsNzAwMDgsNzAwOFs6InNwZXRzIiwiLnNyZWJtdW4gbiBzZGxvaCB5cG9jIGRldHJvcyBlaFQgLnNyaWFwIDIvssJuIGZvIGRhZXRzbmkgLGhndW9uZSBzaSBzcnVvYmhnaWVuIDEgkojiIG4gZWh0IHJldm8gc3NhcCBlbm8gb3MgLGVkaXMgeWIgZWRpcyBzZG5hdHMgcmlhcCB0c2Vzb2xjIGVodCByZWRybyBkZXRyb3MgbkkgLnNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblwpMDAxIC8gXTEgKyB0c2ViW2IgLDAwMSAvIF10c2ViW2IodG5pcnBuXGkgPSB0c2ViICAgICAgICBuXDpddHNlYltiIC0gXTEgKyB0c2ViW2IgPCBdaVtiIC0gXTEgKyBpW2IgZmkgICAgblw6KTEgLSBuICwxKGVnbmFyIG5pIGkgcm9mblwwID0gdHNlYm5cdGNheGUgZXJhIHNlaXQgdGFodCBvcyAsc2h0ZGVyZG51aCBlbG9odyAjICAgKWEgbmkgdiByb2YgKTAwMSAqIHYoZG51b3IoZGV0cm9zID0gYm5cblwpIlxsYXVxZSBlcmEgc3JlYm11biBvd3QiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOm4gPSEgKSlhKHRlcyhuZWwgZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMyggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXNvbGMgZWIgbmFjIHNydW9iaGdpZW4geWxuTyI6InQie1s6InRzaWwiew=="},176:{x:"List negative entries.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"EMPTY","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-1.5 -3 -1.5"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"-2"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-7.5 -3 -12.25 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5 -2.5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000 -10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"-0.01 -0.02","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5 -9.5 -6.5","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-3.5 -4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"EMPTY","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"-2","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,170⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,170⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTAuOSw1Ni4wLDI2NjAuMFs6InlwIixdNTEwMDksODEwOSwxMjlbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXTAgPCB2IGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},177:{x:"List all values in [l, r].",in:"One decimal array A. Next line gives decimals l, r.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ l ≤ r ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
l, r = map(float, data[n + 1:n + 3])
if not (1 <= n <= 10**5 and -10**4 <= l <= r <= 10**4):
    raise ValueError("n, l or r is out of range")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Outside",`1
1
2 3`,"EMPTY"],["Point interval",`3
0 2 2
2 2`,"2 2"],["Endpoints",`4
-2 3 4 7
-2 4`,"-2 3 4"],["One positive entry",`1
1
1 1`,"1"],["One negative entry",`1
-1
-1 0`,"-1"],["Two zero values",`2
0 0
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0
-1 1`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6
-5 -2`,"-4 -2"],["All entries are copies of the same odd number",`3
5 5 5
6 7`,"EMPTY"],["Increasing from zero",`4
0 1 2 3
1 2`,"1 2"],["Decreasing",`4
9 8 7 6
5 9`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5
-3 0`,"-3 0"],["Both value limits occur",`2
-10000 10000
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5
0 1`,"0 0.5 0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3
-10 -2`,"-7.5 -3 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5
-10 -2`,"-5 -2.5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000
-10000 10000`,"10000 10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000`,"-10000 -10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000
-10000 10000`,"10000 -10000 10000 -10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02
-10000 -10000`,"EMPTY","min"],["A single value",`1
-10000
-10000 10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5
-10 -2`,"-2.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5
-10 -2`,"-4.5 -9.5 -6.5","neg"],["Only zeros",`4
0 0 0 0
-5 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5
-5 0`,"0 -3.5 0 -4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5
-5 0`,"0 0","zero"],["A single zero",`1
0
-5 0`,"0","zero"],["From a negative number up to 0",`7
-5 5 0 -2 2 0 -6
-5 0`,"-5 0 -2 0","zero"],["From 0 up to a positive number",`7
-5 5 0 -2 2 0 -6
0 5`,"5 0 2 0","zero"],["From 0 to 0",`7
-5 5 0 -2 2 0 -6
0 0`,"0 0","zero"],["Everything on one line","4 -2 3 4 7 -2 4","-2 3 4","layout"],["One value on each line",`4
-2
3
4
7
-2
4`,"-2 3 4","layout"],["The same numbers, written in unusual ways",`+4
-2. 3. +4.0 7.
-2. 4.0`,"-2 3 4","odd"],["Text where a number should be",`4
-2 3 4 7
-2 hello`,0,"bad"],["Almost a number",`4
-2 3 --1.5 7
-2 4`,0,"bad"],["A number just below the limits",`4
-10000.01 3 4 7
-2 4`,0,"out"],["A number just above the limits",`4
-2 3 4 7
-2 10000.01`,0,"out"],["l is larger than r",`4
-2 3 4 7
2.5 -1`,0,"out"],["No numbers: the count is 0",`0
-2 4`,0,"out"],["A negative count",`-1
-2 4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,171⟧
-2 4`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-2 3 4
-2 4`,0,"miss"],["The last number is missing",`4
-2 3 4 7
-2`,0,"miss"],["A number too large for a float",`4
-2 3 4 7
-2 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-2 3 4 7
-2 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 3 4 7
-2 4`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,171⟧
-100 100`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMDMsMzYuMiw3OTEuMFs6InlwIixdMDUwMTA0LDMxMTA0LDcxMDRbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXXIgPTwgdiA9PCBsIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIGwgLG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCByID08IGwgPTwgNCoqMDEtIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0zICsgbjoxICsgblthdGFkICx0YW9sZihwYW0gPSByICxsblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},178:{x:"List all even values in [l, r].",in:"One integer array A. Next line gives integers l, r.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁴ ≤ l ≤ r ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
l, r = map(int, data[n + 1:n + 3])
if not (1 <= n <= 10**5 and -10**4 <= l <= r <= 10**4):
    raise ValueError("n, l or r is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Outside",`1
1
2 3`,"EMPTY"],["Point interval",`3
0 2 2
2 2`,"2 2"],["Endpoints",`4
-2 3 4 7
-2 4`,"-2 4"],["One positive entry",`1
1
1 1`,"EMPTY"],["One negative entry",`1
-1
-1 0`,"EMPTY"],["Two zero values",`2
0 0
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0
-1 1`,"0"],["All entries are negative and even",`3
-4 -2 -6
-5 -2`,"-4 -2"],["All entries are copies of the same odd number",`3
5 5 5
6 7`,"EMPTY"],["Increasing from zero",`4
0 1 2 3
1 2`,"2"],["Decreasing",`4
9 8 7 6
5 9`,"8 6"],["A value repeats after a gap",`5
2 -3 2 0 5
-3 0`,"0"],["Both value limits occur",`2
-1000000 1000000
-10000 10000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28
0 1`,"EMPTY"],["Every value is negative",`5
-7 -3 -12 -1 -3
-10 -2`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
-10 -2`,"-2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
-10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
-10000 10000`,"EMPTY","max"],["A single value",`1
-1000000
-10000 10000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6
-10 -2`,"-2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
-10 -2`,"-4 -6","neg"],["Only zeros",`4
0 0 0 0
-5 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
-5 0`,"0 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5
-5 0`,"0 0","zero"],["A single zero",`1
0
-5 0`,"0","zero"],["From a negative number up to 0",`7
-5 5 0 -2 2 0 -6
-5 0`,"0 -2 0","zero"],["From 0 up to a positive number",`7
-5 5 0 -2 2 0 -6
0 5`,"0 2 0","zero"],["From 0 to 0",`7
-5 5 0 -2 2 0 -6
0 0`,"0 0","zero"],["Everything on one line","4 -2 3 4 7 -2 4","-2 4","layout"],["One value on each line",`4
-2
3
4
7
-2
4`,"-2 4","layout"],["The same numbers, written in unusual ways",`+4
-02 +03 +4 007
-02 +4`,"-2 4","odd"],["Text where a number should be",`4
-2 3 4 7
-2 ?`,0,"bad"],["Almost a number",`4
-2 3 5a 7
-2 4`,0,"bad"],["A number just below the limits",`4
-1000001 3 4 7
-2 4`,0,"out"],["A number just above the limits",`4
-2 3 4 1000001
-2 4`,0,"out"],["l is just below its limits",`4
-2 3 4 7
-10001 4`,0,"out"],["r is just above its limits",`4
-2 3 4 7
-2 10001`,0,"out"],["l is larger than r",`4
-2 3 4 7
3 -1`,0,"out"],["No numbers: the count is 0",`0
-2 4`,0,"out"],["A negative count",`-1
-2 4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,172⟧
-2 4`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-2 3 4
-2 4`,0,"miss"],["The last number is missing",`4
-2 3 4 7
-2`,0,"miss"],["A number with 31 digits",`4
-2 3 4 7
-2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 3 4 7
-2 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,172⟧
-100 100`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy40MSw5MS4xLDQwMS4wWzoieXAiLF01MTAwMDQsMDEwMDQsMDEwNFs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdMCA9PSAyICUgdiBkbmEgciA9PCB2ID08IGwgZmkgYSBuaSB2IHJvZiB2WyA9IGRudW9mblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgciBybyBsICxuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgciA9PCBsID08IDQqKjAxLSBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMyArIG46MSArIG5bYXRhZCAsdG5pKHBhbSA9IHIgLGxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},179:{x:"List the entries that satisfy both conditions.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mn>1</mn><mo>≤</mo><mi>i</mi><mo>&lt;</mo><mi>n</mi><mo>,</mo><mspace width="2em"></mspace><msub><mi>a</mi><mi>i</mi></msub><mo>&gt;</mo><mrow><mo stretchy="false">|</mo><msub><mi>a</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub><mo stretchy="false">|</mo></mrow></mrow></math>',real:1e-6,t:[["No successor",`1
5`,"EMPTY"],["Equal magnitude",`2
3 -3`,"EMPTY"],["More than one entry qualifies",`4
4 -2 6 1`,"4 6"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"9 8 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"EMPTY"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"EMPTY"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"EMPTY","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"EMPTY","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"EMPTY","min"],["A single value",`1
-10000`,"EMPTY","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"EMPTY","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"EMPTY","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.5","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","4 4 -2 6 1","4 6","layout"],["One value on each line",`4
4
-2
6
1`,"4 6","layout"],["The same numbers, written in unusual ways",`+4
+4. -2. +6.0 1.`,"4 6","odd"],["Text where a number should be",`4
4 -2 6 ten`,0,"bad"],["Almost a number",`4
4 0.5. 6 1`,0,"bad"],["A number just below the limits",`4
-10000.01 -2 6 1`,0,"out"],["A number just above the limits",`4
4 -2 6 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,173⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
4 -2 6`,0,"miss"],["A number too large for a float",`4
4 -2 6 1e400`,0,"over"],["nan, which stands for “not a number”",`4
4 -2 6 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 -2 6 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,173⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dNS4yMiw1Ny4xLDY1MS4wWzoieXAiLF0xNDUyMTIsMTgyMTIsNDIxMls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKV0xICsgaVthKHNiYSA+IF1pW2EgZmkgKTEgLSBuKGVnbmFyIG5pIGkgcm9mIF1pW2FbID0gZG51b2ZuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHhlbiBlaHQgaHRpdyB5cnRuZSBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},180:{x:"List the interior entries that satisfy both strict inequalities.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mn>1</mn><mo>&lt;</mo><mi>i</mi><mo>&lt;</mo><mi>n</mi><mo>,</mo><mspace width="2em"></mspace><mrow><mo stretchy="false">|</mo><msub><mi>a</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false">|</mo></mrow><mo>&lt;</mo><msub><mi>a</mi><mi>i</mi></msub><mo>&lt;</mo><mrow><mo stretchy="false">|</mo><msub><mi>a</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub><mo stretchy="false">|</mo></mrow></mrow></math>',real:1e-6,t:[["No interior",`2
1 2`,"EMPTY"],["Negative neighbors",`3
-1 2 -3`,"2"],["Equal boundary",`4
2 2 3 4`,"3"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"1 2"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"EMPTY"],["Both value limits occur",`2
-10000 10000`,"EMPTY"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"EMPTY"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"EMPTY","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"EMPTY","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"EMPTY","min"],["A single value",`1
-10000`,"EMPTY","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"EMPTY","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"EMPTY","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"EMPTY","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"EMPTY","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","4 2 2 3 4","3","layout"],["One value on each line",`4
2
2
3
4`,"3","layout"],["The same numbers, written in unusual ways",`+4
+2. 2. +3.0 4.`,"3","odd"],["Text where a number should be",`4
2 2 3 abc`,0,"bad"],["Almost a number",`4
2 1.2.3 3 4`,0,"bad"],["A number just below the limits",`4
-10000.01 2 3 4`,0,"out"],["A number just above the limits",`4
2 2 3 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,174⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
2 2 3`,0,"miss"],["A number too large for a float",`4
2 2 3 1e400`,0,"over"],["nan, which stands for “not a number”",`4
2 2 3 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 2 3 4`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,174⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS41NCwyLjMsNzkyLjBbOiJ5cCIsXTEyMjgwNCwwODcwNCwwODA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0pXTEgKyBpW2Eoc2JhIDwgXWlbYSA8ICldMSAtIGlbYShzYmEgZmkgKTEgLSBuICwxKGVnbmFyIG5pIGkgcm9mIF1pW2FbID0gZG51b2ZuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBodG9iIGh0aXcgeXJ0bmUgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},181:{x:"List even entries next to at least one even entry.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["One entry with no neighbors",`1
2`,"EMPTY"],["Separated",`3
2 1 4`,"EMPTY"],["Consecutive",`4
2 0 4 1`,"2 0 4"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 0"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"EMPTY","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","4 2 0 4 1","2 0 4","layout"],["One value on each line",`4
2
0
4
1`,"2 0 4","layout"],["The same numbers, written in unusual ways",`+4
002 -0 +4 001`,"2 0 4","odd"],["Text where a number should be",`4
2 0 4 x`,0,"bad"],["Almost a number",`4
2 3.5 4 1`,0,"bad"],["A number just below the limits",`4
-1000001 0 4 1`,0,"out"],["A number just above the limits",`4
2 0 4 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,175⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
2 0 4`,0,"miss"],["A number with 31 digits",`4
2 0 4 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 0 4 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,175⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dOC45MSwyNi4xLDM1MS4wWzoieXAiLF00MzU2MDMsOTM3MDMsNjUwM1s6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKSkxICsgaSh0YV9uZXZlIHJvICkxIC0gaSh0YV9uZXZlKCBkbmEgKWkodGFfbmV2ZSBmaSApbihlZ25hciBuaSBpIHJvZiBdaVthWyA9IGRudW9mblxuXG5cMCA9PSAyICUgXWlbYSBkbmEgbiA8IGkgPTwgMCBucnV0ZXIgICAgblw/aSB4ZWRuaSB0YSB5cnRuZSBuZXZlIG5hIGVyZWh0IHNpICMgICAgICAgICAgICAgIDopaSh0YV9uZXZlIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gaHRvYiB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},182:{x:"List values next to at least one value of the opposite sign.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero has no opposite sign",`1
0`,"EMPTY","zero"],["Zero separates the two signs",`3
-2 0 3`,"EMPTY"],["Every adjacent pair has opposite signs",`4
-1 2 -3 4`,"-1 2 -3 4"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2"],["Both value limits occur",`2
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"EMPTY"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5 -5 -2.5 2.5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000 -10000 10000 -10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01 -0.01 0.02 -0.02","min"],["A single value",`1
-10000`,"EMPTY","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5 -2.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-9.5 2.5 -6.5","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"EMPTY","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"EMPTY","zero"],["Everything on one line","4 -1 2 -3 4","-1 2 -3 4","layout"],["One value on each line",`4
-1
2
-3
4`,"-1 2 -3 4","layout"],["The same numbers, written in unusual ways",`+4
-1. 2. -3.0 4.`,"-1 2 -3 4","odd"],["Text where a number should be",`4
-1 2 -3 two`,0,"bad"],["Almost a number",`4
-1 4..5 -3 4`,0,"bad"],["A number just below the limits",`4
-10000.01 2 -3 4`,0,"out"],["A number just above the limits",`4
-1 2 -3 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,176⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-1 2 -3`,0,"miss"],["A number too large for a float",`4
-1 2 -3 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-1 2 -3 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 2 -3 4`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,176⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMS45MSwxNC4xLDIyMS4wWzoieXAiLF0zNzAwNzEsNTg5NjEsNzk2MVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblwpXWlbYShkbmVwcGEuZG51b2YgICAgICAgIG5cOnRoZ2lyIHJvIHRmZWwgZmkgICAgblwwIDwgXTEgKyBpW2EgKiBdaVthIGRuYSAxIC0gbiA8IGkgPSB0aGdpciAgICBuXHNuZ2lzIGV0aXNvcHBvIDp0Y3Vkb3JwIGV2aXRhZ2VuIGEgIyAgICAgICAwIDwgXWlbYSAqIF0xIC0gaVthIGRuYSAwID4gaSA9IHRmZWwgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXF1bID0gZG51b2ZuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBodG9iIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},183:{x:"List the positions of entries equal to the maximum.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"1 3"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"1 4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1 2"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"1 2 3"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"2"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"3 4"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1 2 3 4","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1 2 3","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"1 3 5","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"4","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"2","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"3","neg"],["Only zeros",`4
0 0 0 0`,"1 2 3 4","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"1 3","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"4","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","1 4","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"1 4","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"1 4","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 hello`,0,"bad"],["Almost a number",`5
2.5 0 --1.5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,177⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,177⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODIsODEuMiw3MDIuMFs6InlwIixdOTAwMDA1LDkwMDA1LDkwMDVbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLnNub2l0aXNvcCBzdGkgcm9mIGVubyAsbXVtaXhhbSBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5ceXRwbWUgcmV2ZW4gIyAgICldcG90ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbKih0bmlycG5cKWEoeGFtID0gcG90blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNub2l0aXNvcCBzdGkgbmVodCAsbXVtaXhhbSBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},184:{x:"List the positions of prime entries.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"EMPTY"],["2 is the smallest prime",`1
2`,"1"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"2 3 4 5"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"2 3 7 8"],["All entries are copies of the same odd number",`3
5 5 5`,"1 2 3"],["Increasing from zero",`4
0 1 2 3`,"3 4"],["Decreasing",`4
9 8 7 6`,"3"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1 3 5"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"EMPTY","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"EMPTY","zero"],["Zeros and positive values",`4
0 3 0 5`,"2 4","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","6 4 3 2 3 11 9","2 3 4 5","layout"],["One value on each line",`6
4
3
2
3
11
9`,"2 3 4 5","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"2 3 4 5","odd"],["Text where a number should be",`6
4 3 2 3 11 ?`,0,"bad"],["Almost a number",`6
4 3 5a 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,178⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,178⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNS40NCw1LjEyLDYuOTFbOiJ5cCIsXTEzMDYwNiw0MjUyNiw5MDI4Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNjEyLDguMDIsODUuMVs6InlwIixdOTE1NDcyNyw4NzUxOTYsNDkxODZbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},185:{x:"List the positions of nonnegative perfect squares.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No squares",`2
-1 2`,"EMPTY"],["A single zero",`1
0`,"1","zero"],["Multiple positions",`4
9 2 16 9`,"1 3 4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"1 2"],["Negative, zero and positive entries",`3
1 -1 0`,"1 3"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"1 2"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"4"],["Both value limits occur",`2
-1000000 1000000`,"2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 3"],["Zero and the largest square",`5
-1 0 1 999999 1000000`,"2 3 5"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1 2 3 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1 3 5","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1 2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"EMPTY","neg"],["Only zeros",`4
0 0 0 0`,"1 2 3 4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1 3","zero"],["Zeros and positive values",`4
0 3 0 5`,"1 3","zero"],["Everything on one line","4 9 2 16 9","1 3 4","layout"],["One value on each line",`4
9
2
16
9`,"1 3 4","layout"],["The same numbers, written in unusual ways",`+4
009 +02 +16 009`,"1 3 4","odd"],["Text where a number should be",`4
9 2 16 five`,0,"bad"],["Almost a number",`4
9 2.0 16 9`,0,"bad"],["A number just below the limits",`4
-1000001 2 16 9`,0,"out"],["A number just above the limits",`4
9 2 16 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,179⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
9 2 16`,0,"miss"],["A number with 31 digits",`4
9 2 16 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 2 16 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,179⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4yMiw1OC4xLDg1MS4wWzoieXAiLF0zNjAwMDUsMzEwMDUsMjEwNVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKV1pW2EoZXJhdXFzX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cdiA9PSAyICoqICl2KHRycXNpLmh0YW0gZG5hIDAgPT4gdiBucnV0ZXIgICAgblw6KXYoZXJhdXFzX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJ0b29yIGVsb2h3IHN0aSBodGl3IHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},186:{x:"List the positions of entries equal to the first negative value.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
0`,"EMPTY","zero"],["Exactly one entry qualifies",`1
-1`,"1"],["More than one entry qualifies",`3
-2 -3 -2`,"1 3"],["One positive entry",`1
1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2 6","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1 2 3","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"2 4","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"2","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"3","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"1","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"2","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"EMPTY","zero"],["Everything on one line","3 -2 -3 -2","1 3","layout"],["One value on each line",`3
-2
-3
-2`,"1 3","layout"],["The same numbers, written in unusual ways",`+3
-2. -3. -2.0`,"1 3","odd"],["Text where a number should be",`3
-2 -3 abc`,0,"bad"],["Almost a number",`3
-2 1.2.3 -2`,0,"bad"],["A number just below the limits",`3
-10000.01 -3 -2`,0,"out"],["A number just above the limits",`3
-2 -3 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,180⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-2 -3`,0,"miss"],["A number too large for a float",`3
-2 -3 1e400`,0,"over"],["nan, which stands for “not a number”",`3
-2 -3 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 -3 -2`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,180⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy45Miw0Mi4yLDg5MS4wWzoieXAiLF01MTAwMDQsNDEwMDQsNDEwNFs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxldWxhdiBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxddGVncmF0ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbID0gZG51b2ZuXGthZXJiICAgICAgICBuXGV1bGF2IGV2aXRhZ2VuIHRzcmlmIGVodCAjICAgICAgICAgICB2ID0gdGVncmF0ICAgICAgICBuXDowIDwgdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdGVncmF0blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNub2l0aXNvcCBzdGkgbmVodCAsZXVsYXYgZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},187:{x:"List the positions of entries equal to the smallest positive value.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No matching entry",`1
0`,"EMPTY","zero"],["Exactly one entry qualifies",`1
3`,"1"],["More than one entry qualifies",`4
1 -3 1 5`,"1 3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"1 2 3"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1 3"],["Both value limits occur",`2
-10000 10000`,"2"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"3 4"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1 2 3 4","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"1 3 5","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"1","min"],["A single value",`1
-10000`,"EMPTY","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"1","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"3","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"EMPTY","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"2","zero"],["Everything on one line","4 1 -3 1 5","1 3","layout"],["One value on each line",`4
1
-3
1
5`,"1 3","layout"],["The same numbers, written in unusual ways",`+4
+1. -3. +1.0 5.`,"1 3","odd"],["Text where a number should be",`4
1 -3 1 x`,0,"bad"],["Almost a number",`4
1 2,5 1 5`,0,"bad"],["A number just below the limits",`4
-10000.01 -3 1 5`,0,"out"],["A number just above the limits",`4
1 -3 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,181⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 -3 1`,0,"miss"],["A number too large for a float",`4
1 -3 1 1e400`,0,"over"],["nan, which stands for “not a number”",`4
1 -3 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 -3 1 5`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,181⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC44MywxNi4zLDU2Mi4wWzoieXAiLF0yMjAwMDYsMDIwMDYsODEwNls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxldWxhdiBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxddGVncmF0ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbID0gZG51b2ZuXHJhZiBvcyBldWxhdiBldml0aXNvcCB0c2VsbGFtcyBlaHQgIyAgICAgICAgICAgdiA9IHRlZ3JhdCAgICAgICAgblw6KXRlZ3JhdCA8IHYgcm8gZW5vTiBzaSB0ZWdyYXQoIGRuYSAwID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdGVncmF0blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNub2l0aXNvcCBzdGkgbmVodCAsZXVsYXYgZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},188:{x:"List the positions of entries equal to the largest even value.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`1
3`,"EMPTY"],["Exactly one entry qualifies",`1
0`,"1","zero"],["The largest even value occurs twice",`4
-4 2 3 2`,"2 4"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"1 2"],["Negative, zero and positive entries",`3
1 -1 0`,"3"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"2"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1 3"],["Both value limits occur",`2
-1000000 1000000`,"2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"5"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1 2 3 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1 2 3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1 3 5","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3","neg"],["Only zeros",`4
0 0 0 0`,"1 2 3 4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1 3","zero"],["Zeros and positive values",`4
0 3 0 5`,"1 3","zero"],["Everything on one line","4 -4 2 3 2","2 4","layout"],["One value on each line",`4
-4
2
3
2`,"2 4","layout"],["The same numbers, written in unusual ways",`+4
-04 +02 +3 002`,"2 4","odd"],["Text where a number should be",`4
-4 2 3 two`,0,"bad"],["Almost a number",`4
-4 1O 3 2`,0,"bad"],["A number just below the limits",`4
-1000001 2 3 2`,0,"out"],["A number just above the limits",`4
-4 2 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,182⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-4 2 3`,0,"miss"],["A number with 31 digits",`4
-4 2 3 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-4 2 3 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,182⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy41Miw1OS4xLDc3MS4wWzoieXAiLF0yMjAwMDYsOTEwMDYsODEwNls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxldWxhdiBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxddGVncmF0ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbID0gZG51b2ZuXHJhZiBvcyBldWxhdiBuZXZlIHRzZWdyYWwgZWh0ICMgICAgICAgICAgIHYgPSB0ZWdyYXQgICAgICAgIG5cOil0ZWdyYXQgPiB2IHJvIGVub04gc2kgdGVncmF0KCBkbmEgMCA9PSAyICUgdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdGVncmF0blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNub2l0aXNvcCBzdGkgbmVodCAsZXVsYXYgZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},189:{x:"List entries with an odd leading digit.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"EMPTY","zero"],["Positive and negative values occur together",`3
-21 11 49`,"11"],["Several digits",`4
123 135 555 -5`,"123 135 555 -5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"1 3"],["Decreasing",`4
9 8 7 6`,"9 7"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"55 -105 111 151"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["Everything on one line","4 123 135 555 -5","123 135 555 -5","layout"],["One value on each line",`4
123
135
555
-5`,"123 135 555 -5","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"123 135 555 -5","odd"],["Text where a number should be",`4
123 135 555 hello`,0,"bad"],["Almost a number",`4
123 --4 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,183⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,183⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjcuNiw5MjUuMCwzMjUwLjBbOiJ5cCIsXTIxMTE5LDYwMTksODE5Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdIlw5NzUzMSJcIG5pIF0wWykpdihzYmEocnRzIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},190:{x:"List entries whose digits are all odd.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"EMPTY","zero"],["Positive and negative values occur together",`3
-21 11 49`,"11"],["Several digits",`4
123 135 555 -5`,"135 555 -5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"1 3"],["Decreasing",`4
9 8 7 6`,"9 7"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"55 111 151"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["Everything on one line","4 123 135 555 -5","135 555 -5","layout"],["One value on each line",`4
123
135
555
-5`,"135 555 -5","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"135 555 -5","odd"],["Text where a number should be",`4
123 135 555 ?`,0,"bad"],["Almost a number",`4
123 5a 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,184⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,184⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTYsNTYuNSw4MTQuMFs6InlwIixdNTMyNjE4LDQwNDE4LDg1MThbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0pKSl2KHNiYShydHMgbmkgYyByb2YgIlw5NzUzMSJcIG5pIGMobGxhIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB5cmV2ZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},191:{x:"List strict local maxima.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["One entry with no neighbors",`1
1`,"EMPTY"],["Plateau",`3
2 2 2`,"EMPTY"],["Peaks and dips",`5
0 -1 3 1 0`,"0 3"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 2 5"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"EMPTY"],["Alternating strict peaks and valleys",`5
3 1 3 1 3`,"3 3 3"],["Two plateaus",`5
-1 -1 2 2 -1`,"EMPTY"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-3 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5 0 2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000 10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01 0.02","min"],["A single value",`1
-10000`,"EMPTY","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5 2.5","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0 0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.5 5.5","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","5 0 -1 3 1 0","0 3","layout"],["One value on each line",`5
0
-1
3
1
0`,"0 3","layout"],["The same numbers, written in unusual ways",`+5
+0. -1. +3.0 1. +0.`,"0 3","odd"],["Text where a number should be",`5
0 -1 3 1 ten`,0,"bad"],["Almost a number",`5
0 -1 0.5. 1 0`,0,"bad"],["A number just below the limits",`5
-10000.01 -1 3 1 0`,0,"out"],["A number just above the limits",`5
0 -1 3 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,185⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
0 -1 3 1`,0,"miss"],["A number too large for a float",`5
0 -1 3 1 1e400`,0,"over"],["nan, which stands for “not a number”",`5
0 -1 3 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
0 -1 3 1 0`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,185⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dNi45MiwzMS4yLDI5MS4wWzoieXAiLF05OTY2NjIsODY2NjIsMDc2Mls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKWkoa2FlcF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiBdaVthWyA9IGRudW9mblxuXG5cKV1pW2EgPCBdMSArIGlbYSBybyAxIC0gbiA9PSBpKCBkbmEgKV1pW2EgPCBdMSAtIGlbYSBybyAwID09IGkoIGRuYSAxID4gbiBucnV0ZXIgICAgblxlbm8gdHNhZWwgdGEgc2FoIHRpIGRuYSAsc2FoIHRpIHJ1b2JoZ2llbiB5cmV2ZSBuYWh0IHJlZ3JhbCAjICAgICAgICAgICAgICA6KWkoa2FlcF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIHN0aSBodGl3IHlydG5lIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},192:{x:"List entries with an even leading digit.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Positive and negative values occur together",`3
-21 11 49`,"-21 49"],["Several digits",`4
123 135 555 -5`,"EMPTY"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"0 2"],["Decreasing",`4
9 8 7 6`,"8 6"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"22"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0","zero"],["Everything on one line","4 123 135 555 -5","EMPTY","layout"],["One value on each line",`4
123
135
555
-5`,"EMPTY","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"EMPTY","odd"],["Text where a number should be",`4
123 135 555 abc`,0,"bad"],["Almost a number",`4
123 12x 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,186⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,186⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDYuNiw3NC4wLDg2NDAuMFs6InlwIixdNzE5ODgsNDc4OCw0OThbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0iXDg2NDIwIlwgbmkgXTBbKSl2KHNiYShydHMgZmkgYSBuaSB2IHJvZiB2WyA9IGRudW9mblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpZ2lkIHRzcmlmIGVodCB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},193:{x:"List entries of the form 3ᵏ for integer k ≥ 0.",in:"One integer array A.",out:"Print the matching values in input order, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`2
0 -3`,"0"],["Exactly one entry qualifies",`1
1`,"1"],["More than one entry qualifies",`4
3 9 10 27`,"3 9 27"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1 3"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"3","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 3 9 10 27","3 9 27","layout"],["One value on each line",`4
3
9
10
27`,"3 9 27","layout"],["The same numbers, written in unusual ways",`+4
003 +09 +10 0027`,"3 9 27","odd"],["Text where a number should be",`4
3 9 10 x`,0,"bad"],["Almost a number",`4
3 3.5 10 27`,0,"bad"],["A number just below the limits",`4
-1000001 9 10 27`,0,"out"],["A number just above the limits",`4
3 9 10 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,187⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
3 9 10`,0,"miss"],["A number with 31 digits",`4
3 9 10 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 9 10 27`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,187⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4wMiw0OC4xLDkzMS4wWzoieXAiLF0zNTc0MjYsMzg0MjYsMjEyNls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXNpdmlkIDMxIHRzb20gdGEgc2VrYXQgZW5vIGduaXRzZXQgb3MgLHJlbGxhbXMgc2VtaXQgZWVyaHQgcmVibXVuIGEgc2VrYW0gbm9pc2l2aWQgaGNhRSAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiluKE8iOiJlY2FwcyIsIilWIGdvbCBuKE8iOiJlbWl0IiwiblwpKV0wWyBybyBkbnVvZigqKHRuaXJwblxdKTMgLHYocmV3b3Bfc2kgZmkgYSBuaSB2IHJvZiB2WyA9IGRudW9mblxuXG5cMSA9PSB2IG5ydXRlciAgICBuXGVzYWIgPS8vIHYgICAgICAgIG5cOjAgPT0gZXNhYiAlIHYgZG5hIDEgPiB2IGVsaWh3ICAgIG5cOillc2FiICx2KHJld29wX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5hYyB1b3kgZWxpaHcgMyB5YiBlZGl2aUQiOiJ0IntbOiJ0c2lsIns="},194:{x:"Find all distinct value pairs from different positions with the smallest absolute difference.",in:"One integer array A.",out:"Print one sorted pair per line in lexicographic order.",lim:"3 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (3 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**4 or max(a) > 10**4:
    raise ValueError("a number is out of range")
`,t:[["Only one value occurs twice",`3
1 1 2`,"1 1"],["Several different pairs tie",`4
-1 0 1 2`,`-1 0
0 1
1 2`],["Two values each give a zero gap",`4
7 7 8 8`,`7 7
8 8`],["Consecutive values starting at zero",`3
0 1 2`,`0 1
1 2`],["Adjacent negatives have the same gap",`3
-3 -2 -1`,`-3 -2
-2 -1`],["Input order runs from high to low",`3
3 2 1`,`1 2
2 3`],["Unequal gaps between sorted values",`4
1 3 9 12`,"1 3"],["The two value limits are equally far from zero",`3
-10000 0 10000`,`-10000 0
0 10000`],["Several close pairs appear out of order",`5
2 6 3 9 8`,`2 3
8 9`],["Negative and nonnegative values interleave",`4
-3 1 -2 0`,`-3 -2
0 1`],["Equal spacing on both sides of zero",`5
-4 -2 0 2 4`,`-4 -2
-2 0
0 2
2 4`],["All three values are identical",`3
1 1 1`,"1 1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,`-10000 -10000
10000 10000`,"max"],["Several pairs with the same gap",`6
-5 -3 0 2 4 9`,`-5 -3
0 2
2 4`,"neg"],["Equal values more than once",`7
4 4 4 1 1 9 0`,`1 1
4 4`,"one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 -4","neg"],["Only zeros",`4
0 0 0 0`,"0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0","zero"],["Everything on one line","4 7 7 8 8",`7 7
8 8`,"layout"],["One value on each line",`4
7
7
8
8`,`7 7
8 8`,"layout"],["The same numbers, written in unusual ways",`+4
007 +07 +8 008`,`7 7
8 8`,"odd"],["Text where a number should be",`4
7 7 8 two`,0,"bad"],["Almost a number",`4
7 1O 8 8`,0,"bad"],["A number just below the limits",`4
-10001 7 8 8`,0,"out"],["A number just above the limits",`4
7 7 8 10001`,0,"out"],["Two numbers, but there must be more",`2
5 8`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,188⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
7 7 8`,0,"miss"],["A number with 31 digits",`4
7 7 8 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
7 7 8 8`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-10000,10000,188⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNi4yMSwxMzcuMCw3NzUwLjBbOiJ5cCIsXTkxMDU4MSwxOTM2MSwxMjYxWzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBlc3UgeWFtIHRyb3Mgcydub2h0eVAgLmxsYSBtZWh0IGRuaWYgc3J1b2JoZ2llbiBlaHQgcmV2byBzZXNzYXAgb3d0IG9zICxlZGlzIHliIGVkaXMgc2RuYXRzIHN5YXdsYSByaWFwIHRzZXNvbGMgYSByZWRybyBkZXRyb3MgbkkgLnNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblxyaWFwID0gdHNhbCAgICAgICAgblwpcmlhcCoodG5pcnAgICAgICAgIG5cZWRpcyB5YiBlZGlzIGRuYXRzIHNyaWFwIGxhdXFlICMgICA6dHNhbCA9ISByaWFwIGRuYSBwYWcgPT0gXWlbYSAtIF0xICsgaVthIGZpICAgIG5cKV0xICsgaVthICxdaVthKCA9IHJpYXAgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblxlbm9OID0gdHNhbG5cKSkxIC0gbihlZ25hciBuaSBpIHJvZiBdaVthIC0gXTEgKyBpW2EobmltID0gcGFnblwpKHRyb3MuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKWEoeGFtIHJvIDQqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMyggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2Vzb2xjIGViIG5hYyBzcnVvYmhnaWVuIHlsbk8iOiJ0IntbOiJ0c2lsIns="},196:{x:"List negative entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"EMPTY","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"-3 -1 -3"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"-2"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-1000000 1000000`,"-1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"EMPTY"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 -6","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"EMPTY","zero"],["Everything on one line","5 5 0 -2 5 1","-2","layout"],["One value on each line",`5
5
0
-2
5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"-2","odd"],["Text where a number should be",`5
5 0 -2 5 hello`,0,"bad"],["Almost a number",`5
5 0 --4 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,189⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,189⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTkuMiw5NjIuMCw2ODIwLjBbOiJ5cCIsXTc1ODk4LDExMDksODE5Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wIDwgdiBmaSBhIG5pIHYgcm9mIHZbID0gZG51b2ZuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},197:{x:"List entries with an odd leading digit.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"EMPTY","zero"],["Positive and negative values occur together",`3
-21 11 49`,"11"],["Several digits",`4
123 135 555 -5`,"123 135 555 -5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"1 3"],["Decreasing",`4
9 8 7 6`,"9 7"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"55 -105 111 151"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["Everything on one line","4 123 135 555 -5","123 135 555 -5","layout"],["One value on each line",`4
123
135
555
-5`,"123 135 555 -5","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"123 135 555 -5","odd"],["Text where a number should be",`4
123 135 555 ?`,0,"bad"],["Almost a number",`4
123 5a 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,190⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,190⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjAuNiw4MDUuMCwyMTUwLjBbOiJ5cCIsXTAwMDE5LDQwMTksNDE5Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdIlw5NzUzMSJcIG5pIF0wWykpdihzYmEocnRzIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},198:{x:"List the positions of entries equal to the maximum.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"1 3"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"1 4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1 2"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"1 2 3"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"2"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"3 4"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1 2 3 4","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1 2 3","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"1 3 5","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"4","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"2","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"3","neg"],["Only zeros",`4
0 0 0 0`,"1 2 3 4","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"1 3","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"4","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","1 4","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"1 4","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"1 4","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 ten`,0,"bad"],["Almost a number",`5
2.5 0 0.5. 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,191⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,191⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS44MiwxMS4yLDk5MS4wWzoieXAiLF05MDAwMDUsOTAwMDUsOTAwNVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxtdW1peGFtIGVodCByb2YgZW5vIDpzZWlydG5lIG4gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblx5dHBtZSByZXZlbiAjICAgKV1wb3QgPT0gXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpYSh4YW0gPSBwb3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRpc29wIHN0aSBuZWh0ICxtdW1peGFtIGVodCBkbmlGIjoidCJ7WzoidHNpbCJ7"},199:{x:"List the positions of prime entries.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"EMPTY"],["2 is the smallest prime",`1
2`,"1"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"2 3 4 5"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"2 3 7 8"],["All entries are copies of the same odd number",`3
5 5 5`,"1 2 3"],["Increasing from zero",`4
0 1 2 3`,"3 4"],["Decreasing",`4
9 8 7 6`,"3"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1 3 5"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"EMPTY","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"EMPTY","zero"],["Zeros and positive values",`4
0 3 0 5`,"2 4","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","6 4 3 2 3 11 9","2 3 4 5","layout"],["One value on each line",`6
4
3
2
3
11
9`,"2 3 4 5","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"2 3 4 5","odd"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,192⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,192⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC41NCwxLjIyLDkuNDJbOiJ5cCIsXTcwMTYwNiw3MDYyNiwzMTI4Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNjIyLDIuMTIsNjYuMVs6InlwIixdOTc2NjczNywxMzQxNzcsMTk0NjdbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},200:{x:"Sum every entry.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"-7"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"9"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-12"],["All entries are copies of the same odd number",`3
5 5 5`,"15"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"30"],["A value repeats after a gap",`5
2 -3 2 0 5`,"6"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"41"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-26","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"4000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-3000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"17","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-17","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-7","zero"],["Zeros and positive values",`4
0 3 0 5`,"8","zero"],["Everything on one line","5 5 0 -2 5 1","9","layout"],["One value on each line",`5
5
0
-2
5
1`,"9","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"9","odd"],["Text where a number should be",`5
5 0 -2 5 x`,0,"bad"],["Almost a number",`5
5 0 3.5 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,193⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,193⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi42MSwyMS4xLDcwMS4wWzoieXAiLF05MDAwMDUsOTAwMDUsOTAwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnNub2l0aWRkYSBuIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZW5vIHliIGVubyBzZWlydG5lIGVodCBkZEEiOiJ0IntbOiJ0c2lsIns="},201:{x:"Sum positive entries.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No entry is strictly positive",`2
0 -3`,"0"],["One positive entry",`1
1.5`,"1.5"],["Positive and negative values occur together",`4
1 -5 4 16`,"21"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"15"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"30"],["A value repeats after a gap",`5
2 -3 2 0 5`,"9"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"7.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"40000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"30000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.03","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"20.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"9","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 1 -5 4 16","21","layout"],["One value on each line",`4
1
-5
4
16`,"21","layout"],["The same numbers, written in unusual ways",`+4
+1. -5. +4.0 16.`,"21","odd"],["Text where a number should be",`4
1 -5 4 two`,0,"bad"],["Almost a number",`4
1 4..5 4 16`,0,"bad"],["A number just below the limits",`4
-10000.01 -5 4 16`,0,"out"],["A number just above the limits",`4
1 -5 4 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,194⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 -5 4`,0,"miss"],["A number too large for a float",`4
1 -5 4 1e400`,0,"over"],["nan, which stands for “not a number”",`4
1 -5 4 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 -5 4 16`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,194⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4yMyw4NS4yLDgxMi4wWzoieXAiLF00ODg5NDUsNDk4NDUsNDk0NVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6MCA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},202:{x:"Sum entries with an odd leading digit.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Positive and negative values occur together",`3
-21 11 49`,"11"],["Several digits",`4
123 135 555 -5`,"808"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"15"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"16"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"212"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-26","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"4000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-3000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"8","zero"],["Everything on one line","4 123 135 555 -5","808","layout"],["One value on each line",`4
123
135
555
-5`,"808","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"808","odd"],["Text where a number should be",`4
123 135 555 hello`,0,"bad"],["Almost a number",`4
123 --4 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,195⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,195⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTMsNzYuMiwzMzIuMFs6InlwIixdMjA1NTU1LDQxNTU1LDM0NTVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgICAgICBuXDoiXDk3NTMxIlwgbmkgXTBbKSl2KHNiYShydHMgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpZ2lkIHRzcmlmIGVodCB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},203:{x:"Sum entries whose tens digit is 5.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Single digit",`1
5`,"0"],["Either sign",`2
50 -59`,"-9"],["Three digits",`3
150 15 55`,"205"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"206"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 150 15 55","205","layout"],["One value on each line",`3
150
15
55`,"205","layout"],["The same numbers, written in unusual ways",`+3
00150 +015 +55`,"205","odd"],["Text where a number should be",`3
150 15 ?`,0,"bad"],["Almost a number",`3
150 5a 55`,0,"bad"],["A number just below the limits",`3
-1000001 15 55`,0,"out"],["A number just above the limits",`3
150 15 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,196⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
150 15`,0,"miss"],["A number with 31 digits",`3
150 15 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
150 15 55`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,196⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC4zMiwyOC4xLDc1MS4wWzoieXAiLF05Njk5MDUsNzY5MDUsNDAxNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLm5vaHR5UCBuaSA2kojiIHNpIDAxIC8vIDk1kojiIGVzdWFjZWIgLHRzcmlmIGRlcHBvcmQgc2kgbmdpcyBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6NSA9PSAwMSAlIDAxIC8vICl2KHNiYSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHVvIHRpZ2lkIHNuZXQgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},204:{x:"Sum entries larger than their immediate predecessor.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No predecessor",`1
1`,"0"],["Constant",`2
2 2`,"0"],["Two increases",`4
1 3 2 5`,"8"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"7"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"20000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"16","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"9","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 1 3 2 5","8","layout"],["One value on each line",`4
1
3
2
5`,"8","layout"],["The same numbers, written in unusual ways",`+4
+1. 3. +2.0 5.`,"8","odd"],["Text where a number should be",`4
1 3 2 ten`,0,"bad"],["Almost a number",`4
1 0.5. 2 5`,0,"bad"],["A number just below the limits",`4
-10000.01 3 2 5`,0,"out"],["A number just above the limits",`4
1 3 2 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,197⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 3 2`,0,"miss"],["A number too large for a float",`4
1 3 2 1e400`,0,"over"],["nan, which stands for “not a number”",`4
1 3 2 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 3 2 5`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,197⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi44Myw5MS4zLDk2Mi4wWzoieXAiLF04NTg5NDUsNTAwNTUsMDI1NVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cXWlbYSA9KyBsYXRvdCAgICAgICAgblw6XTEgLSBpW2EgPiBdaVthIGZpICAgIG5cOiluICwxKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJvZmViIGVubyBlaHQgaHRpdyB5cnRuZSBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},205:{x:"Sum the entries that satisfy both conditions.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mn>1</mn><mo>≤</mo><mi>i</mi><mo>&lt;</mo><mi>n</mi><mo>,</mo><mspace width="2em"></mspace><msub><mi>a</mi><mi>i</mi></msub><mo>&gt;</mo><mrow><mo stretchy="false">|</mo><msub><mi>a</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub><mo stretchy="false">|</mo></mrow></mrow></math>',real:1e-6,t:[["No successor",`1
5`,"0"],["Equal magnitude",`2
3 -3`,"0"],["More than one entry qualifies",`4
4 -2 6 1`,"10"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"24"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"0"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"0","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"0","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"9.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 4 -2 6 1","10","layout"],["One value on each line",`4
4
-2
6
1`,"10","layout"],["The same numbers, written in unusual ways",`+4
+4. -2. +6.0 1.`,"10","odd"],["Text where a number should be",`4
4 -2 6 abc`,0,"bad"],["Almost a number",`4
4 1.2.3 6 1`,0,"bad"],["A number just below the limits",`4
-10000.01 -2 6 1`,0,"out"],["A number just above the limits",`4
4 -2 6 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,198⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
4 -2 6`,0,"miss"],["A number too large for a float",`4
4 -2 6 1e400`,0,"over"],["nan, which stands for “not a number”",`4
4 -2 6 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 -2 6 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,198⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4yNCw5LjMsNTkyLjBbOiJ5cCIsXTE3OTQyNSw5NzQyNSwwNzI1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblxdaVthID0rIGxhdG90ICAgICAgICBuXDopXTEgKyBpW2Eoc2JhID4gXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgPSBsYXRvdG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0eGVuIGVodCBodGl3IHlydG5lIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},206:{x:"Sum strict local maxima.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["One entry with no neighbors",`1
1`,"0"],["Plateau",`3
2 2 2`,"0"],["Peaks and dips",`5
0 -1 3 1 0`,"3"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"9"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0"],["Alternating strict peaks and valleys",`5
3 1 3 1 3`,"9"],["Two plateaus",`5
-1 -1 2 2 -1`,"0"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"7.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"30000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.03","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"16","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-2","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"9","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 0 -1 3 1 0","3","layout"],["One value on each line",`5
0
-1
3
1
0`,"3","layout"],["The same numbers, written in unusual ways",`+5
+0. -1. +3.0 1. +0.`,"3","odd"],["Text where a number should be",`5
0 -1 3 1 x`,0,"bad"],["Almost a number",`5
0 -1 2,5 1 0`,0,"bad"],["A number just below the limits",`5
-10000.01 -1 3 1 0`,0,"out"],["A number just above the limits",`5
0 -1 3 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,199⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
0 -1 3 1`,0,"miss"],["A number too large for a float",`5
0 -1 3 1 1e400`,0,"over"],["nan, which stands for “not a number”",`5
0 -1 3 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
0 -1 3 1 0`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,199⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC40NCw5Ni40LDQwMy4wWzoieXAiLF03MDMzMzUsNTMzMzUsNDQzNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpKWkoa2FlcF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiBdaVthKG11cyh0bmlycG5cblxuXCldaVthIDwgXTEgKyBpW2Egcm8gMSAtIG4gPT0gaSggZG5hICldaVthIDwgXTEgLSBpW2Egcm8gMCA9PSBpKCBkbmEgMSA+IG4gbnJ1dGVyICAgIG5cZW5vIHRzYWVsIHRhIHNhaCB0aSBkbmEgLHNhaCB0aSBydW9iaGdpZW4geXJldmUgbmFodCByZWdyYWwgIyAgICAgICAgICAgICAgOilpKGthZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBzdGkgaHRpdyB5cnRuZSBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},207:{x:"Sum strict local maxima and minima.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["One entry with no neighbors",`1
1`,"0"],["Plateau",`3
2 2 2`,"0"],["Peaks and dips",`5
0 -1 3 1 0`,"2"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-12"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"15"],["A value repeats after a gap",`5
2 -3 2 0 5`,"6"],["Both value limits occur",`2
-10000 10000`,"0"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75"],["Alternating strict peaks and valleys",`5
3 1 3 1 3`,"11"],["Two plateaus",`5
-1 -1 2 2 -1`,"-1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-26.75","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"18","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-18","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-8","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"9","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 0 -1 3 1 0","2","layout"],["One value on each line",`5
0
-1
3
1
0`,"2","layout"],["The same numbers, written in unusual ways",`+5
+0. -1. +3.0 1. +0.`,"2","odd"],["Text where a number should be",`5
0 -1 3 1 two`,0,"bad"],["Almost a number",`5
0 -1 4..5 1 0`,0,"bad"],["A number just below the limits",`5
-10000.01 -1 3 1 0`,0,"out"],["A number just above the limits",`5
0 -1 3 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,200⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
0 -1 3 1`,0,"miss"],["A number too large for a float",`5
0 -1 3 1 1e400`,0,"over"],["nan, which stands for “not a number”",`5
0 -1 3 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
0 -1 3 1 0`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,200⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS45NSwzNi41LDE0LjBbOiJ5cCIsXTYyMzMzNiwxNzMzNiw1NDM2Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkpaSh5ZWxsYXZfc2kgcm8gKWkoa2FlcF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiBdaVthKG11cyh0bmlycG5cblxuXCldaVthID4gXTEgKyBpW2Egcm8gMSAtIG4gPT0gaSggZG5hICldaVthID4gXTEgLSBpW2Egcm8gMCA9PSBpKCBkbmEgMSA+IG4gbnJ1dGVyICAgIG5cZW5vIHRzYWVsIHRhIHNhaCB0aSBkbmEgLHNhaCB0aSBydW9iaGdpZW4geXJldmUgbmFodCByZWxsYW1zICMgICAgICAgICAgICA6KWkoeWVsbGF2X3NpIGZlZG5cblxuXCldaVthIDwgXTEgKyBpW2Egcm8gMSAtIG4gPT0gaSggZG5hICldaVthIDwgXTEgLSBpW2Egcm8gMCA9PSBpKCBkbmEgMSA+IG4gbnJ1dGVyICAgIG5cZW5vIHRzYWVsIHRhIHNhaCB0aSBkbmEgLHNhaCB0aSBydW9iaGdpZW4geXJldmUgbmFodCByZWdyYWwgIyAgICAgICAgICAgICAgOilpKGthZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBzdGkgaHRpdyB5cnRuZSBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},208:{x:"Sum nonnegative perfect squares.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No squares",`2
-1 2`,"0"],["A single zero",`1
0`,"0","zero"],["Repeated squares",`4
9 2 16 9`,"34"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"5"],["Zero and the largest square",`5
-1 0 1 999999 1000000`,"1000001"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"4000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"3000000","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"13","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","4 9 2 16 9","34","layout"],["One value on each line",`4
9
2
16
9`,"34","layout"],["The same numbers, written in unusual ways",`+4
009 +02 +16 009`,"34","odd"],["Text where a number should be",`4
9 2 16 hello`,0,"bad"],["Almost a number",`4
9 --4 16 9`,0,"bad"],["A number just below the limits",`4
-1000001 2 16 9`,0,"out"],["A number just above the limits",`4
9 2 16 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,201⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
9 2 16`,0,"miss"],["A number with 31 digits",`4
9 2 16 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 2 16 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,201⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4zMiwzOC4xLDY0MS4wWzoieXAiLF04NjAwMDYsNzEwMDYsMTEwNls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6KXYoZXJhdXFzX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBsYXRvdG5cblxuXHYgPT0gMiAqKiApdih0cnFzaS5odGFtIGRuYSAwID0+IHYgbnJ1dGVyICAgIG5cOil2KGVyYXVxc19zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwidG9vciBlbG9odyBzdGkgaHRpdyB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},209:{x:"Sum nonnegative palindromes.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Negative excluded",`2
12 -11`,"0"],["All palindromes",`3
101 44 6`,"151"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"15"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"30"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"339"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"13"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"7","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"19","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"8","zero"],["Everything on one line","3 101 44 6","151","layout"],["One value on each line",`3
101
44
6`,"151","layout"],["The same numbers, written in unusual ways",`+3
00101 +044 +6`,"151","odd"],["Text where a number should be",`3
101 44 ?`,0,"bad"],["Almost a number",`3
101 5a 6`,0,"bad"],["A number just below the limits",`3
-1000001 44 6`,0,"out"],["A number just above the limits",`3
101 44 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,202⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
101 44`,0,"miss"],["A number with 31 digits",`3
101 44 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
101 44 6`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,202⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTMsNzMuMiw4OTEuMFs6InlwIixdNTAxMDA2LDQxMDA2LDExMDZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgICAgICBuXDopdihlbW9yZG5pbGFwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBsYXRvdG5cblxuXF0xLTo6Wyl2KHJ0cyA9PSApdihydHMgZG5hIDAgPT4gdiBucnV0ZXIgICAgblw6KXYoZW1vcmRuaWxhcF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkZXNyZXZlciBmbGVzdGkgaHRpdyByZWJtdW4gaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},210:{x:"Sum entries with an even leading digit.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Positive and negative values occur together",`3
-21 11 49`,"28"],["Several digits",`4
123 135 555 -5`,"0"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-12"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"14"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"22"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"40"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"8","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-8","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","4 123 135 555 -5","0","layout"],["One value on each line",`4
123
135
555
-5`,"0","layout"],["The same numbers, written in unusual ways",`+4
00123 +0135 +555 -05`,"0","odd"],["Text where a number should be",`4
123 135 555 five`,0,"bad"],["Almost a number",`4
123 2.0 555 -5`,0,"bad"],["A number just below the limits",`4
-1000001 135 555 -5`,0,"out"],["A number just above the limits",`4
123 135 555 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,203⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
123 135 555`,0,"miss"],["A number with 31 digits",`4
123 135 555 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
123 135 555 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,203⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4zMyw5OC4yLDUyMi4wWzoieXAiLF02NzI0NDUsNjgzNDUsOTU0NVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgIG5cOiJcODY0MjAiXCBuaSBdMFspKXYoc2JhKHJ0cyBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGlnaWQgdHNyaWYgZWh0IHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},211:{x:"Find the arithmetic mean of prime entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One integer array A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mfrac></mrow></math>',real:1e-6,t:[["No prime appears in the input",`3
1 0 -2`,"NONE"],["2 is the smallest prime",`1
2`,"2"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"4.75"],["One positive entry",`1
1`,"NONE"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0`,"NONE"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"50.75"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"2.5"],["Decreasing",`4
9 8 7 6`,"7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-1000000 1000000`,"NONE"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"74.25"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"NONE","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3.5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"NONE","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"NONE","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"NONE","max"],["A single value",`1
-1000000`,"NONE","one"],["One negative value among positive ones",`4
4 9 -2 6`,"NONE","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"NONE","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"NONE","zero"],["Zeros and positive values",`4
0 3 0 5`,"4","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","6 4 3 2 3 11 9","4.75","layout"],["One value on each line",`6
4
3
2
3
11
9`,"4.75","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"4.75","odd"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,204⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,204⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC45NCw1LjQyLDcuOTFbOiJ5cCIsXTI0OTkwNywwOTkyNywyNTI5Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSB0bnVvYyAvIGxhdG90KHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNDEyLDQuMjIsNi4xWzoieXAiLF0xODY2MTU3LDMxODU4NywzOTcxN1s6InNwZXRzIiwiLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSB0bnVvYyAvIGxhdG90KHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},212:{x:"Find the arithmetic mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal array A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mfrac></mrow></math>',real:1e-6,t:[["No entry is strictly positive",`2
0 -3`,"NONE"],["One positive entry",`1
1.5`,"1.5"],["Positive and negative values occur together",`4
1 -5 4 16`,"7"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"NONE"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"7.5"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"NONE","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"3.75","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"NONE","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.015","min"],["A single value",`1
-10000`,"NONE","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"6.833333","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"NONE","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"NONE","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"4.5","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","4 1 -5 4 16","7","layout"],["One value on each line",`4
1
-5
4
16`,"7","layout"],["The same numbers, written in unusual ways",`+4
+1. -5. +4.0 16.`,"7","odd"],["Text where a number should be",`4
1 -5 4 x`,0,"bad"],["Almost a number",`4
1 2,5 4 16`,0,"bad"],["A number just below the limits",`4
-10000.01 -5 4 16`,0,"out"],["A number just above the limits",`4
1 -5 4 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,205⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 -5 4`,0,"miss"],["A number too large for a float",`4
1 -5 4 1e400`,0,"over"],["nan, which stands for “not a number”",`4
1 -5 4 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 -5 4 16`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,205⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4zMyw1NC4zLDQ0Mi4wWzoieXAiLF04MzYwMDYsMjUwMDYsNjIwNls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSB0bnVvYyAvIGxhdG90KHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgIG5cOjAgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRudW9jIGVodCBkbmEgbXVzIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},213:{x:"Find the arithmetic mean of values strictly above x. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal array A. Next line gives a decimal x.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
x = float(data[n + 1])
if not (1 <= n <= 10**5 and -10**4 <= x <= 10**4):
    raise ValueError("n or x is out of range")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mfrac></mrow></math>',real:1e-6,t:[["Equality with x does not qualify",`1
0
0`,"NONE","zero"],["Only one entry exceeds x",`2
1 2
1`,"2"],["Several entries exceed x",`3
2 3 -1
-1`,"2.5"],["One positive entry",`1
1
0`,"1"],["One negative entry",`1
-1
1`,"NONE"],["Two zero values",`2
0 0
0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0
-1`,"0.5"],["All entries are negative and even",`3
-4 -2 -6
-4`,"-2"],["All entries are copies of the same odd number",`3
5 5 5
5`,"NONE"],["Increasing from zero",`4
0 1 2 3
2`,"3"],["Decreasing",`4
9 8 7 6
8`,"9"],["A value repeats after a gap",`5
2 -3 2 0 5
3`,"5"],["Both value limits occur",`2
-10000 10000
0`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5
1`,"NONE"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3
-3`,"-1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5
-3`,"1.25","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000
10000`,"NONE","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000`,"NONE","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000
10000`,"NONE","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02
-10000`,"0","min"],["A single value",`1
-10000
-10000`,"NONE","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5
-2.5`,"6.833333","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5
-9.5`,"-2.833333","neg"],["Only zeros",`4
0 0 0 0
0`,"NONE","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5
0`,"NONE","zero"],["Zeros and positive values",`4
0 3.5 0 5.5
0`,"4.5","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"3.5","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"1","neg"],["Everything on one line","3 2 3 -1 -1","2.5","layout"],["One value on each line",`3
2
3
-1
-1`,"2.5","layout"],["The same numbers, written in unusual ways",`+3
+2. 3. -1.0
-1.`,"2.5","odd"],["Text where a number should be",`3
2 3 -1
two`,0,"bad"],["Almost a number",`3
2 4..5 -1
-1`,0,"bad"],["A number just below the limits",`3
-10000.01 3 -1
-1`,0,"out"],["A number just above the limits",`3
2 3 -1
10000.01`,0,"out"],["No numbers: the count is 0",`0
-1`,0,"out"],["A negative count",`-1
-1`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,206⟧
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 3
-1`,0,"miss"],["The last number is missing",`3
2 3 -1
`,0,"miss"],["A number too large for a float",`3
2 3 -1
1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 3 -1
nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 3 -1
-1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,206⟧
0.5`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC4yMyw3NS4yLDMyLjBbOiJ5cCIsXTk2MTAwNiw5NDAwNiw5ODk1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSJcRU5PTiJcIGVzbGUgMCA+IHRudW9jIGZpIHRudW9jIC8gbGF0b3QodG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cdiA9KyBsYXRvdCAgICAgICAgblw6eCA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgeCA9PCA0KiowMS0gZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpXTEgKyBuW2F0YWQodGFvbGYgPSB4blwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRudW9jIGVodCBkbmEgbXVzIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},214:{x:"Find the geometric mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal array A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mi>G</mi><mo>=</mo><mroot><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>·</mo><msub><mi>v</mi><mn>2</mn></msub><mi>⋯</mi><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mroot></mrow></math>',real:1e-6,t:[["There are no positive factors",`2
0 -3`,"NONE"],["A single positive entry remains",`1
1.5`,"1.5"],["The negative entry is excluded",`4
1 -5 4 16`,"4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"NONE"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1.817121"],["Decreasing",`4
9 8 7 6`,"7.415586"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2.714418"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"NONE","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"3.535534","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"NONE","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.014142","min"],["A single value",`1
-10000`,"NONE","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"6.525541","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"NONE","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"NONE","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"4.387482","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","4 1 -5 4 16","4","layout"],["One value on each line",`4
1
-5
4
16`,"4","layout"],["The same numbers, written in unusual ways",`+4
+1. -5. +4.0 16.`,"4","odd"],["Text where a number should be",`4
1 -5 4 hello`,0,"bad"],["Almost a number",`4
1 --1.5 4 16`,0,"bad"],["A number just below the limits",`4
-10000.01 -5 4 16`,0,"out"],["A number just above the limits",`4
1 -5 4 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,207⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 -5 4`,0,"miss"],["A number too large for a float",`4
1 -5 4 1e400`,0,"over"],["nan, which stands for “not a number”",`4
1 -5 4 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 -5 4 16`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,207⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNzMsNTkuMiwxNjIuMFs6InlwIixdNTg4OTk1LDMyOTk1LDUzMDZbOiJzcGV0cyIsIi5ub2lsbGltIGEgd29sZWIgc3lhdHMgc21odGlyYWdvbCBlaHQgZm8gbXVzIGVodCA7dGFvbGYgYSByb2YgZWdyYWwgb290IHJhZiAsMDAwLDAwMSByZXdvcCBlaHQgb3QgtIHiMDEgaGNhZXIgZGx1b2MgZmxlc3RpIHRjdWRvcnAgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpIlxFTk9OIlwgZXNsZSAwID4gdG51b2MgZmkgKXRudW9jIC8gbGF0b3QocHhlLmh0YW0odG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cc2dvbCBlaHQgZm8gbXVzIGVodCBzaSB0Y3Vkb3JwIGEgZm8gZ29sIGVodCAjICApdihnb2wuaHRhbSA9KyBsYXRvdCAgICAgICAgblw6MCA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImduaXlscGl0bHVtIGZvIGRhZXRzbmkgc21odGlyYWdvbCBkZEEiOiJ0IntbOiJ0c2lsIns="},215:{x:"Find the mean absolute difference over all pairs of distinct positions i < j.",in:"One decimal array A.",out:"Print the value.",lim:"2 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (2 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,m:'<math display="block"><mrow><mi>D</mi><mo>=</mo><mfrac><mrow><mrow><mo stretchy="false">|</mo><mrow><msub><mi>a</mi><mn>1</mn></msub><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub></mrow><mo stretchy="false">|</mo></mrow><mo>+</mo><mrow><mo stretchy="false">|</mo><mrow><msub><mi>a</mi><mn>1</mn></msub><mo>−</mo><msub><mi>a</mi><mn>3</mn></msub></mrow><mo stretchy="false">|</mo></mrow><mo>+</mo><mi>⋯</mi><mo>+</mo><mrow><mo stretchy="false">|</mo><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>−</mo><msub><mi>a</mi><mi>n</mi></msub></mrow><mo stretchy="false">|</mo></mrow></mrow><mfrac><mrow><mi>n</mi><mrow><mo stretchy="false">(</mo><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow><mo stretchy="false">)</mo></mrow></mrow><mn>2</mn></mfrac></mfrac></mrow></math>',real:1e-6,t:[["The same value occurs more than once",`2
1 1`,"0"],["Opposite signs",`2
-3 4`,"7"],["Uneven gaps",`3
1 2 5`,"2.666667"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1.333333"],["All entries are negative and even",`3
-4 -2 -6`,"2.666667"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1.666667"],["Decreasing",`4
9 8 7 6`,"1.666667"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3.6"],["Both value limits occur",`2
-10000 10000`,"20000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"2.208333"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"5.4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"12000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"6.333333","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"6.333333","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"2.833333","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.333333","zero"],["Everything on one line","3 1 2 5","2.666667","layout"],["One value on each line",`3
1
2
5`,"2.666667","layout"],["The same numbers, written in unusual ways",`+3
+1. 2. +5.0`,"2.666667","odd"],["Text where a number should be",`3
1 2 ?`,0,"bad"],["Almost a number",`3
1 3.5a 5`,0,"bad"],["A number just below the limits",`3
-10000.01 2 5`,0,"out"],["A number just above the limits",`3
1 2 10000.01`,0,"out"],["One number, but there must be more",`1
5`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,208⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2`,0,"miss"],["A number too large for a float",`3
1 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
1 2 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 5`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,208⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMS44NSw1Ny40LDEzMy4wWzoieXAiLF0wMTAwMDUsMDEwMDUsMDEwNVs6InNwZXRzIiwiLnNlY2FscCBhcnR4ZSAyL24gZXN1IHlhbSB0cm9zIHMnbm9odHlQIC5zcGV0cyBuIHNla2F0IHRpIHJldGZhIHNzYXAgZWh0IDtzbm9zaXJhcG1vYyBuIIKC4mdvbCBuIHR1b2JhIHNla2F0IGduaXRyb1MiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKSkyIC8gKTEgLSBuKCAqIG4oIC8gbGF0b3QodG5pcnBuXCkxICsgbiAtIGkgKiAyKCAqIF1pW2EgPSsgbGF0b3QgICAgblxpIC0gMSAtIG4gZm8gZW5vIHJlbGxhbXMgZWh0IGRuYSBzcmlhcCBpIGZvIGVubyByZWdyYWwgZWh0IHNpIF1pW2EgIyAgICAgICAgICAgOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXCkodHJvcy5hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMiggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRlZGRhIHNpIHlydG5lIGhjYWUgbmV0Zm8gd29oIHRudW9jIG5laHQgLHRyb1MiOiJ0InssfV1sbHVuLGxsdW4sNS41OFs6InlwIixdbGx1bixsbHVuLDkwMDQwMDFbOiJzcGV0cyIsIi53b2xzIG9vdCByYWYgc2kgaGNpaHcgLLWB4jAxID0gbiByb2Ygbm9pbGxpYiA1IDpzcmlhcCAyLykxIJKI4iBuKG4iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKTIgLyApMSAtIG4oICogbiggLyBsYXRvdCh0bmlycG5cKV1qW2EgLSBdaVthKHNiYSA9KyBsYXRvdCAgICAgICAgblw6KW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAyKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmlhcCB5cmV2ZSB5clQiOiJ0IntbOiJ0c2lsIns="},216:{x:"Count all even values, including zero.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"0"],["Only even values occur",`3
-2 0 4`,"3"],["Mixed parity",`5
9 8 7 6 4`,"3"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"2"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"2"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-1000000 1000000`,"2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"4"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"5","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"3","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3","neg"],["Only zeros",`4
0 0 0 0`,"4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"3","zero"],["Zeros and positive values",`4
0 3 0 5`,"2","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","5 9 8 7 6 4","3","layout"],["One value on each line",`5
9
8
7
6
4`,"3","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"3","odd"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,209⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,209⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS45MSw3Mi4xLDkxMS4wWzoieXAiLF02NzIwNTUsODcwNTUsOTA1NVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA9PSAyICUgdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},217:{x:"Count positive multiples of 7.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Opposite signs",`2
-7 7`,"1"],["Repeated multiple",`3
14 14 3`,"2"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","3 14 14 3","2","layout"],["One value on each line",`3
14
14
3`,"2","layout"],["The same numbers, written in unusual ways",`+3
0014 +014 +3`,"2","odd"],["Text where a number should be",`3
14 14 abc`,0,"bad"],["Almost a number",`3
14 12x 3`,0,"bad"],["A number just below the limits",`3
-1000001 14 3`,0,"out"],["A number just above the limits",`3
14 14 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,210⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
14 14`,0,"miss"],["A number with 31 digits",`3
14 14 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
14 14 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,210⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS42MSw0MS4xLDExMS4wWzoieXAiLF03NDI3MDUsNzc3MDUsNTkwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA9PSA3ICUgdiBkbmEgMCA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},218:{x:"Count nonnegative palindromes.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"1","zero"],["Negative excluded",`2
12 -11`,"0"],["All palindromes",`3
101 44 6`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"2"],["Negative, zero and positive entries",`3
1 -1 0`,"2"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"4"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"4"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"4"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"3","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"2","zero"],["Zeros and positive values",`4
0 3 0 5`,"4","zero"],["Everything on one line","3 101 44 6","3","layout"],["One value on each line",`3
101
44
6`,"3","layout"],["The same numbers, written in unusual ways",`+3
00101 +044 +6`,"3","odd"],["Text where a number should be",`3
101 44 x`,0,"bad"],["Almost a number",`3
101 3.5 6`,0,"bad"],["A number just below the limits",`3
-1000001 44 6`,0,"out"],["A number just above the limits",`3
101 44 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,211⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
101 44`,0,"miss"],["A number with 31 digits",`3
101 44 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
101 44 6`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,211⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS45Miw0MC4zLDQwMi4wWzoieXAiLF00MjEwMDYsNTIwMDYsMjEwNls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOil2KGVtb3JkbmlsYXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXG5cXTEtOjpbKXYocnRzID09ICl2KHJ0cyBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlbW9yZG5pbGFwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRlc3JldmVyIGZsZXN0aSBodGl3IHJlYm11biBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},219:{x:"Count entries equal to x.",in:"One integer array A. Next line gives an integer x.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
if not (1 <= n <= 10**5 and -10**6 <= x <= 10**6):
    raise ValueError("n or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matching entry",`1
1
0`,"0"],["The array contains a single entry",`1
2
2`,"1"],["Repeated",`3
0 -1 0
0`,"2"],["One negative entry",`1
-1
1`,"0"],["Two zero values",`2
0 0
0`,"2"],["Negative, zero and positive entries",`3
1 -1 0
-1`,"1"],["All entries are negative and even",`3
-4 -2 -6
-4`,"1"],["All entries are copies of the same odd number",`3
5 5 5
5`,"3"],["Increasing from zero",`4
0 1 2 3
2`,"1"],["Decreasing",`4
9 8 7 6
8`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5
3`,"0"],["Both value limits occur",`2
-1000000 1000000
0`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28
1`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3
-3`,"2","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
-3`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000`,"4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-1000000`,"3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000`,"3","max"],["A single value",`1
-1000000
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6
-2`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
-9`,"1","neg"],["Only zeros",`4
0 0 0 0
0`,"4","zero"],["Zeros and negative values",`4
0 -3 0 -4
0`,"2","zero"],["Zeros and positive values",`4
0 3 0 5
0`,"2","zero"],["A single zero",`1
0
0`,"1","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"2","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"0","neg"],["Everything on one line","3 0 -1 0 0","2","layout"],["One value on each line",`3
0
-1
0
0`,"2","layout"],["The same numbers, written in unusual ways",`+3
+0 -01 +0
-0`,"2","odd"],["Text where a number should be",`3
0 -1 0
two`,0,"bad"],["Almost a number",`3
0 1O 0
0`,0,"bad"],["A number just below the limits",`3
-1000001 -1 0
0`,0,"out"],["A number just above the limits",`3
0 -1 0
1000001`,0,"out"],["No numbers: the count is 0",`0
0`,0,"out"],["A negative count",`-1
0`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,212⟧
0`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
0 -1
0`,0,"miss"],["The last number is missing",`3
0 -1 0
`,0,"miss"],["A number with 31 digits",`3
0 -1 0
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
0 -1 0
0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,212⟧
1`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS42MSw2My4xLDQxMS4wWzoieXAiLF0wMTAwMDUsMDEwMDUsMDEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6eCA9PSB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHggcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID08IHggPTwgNioqMDEtIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0xICsgblthdGFkKHRuaSA9IHhuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},220:{x:"Count entries ending in the digit 5.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Negative ending",`1
-5`,"1"],["Mixed endings",`3
15 25 52`,"2"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["Different leading and trailing digits",`5
55 -105 111 22 151`,"2"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["Everything on one line","3 15 25 52","2","layout"],["One value on each line",`3
15
25
52`,"2","layout"],["The same numbers, written in unusual ways",`+3
0015 +025 +52`,"2","odd"],["Text where a number should be",`3
15 25 hello`,0,"bad"],["Almost a number",`3
15 --4 52`,0,"bad"],["A number just below the limits",`3
-1000001 25 52`,0,"out"],["A number just above the limits",`3
15 25 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,213⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
15 25`,0,"miss"],["A number with 31 digits",`3
15 25 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
15 25 52`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,213⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS45MSwxNi4xLDY0MS4wWzoieXAiLF0xMTEwMTUsMTEwMTUsOTkwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6NSA9PSAwMSAlICl2KHNiYSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},221:{x:"Compare the number of even entries with the number of odd entries.",in:"One integer array A.",out:"Print −1 if evens outnumber odds, 0 for a tie, or 1 if odds outnumber evens.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Even values outnumber odd values",`1
0`,"-1","zero"],["Equal counts",`2
1 2`,"0"],["Odd values outnumber even values",`3
1 3 4`,"1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"-1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"-1"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-1"],["Both value limits occur",`2
-1000000 1000000`,"-1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"-1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"-1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1","max"],["A single value",`1
-1000000`,"-1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-1","neg"],["Only zeros",`4
0 0 0 0`,"-1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-1","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","3 1 3 4","1","layout"],["One value on each line",`3
1
3
4`,"1","layout"],["The same numbers, written in unusual ways",`+3
001 +03 +4`,"1","odd"],["Text where a number should be",`3
1 3 ?`,0,"bad"],["Almost a number",`3
1 5a 4`,0,"bad"],["A number just below the limits",`3
-1000001 3 4`,0,"out"],["A number just above the limits",`3
1 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,214⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 3`,0,"miss"],["A number with 31 digits",`3
1 3 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 3 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,214⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODEsMzMuMSwxMjEuMFs6InlwIixdODIxMDU1LDk0MDU1LDM5NDVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpMCBlc2xlIHNuZXZlID4gc2RkbyBmaSAxIGVzbGUgc2RkbyA+IHNuZXZlIGZpIDEtKHRuaXJwblxzbmV2ZSAtIG4gPSBzZGRvblwxID0rIHNuZXZlICAgICAgICBuXDowID09IDIgJSB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBzbmV2ZW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkZG8gZXJhIHRzZXIgZWh0IDtzbmV2ZSBlaHQgdG51b0MiOiJ0IntbOiJ0c2lsIns="},222:{x:"Count strict local maxima and minima.",in:"One decimal array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["The array contains a single entry",`1
1`,"0"],["Plateau",`3
2 2 2`,"0"],["Peaks and dips",`5
0 -1 3 1 0`,"4"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"3"],["All entries are negative and even",`3
-4 -2 -6`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"2"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"2"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"5","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"6","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"5","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"4","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"4","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"4","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"4","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 0 -1 3 1 0","4","layout"],["One value on each line",`5
0
-1
3
1
0`,"4","layout"],["The same numbers, written in unusual ways",`+5
+0. -1. +3.0 1. +0.`,"4","odd"],["Text where a number should be",`5
0 -1 3 1 ten`,0,"bad"],["Almost a number",`5
0 -1 0.5. 1 0`,0,"bad"],["A number just below the limits",`5
-10000.01 -1 3 1 0`,0,"out"],["A number just above the limits",`5
0 -1 3 1 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,215⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
0 -1 3 1`,0,"miss"],["A number too large for a float",`5
0 -1 3 1 1e400`,0,"over"],["nan, which stands for “not a number”",`5
0 -1 3 1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
0 -1 3 1 0`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,215⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC42NSwyMy41LDE5My4wWzoieXAiLF02MzQzMzYsNTYzMzYsNjMzNls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpKWkoeWVsbGF2X3NpIHJvIClpKGthZXBfc2kgZmkgKW4oZWduYXIgbmkgaSByb2YgMShtdXModG5pcnBuXG5cblwpXWlbYSA+IF0xICsgaVthIHJvIDEgLSBuID09IGkoIGRuYSApXWlbYSA+IF0xIC0gaVthIHJvIDAgPT0gaSggZG5hIDEgPiBuIG5ydXRlciAgICBuXGVubyB0c2FlbCB0YSBzYWggdGkgZG5hICxzYWggdGkgcnVvYmhnaWVuIHlyZXZlIG5haHQgcmVsbGFtcyAjICAgICAgICAgICAgOilpKHllbGxhdl9zaSBmZWRuXG5cblwpXWlbYSA8IF0xICsgaVthIHJvIDEgLSBuID09IGkoIGRuYSApXWlbYSA8IF0xIC0gaVthIHJvIDAgPT0gaSggZG5hIDEgPiBuIG5ydXRlciAgICBuXGVubyB0c2FlbCB0YSBzYWggdGkgZG5hICxzYWggdGkgcnVvYmhnaWVuIHlyZXZlIG5haHQgcmVncmFsICMgICAgICAgICAgICAgIDopaShrYWVwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gc3RpIGh0aXcgeXJ0bmUgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},223:{x:"Count prime entries.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"0"],["2 is the smallest prime",`1
2`,"1"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"4"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"4"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"4"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"2","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 4 3 2 3 11 9","4","layout"],["One value on each line",`6
4
3
2
3
11
9`,"4","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"4","odd"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,216⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,216⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNy44NCw4LjEyLDkxWzoieXAiLF0xNDE2MDcsNTc1MjcsMjEyOVs6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLraB4jAxID0gViByb2Ygbm9pbGxpbSAxLjIgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTQyMiwyLjAyLDM1LjFbOiJ5cCIsXTYzOTY5NTcsNDM2MzQ3LDIwODM2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},224:{x:"Count perfect numbers.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No perfect number",`3
0 1 -6`,"0"],["Exactly one entry qualifies",`1
6`,"1"],["Repeated matches",`4
28 6 5 28`,"3"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"4"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 28 6 5 28","3","layout"],["One value on each line",`4
28
6
5
28`,"3","layout"],["The same numbers, written in unusual ways",`+4
0028 +06 +5 0028`,"3","odd"],["Text where a number should be",`4
28 6 5 x`,0,"bad"],["Almost a number",`4
28 3.5 5 28`,0,"bad"],["A number just below the limits",`4
-1000001 6 5 28`,0,"out"],["A number just above the limits",`4
28 6 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,217⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
28 6 5`,0,"miss"],["A number with 31 digits",`4
28 6 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
28 6 5 28`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,217⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNC45MSwzOS4xLDM0MS4wWzoieXAiLF0xMTAwMDYsMTEwMDYsMTEwNls6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDYwMiwzLjkxWzoieXAiLF1sbHVuLDgzODc5NzYsNDQyODc2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},225:{x:"Count entries equal to the maximum.",in:"One decimal array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"1","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"2"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"2"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"2"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"4","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"3","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"3","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"1","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"1","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"1","neg"],["Only zeros",`4
0 0 0 0`,"4","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"2","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"1","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"2","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,218⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,218⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC41MywyNi4yLDQyLjBbOiJ5cCIsXTAxMDAwNiwwMTAwNiwwMTA2Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubXVtaXhhbSB3ZW4gaGNhZSB0YSBuaWFnYSBzdHJhdHMgdG51b2MgZWh0IDpoZ3VvbmUgc2kgc3NhcCBlbk8gLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6dHNlYiA9PSB2IGZpbGUgICAgblwxICx2ID0gdG51b2MgLHRzZWIgICAgICAgIG5cbmlhZ2EgZ25pdG51b2MgdHJhdHMgOm11bWl4YW0gd2VuIGEgIyAgICAgICAgICAgICA6dHNlYiA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCAsXTBbYSA9IHRudW9jICx0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjcmFlcyB1b3kgZWxpaHcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},226:{x:"Count adjacent pairs where both are even.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["One value",`1
2`,"0"],["Separated",`3
2 3 4`,"0"],["Overlapping pairs",`3
0 2 4`,"2"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"3"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"3","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"2","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"4","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"3","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 3 4","0","layout"],["One value on each line",`3
2
3
4`,"0","layout"],["The same numbers, written in unusual ways",`+3
002 +03 +4`,"0","odd"],["Text where a number should be",`3
2 3 hello`,0,"bad"],["Almost a number",`3
2 --4 4`,0,"bad"],["A number just below the limits",`3
-1000001 3 4`,0,"out"],["A number just above the limits",`3
2 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,219⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 3`,0,"miss"],["A number with 31 digits",`3
2 3 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 3 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,219⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNDIsMjguMSwzNjEuMFs6InlwIixdNjgwNTI1LDc3NDI1LDg3MjVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOjAgPT0gMiAlIF0xICsgaVthIGRuYSAwID09IDIgJSBdaVthIGZpICAgIG5cOikxIC0gbihlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gZm8gcmlhcCBoY2FlIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},227:{x:"Count adjacent pairs where their signs are opposite.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["One entry with no neighbors",`1
-1`,"0"],["Zero separator",`3
-1 0 1`,"0"],["Alternating",`3
-2 3 -1`,"2"],["One positive entry",`1
1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"4","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 -1 0 1","0","layout"],["One value on each line",`3
-1
0
1`,"0","layout"],["The same numbers, written in unusual ways",`+3
-01 -0 +1`,"0","odd"],["Text where a number should be",`3
-1 0 ?`,0,"bad"],["Almost a number",`3
-1 5a 1`,0,"bad"],["A number just below the limits",`3
-1000001 0 1`,0,"out"],["A number just above the limits",`3
-1 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,220⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-1 0`,0,"miss"],["A number with 31 digits",`3
-1 0 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 0 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,220⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS41Miw4OS4xLDE4MS4wWzoieXAiLF05NDk5NDUsNjg5NDUsNTI1NVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmV0aXNvcHBvIGVyYSBzbmdpcyByaWVodCBuZWh3IHlsdGNheGUgZXZpdGFnZW4gc2kgc3JlYm11biBvd3QgZm8gdGN1ZG9ycCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA8IF0xICsgaVthICogXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIGZvIHJpYXAgaGNhZSB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},228:{x:"Count adjacent pairs where they have the same nonzero sign and the second has greater absolute value.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["One entry with no neighbors",`1
2`,"0"],["Equal magnitudes",`3
2 2 0`,"0"],["Both signs",`4
-2 -3 1 4`,"2"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"4"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"2","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 -2 -3 1 4","2","layout"],["One value on each line",`4
-2
-3
1
4`,"2","layout"],["The same numbers, written in unusual ways",`+4
-02 -03 +1 004`,"2","odd"],["Text where a number should be",`4
-2 -3 1 five`,0,"bad"],["Almost a number",`4
-2 2.0 1 4`,0,"bad"],["A number just below the limits",`4
-1000001 -3 1 4`,0,"out"],["A number just above the limits",`4
-2 -3 1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,221⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-2 -3 1`,0,"miss"],["A number with 31 digits",`4
-2 -3 1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 -3 1 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,221⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC40MywzMS4zLDk0Mi4wWzoieXAiLF01NTA1MjUsMTM1MjUsMDcyNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KV1pW2Eoc2JhID4gKV0xICsgaVthKHNiYSBkbmEgMCA+IF0xICsgaVthICogXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIGZvIHJpYXAgaGNhZSB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},229:{x:"How many different values occur?",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"1","zero"],["All positions hold the same value",`3
3 3 3`,"1"],["Several distinct values share a count",`5
5 1 1 5 2`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"3"],["All entries are negative and even",`3
-4 -2 -6`,"3"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"4"],["Both value limits occur",`2
-1000000 1000000`,"2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"5"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"2","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"4","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3","zero"],["Everything on one line","5 5 1 1 5 2","3","layout"],["One value on each line",`5
5
1
1
5
2`,"3","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"3","odd"],["Text where a number should be",`5
5 1 1 5 abc`,0,"bad"],["Almost a number",`5
5 1 12x 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,222⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,222⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy42MSw1MzkuMCwyNzcwLjBbOiJ5cCIsXTcwMDAwNCw3MDAwNCw3MDA0Wzoic3BldHMiLCIuc2V1bGF2IHRuZXJlZmZpZCBuIHRzb20gdGEgc2Rsb2ggdEkgLmVnYXJldmEgbm8gcGV0cyBlbm8gc2VrYXQgdGVzIGEgcm8geXJhbm9pdGNpZCBhIG5pIHB1IGV1bGF2IGEgZ25pa29vbCA7c2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpKWEodGVzKG5lbCh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzdGFlcGVyIGVodCBwb3JkIHRlcyBhIHRlTCI6InQie1s6InRzaWwiew=="},230:{x:"Report each distinct value and its frequency.",in:"One integer array A.",out:"Print one value and count per line in first-appearance order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0 1","zero"],["All positions hold the same value",`3
3 3 3`,"3 3"],["Several distinct values share a count",`5
5 1 1 5 2`,`5 2
1 2
2 1`],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"-1 1"],["Two zero values",`2
0 0`,"0 2"],["Negative, zero and positive entries",`3
1 -1 0`,`1 1
-1 1
0 1`],["All entries are negative and even",`3
-4 -2 -6`,`-4 1
-2 1
-6 1`],["All entries are copies of the same odd number",`3
5 5 5`,"5 3"],["Increasing from zero",`4
0 1 2 3`,`0 1
1 1
2 1
3 1`],["Decreasing",`4
9 8 7 6`,`9 1
8 1
7 1
6 1`],["A value repeats after a gap",`5
2 -3 2 0 5`,`2 2
-3 1
0 1
5 1`],["Both value limits occur",`2
-1000000 1000000`,`-1000000 1
1000000 1`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 1
2 1
4 1
6 1
28 1`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-7 1
-3 2
-12 1
-1 1`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`5 1
-5 2
0 1
-2 1
2 1`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1000000 3
-1000000 2`,"max"],["A single value",`1
-1000000`,"-1000000 1","one"],["One negative value among positive ones",`4
4 9 -2 6`,`4 1
9 1
-2 1
6 1`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-4 1
-9 1
2 1
-6 1`,"neg"],["Only zeros",`4
0 0 0 0`,"0 4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0 2
-3 1
-4 1`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0 2
3 1
5 1`,"zero"],["Everything on one line","5 5 1 1 5 2",`5 2
1 2
2 1`,"layout"],["One value on each line",`5
5
1
1
5
2`,`5 2
1 2
2 1`,"layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,`5 2
1 2
2 1`,"odd"],["Text where a number should be",`5
5 1 1 5 x`,0,"bad"],["Almost a number",`5
5 1 3.5 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,223⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,223⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMy43LDU0NS4wLDY1NTAuMFs6InlwIixdNTQ5OTYsNzAwNyw5MDdbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXNlbWl0ICx2KHRuaXJwICAgIG5cOikoc21ldGkuc3RudW9jIG5pIHNlbWl0ICx2IHJvZm5cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},231:{x:"Which values occur exactly once?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0","zero"],["All positions hold the same value",`3
3 3 3`,"EMPTY"],["Several distinct values share a count",`5
5 1 1 5 2`,"2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -12 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["Everything on one line","5 5 1 1 5 2","2","layout"],["One value on each line",`5
5
1
1
5
2`,"2","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"2","odd"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,224⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,224⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTkuOCw2NTYuMCw2NzYwLjBbOiJ5cCIsXTg5NjkzMSwwMTA0MSwwMTQxWzoic3BldHMiLCIuc2V1bGF2IHRuZXJlZmZpZCBuIHRzb20gdGEgc2Rsb2ggdEkgLmVnYXJldmEgbm8gcGV0cyBlbm8gc2VrYXQgdGVzIGEgcm8geXJhbm9pdGNpZCBhIG5pIHB1IGV1bGF2IGEgZ25pa29vbCA7c2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXTEgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2WyA9IGRudW9mblwxICsgKTAgLHYodGVnLnN0bnVvYyA9IF12W3N0bnVvYyAgICBuXDphIG5pIHYgcm9mblxkZWRkYSBlcmV3IHllaHQgcmVkcm8gZWh0IG5pIHN5ZWsgc3RpIHNwZWVrIHlyYW5vaXRjaWQgYSAjICAgICAgICAgICAgICAgICAgfXsgPSBzdG51b2NuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJhbm9pdGNpZCBhIGh0aXcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},232:{x:"Which values occur at least twice?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"EMPTY","zero"],["All positions hold the same value",`3
3 3 3`,"3"],["Several distinct values share a count",`5
5 1 1 5 2`,"5 1"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"EMPTY"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"EMPTY","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"EMPTY","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","5 5 1 1 5 2","5 1","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"5 1","odd"],["Text where a number should be",`5
5 1 1 5 hello`,0,"bad"],["Almost a number",`5
5 1 --4 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,225⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,225⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi41NCw4Ni4yLDQyMi4wWzoieXAiLF05NTk5OTUsMDEwMDYsMTEwNls6InNwZXRzIiwiLnNldWxhdiB0bmVyZWZmaWQgbiB0c29tIHRhIHNkbG9oIHRJIC5lZ2FyZXZhIG5vIHBldHMgZW5vIHNla2F0IHRlcyBhIHJvIHlyYW5vaXRjaWQgYSBuaSBwdSBldWxhdiBhIGduaWtvb2wgO3NlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0yID0+IF12W3N0bnVvYyBmaSBzdG51b2MgbmkgdiByb2YgdlsgPSBkbnVvZm5cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},233:{x:"Report each distinct value and its frequency.",in:"One integer array A.",out:"Print one value and count per line in first-appearance order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0 1","zero"],["All positions hold the same value",`3
3 3 3`,"3 3"],["Several distinct values share a count",`5
5 1 1 5 2`,`5 2
1 2
2 1`],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"-1 1"],["Two zero values",`2
0 0`,"0 2"],["Negative, zero and positive entries",`3
1 -1 0`,`1 1
-1 1
0 1`],["All entries are negative and even",`3
-4 -2 -6`,`-4 1
-2 1
-6 1`],["All entries are copies of the same odd number",`3
5 5 5`,"5 3"],["Increasing from zero",`4
0 1 2 3`,`0 1
1 1
2 1
3 1`],["Decreasing",`4
9 8 7 6`,`9 1
8 1
7 1
6 1`],["A value repeats after a gap",`5
2 -3 2 0 5`,`2 2
-3 1
0 1
5 1`],["Both value limits occur",`2
-1000000 1000000`,`-1000000 1
1000000 1`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 1
2 1
4 1
6 1
28 1`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-7 1
-3 2
-12 1
-1 1`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`5 1
-5 2
0 1
-2 1
2 1`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1000000 3
-1000000 2`,"max"],["A single value",`1
-1000000`,"-1000000 1","one"],["One negative value among positive ones",`4
4 9 -2 6`,`4 1
9 1
-2 1
6 1`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-4 1
-9 1
2 1
-6 1`,"neg"],["Only zeros",`4
0 0 0 0`,"0 4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0 2
-3 1
-4 1`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0 2
3 1
5 1`,"zero"],["Everything on one line","5 5 1 1 5 2",`5 2
1 2
2 1`,"layout"],["One value on each line",`5
5
1
1
5
2`,`5 2
1 2
2 1`,"layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,`5 2
1 2
2 1`,"odd"],["Text where a number should be",`5
5 1 1 5 ?`,0,"bad"],["Almost a number",`5
5 1 5a 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,226⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,226⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dODEuNywxNzUuMCw2NTAuMFs6InlwIixdNTU5OTYsNzAwNyw5MDdbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXNlbWl0ICx2KHRuaXJwICAgIG5cOikoc21ldGkuc3RudW9jIG5pIHNlbWl0ICx2IHJvZm5cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},234:{x:"How many distinct values occur in exactly one array?",in:"Two integer arrays A, B, each with its own length.",out:"Print the count.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 10**5 and 1 <= m <= 10**5 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Identical",`1
1
1
1`,"0"],["Overlap",`3
1 1 2
2
2 3`,"2"],["Disjoint",`2
0 5
2
-1 4`,"4"],["Equal zeros",`1
0
1
0`,"0"],["Disjoint singletons",`1
0
1
1`,"2"],["Longer first array",`2
1 2
1
1`,"1"],["Repeated second value",`1
1
2
1 1`,"0"],["Interior match",`1
1
3
0 1 2`,"2"],["Different signs",`2
-2 -1
2
0 1`,"4"],["Repeated overlaps",`2
2 2
3
2 2 2`,"0"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"0"],["Interleaved values",`2
1 5
2
2 4`,"4"],["Identical arrays",`2
-1 3
2
-1 3`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"0","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"0","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"0","zero"],["A single zero",`1
0
2
0 0`,"0","zero"],["Everything on one line","3 1 1 2 2 2 3","2","layout"],["One value on each line",`3
1
1
2
2
2
3`,"2","layout"],["The same numbers, written in unusual ways",`+3
001 +01 +2
002
+02 +3`,"2","odd"],["Text where a number should be",`3
1 1 2
2
2 five`,0,"bad"],["Almost a number",`3
1 1 2.0
2
2 3`,0,"bad"],["A number just below the limits",`3
-1000001 1 2
2
2 3`,0,"out"],["A number just above the limits",`3
1 1 2
2
2 1000001`,0,"out"],["No numbers: the count is 0",`0
2
2 3`,0,"out"],["A negative count",`-1
2
2 3`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,227⟧
2
2 3`,0,"out"],["The second array is empty",`3
1 1 2
0`,0,"out"],["The second count is negative",`3
1 1 2
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 1 2
2
2`,0,"miss"],["The second array is missing",`3
1 1 2`,0,"miss"],["A number with 31 digits",`3
1 1 2
2
2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1 2
2
2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,227⟧
{n}
⟦i,{n},-1000000,1000000,1227⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS44NSwxMC40LDUyMi4wWzoieXAiLF05MDAwMDgsOTAwMDgsOTAwOFs6InNwZXRzIiwiLmVjbm8gcHUgZGVrb29sIHNpIGV1bGF2IGhjYWUgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIG0gKyBuIHNla2F0IHN0ZXMgZWh0IGduaWRsaXVCIC5zeWFycmEgZWh0IGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cc3RlcyBlaHQgZm8gZW5vIHlsbm8gbmkgZXJhIHRhaHQgc2V1bGF2IGVodCBzcGVlayBeICMgICAgKSkpYih0ZXMgXiApYSh0ZXMobmVsKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYiArIGEoeGFtIHJvIDYqKjAxLSA8ICliICsgYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID09ICliKG5lbCBkbmEgNSoqMDEgPTwgbSA9PCAxIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzdGVzIG93dCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},235:{x:"List distinct values appearing in exactly one array.",in:"Two integer arrays A, B, each with its own length.",out:"Print in ascending order, or `EMPTY`.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 10**5 and 1 <= m <= 10**5 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Identical",`1
1
1
1`,"EMPTY"],["Overlap",`3
1 1 2
2
2 3`,"1 3"],["Disjoint",`2
0 5
2
-1 4`,"-1 0 4 5"],["Equal zeros",`1
0
1
0`,"EMPTY"],["Disjoint singletons",`1
0
1
1`,"0 1"],["Longer first array",`2
1 2
1
1`,"2"],["Repeated second value",`1
1
2
1 1`,"EMPTY"],["Interior match",`1
1
3
0 1 2`,"0 2"],["Different signs",`2
-2 -1
2
0 1`,"-2 -1 0 1"],["Repeated overlaps",`2
2 2
3
2 2 2`,"EMPTY"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"EMPTY"],["Interleaved values",`2
1 5
2
2 4`,"1 2 4 5"],["Identical arrays",`2
-1 3
2
-1 3`,"EMPTY"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"EMPTY","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"EMPTY","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"EMPTY","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"EMPTY","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"EMPTY","zero"],["A single zero",`1
0
2
0 0`,"EMPTY","zero"],["Everything on one line","3 1 1 2 2 2 3","1 3","layout"],["One value on each line",`3
1
1
2
2
2
3`,"1 3","layout"],["The same numbers, written in unusual ways",`+3
001 +01 +2
002
+02 +3`,"1 3","odd"],["Text where a number should be",`3
1 1 2
2
2 abc`,0,"bad"],["Almost a number",`3
1 1 12x
2
2 3`,0,"bad"],["A number just below the limits",`3
-1000001 1 2
2
2 3`,0,"out"],["A number just above the limits",`3
1 1 2
2
2 1000001`,0,"out"],["No numbers: the count is 0",`0
2
2 3`,0,"out"],["A negative count",`-1
2
2 3`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,228⟧
2
2 3`,0,"out"],["The second array is empty",`3
1 1 2
0`,0,"out"],["The second count is negative",`3
1 1 2
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 1 2
2
2`,0,"miss"],["The second array is missing",`3
1 1 2`,0,"miss"],["A number with 31 digits",`3
1 1 2
2
2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1 2
2
2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,228⟧
{n}
⟦i,{n},-1000000,1000000,1228⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMjMuOCw4OTUuMCwxMzQwLjBbOiJ5cCIsXTI4NjkxMSwwMDAyMSwwMTIxWzoic3BldHMiLCIuZW1pdCB0c29tIGVodCBzZWthdCB0bHVzZXIgZWh0IGduaXRyb1MgLmVjbm8gcHUgZGVrb29sIHNpIGV1bGF2IGhjYWUgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIG0gKyBuIHNla2F0IHN0ZXMgZWh0IGduaWRsaXVCIC5zeWFycmEgZWh0IGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIikpbSArIG4oZ29sICltICsgbigoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cc3RlcyBlaHQgZm8gZW5vIHlsbm8gbmkgZXJhIHRhaHQgc2V1bGF2IGVodCBzcGVlayBeICMgICApKWIodGVzIF4gKWEodGVzKGRldHJvcyA9IGRudW9mblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYiArIGEoeGFtIHJvIDYqKjAxLSA8ICliICsgYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID09ICliKG5lbCBkbmEgNSoqMDEgPTwgbSA9PCAxIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0cm9zIG5laHQgLHN0ZXMgb3d0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},236:{x:"Count occurrences of A as a contiguous block in B, including overlaps.",in:"Two integer arrays A, B, each with its own length.",out:"Print the count.",lim:"1 ≤ n, m ≤ 1000, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 1000 and 1 <= m <= 1000 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The pattern cannot fit",`2
2 1
1
2`,"0"],["The pattern fills the whole array",`2
1 2
2
1 2`,"1"],["The two occurrences share a position",`2
1 1
3
1 1 1`,"2"],["Equal zeros",`1
0
1
0`,"1"],["Disjoint singletons",`1
0
1
1`,"0"],["Longer first array",`2
1 2
1
1`,"0"],["Repeated second value",`1
1
2
1 1`,"2"],["Interior match",`1
1
3
0 1 2`,"1"],["Different signs",`2
-2 -1
2
0 1`,"0"],["Repeated overlaps",`2
2 2
3
2 2 2`,"2"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"0"],["Interleaved values",`2
1 5
2
2 4`,"0"],["Identical arrays",`2
-1 3
2
-1 3`,"1"],["Matches share one endpoint",`3
1 2 1
5
1 2 1 2 1`,"2"],["Adjacent nonoverlapping matches",`2
1 2
4
1 2 1 2`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"2","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"2","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"1","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"2","one"],["Every place matches",`3
4 4 4
8
4 4 4 4 4 4 4 4`,"6","max"],["Long partial matches",`4
1 1 1 2
9
1 1 1 1 1 2 1 1 1`,"1","max"],["Negative values",`2
-1 -2
5
-1 -1 -2 -1 -2`,"2","neg"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"0","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"2","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"0","zero"],["A single zero",`1
0
2
0 0`,"2","zero"],["Everything on one line","2 1 1 3 1 1 1","2","layout"],["One value on each line",`2
1
1
3
1
1
1`,"2","layout"],["The same numbers, written in unusual ways",`+2
001 +01
+3
001 +01 +1`,"2","odd"],["Text where a number should be",`2
1 1
3
1 1 x`,0,"bad"],["Almost a number",`2
1 1
3.5
1 1 1`,0,"bad"],["A number just below the limits",`2
-1000001 1
3
1 1 1`,0,"out"],["A number just above the limits",`2
1 1
3
1 1 1000001`,0,"out"],["No numbers: the count is 0",`0
3
1 1 1`,0,"out"],["A negative count",`-1
3
1 1 1`,0,"out"],["One number more than the limits allow",`1001
⟦i,1001,0,9,229⟧
3
1 1 1`,0,"out"],["The second array is empty",`2
1 1
0`,0,"out"],["The second count is negative",`2
1 1
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 1
3
1 1`,0,"miss"],["The second array is missing",`2
1 1`,0,"miss"],["A number with 31 digits",`2
1 1
3
1 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1
3
1 1 1`,0,"over"]],big:{tpl:`{h}
⟦i,{h},1,1,1⟧
{n}
⟦i,{n},1,1,1⟧`,n:1e3},s:"fV0wMDAxLDAwMSwwMVs6Im4iLDE6ImZlciIsXX1dNDYzLjAsMzYzMC4wLDU1MDAuMFs6InlwIixdMjEwMzEsMjEzMSwyNDFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggZWxiYXQgZWhUIC5sbGEgbmkgc2VtaXQgbSArIG4gbGxhZiB5bG5vIG5hYyB0aSBvcyAsZGFlciB5cnRuZSBoY2FlIHJvZiAxIHRzb20gdGEgeWIgc3dvcmcgayAuQiBuaSBrY2FiIHNlb2cgcmV2ZW4gdGkgb3MgLHNlaGN0YW0gbGxpdHMgdGFodCBBIGZvIHRyYXRzIHJldHJvaHMgYSBvdCBrY2FiIHNsbGFmIHRpIGhjdGFtc2ltIGEgcmV0ZkEiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5ccGFscmV2byB5YW0gc2VoY3RhbSA6bm8gb2cgIyAgICAgIF0xIC0ga1trY2FiID0gayAgICAgICAgblwxID0rIHRudW9jICAgICAgICBuXDpuID09IGsgZmkgICAgblwxID0rIGsgICAgICAgIG5cOl1rW2EgPT0gdiBmaSAgICBuXF0xIC0ga1trY2FiID0gayAgICAgICAgblw6XWtbYSA9ISB2IGRuYSAwID4gayBlbGlodyAgICBuXDpiIG5pIHYgcm9mblxyYWYgb3MgaGN0YW0gQSBmbyBzZWlydG5lIHluYW0gd29oICMgICAgICAgICAgICAgICAgICAgICAgICAwID0ga25cMCA9IHRudW9jblxuXGsgPSBdaVtrY2FiICAgIG5cMSA9KyBrICAgICAgICBuXDpda1thID09IF1pW2EgZmkgICAgblxdMSAtIGtba2NhYiA9IGsgICAgICAgIG5cOl1rW2EgPSEgXWlbYSBkbmEgMCA+IGsgZWxpaHcgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSBrblxdaVthIHRhIHNkbmUgb3NsYSB0cmF0cyBzJ0EgZm8gaGN1bSB3b2ggOl1pW2tjYWIgIyAgICAgICAgICAgICAgIG4gKiBdMFsgPSBrY2FiblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYiArIGEoeGFtIHJvIDYqKjAxLSA8ICliICsgYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID09ICliKG5lbCBkbmEgMDAwMSA9PCBtID08IDEgZG5hIDAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHRhclCTgOJzaXJyb02TgOJodHVuSyI6InQieyx9XTk0LjAsMTEyMC4wLDgzMDAuMFs6InlwIixdNDE1NjUyLDQ2MTMsNDAxWzoic3BldHMiLCIuc2VpcnRuZSBuIHNlaXBvYyBlY2lscyBoY2FFIC5zcGV0cyBuIG90IHB1IHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgMSArIG4gkojiIG0gZXJhIGVyZWhUIC5CIGRuYSBBIGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW0gt8IgbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDphID09IF1uICsgaTppW2IgZmkgICAgblxCIG5haHQgcmVnbm9sIHNpIEEgZmkgeXJ0IG90IGduaWh0b24gIyAgIDopMSArIG4gLSBtKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+ICliICsgYSh4YW0gcm8gNioqMDEtIDwgKWIgKyBhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPT0gKWIobmVsIGRuYSAwMDAxID08IG0gPTwgMSBkbmEgMDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCB5cmV2ZSB0YSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},237:{x:"Which values share the highest frequency?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0","zero"],["All positions hold the same value",`3
3 3 3`,"3"],["Several distinct values share a count",`5
5 1 1 5 2`,"5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","5 5 1 1 5 2","5 1","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"5 1","odd"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,230⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,230⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMDQsODkuMiw4MjMuMFs6InlwIixdMjMxNTk2LDg3OTk2LDAxMDhbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV1wb3QgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2WyoodG5pcnBuXCkpKHNldWxhdi5zdG51b2MoeGFtID0gcG90blwxICsgKTAgLHYodGVnLnN0bnVvYyA9IF12W3N0bnVvYyAgICBuXDphIG5pIHYgcm9mblxkZWRkYSBlcmV3IHllaHQgcmVkcm8gZWh0IG5pIHN5ZWsgc3RpIHNwZWVrIHlyYW5vaXRjaWQgYSAjICAgICAgICAgICAgICAgICAgfXsgPSBzdG51b2NuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJhbm9pdGNpZCBhIGh0aXcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},238:{x:"Which values share the highest frequency?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0","zero"],["All positions hold the same value",`3
3 3 3`,"3"],["Several distinct values share a count",`5
5 1 1 5 2`,"5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","5 5 1 1 5 2","5 1","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"5 1","odd"],["Text where a number should be",`5
5 1 1 5 hello`,0,"bad"],["Almost a number",`5
5 1 --4 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,231⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,231⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4yNCw3OC4yLDkxMy4wWzoieXAiLF03NjA1OTYsMjg5OTYsMDEwOFs6InNwZXRzIiwiLnNldWxhdiB0bmVyZWZmaWQgbiB0c29tIHRhIHNkbG9oIHRJIC5lZ2FyZXZhIG5vIHBldHMgZW5vIHNla2F0IHRlcyBhIHJvIHlyYW5vaXRjaWQgYSBuaSBwdSBldWxhdiBhIGduaWtvb2wgO3NlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpXXBvdCA9PSBddltzdG51b2MgZmkgc3RudW9jIG5pIHYgcm9mIHZbKih0bmlycG5cKSkoc2V1bGF2LnN0bnVvYyh4YW0gPSBwb3RuXDEgKyApMCAsdih0ZWcuc3RudW9jID0gXXZbc3RudW9jICAgIG5cOmEgbmkgdiByb2ZuXGRlZGRhIGVyZXcgeWVodCByZWRybyBlaHQgbmkgc3llayBzdGkgc3BlZWsgeXJhbm9pdGNpZCBhICMgICAgICAgICAgICAgICAgICB9eyA9IHN0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cmFub2l0Y2lkIGEgaHRpdyB0bnVvQyI6InQie1s6InRzaWwiew=="},239:{x:"How many different prime values occur?",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"0"],["2 is the smallest prime",`1
2`,"1"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"3"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"4"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"3"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"2","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 4 3 2 3 11 9","3","layout"],["One value on each line",`6
4
3
2
3
11
9`,"3","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"3","odd"],["Text where a number should be",`6
4 3 2 3 11 ?`,0,"bad"],["Almost a number",`6
4 3 5a 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,232⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,232⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC43NSw0LjUyLDMuMjJbOiJ5cCIsXTQ0OTAwNyw5OTQyNyw0MDI5Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXHN0YWVwZXIgZWh0IHNwb3JkIHRlcyBlaHQgIyAgICkpKXYoZW1pcnBfc2kgZmkgKWEodGVzIG5pIHYgcm9mIDEobXVzKHRuaXJwblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMjQyLDMuMjIsODMuMVs6InlwIixdNjQ3MjkyNyw4OTU1NDcsODMzNTZbOiJzcGV0cyIsIi62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblxzdGFlcGVyIGVodCBzcG9yZCB0ZXMgZWh0ICMgICApKSl2KGVtaXJwX3NpIGZpIClhKHRlcyBuaSB2IHJvZiAxKG11cyh0bmlycG5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},240:{x:"Is zero present?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Zero alone",`1
0`,"1","zero"],["No matching entry",`1
1`,"0"],["Interior zero",`3
1 0 -1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["Everything on one line","3 1 0 -1","1","layout"],["One value on each line",`3
1
0
-1`,"1","layout"],["The same numbers, written in unusual ways",`+3
001 -0 -01`,"1","odd"],["Text where a number should be",`3
1 0 five`,0,"bad"],["Almost a number",`3
1 2.0 -1`,0,"bad"],["A number just below the limits",`3
-1000001 0 -1`,0,"out"],["A number just above the limits",`3
1 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,233⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 0`,0,"miss"],["A number with 31 digits",`3
1 0 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 0 -1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,233⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS42MSwyMi4xLDgwMS4wWzoieXAiLF05MDAwMDUsOTAwMDUsOTAwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRudW9mKHRuaXJwblxoZ3VvbmUgc2kgZW5vICMgICAgICAgICAgICAgICAga2FlcmIgICAgICAgIG5cMSA9IGRudW9mICAgICAgICBuXDowID09IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGRudW9mblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},241:{x:"Are two consecutive entries both zero?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Single zero",`1
0`,"0","zero"],["Separated",`3
0 1 0`,"0"],["Consecutive",`3
1 0 0`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","3 0 1 0","0","layout"],["One value on each line",`3
0
1
0`,"0","layout"],["The same numbers, written in unusual ways",`+3
+0 +01 +0`,"0","odd"],["Text where a number should be",`3
0 1 abc`,0,"bad"],["Almost a number",`3
0 12x 0`,0,"bad"],["A number just below the limits",`3
-1000001 1 0`,0,"out"],["A number just above the limits",`3
0 1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,234⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
0 1`,0,"miss"],["A number with 31 digits",`3
0 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
0 1 0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,234⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy45MSwyMy4xLDQyMS4wWzoieXAiLF03MDAwMDUsNzAwMDUsNzAwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRudW9mKHRuaXJwblxrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOjAgPT0gXTEgKyBpW2EgZG5hIDAgPT0gXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},242:{x:"Is there an even entry?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"0"],["Only even values occur",`3
-2 0 4`,"1"],["Mixed parity",`5
9 8 7 6 4`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","5 9 8 7 6 4","1","layout"],["One value on each line",`5
9
8
7
6
4`,"1","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"1","odd"],["Text where a number should be",`5
9 8 7 6 x`,0,"bad"],["Almost a number",`5
9 8 3.5 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,235⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,235⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4xMSw0ODYuMCw4MzYwLjBbOiJ5cCIsXTIxMDAwMywyMTAwMywyMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZG51b2YodG5pcnBuXGhndW9uZSBzaSBlbm8gIyAgICAgICAgICAgICAgICBrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOjAgPT0gMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGRudW9mblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},243:{x:"Is there a prime entry?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"0"],["2 is the smallest prime",`1
2`,"1"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 4 3 2 3 11 9","1","layout"],["One value on each line",`6
4
3
2
3
11
9`,"1","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"1","odd"],["Text where a number should be",`6
4 3 2 3 11 two`,0,"bad"],["Almost a number",`6
4 3 1O 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,236⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,236⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4xMyw5LjkxLDkuOTFbOiJ5cCIsXTAxMzIwNCwwMTMyNCw4MDM2Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXClkbnVvZih0bmlycG5caGd1b25lIHNpIGVubyAjICAgICAgICAgICAgICAgIGthZXJiICAgICAgICBuXDEgPSBkbnVvZiAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGRudW9mblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMS4xMSwzMDkuMCwyMjkwLjBbOiJ5cCIsXTMxMzEwMywzMTMxMywzMTM0Wzoic3BldHMiLCIuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIHRJIC62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpZG51b2YodG5pcnBuXGhndW9uZSBzaSBlbm8gIyAgICAgICAgICAgICAgICBrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBkbnVvZm5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},244:{x:"Is the array free of perfect numbers greater than 256?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Small perfect",`1
28`,"1"],["An input equals the threshold",`2
256 257`,"1"],["Large perfect",`2
6 496`,"0"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","2 6 496","0","layout"],["One value on each line",`2
6
496`,"0","layout"],["The same numbers, written in unusual ways",`+2
006 +0496`,"0","odd"],["Text where a number should be",`2
6 hello`,0,"bad"],["Almost a number",`2
--4 496`,0,"bad"],["A number just below the limits",`2
-1000001 496`,0,"out"],["A number just above the limits",`2
6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,237⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
6`,0,"miss"],["A number with 31 digits",`2
6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
6 496`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,237⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOS45MSw2My4xLDQzMS4wWzoieXAiLF0zNDk5NDUsMjAwNTUsMTI1NVs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCllZXJmKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0gZWVyZiAgICAgICAgblw6KXYodGNlZnJlcF9zaSBkbmEgNjUyID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwxID0gZWVyZm5cblxuXFRDRUZSRVAgbmkgdiBucnV0ZXIgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblw2XjAxIG90IHB1IHJlYm11biB0Y2VmcmVwIHlyZXZlICMgICB9ODIxOCAsNjk0ICw4MiAsNnsgPSBUQ0VGUkVQblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQieyx9XWxsdW4sNzAyLDEyWzoieXAiLF1sbHVuLDI2NDQyODYsMzQ0MzA3Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCllZXJmKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0gZWVyZiAgICAgICAgblw6KXYodGNlZnJlcF9zaSBkbmEgNjUyID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwxID0gZWVyZm5cblxuXHYgPT0gbGF0b3QgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGQgLy8gdiA9KyBsYXRvdCAgICAgICAgICAgICAgICBuXDpkIC8vIHYgPSEgZCBmaSAgICAgICAgICAgIG5cZCA9KyBsYXRvdCAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGQgLy8gdiBkbmEgZCBzcmlhcCBuaSBlbW9jIHNyb3NpdmlkIGVodCAjICAgICAgICAgICAgICAgIDEgPSBsYXRvdCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSBoY2FlIGZvIHNyb3NpdmlkIGVodCBwdSBkZEEiOiJ0IntbOiJ0c2lsIns="},245:{x:"Are all entries even?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"0"],["Only even values occur",`3
-2 0 4`,"1"],["Mixed parity",`5
9 8 7 6 4`,"0"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","5 9 8 7 6 4","0","layout"],["One value on each line",`5
9
8
7
6
4`,"0","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"0","odd"],["Text where a number should be",`5
9 8 7 6 ?`,0,"bad"],["Almost a number",`5
9 8 5a 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,238⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,238⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTEsMzI3LjAsNzU2MC4wWzoieXAiLF0yMTAwMDMsMjEwMDMsMjEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmVsdXIgZWh0IHNrYWVyYiB0YWh0IGVubyB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClrbyh0bmlycG5ca2FlcmIgICAgICAgIG5cMCA9IGtvICAgICAgICBuXDowID0hIDIgJSB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDEgPSBrb25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},246:{x:"Is the array identical when read backward?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
5`,"1"],["Even length",`4
1 2 2 1`,"1"],["Asymmetric",`3
1 2 3`,"0"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","4 1 2 2 1","1","layout"],["One value on each line",`4
1
2
2
1`,"1","layout"],["The same numbers, written in unusual ways",`+4
001 +02 +2 001`,"1","odd"],["Text where a number should be",`4
1 2 2 five`,0,"bad"],["Almost a number",`4
1 2.0 2 1`,0,"bad"],["A number just below the limits",`4
-1000001 2 2 1`,0,"out"],["A number just above the limits",`4
1 2 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,239⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 2 2`,0,"miss"],["A number with 31 digits",`4
1 2 2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,239⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4wMSw3NzYuMCw4NTYwLjBbOiJ5cCIsXTkwMDAwMyw5MDAwMyw5MDAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWNuZXJlZmZpZCB0c3JpZiBlaHQgdGEgZ25pcHBvdHMgLHNub3NpcmFwbW9jIDIvbiB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgdGhnaXIgPT4gdGZlbCBmaSAxKHRuaXJwblwxID0tIHRoZ2lyICAgIG5cMSA9KyB0ZmVsICAgIG5cOl10aGdpclthID09IF10ZmVsW2EgZG5hIHRoZ2lyIDwgdGZlbCBlbGlod25cMSAtIG4gLDAgPSB0aGdpciAsdGZlbG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZG5lIGh0b2IgbW9yZiBuaSBrbGFXIjoidCJ7WzoidHNpbCJ7"},247:{x:"Is every adjacent sum odd?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Alternating",`3
1 2 3`,"1"],["Same parity",`2
0 2`,"0"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 1 2 3","1","layout"],["One value on each line",`3
1
2
3`,"1","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3`,"1","odd"],["Text where a number should be",`3
1 2 abc`,0,"bad"],["Almost a number",`3
1 12x 3`,0,"bad"],["A number just below the limits",`3
-1000001 2 3`,0,"out"],["A number just above the limits",`3
1 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,240⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2`,0,"miss"],["A number with 31 digits",`3
1 2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,240⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC4wMSwyNzYuMCw2NTYwLjBbOiJ5cCIsXTIxMDAwMywyMTAwMywyMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cZWx1ciBlaHQga2FlcmIgb3QgcmlhcCBvbiBzaSBlcmVodCB5cnRuZSBlbm8gaHRpdyAjICAgICAgICAgICAgICApa28odG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBrbyAgICAgICAgblw6MCA9PSAyICUgKV0xICsgaVthICsgXWlbYSggZmkgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblwxID0ga29uXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pdHBlY3hlIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},248:{x:"Is the array strictly increasing?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Strict rise",`3
1 2 3`,"1"],["Tie",`3
1 1 2`,"0"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 1 2 3","1","layout"],["One value on each line",`3
1
2
3`,"1","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3`,"1","odd"],["Text where a number should be",`3
1 2 x`,0,"bad"],["Almost a number",`3
1 3.5 3`,0,"bad"],["A number just below the limits",`3
-1000001 2 3`,0,"out"],["A number just above the limits",`3
1 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,241⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2`,0,"miss"],["A number with 31 digits",`3
1 2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,241⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMzkuOSw1ODYuMCw5NDYwLjBbOiJ5cCIsXTIxMDAwMywyMTAwMywyMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cZWx1ciBlaHQga2FlcmIgb3QgcmlhcCBvbiBzaSBlcmVodCB5cnRuZSBlbm8gaHRpdyAjICAgICAgICAgICAgICApa28odG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBrbyAgICAgICAgblw6XTEgKyBpW2EgPT4gXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},249:{x:"Is the array strictly decreasing?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Strict fall",`3
3 2 1`,"1"],["Tie",`3
2 2 1`,"0"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 3 2 1","1","layout"],["One value on each line",`3
3
2
1`,"1","layout"],["The same numbers, written in unusual ways",`+3
003 +02 +1`,"1","odd"],["Text where a number should be",`3
3 2 two`,0,"bad"],["Almost a number",`3
3 1O 1`,0,"bad"],["A number just below the limits",`3
-1000001 2 1`,0,"out"],["A number just above the limits",`3
3 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,242⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
3 2`,0,"miss"],["A number with 31 digits",`3
3 2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,242⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy4wMSw4MDcuMCwxNDYwLjBbOiJ5cCIsXTYxMDAwMyw2MTAwMyw2MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cZWx1ciBlaHQga2FlcmIgb3QgcmlhcCBvbiBzaSBlcmVodCB5cnRuZSBlbm8gaHRpdyAjICAgICAgICAgICAgICApa28odG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBrbyAgICAgICAgblw6XTEgKyBpW2EgPTwgXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},250:{x:"Does the sequence have a constant difference?",in:"One integer array A.",out:"Print 1 and the difference, or just 0 if absent. For a singleton use difference 0.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
5`,"1 0"],["Negative step",`3
5 3 1`,"1 -2"],["Uneven steps",`3
1 2 4`,"0"],["One positive entry",`1
1`,"1 0"],["One negative entry",`1
-1`,"1 0"],["Two zero values",`2
0 0`,"1 0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"1 0"],["Increasing from zero",`4
0 1 2 3`,"1 1"],["Decreasing",`4
9 8 7 6`,"1 -1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"1 2000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1 0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1 0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"1 0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"1 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"1 0","zero"],["Everything on one line","3 5 3 1","1 -2","layout"],["One value on each line",`3
5
3
1`,"1 -2","layout"],["The same numbers, written in unusual ways",`+3
005 +03 +1`,"1 -2","odd"],["Text where a number should be",`3
5 3 hello`,0,"bad"],["Almost a number",`3
5 --4 1`,0,"bad"],["A number just below the limits",`3
-1000001 3 1`,0,"out"],["A number just above the limits",`3
5 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,243⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
5 3`,0,"miss"],["A number with 31 digits",`3
5 3 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 3 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,243⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4xMSw3NzYuMCw3NDYwLjBbOiJ5cCIsXTMxMDAwMywzMTAwMywzMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAucGV0cyB0bmVyZWZmaWQgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9pdGNhcnRidXMgMSCSiOIgbiB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClwZXRzICwxKHRuaXJwICAgIG5ca2FlcmIgYSB0dW9odGl3IGhndW9yaHQgdG5ldyBwb29sIGVodCAjICAgICAgICAgICAgICAgICAgICAgICAgOmVzbGVuXGthZXJiICAgICAgICBuXCkwKHRuaXJwICAgICAgICBuXDpwZXRzID0hIF1pW2EgLSBdMSArIGlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgZXNsZSAxID4gbiBmaSBdMFthIC0gXTFbYSA9IHBldHNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNyaWYgZWh0IGh0aXcgcGV0cyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},251:{x:"Are all entries equal?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"1","zero"],["All positions hold the same value",`3
3 3 3`,"1"],["Several distinct values share a count",`5
5 1 1 5 2`,"0"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["Everything on one line","5 5 1 1 5 2","0","layout"],["One value on each line",`5
5
1
1
5
2`,"0","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"0","odd"],["Text where a number should be",`5
5 1 1 5 ?`,0,"bad"],["Almost a number",`5
5 1 5a 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,244⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,244⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4wMSw2OTYuMCw0MzYwLjBbOiJ5cCIsXTQxMDAwMyw0MTAwMyw0MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWtvKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0ga28gICAgICAgIG5cOl0wW2EgPSEgdiBmaSAgICBuXDphIG5pIHYgcm9mblwxID0ga29uXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pdHBlY3hlIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},252:{x:"Is every interior entry a strict local maximum or minimum?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No interior",`2
1 1`,"1"],["Alternating",`4
1 3 1 4`,"1"],["Tied neighbors",`3
1 2 2`,"0"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"0"],["Alternating strict peaks and valleys",`5
3 1 3 1 3`,"1"],["Two plateaus",`5
-1 -1 2 2 -1`,"0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","4 1 3 1 4","1","layout"],["One value on each line",`4
1
3
1
4`,"1","layout"],["The same numbers, written in unusual ways",`+4
001 +03 +1 004`,"1","odd"],["Text where a number should be",`4
1 3 1 five`,0,"bad"],["Almost a number",`4
1 2.0 1 4`,0,"bad"],["A number just below the limits",`4
-1000001 3 1 4`,0,"out"],["A number just above the limits",`4
1 3 1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,245⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 3 1`,0,"miss"],["A number with 31 digits",`4
1 3 1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 3 1 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,245⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4wMSw0MzcuMCw5NDYwLjBbOiJ5cCIsXTYxMDAwMyw2MTAwMyw2MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWtvKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0ga28gICAgICAgIG5cOjAgPT4gKV1pW2EgLSBdMSArIGlbYSggKiApXTEgLSBpW2EgLSBdaVthKCBmaSAgICBuXHNuZ2lzIGV0aXNvcHBvIGV2YWggc3BldHMgb3d0IGVodCA6cHUgbmVodCBud29kIHJvICxud29kIG5laHQgcHUgIyAgICBuXDopMSAtIG4gLDEoZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},253:{x:"Is every distinct entry of A present in B?",in:"Two integer arrays A, B, each with its own length.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 10**5 and 1 <= m <= 10**5 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Repeated subset",`2
1 1
1
1`,"1"],["Missing entry",`2
1 3
2
1 2`,"0"],["Proper subset",`2
2 1
3
1 2 4`,"1"],["Equal zeros",`1
0
1
0`,"1"],["Disjoint singletons",`1
0
1
1`,"0"],["Longer first array",`2
1 2
1
1`,"0"],["Repeated second value",`1
1
2
1 1`,"1"],["Interior match",`1
1
3
0 1 2`,"1"],["Different signs",`2
-2 -1
2
0 1`,"0"],["Repeated overlaps",`2
2 2
3
2 2 2`,"1"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"1"],["Interleaved values",`2
1 5
2
2 4`,"0"],["Identical arrays",`2
-1 3
2
-1 3`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"1","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"1","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"1","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"1","zero"],["A single zero",`1
0
2
0 0`,"1","zero"],["Everything on one line","2 2 1 3 1 2 4","1","layout"],["One value on each line",`2
2
1
3
1
2
4`,"1","layout"],["The same numbers, written in unusual ways",`+2
002 +01
+3
001 +02 +4`,"1","odd"],["Text where a number should be",`2
2 1
3
1 2 abc`,0,"bad"],["Almost a number",`2
2 1
12x
1 2 4`,0,"bad"],["A number just below the limits",`2
-1000001 1
3
1 2 4`,0,"out"],["A number just above the limits",`2
2 1
3
1 2 1000001`,0,"out"],["No numbers: the count is 0",`0
3
1 2 4`,0,"out"],["A negative count",`-1
3
1 2 4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,246⟧
3
1 2 4`,0,"out"],["The second array is empty",`2
2 1
0`,0,"out"],["The second count is negative",`2
2 1
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
2 1
3
1 2`,0,"miss"],["The second array is missing",`2
2 1`,0,"miss"],["A number with 31 digits",`2
2 1
3
1 2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 1
3
1 2 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,246⟧
{n}
⟦i,{n},-1000000,1000000,1246⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4yNCwxNi4yLDI3MS4wWzoieXAiLF05MDAwMDgsOTAwMDgsOTAwOFs6InNwZXRzIiwiLmVjbm8gcHUgZGVrb29sIHNpIGV1bGF2IGhjYWUgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIG0gKyBuIHNla2F0IHN0ZXMgZWh0IGduaWRsaXVCIC5zeWFycmEgZWh0IGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cQiBuaSBzaSBBIGZvIGV1bGF2IHlyZXZlIHJlaHRlaHcgc2tzYSA9PCAjICAgKTAgZXNsZSApYih0ZXMgPTwgKWEodGVzIGZpIDEodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+ICliICsgYSh4YW0gcm8gNioqMDEtIDwgKWIgKyBhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPT0gKWIobmVsIGRuYSA1KiowMSA9PCBtID08IDEgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0yICsgbSArIG46MiArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gYm5cKV0xICsgblthdGFkKHRuaSA9IG1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN0ZXMgb3d0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},254:{x:"Count entries strictly greater than every earlier entry. Include the first.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
7`,"1"],["Tied values",`3
2 2 2`,"1"],["Several records",`4
-3 -1 -2 4`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"5"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"3","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","4 -3 -1 -2 4","3","layout"],["One value on each line",`4
-3
-1
-2
4`,"3","layout"],["The same numbers, written in unusual ways",`+4
-03 -01 -02 004`,"3","odd"],["Text where a number should be",`4
-3 -1 -2 x`,0,"bad"],["Almost a number",`4
-3 3.5 -2 4`,0,"bad"],["A number just below the limits",`4
-1000001 -1 -2 4`,0,"out"],["A number just above the limits",`4
-3 -1 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,247⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-3 -1 -2`,0,"miss"],["A number with 31 digits",`4
-3 -1 -2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-3 -1 -2 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,247⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi41MSwxMS4xLDE3OTAuMFs6InlwIixdODIwMDA1LDQyMDA1LDAyMDVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cdiA9IHRzZWIgICAgICAgIG5cOnRzZWIgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXGRyb2NlciBhIHN5YXdsYSBzaSB5cnRuZSB0c3JpZiBlaHQgIyAgICAgICAgICAgICAgICAgICAgMSA9IHRudW9jblxdMFthID0gdHNlYm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgZHJvY2VyIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},255:{x:"Sort all entries in nondecreasing order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"2 2 3 3"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"-4 -2 0 1 3 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 0 1"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0 2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12 -7 -3 -3 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5 -2 0 2 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000 1000000 1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2 4 6 9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9 -6 -4 2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0 3 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","-4 -2 0 1 3 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"-4 -2 0 1 3 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"-4 -2 0 1 3 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,248⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,248⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDE6ImZlciIsXX1dMzMuNyw2NDQuMCwxNTMwLjBbOiJ5cCIsXTgwMDA4LDgwMDgsODA4Wzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBvdCBwdSBkbmEgLLWB4jAxID0gbiByb2Ygbm9pbGxpbSA3LjEgLHNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgOnJlZHJvIG5pIHlkYWVybGEgZXJhIHRhaHQgc3RyYXAgZWh0IHNlc3Ugb3NsYSB0YWh0IHRyb3MgZWdyZW0gYSBzaSB0cm9zIHMnbm9odHlQIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKSh0cm9zLmFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuaS10bGl1YiBlaHQgZXNVIjoidCJ7LH1dMi41NCwyOC4zLDgxMi4wWzoieXAiLF0wMTIyMjAxLDE4MTI4LDI0MjZbOiJzcGV0cyIsIi5lbWl0IGEgdGEgc3JlYm11biBuIG90IHB1IGRsb2ggc3RzaWwgZGVncmVtIGVoVCAutYHiMDEgPSBuIHJvZiBzcGV0cyBub2lsbGltIDcuMSA6c3BldHMgbiBzZWthdCBsZXZlbCBlbm8gZm8gc3RyYXAgZWh0IGduaWdyZW0gZG5hICxzbGV2ZWwgbiCCguJnb2wgc2V2aWcgZ25pdmxhSCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblwpKWEodHJvc19lZ3JlbSoodG5pcnBuXG5cblxdOmpbdGhnaXIgKyBdOmlbdGZlbCArIHRsdXNlciBucnV0ZXIgICAgblwxID0rIGogICAgICAgICAgICBuXCldalt0aGdpcihkbmVwcGEudGx1c2VyICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblwxID0rIGkgICAgICAgICAgICBuXCldaVt0ZmVsKGRuZXBwYS50bHVzZXIgICAgICAgICAgICBuXDpdalt0aGdpciA9PCBdaVt0ZmVsIGZpICAgICAgICBuXHlydG5lIHRub3JmIHJlbGxhbXMgZWh0IGVrYXQgIyAgIDopdGhnaXIobmVsIDwgaiBkbmEgKXRmZWwobmVsIDwgaSBlbGlodyAgICBuXDAgLDAgLF1bID0gaiAsaSAsdGx1c2VyICAgIG5cKV06ZGltW2EodHJvc19lZ3JlbSAsKV1kaW06W2EodHJvc19lZ3JlbSA9IHRoZ2lyICx0ZmVsICAgIG5cMiAvLyApYShuZWwgPSBkaW0gICAgblxhIG5ydXRlciAgICAgICAgblw6MSA9PCApYShuZWwgZmkgICAgblw6KWEodHJvc19lZ3JlbSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbmFoIHliIHRyb3MgZWdyZU0iOiJ0IntbOiJ0c2lsIns="},256:{x:"Sort all entries in nonincreasing order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"5 3 1 0 -2 -4"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 0 -1"],["All entries are negative and even",`3
-4 -2 -6`,"-2 -4 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"3 2 1 0"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5 2 2 0 -3"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28 6 4 2 1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1 -3 -3 -7 -12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 2 0 -2 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 1000000 1000000 -1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9 6 4 -2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2 -4 -6 -9","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0 -3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"5 3 0 0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","5 3 1 0 -2 -4","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 3 1 0 -2 -4","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"5 3 1 0 -2 -4","odd"],["Text where a number should be",`6
5 -4 3 0 -2 hello`,0,"bad"],["Almost a number",`6
5 -4 --4 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,249⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,249⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNy42LDg1NC4wLDI2MzAuMFs6InlwIixdODAwMDgsODAwOCw4MDhbOiJzcGV0cyIsIi5zZWNhbHAgYXJ0eGUgMi9uIG90IHB1IGRuYSAstYHiMDEgPSBuIHJvZiBub2lsbGltIDcuMSAsc25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSA6cmVkcm8gbmkgeWRhZXJsYSBlcmEgdGFodCBzdHJhcCBlaHQgc2VzdSBvc2xhIHRhaHQgdHJvcyBlZ3JlbSBhIHNpIHRyb3Mgcydub2h0eVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblwpZXVyVD1lc3JldmVyKHRyb3MuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0cm9zIG5pLXRsaXViIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},257:{x:"Sort odd entries in nondecreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -4 3 0 -2 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"7 8 9 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -3 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5 0 -2 2 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 0 -2 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 0 -2 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -4 3 0 -2 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 ?`,0,"bad"],["Almost a number",`6
5 -4 5a 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,250⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,250⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMzcuOCw4MDYuMCw3NDUwLjBbOiJ5cCIsXTIyMzAzMSw5NzAzMSw0MzMxWzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblx2ID0gXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mblwpXXNlY2FscCBuaSBpIHJvZiBdaVthWyhkZXRyb3MgPSBzZXVsYXZuXF0wID0hIDIgJSBdaVthIGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbWVodCB0dXAgLG1laHQgdHJvcyAsdHVvIG1laHQgZWthVCI6InQie1s6InRzaWwiew=="},258:{x:"Sort primes in nondecreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`1
1`,"1"],["Equal primes",`2
3 3`,"3 3"],["Fixed composite",`4
7 4 3 2`,"2 4 3 7"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"1 2 3 4 9 25 97 101"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"2 97 97 1 -13 101"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2 -5 0 -2 5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 7 4 3 2","2 4 3 7","layout"],["One value on each line",`4
7
4
3
2`,"2 4 3 7","layout"],["The same numbers, written in unusual ways",`+4
007 +04 +3 002`,"2 4 3 7","odd"],["Text where a number should be",`4
7 4 3 five`,0,"bad"],["Almost a number",`4
7 2.0 3 2`,0,"bad"],["A number just below the limits",`4
-1000001 4 3 2`,0,"out"],["A number just above the limits",`4
7 4 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,251⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
7 4 3`,0,"miss"],["A number with 31 digits",`4
7 4 3 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
7 4 3 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,251⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDE6ImZlciIsXX1dMy4wMywxLjQyLDIuMzJbOiJ5cCIsXTk1MzQ0MSw0NzM2MSw1OTUzWzoic3BldHMiLCIuc25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBzZW1pcnAgZWh0IGduaXRyb3MgZG5hICxwdS1rb29sIGVubyBzaSB0c2V0IGhjYWUgdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiluICsgVihPIjoiZWNhcHMiLCIpbiBnb2wgbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXHYgPSBdaVthICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsaSByb2ZuXCldc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdm5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgLGVtYXMgZWhUIjoidCJ7LH1dMS42NCw3LjMsMjUyLjBbOiJ5cCIsXTkwNjQ0NDEsNTY2MjMxLDc2MzExWzoic3BldHMiLCIuc25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBzZW1pcnAgZWh0IGduaXRyb3MgO2hjYWUgc25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzZWlydG5lIGVodCBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4gKyBWmojibihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblx2ID0gXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mblwpXXNlY2FscCBuaSBpIHJvZiBdaVthWyhkZXRyb3MgPSBzZXVsYXZuXF0pXWlbYShlbWlycF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiBpWyA9IHNlY2FscG5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwia2NhYiBtZWh0IHR1cCAsbWVodCB0cm9zICx0dW8gbWVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},259:{x:"Sort perfect numbers in nonincreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No matches",`1
1`,"1"],["Equal perfects",`2
6 6`,"6 6"],["Fixed nonmatch",`4
6 7 28 496`,"496 7 28 6"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Perfect values on both sides of 256",`4
6 28 496 8128`,"8128 496 28 6"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 28 6"],["Every value is negative",`5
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
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 6 7 28 496","496 7 28 6","layout"],["One value on each line",`4
6
7
28
496`,"496 7 28 6","layout"],["The same numbers, written in unusual ways",`+4
006 +07 +28 00496`,"496 7 28 6","odd"],["Text where a number should be",`4
6 7 28 abc`,0,"bad"],["Almost a number",`4
6 12x 28 496`,0,"bad"],["A number just below the limits",`4
-1000001 7 28 496`,0,"out"],["A number just above the limits",`4
6 7 28 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,252⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
6 7 28`,0,"miss"],["A number with 31 digits",`4
6 7 28 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
6 7 28 496`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,252⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODUuNSwyNzQuMCw4NjUwLjBbOiJ5cCIsXTIxMDAyMSwyMTAyMSwyMTIxWzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblx2ID0gXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mblwpZXVyVD1lc3JldmVyICxdc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdm5cXSldaVthKHRjZWZyZXBfc2kgZmkgKW4oZWduYXIgbmkgaSByb2YgaVsgPSBzZWNhbHBuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIG1laHQgdHVwICxtZWh0IHRyb3MgLHR1byBtZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},260:{x:"Is B a permutation of A, including multiplicities?",in:"Two integer arrays A, B, each with its own length.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 10**5 and 1 <= m <= 10**5 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Identical",`1
1
1
1`,"1"],["Wrong counts",`3
1 1 2
3
1 2 2`,"0"],["Reordered",`3
3 1 1
3
1 3 1`,"1"],["Equal zeros",`1
0
1
0`,"1"],["Disjoint singletons",`1
0
1
1`,"0"],["Longer first array",`2
1 2
1
1`,"0"],["Repeated second value",`1
1
2
1 1`,"0"],["Interior match",`1
1
3
0 1 2`,"0"],["Different signs",`2
-2 -1
2
0 1`,"0"],["Repeated overlaps",`2
2 2
3
2 2 2`,"0"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"0"],["Interleaved values",`2
1 5
2
2 4`,"0"],["Identical arrays",`2
-1 3
2
-1 3`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"0","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"0","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"0","zero"],["A single zero",`1
0
2
0 0`,"0","zero"],["Everything on one line","3 1 1 2 3 1 2 2","0","layout"],["One value on each line",`3
1
1
2
3
1
2
2`,"0","layout"],["The same numbers, written in unusual ways",`+3
001 +01 +2
003
+01 +2 2`,"0","odd"],["Text where a number should be",`3
1 1 2
3
1 2 x`,0,"bad"],["Almost a number",`3
1 1 2
3.5
1 2 2`,0,"bad"],["A number just below the limits",`3
-1000001 1 2
3
1 2 2`,0,"out"],["A number just above the limits",`3
1 1 2
3
1 2 1000001`,0,"out"],["No numbers: the count is 0",`0
3
1 2 2`,0,"out"],["A negative count",`-1
3
1 2 2`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,253⟧
3
1 2 2`,0,"out"],["The second array is empty",`3
1 1 2
0`,0,"out"],["The second count is negative",`3
1 1 2
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 1 2
3
1 2`,0,"miss"],["The second array is missing",`3
1 1 2`,0,"miss"],["A number with 31 digits",`3
1 1 2
3
1 2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1 2
3
1 2 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,253⟧
{n}
⟦i,{n},-1000000,1000000,1253⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4wNiw3Ni4zLDI3Mi4wWzoieXAiLF05MDAwMDYsOTAwMDYsOTAwNls6InNwZXRzIiwiLmVnYXJldmEgbm8gKW0gKyBuKE8gZWthdCBkbHVvdyBzZWlyYW5vaXRjaWQgb3d0IGh0aXcgZ25pdG51b0MgLmduaXRyb3MgcmV0ZmEgbGF1cWUgZXJhIHllaHQgbmVodyB5bHRjYXhlIG5ldGZvIHlsbGF1cWUgc2V1bGF2IGVtYXMgZWh0IGRsb2ggc3lhcnJhIG93VCAuc3lhcnJhIGVodCBmbyBzaHRnbmVsIGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSBnb2wgbSArIG4gZ29sIG4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgKWIoZGV0cm9zID09IClhKGRldHJvcyBmaSAxKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYiArIGEoeGFtIHJvIDYqKjAxLSA8ICliICsgYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID09ICliKG5lbCBkbmEgNSoqMDEgPTwgbSA9PCAxIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlcmFwbW9jIGRuYSBodG9iIHRyb1MiOiJ0IntbOiJ0c2lsIns="},261:{x:"Sort positive entries in nondecreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"2 2 3 3"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -4 3 0 -2 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2 -5 0 -2 5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 6 -2 9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 0 -2 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 0 -2 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -4 3 0 -2 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,254⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,254⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTMuOCwxNi4wLDcwNTAuMFs6InlwIixdNjQwMDMxLDI2OTIxLDEwMzFbOiJzcGV0cyIsIi5oY2FlIHNyZWJtdW4gbiB0c29tIHRhIGRsb2ggc2V1bGF2IGRuYSBzZWNhbHAgZm8gc3RzaWwgZWhUIC5lbWl0IHRzb20gZWh0IHNla2F0IG1laHQgZ25pdHJvcyA7aGNhZSBzcGV0cyBuIHNla2F0IGtjYWIgbWVodCBnbml0dHVwIGRuYSB0dW8gc2VpcnRuZSBlaHQgZ25pa2NpUCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXHYgPSBdaVthICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsaSByb2ZuXCldc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdm5cXTAgPiBdaVthIGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbWVodCB0dXAgLG1laHQgdHJvcyAsdHVvIG1laHQgZWthVCI6InQie1s6InRzaWwiew=="},262:{x:"Sort evens and odds separately in ascending order. Keep the parity of each position.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -4 3 -2 0 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"7 6 9 8"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0 -3 2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -3 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5 -2 0 2 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000 1000000 1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2 9 4 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 -9 -4 2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 -2 0 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 -2 0 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -4 3 -2 0 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 hello`,0,"bad"],["Almost a number",`6
5 -4 --4 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,255⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,255⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOC4yMSw3NTguMCw2MTcwLjBbOiJ5cCIsXTYxMDAyMiw2MTAyMiw2MTIyWzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblwpMCA9ISAyICUgdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cKTAgPT0gMiAlIHYgOnYgYWRibWFsKGVyZWh3X3Ryb3NuXG5cblx2ID0gXWlbYSAgICAgICAgblw6KXNldWxhdiAsc2VjYWxwKHBpeiBuaSB2ICxpIHJvZiAgICBuXClud29kPWVzcmV2ZXIgLF1zZWNhbHAgbmkgaSByb2YgXWlbYVsoZGV0cm9zID0gc2V1bGF2ICAgIG5cXSldaVthKHRzZXQgZmkgKW4oZWduYXIgbmkgaSByb2YgaVsgPSBzZWNhbHAgICAgblxzZWNhbHAgbndvIHJpZWh0IG5pICx0c2V0IGVodCBzc2FwIHRhaHQgc2VpcnRuZSBlaHQgeWxubyB0cm9zICMgICA6KWVzbGFGPW53b2QgLHRzZXQoZXJlaHdfdHJvcyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZWNhbHAgbndvIHN0aSBuaSBwdW9yZyBoY2FlIHRyb1MiOiJ0IntbOiJ0c2lsIns="},263:{x:"Sort positives ascending and negatives descending. Preserve each sign and every zero.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"2 2 3 3"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -2 3 0 -4 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-2 -4 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1 -3 -3 -7 -12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2 -2 0 -5 5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 6 -2 9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -6 2 -9","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -2 3 0 -4 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -2 3 0 -4 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -2 3 0 -4 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 ?`,0,"bad"],["Almost a number",`6
5 -4 5a 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,256⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,256⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOS4xMSwyODcuMCw0NDcwLjBbOiJ5cCIsXTYxMDAyMiw2MTAyMiw2MTIyWzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5ceWF0cyB5ZWh0IG9zICx0c2V0IHJlaHRpZW4gc3NhcCBzb3JleiAjICAgICAgICAgICAgIClhKih0bmlycG5cKWV1clQ9bndvZCAsMCA8IHYgOnYgYWRibWFsKGVyZWh3X3Ryb3NuXCkwID4gdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cblxuXHYgPSBdaVthICAgICAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mICAgIG5cKW53b2Q9ZXNyZXZlciAsXXNlY2FscCBuaSBpIHJvZiBdaVthWyhkZXRyb3MgPSBzZXVsYXYgICAgblxdKV1pW2EodHNldCBmaSApbihlZ25hciBuaSBpIHJvZiBpWyA9IHNlY2FscCAgICBuXHNlY2FscCBud28gcmllaHQgbmkgLHRzZXQgZWh0IHNzYXAgdGFodCBzZWlydG5lIGVodCB5bG5vIHRyb3MgIyAgIDopZXNsYUY9bndvZCAsdHNldChlcmVod190cm9zIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlY2FscCBud28gc3RpIG5pIHB1b3JnIGhjYWUgdHJvUyI6InQie1s6InRzaWwiew=="},264:{x:"Merge both arrays in ascending order, including duplicates.",in:"Two integer arrays A, B, each with its own length.",out:"Print the resulting array.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v. Both arrays are nondecreasing.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 10**5 and 1 <= m <= 10**5 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
if a != sorted(a) or b != sorted(b):
    raise ValueError("an array is not sorted")
`,t:[["Equal values",`1
1
1
1`,"1 1"],["Disjoint ranges",`2
1 2
2
3 4`,"1 2 3 4"],["Interleaved",`3
-2 1 3
2
0 1`,"-2 0 1 1 3"],["Equal zeros",`1
0
1
0`,"0 0","zero"],["Disjoint singletons",`1
0
1
1`,"0 1"],["Longer first array",`2
1 2
1
1`,"1 1 2"],["Repeated second value",`1
1
2
1 1`,"1 1 1"],["Interior match",`1
1
3
0 1 2`,"0 1 1 2"],["Different signs",`2
-2 -1
2
0 1`,"-2 -1 0 1"],["Repeated overlaps",`2
2 2
3
2 2 2`,"2 2 2 2 2"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"0 0 0 3 3 3"],["Interleaved values",`2
1 5
2
2 4`,"1 2 4 5"],["Identical arrays",`2
-1 3
2
-1 3`,"-1 -1 3 3"],["Every value is negative",`5
-12 -7 -3 -3 -1
5
-7 -3 -3 -1 -1`,"-12 -7 -7 -3 -3 -3 -3 -1 -1 -1","neg"],["Negative and positive values of the same size",`6
-5 -5 -2 0 2 5
6
-5 -2 0 2 5 5`,"-5 -5 -5 -2 -2 0 0 2 2 5 5 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
-1000000 -1000000 1000000 1000000 1000000
5
-1000000 1000000 1000000 1000000 1000000`,"-1000000 -1000000 -1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000","max"],["A single value",`1
-1000000
1
-1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
-2 4 6 9
4
4 6 9 9`,"-2 4 4 6 6 9 9 9","neg"],["One positive value among negative ones",`4
-9 -6 -4 2
4
-6 -4 2 2`,"-9 -6 -6 -4 -4 2 2 2","neg"],["Only zeros",`4
0 0 0 0
4
0 0 0 0`,"0 0 0 0 0 0 0 0","zero"],["Zeros and negative values",`4
-4 -3 0 0
4
-3 0 0 0`,"-4 -3 -3 0 0 0 0 0","zero"],["Zeros and positive values",`4
0 0 3 5
4
0 3 5 5`,"0 0 0 3 3 5 5 5","zero"],["Everything on one line","3 -2 1 3 2 0 1","-2 0 1 1 3","layout"],["One value on each line",`3
-2
1
3
2
0
1`,"-2 0 1 1 3","layout"],["The same numbers, written in unusual ways",`+3
-02 +01 +3
002
+0 +1`,"-2 0 1 1 3","odd"],["Text where a number should be",`3
-2 1 3
2
0 five`,0,"bad"],["Almost a number",`3
-2 1 2.0
2
0 1`,0,"bad"],["A number just below the limits",`3
-1000001 1 3
2
0 1`,0,"out"],["A number just above the limits",`3
-2 1 3
2
0 1000001`,0,"out"],["The numbers are not sorted",`3
1 2 5
3
1 5 4`,0,"out"],["No numbers: the count is 0",`0
2
0 1`,0,"out"],["A negative count",`-1
2
0 1`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,257,0,s⟧
2
0 1`,0,"out"],["The second array is empty",`3
-2 1 3
0`,0,"out"],["The second count is negative",`3
-2 1 3
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-2 1 3
2
0`,0,"miss"],["The second array is missing",`3
-2 1 3`,0,"miss"],["A number with 31 digits",`3
-2 1 3
2
0 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 1 3
2
0 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,257,0,s⟧
{n}
⟦i,{n},-1000000,1000000,1257,0,s⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOTQuOCw3NjYuMCwyNzYwLjBbOiJ5cCIsXTgwMDA2MSwxMTA2MSwxMTYxWzoic3BldHMiLCIuc3JlYm11biBtICsgbiBzZGxvaCB0bHVzZXIgZWhUIC4pKW0gKyBuKGdvbCApbSArIG4oKE8gZWthdCBkbHVvdyBuaWFnYSBnbmlodHlyZXZlIGduaXRyb1MgLjEgkojiIG0gKyBuIHRzb20gdGEgZXJhIGVyZWh0IG9zICx0bHVzZXIgZWh0IG90IHlydG5lIGVubyBzZXZvbSBub3NpcmFwbW9jIGhjYUUgLnN5YXJyYSBlaHQgZm8gc2h0Z25lbCBlaHQgZXJhIG0gZG5hIG4iOiJ5aHciLCIpbSArIG4oTyI6ImVjYXBzIiwiKW0gKyBuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5ceXRwbWUgc2kgZXNlaHQgZm8gZW5vICMgICAgICBdOmpbYiArIF06aVthID0rIHRsdXNlcm5cMSA9KyBqICAgICAgICBuXCldaltiKGRuZXBwYS50bHVzZXIgICAgICAgIG5cOmVzbGUgICAgblwxID0rIGkgICAgICAgIG5cKV1pW2EoZG5lcHBhLnRsdXNlciAgICAgICAgblx5cnRuZSB0bm9yZiByZWxsYW1zIGVodCBla2F0ICMgICAgICAgICA6XWpbYiA9PCBdaVthIGZpICAgIG5cOm0gPCBqIGRuYSBuIDwgaSBlbGlod25cMCAsMCA9IGogLGluXF1bID0gdGx1c2VyblxuXCkiXGRldHJvcyB0b24gc2kgeWFycmEgbmEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiliKGRldHJvcyA9ISBiIHJvIClhKGRldHJvcyA9ISBhIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWIgKyBhKHhhbSBybyA2KiowMS0gPCApYiArIGEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbSA9PSApYihuZWwgZG5hIDUqKjAxID08IG0gPTwgMSBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgdG5vcmYgcmVsbGFtcyBlaHQgZWthVCI6InQie1s6InRzaWwiew=="},265:{x:"Merge both arrays in descending order, including duplicates.",in:"Two integer arrays A, B, each with its own length.",out:"Print the resulting array.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v. Both arrays are nondecreasing.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 10**5 and 1 <= m <= 10**5 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
if a != sorted(a) or b != sorted(b):
    raise ValueError("an array is not sorted")
`,t:[["Equal values",`1
1
1
1`,"1 1"],["Disjoint ranges",`2
1 2
2
3 4`,"4 3 2 1"],["Interleaved",`3
-2 1 3
2
0 1`,"3 1 1 0 -2"],["Equal zeros",`1
0
1
0`,"0 0","zero"],["Disjoint singletons",`1
0
1
1`,"1 0"],["Longer first array",`2
1 2
1
1`,"2 1 1"],["Repeated second value",`1
1
2
1 1`,"1 1 1"],["Interior match",`1
1
3
0 1 2`,"2 1 1 0"],["Different signs",`2
-2 -1
2
0 1`,"1 0 -1 -2"],["Repeated overlaps",`2
2 2
3
2 2 2`,"2 2 2 2 2"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"3 3 3 0 0 0"],["Interleaved values",`2
1 5
2
2 4`,"5 4 2 1"],["Identical arrays",`2
-1 3
2
-1 3`,"3 3 -1 -1"],["Every value is negative",`5
-12 -7 -3 -3 -1
5
-7 -3 -3 -1 -1`,"-1 -1 -1 -3 -3 -3 -3 -7 -7 -12","neg"],["Negative and positive values of the same size",`6
-5 -5 -2 0 2 5
6
-5 -2 0 2 5 5`,"5 5 5 2 2 0 0 -2 -2 -5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
-1000000 -1000000 1000000 1000000 1000000
5
-1000000 1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 1000000 1000000 1000000 -1000000 -1000000 -1000000","max"],["A single value",`1
-1000000
1
-1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
-2 4 6 9
4
4 6 9 9`,"9 9 9 6 6 4 4 -2","neg"],["One positive value among negative ones",`4
-9 -6 -4 2
4
-6 -4 2 2`,"2 2 2 -4 -4 -6 -6 -9","neg"],["Only zeros",`4
0 0 0 0
4
0 0 0 0`,"0 0 0 0 0 0 0 0","zero"],["Zeros and negative values",`4
-4 -3 0 0
4
-3 0 0 0`,"0 0 0 0 0 -3 -3 -4","zero"],["Zeros and positive values",`4
0 0 3 5
4
0 3 5 5`,"5 5 5 3 3 0 0 0","zero"],["Everything on one line","3 -2 1 3 2 0 1","3 1 1 0 -2","layout"],["One value on each line",`3
-2
1
3
2
0
1`,"3 1 1 0 -2","layout"],["The same numbers, written in unusual ways",`+3
-02 +01 +3
002
+0 +1`,"3 1 1 0 -2","odd"],["Text where a number should be",`3
-2 1 3
2
0 abc`,0,"bad"],["Almost a number",`3
-2 1 12x
2
0 1`,0,"bad"],["A number just below the limits",`3
-1000001 1 3
2
0 1`,0,"out"],["A number just above the limits",`3
-2 1 3
2
0 1000001`,0,"out"],["The numbers are not sorted",`3
1 2 5
3
1 5 4`,0,"out"],["No numbers: the count is 0",`0
2
0 1`,0,"out"],["A negative count",`-1
2
0 1`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,258,0,s⟧
2
0 1`,0,"out"],["The second array is empty",`3
-2 1 3
0`,0,"out"],["The second count is negative",`3
-2 1 3
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-2 1 3
2
0`,0,"miss"],["The second array is missing",`3
-2 1 3`,0,"miss"],["A number with 31 digits",`3
-2 1 3
2
0 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-2 1 3
2
0 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,258,0,s⟧
{n}
⟦i,{n},-1000000,1000000,1258,0,s⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMTcuNywzNDYuMCw3NDYwLjBbOiJ5cCIsXTA5OTk1MSwxMTA2MSwxMTYxWzoic3BldHMiLCIuc3JlYm11biBtICsgbiBzZGxvaCB0bHVzZXIgZWhUIC4pKW0gKyBuKGdvbCApbSArIG4oKE8gZWthdCBkbHVvdyBuaWFnYSBnbmlodHlyZXZlIGduaXRyb1MgLjEgkojiIG0gKyBuIHRzb20gdGEgZXJhIGVyZWh0IG9zICx0bHVzZXIgZWh0IG90IHlydG5lIGVubyBzZXZvbSBub3NpcmFwbW9jIGhjYUUgLnN5YXJyYSBlaHQgZm8gc2h0Z25lbCBlaHQgZXJhIG0gZG5hIG4iOiJ5aHciLCIpbSArIG4oTyI6ImVjYXBzIiwiKW0gKyBuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5ceXRwbWUgc2kgZXNlaHQgZm8gZW5vICMgICBdMS06OltdMSArIGo6W2IgKyBdMS06OltdMSArIGk6W2EgPSsgdGx1c2VyblwxID0tIGogICAgICAgIG5cKV1qW2IoZG5lcHBhLnRsdXNlciAgICAgICAgblw6ZXNsZSAgICBuXDEgPS0gaSAgICAgICAgblwpXWlbYShkbmVwcGEudGx1c2VyICAgICAgICBuXDpdaltiID0+IF1pW2EgZmkgICAgblw6MCA9PiBqIGRuYSAwID0+IGkgZWxpaHduXGVyYSBzZWlydG5lIHRzZWdyYWwgZWh0IGVyZWh3ICxzZG5lIGVodCBtb3JmIHRyYXRzICMgICAgICAgICAgMSAtIG0gLDEgLSBuID0gaiAsaW5cXVsgPSB0bHVzZXJuXG5cKSJcZGV0cm9zIHRvbiBzaSB5YXJyYSBuYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWIoZGV0cm9zID0hIGIgcm8gKWEoZGV0cm9zID0hIGEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYiArIGEoeGFtIHJvIDYqKjAxLSA8ICliICsgYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID09ICliKG5lbCBkbmEgNSoqMDEgPTwgbSA9PCAxIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSB0c2FsIHJlZ3JhbCBlaHQgZWthVCI6InQie1s6InRzaWwiew=="},266:{x:"Insert x into position k of the new array.",in:"One integer array A. Next line gives integers k, x.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n + 1, −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k, x = map(int, data[n + 1:n + 3])
if not (1 <= n <= 10**5 and 1 <= k <= n + 1 and -10**6 <= x <= 10**6):
    raise ValueError("n, k or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Front",`1
1
1 9`,"9 1"],["Append",`2
1 2
3 5`,"1 2 5"],["Middle",`2
1 3
2 2`,"1 2 3"],["One positive entry",`1
1
1 -2`,"-2 1"],["One negative entry",`1
-1
2 -1`,"-1 -1"],["Two zero values",`2
0 0
2 0`,"0 0 0"],["Negative, zero and positive entries",`3
1 -1 0
1 1`,"1 1 -1 0"],["All entries are negative and even",`3
-4 -2 -6
4 2`,"-4 -2 -6 2"],["All entries are copies of the same odd number",`3
5 5 5
2 3`,"5 3 5 5"],["Increasing from zero",`4
0 1 2 3
1 4`,"4 0 1 2 3"],["Decreasing",`4
9 8 7 6
5 5`,"9 8 7 6 5"],["A value repeats after a gap",`5
2 -3 2 0 5
2 6`,"2 6 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000
1 7`,"7 -1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28
6 8`,"1 2 4 6 28 8"],["Every value is negative",`5
-7 -3 -12 -1 -3
1 -3`,"-3 -7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
1 -3`,"-3 5 -5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
4 1000000`,"1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
1 -1000000`,"-1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
5 1000000`,"1000000 -1000000 1000000 -1000000 1000000 1000000","max"],["A single value",`1
-1000000
1 -1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
3 -2`,"4 9 -2 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
3 -9`,"-4 -9 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0
3 0`,"0 0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
3 0`,"0 -3 0 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5
3 0`,"0 3 0 0 5","zero"],["A single zero",`1
0
1 0`,"0 0","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
4 0`,"-5 5 0 0 -2 2 0 -6","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
4 -3`,"-5 5 0 -3 -2 2 0 -6","neg"],["Everything on one line","2 1 2 3 5","1 2 5","layout"],["One value on each line",`2
1
2
3
5`,"1 2 5","layout"],["The same numbers, written in unusual ways",`+2
001 +02
+3 005`,"1 2 5","odd"],["Text where a number should be",`2
1 2
3 x`,0,"bad"],["Almost a number",`2
1 3.5
3 5`,0,"bad"],["A number just below the limits",`2
-1000001 2
3 5`,0,"out"],["A number just above the limits",`2
1 2
3 1000001`,0,"out"],["k is just below its limits",`2
1 2
0 5`,0,"out"],["k is just above its limits",`2
1 2
4 5`,0,"out"],["k is negative",`2
1 2
-3 5`,0,"out"],["No numbers: the count is 0",`0
3 5`,0,"out"],["A negative count",`-1
3 5`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,259⟧
3 5`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1
3 5`,0,"miss"],["The last number is missing",`2
1 2
3`,0,"miss"],["A number with 31 digits",`2
1 2
3 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2
3 5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,259⟧
{h} 1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDEuNCw3MzMuMCw2MzMwLjBbOiJ5cCIsXTAxMDA4LDAxMDgsMDE4Wzoic3BldHMiLCIueWFycmEgZW1hcyBlaHQgc3BlZWsgdEkgLnNldm9tIG4gdHNvbSB0YSA6dGhnaXIgZWh0IG90IGVjYWxwIGVubyBubyBrIG5vaXRpc29wIG1vcmYgeXJ0bmUgeXJldmUgc2V2b20gZ25pdHJlc25JIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cMSAtIGsgeGVkbmkgc2kgayBub2l0aXNvcCAjICAgICAgICAgICApeCAsMSAtIGsodHJlc25pLmFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB4IHJvIGsgLG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA9PCB4ID08IDYqKjAxLSBkbmEgMSArIG4gPTwgayA9PCAxIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0zICsgbjoxICsgblthdGFkICx0bmkocGFtID0geCAsa25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieGVkbmkgZWh0IHRhIHRyZXNuSSI6InQie1s6InRzaWwiew=="},267:{x:"Insert the values one at a time. After each insertion the array must be in nonincreasing order.",in:"One integer array A.",out:"Print the array after the last insertion.",lim:"1 ≤ n ≤ 3000, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 3000 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"5 3 1 0 -2 -4"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 0 -1"],["All entries are negative and even",`3
-4 -2 -6`,"-2 -4 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"3 2 1 0"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5 2 2 0 -3"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28 6 4 2 1"],["Separated duplicates and a singleton",`7
7 -4 7 0 -4 0 3`,"7 7 3 0 0 -4 -4"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-1 -3 -3 -7 -12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 2 0 -2 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 1000000 1000000 -1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9 6 4 -2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2 -4 -6 -9","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0 -3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"5 3 0 0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","5 3 1 0 -2 -4","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 3 1 0 -2 -4","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"5 3 1 0 -2 -4","odd"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`3001
⟦i,3001,0,9,260⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,260⟧`,n:3e3},s:"fV0wMDAzLDAwMywwM1s6Im4iLDA6ImZlciIsXX1dMzUuNyw3NjMuMCw3NDIwLjBbOiJ5cCIsXTkyNjUxMSw5ODU4LDM3NVs6InNwZXRzIiwiLnNyZWJtdW4gbiBzZGxvaCB0bHVzZXIgZWhUIC4wMDAzID0gbiByb2Ygbm9pbGxpbSA1LjQgLGxsYSBuaSBzZXZvbSAyL7LCbiBvdCBwdSA6dGkgcmV0ZmEgc2VpcnRuZSBlaHQgc2V2b20gZXJlaHQgZ25pdHJlc25pIHR1YiAsc25vc2lyYXBtb2MgMjEgdHNvbSB0YSBuaSBlY2FscCBoY2FlIHNkbmlmIGhjcmFlcyB5cmFuaUIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5cbmlhZ2EgcmVkcm8gbmkgc2kgeWFycmEgZWh0ICMgICAgKXYgLHdvbCh0cmVzbmkudGx1c2VyICAgIG5cZGltID0gaGdpaCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSArIGRpbSA9IHdvbCAgICAgICAgICAgIG5cOnYgPT4gXWRpbVt0bHVzZXIgZmkgICAgICAgIG5cMiAvLyApaGdpaCArIHdvbCggPSBkaW0gICAgICAgIG5cdiBuYWh0IHJlbGxhbXMgc2kgeXJ0bmUgZXNvaHcgZWNhbHAgdHNyaWYgZWh0IGRuaWYgIyAgICAgICAgOmhnaWggPCB3b2wgZWxpaHcgICAgblwpdGx1c2VyKG5lbCAsMCA9IGhnaWggLHdvbCAgICBuXDphIG5pIHYgcm9mblxdWyA9IHRsdXNlcm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMDMgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIGhjYWUgcm9mIGhjcmFlcyB5cmFuaUIiOiJ0IntbOiJ0c2lsIns="},268:{x:"Replace each even value with 0 and each odd value with 1.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"1"],["Only even values occur",`3
-2 0 4`,"0 0 0"],["Mixed parity",`5
9 8 7 6 4`,"1 0 1 0 0"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 1 0"],["All entries are negative and even",`3
-4 -2 -6`,"0 0 0"],["All entries are copies of the same odd number",`3
5 5 5`,"1 1 1"],["Increasing from zero",`4
0 1 2 3`,"0 1 0 1"],["Decreasing",`4
9 8 7 6`,"1 0 1 0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0 1 0 0 1"],["Both value limits occur",`2
-1000000 1000000`,"0 0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 0 0 0 0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"1 1 0 1 1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 1 0 0 0 1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0 0 0 0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0 0 0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"0 0 0 0 0","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0 1 0 0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0 1 0 0","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 1 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 1 0 1","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 9 8 7 6 4","1 0 1 0 0","layout"],["One value on each line",`5
9
8
7
6
4`,"1 0 1 0 0","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"1 0 1 0 0","odd"],["Text where a number should be",`5
9 8 7 6 hello`,0,"bad"],["Almost a number",`5
9 8 --4 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,261⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,261⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dMi4zMSw1MzkuMCw1OTgwLjBbOiJ5cCIsXTcwMDA1Miw3MDA1Miw3MDUyWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwxIHNpIDIgJSAzLSAsbm9odHlQIG5pICMgICApXWEgbmkgdiByb2YgMiAlIHZbKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},269:{x:"Insert x into the nondecreasing array and preserve its order.",in:"One integer array A. Next line gives an integer x.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. Input is nondecreasing. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
if not (1 <= n <= 10**5 and -10**6 <= x <= 10**6):
    raise ValueError("n or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
if a != sorted(a):
    raise ValueError("the numbers are not sorted")
`,t:[["New first entry",`1
2
1`,"1 2"],["New last entry",`2
1 2
3`,"1 2 3"],["Another copy of an existing value",`3
1 2 2
2`,"1 2 2 2"],["New first entry",`1
1
0`,"0 1"],["New last entry",`1
-1
1`,"-1 1"],["Another copy of an existing value",`2
0 0
0`,"0 0 0"],["Another copy of an existing value",`3
-1 0 1
-1`,"-1 -1 0 1"],["Another copy of an existing value",`3
-6 -4 -2
-4`,"-6 -4 -4 -2"],["Another copy of an existing value",`3
5 5 5
5`,"5 5 5 5"],["Another copy of an existing value",`4
0 1 2 3
2`,"0 1 2 2 3"],["Another copy of an existing value",`4
6 7 8 9
8`,"6 7 8 8 9"],["New entry between two values",`5
-3 0 2 2 5
3`,"-3 0 2 2 3 5"],["New entry between two values",`2
-1000000 1000000
0`,"-1000000 0 1000000"],["Another copy of an existing value",`5
1 2 4 6 28
1`,"1 1 2 4 6 28"],["Every value is negative",`5
-12 -7 -3 -3 -1
-3`,"-12 -7 -3 -3 -3 -1","neg"],["Negative and positive values of the same size",`6
-5 -5 -2 0 2 5
-3`,"-5 -5 -3 -2 0 2 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000`,"1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-1000000`,"-1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
-1000000 -1000000 1000000 1000000 1000000
1000000`,"-1000000 -1000000 1000000 1000000 1000000 1000000","max"],["A single value",`1
-1000000
-1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
-2 4 6 9
-2`,"-2 -2 4 6 9","neg"],["One positive value among negative ones",`4
-9 -6 -4 2
-9`,"-9 -9 -6 -4 2","neg"],["Only zeros",`4
0 0 0 0
0`,"0 0 0 0 0","zero"],["Zeros and negative values",`4
-4 -3 0 0
0`,"-4 -3 0 0 0","zero"],["Zeros and positive values",`4
0 0 3 5
0`,"0 0 0 3 5","zero"],["A single zero",`1
0
0`,"0 0","zero"],["Everything on one line","3 1 2 2 2","1 2 2 2","layout"],["One value on each line",`3
1
2
2
2`,"1 2 2 2","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +2
002`,"1 2 2 2","odd"],["Text where a number should be",`3
1 2 2
?`,0,"bad"],["Almost a number",`3
1 5a 2
2`,0,"bad"],["A number just below the limits",`3
-1000001 2 2
2`,0,"out"],["A number just above the limits",`3
1 2 2
1000001`,0,"out"],["The numbers are not sorted",`3
1 5 4
2`,0,"out"],["No numbers: the count is 0",`0
2`,0,"out"],["A negative count",`-1
2`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,262,0,s⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2
2`,0,"miss"],["The last number is missing",`3
1 2 2
`,0,"miss"],["A number with 31 digits",`3
1 2 2
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 2
2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,262,0,s⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjcuMyw2MDMuMCw2NDMwLjBbOiJ5cCIsXTg1MDAwMSw2NDAwMSw0MzAxWzoic3BldHMiLCIuc2V2b20gbiB0c29tIHRhIDplY2FscCBlaHQgcmV0ZmEgc2VpcnRuZSBlaHQgc2V2b20gbmVodCBnbml0cmVzbkkgLrWB4jAxID0gbiByb2Ygc25vc2lyYXBtb2MgNzEgdHNvbSB0YSBzZWthdCBoY3JhZXMgeXJhbmlCIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKXggLHdvbCh0cmVzbmkuYW5cZGltID0gaGdpaCAgICAgICAgblw6ZXNsZSAgICBuXDEgKyBkaW0gPSB3b2wgICAgICAgIG5cOnggPTwgXWRpbVthIGZpICAgIG5cMiAvLyApaGdpaCArIHdvbCggPSBkaW0gICAgblx4IG5haHQgcmVncmFsIHNpIHlydG5lIGVzb2h3IGVjYWxwIHRzcmlmIGVodCBkbmlmICMgICAgICAgICAgICA6aGdpaCA8IHdvbCBlbGlod25cbiAsMCA9IGhnaWggLHdvbG5cblwpIlxkZXRyb3MgdG9uIGVyYSBzcmVibXVuIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEoZGV0cm9zID0hIGEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPTwgeCA9PCA2KiowMS0gZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpXTEgKyBuW2F0YWQodG5pID0geG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNhbHAgZWh0IHJvZiBoY3JhZXMgeXJhbmlCIjoidCJ7WzoidHNpbCJ7"},270:{x:"Insert the values one at a time. After each insertion the array must be in nondecreasing order.",in:"One integer array A.",out:"Print the array after the last insertion.",lim:"1 ≤ n ≤ 3000, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 3000 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"2 2 3 3"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"-4 -2 0 1 3 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 0 1"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0 2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Separated duplicates and a singleton",`7
7 -4 7 0 -4 0 3`,"-4 -4 0 0 3 7 7"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12 -7 -3 -3 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5 -2 0 2 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000 1000000 1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2 4 6 9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9 -6 -4 2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0 3 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","-4 -2 0 1 3 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"-4 -2 0 1 3 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"-4 -2 0 1 3 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 five`,0,"bad"],["Almost a number",`6
5 -4 2.0 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`3001
⟦i,3001,0,9,263⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,263⟧`,n:3e3},s:"fV0wMDAzLDAwMywwM1s6Im4iLDA6ImZlciIsXX1dOTQuNSw4MDMuMCw5MTIwLjBbOiJ5cCIsXTQyNTUxMSw2NTU4LDY3NVs6InNwZXRzIiwiLnNyZWJtdW4gbiBzZGxvaCB0bHVzZXIgZWhUIC4wMDAzID0gbiByb2Ygbm9pbGxpbSA1LjQgLGxsYSBuaSBzZXZvbSAyL7LCbiBvdCBwdSA6dGkgcmV0ZmEgc2VpcnRuZSBlaHQgc2V2b20gZXJlaHQgZ25pdHJlc25pIHR1YiAsc25vc2lyYXBtb2MgMjEgdHNvbSB0YSBuaSBlY2FscCBoY2FlIHNkbmlmIGhjcmFlcyB5cmFuaUIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5cbmlhZ2EgcmVkcm8gbmkgc2kgeWFycmEgZWh0ICMgICAgKXYgLHdvbCh0cmVzbmkudGx1c2VyICAgIG5cZGltID0gaGdpaCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSArIGRpbSA9IHdvbCAgICAgICAgICAgIG5cOnYgPTwgXWRpbVt0bHVzZXIgZmkgICAgICAgIG5cMiAvLyApaGdpaCArIHdvbCggPSBkaW0gICAgICAgIG5cdiBuYWh0IHJlZ3JhbCBzaSB5cnRuZSBlc29odyBlY2FscCB0c3JpZiBlaHQgZG5pZiAjICAgICAgICA6aGdpaCA8IHdvbCBlbGlodyAgICBuXCl0bHVzZXIobmVsICwwID0gaGdpaCAsd29sICAgIG5cOmEgbmkgdiByb2ZuXF1bID0gdGx1c2VyblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDAwMyA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNhbHAgaGNhZSByb2YgaGNyYWVzIHlyYW5pQiI6InQie1s6InRzaWwiew=="},271:{x:"Remove the entry at k.",in:"One integer array A. Next line gives integer k.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k = int(data[n + 1])
if not (1 <= n <= 10**5 and 1 <= k <= n):
    raise ValueError("n or k is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
5
1`,"EMPTY"],["First",`3
1 2 3
1`,"2 3"],["Last",`3
1 2 3
3`,"1 2"],["One positive entry",`1
1
1`,"EMPTY"],["One negative entry",`1
-1
1`,"EMPTY"],["Two zero values",`2
0 0
2`,"0"],["Negative, zero and positive entries",`3
1 -1 0
1`,"-1 0"],["All entries are negative and even",`3
-4 -2 -6
3`,"-4 -2"],["All entries are copies of the same odd number",`3
5 5 5
1`,"5 5"],["Increasing from zero",`4
0 1 2 3
4`,"0 1 2"],["Decreasing",`4
9 8 7 6
1`,"8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5
5`,"2 -3 2 0"],["Both value limits occur",`2
-1000000 1000000
1`,"1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28
5`,"1 2 4 6"],["Every value is negative",`5
-7 -3 -12 -1 -3
1`,"-3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
1`,"-5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
4`,"1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
1`,"-1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
5`,"1000000 -1000000 1000000 -1000000","max"],["A single value",`1
-1000000
1`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6
3`,"4 9 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
3`,"-4 -9 -6","neg"],["Only zeros",`4
0 0 0 0
3`,"0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
3`,"0 -3 -4","zero"],["Zeros and positive values",`4
0 3 0 5
3`,"0 3 5","zero"],["A single zero",`1
0
1`,"EMPTY","zero"],["Everything on one line","3 1 2 3 1","2 3","layout"],["One value on each line",`3
1
2
3
1`,"2 3","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
001`,"2 3","odd"],["Text where a number should be",`3
1 2 3
abc`,0,"bad"],["Almost a number",`3
1 12x 3
1`,0,"bad"],["A number just below the limits",`3
-1000001 2 3
1`,0,"out"],["A number just above the limits",`3
1 2 1000001
1`,0,"out"],["k is just below its limits",`3
1 2 3
0`,0,"out"],["k is just above its limits",`3
1 2 3
4`,0,"out"],["k is negative",`3
1 2 3
-3`,0,"out"],["No numbers: the count is 0",`0
1`,0,"out"],["A negative count",`-1
1`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,264⟧
1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2
1`,0,"miss"],["The last number is missing",`3
1 2 3
`,0,"miss"],["A number with 31 digits",`3
1 2 3
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3
1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,264⟧
{h}`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzcuNCw3MTMuMCw3MjMwLjBbOiJ5cCIsXTgwMDA4LDgwMDgsODA4Wzoic3BldHMiLCIuc2V2b20gMSCSiOIgbiB0c29tIHRhIDp0ZmVsIGVodCBvdCBlY2FscCBlbm8gayBub2l0aXNvcCByZXRmYSB5cnRuZSB5cmV2ZSBzZXZvbSBnbml0ZWxlRCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGEoKih0bmlycG5cMSAtIGsgeGVkbmkgc2kgayBub2l0aXNvcCAjICAgICAgICAgICAgICAgICBdMSAtIGtbYSBsZWRuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID08IGsgPTwgMSBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMSArIG5bYXRhZCh0bmkgPSBrblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ4ZWRuaSBlaHQgdGEgZXRlbGVEIjoidCJ7WzoidHNpbCJ7"},272:{x:"Remove all maximum values.",in:"One decimal array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["A single zero",`1
0`,"EMPTY","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-3"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"0 -2 1"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"0 1 2"],["Decreasing",`4
9 8 7 6`,"8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0"],["Both value limits occur",`2
-10000 10000`,"-10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-3.75 0"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-7.5 -3 -12.25 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5 0 -2.5 2.5 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"EMPTY","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"-10000 -10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01 -0.01 0 -0.02","min"],["A single value",`1
-10000`,"EMPTY","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5 -2.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5 -9.5 -6.5","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-3.5 -4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 3.5 0","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","0 -2 1","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"0 -2 1","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"0 -2 1","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,265⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,265⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNTguNSw1MjQuMCw0NDAuMFs6InlwIixdODAwMDYsODAwNiw4MDZbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLnNyZWh0byBlaHQgeXBvYyBvdCBlbm8gLG11bWl4YW0gZWh0IHJvZiBlbm8gOnNlaXJ0bmUgbiBlaHQgcmV2byBzZXNzYXAgb3dUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gdHBlaygqKHRuaXJwblxdcG90ID0hIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXClhKHhhbSA9IHBvdG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2VyIGVodCBwZWVrIG5laHQgLG11bWl4YW0gZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},273:{x:"Remove all negative values.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"EMPTY"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"5 0 5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 0"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 0 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 1000000 1000000","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["Everything on one line","5 5 0 -2 5 1","5 0 5 1","layout"],["One value on each line",`5
5
0
-2
5
1`,"5 0 5 1","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"5 0 5 1","odd"],["Text where a number should be",`5
5 0 -2 5 two`,0,"bad"],["Almost a number",`5
5 0 1O 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,266⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,266⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjMuMyw4NjIuMCwyODIwLjBbOiJ5cCIsXTg1MDA5LDg2OTgsOTA5Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lbWl0IGhjYWUgc2VpcnRuZSBuIGV2b20gZGx1b2MgdHNpbCBkbG8gZWh0IG1vcmYgZW5vIHliIGVubyBzZWlydG5lIGVodCBnbml0ZWxlZCA7c3BldHMgbiBzZWthdCB0c2lsIHdlbiBhIGduaWRsaXVCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXTAgPT4gdiBmaSBhIG5pIHYgcm9mIHZbID0gdHBla25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJwZWVrIG90IHNlaXJ0bmUgZWh0IHlwb0MiOiJ0IntbOiJ0c2lsIns="},274:{x:"Remove all even values.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"3"],["Only even values occur",`3
-2 0 4`,"EMPTY"],["Mixed parity",`5
9 8 7 6 4`,"9 7"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"1 3"],["Decreasing",`4
9 8 7 6`,"9 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 5"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","5 9 8 7 6 4","9 7","layout"],["One value on each line",`5
9
8
7
6
4`,"9 7","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"9 7","odd"],["Text where a number should be",`5
9 8 7 6 hello`,0,"bad"],["Almost a number",`5
9 8 --4 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,267⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,267⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTQuMyw3MDMuMCwyMDMwLjBbOiJ5cCIsXTE2OTk4LDczMDksNjA5Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lbWl0IGhjYWUgc2VpcnRuZSBuIGV2b20gZGx1b2MgdHNpbCBkbG8gZWh0IG1vcmYgZW5vIHliIGVubyBzZWlydG5lIGVodCBnbml0ZWxlZCA7c3BldHMgbiBzZWthdCB0c2lsIHdlbiBhIGduaWRsaXVCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXTAgPSEgMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicGVlayBvdCBzZWlydG5lIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},275:{x:"Remove all perfect squares.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No squares",`2
-1 2`,"-1 2"],["A single zero",`1
0`,"EMPTY","zero"],["Repeated squares",`4
9 2 16 9`,"2"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"2 3"],["Decreasing",`4
9 8 7 6`,"8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2 6 28"],["Zero and the largest square",`5
-1 0 1 999999 1000000`,"-1 999999"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["Everything on one line","4 9 2 16 9","2","layout"],["One value on each line",`4
9
2
16
9`,"2","layout"],["The same numbers, written in unusual ways",`+4
009 +02 +16 009`,"2","odd"],["Text where a number should be",`4
9 2 16 ?`,0,"bad"],["Almost a number",`4
9 5a 16 9`,0,"bad"],["A number just below the limits",`4
-1000001 2 16 9`,0,"out"],["A number just above the limits",`4
9 2 16 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,268⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
9 2 16`,0,"miss"],["A number with 31 digits",`4
9 2 16 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 2 16 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,268⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNC42LDg5NC4wLDcxNTAuMFs6InlwIixdMzk5OTExLDgwMDIxLDAxMjFbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmVtaXQgaGNhZSBzZWlydG5lIG4gZXZvbSBkbHVvYyB0c2lsIGRsbyBlaHQgbW9yZiBlbm8geWIgZW5vIHNlaXJ0bmUgZWh0IGduaXRlbGVkIDtzcGV0cyBuIHNla2F0IHRzaWwgd2VuIGEgZ25pZGxpdUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gdHBlaygqKHRuaXJwblxdKXYoZXJhdXFzX3NpIHRvbiBmaSBhIG5pIHYgcm9mIHZbID0gdHBla25cblxuXHYgPT0gMiAqKiApdih0cnFzaS5odGFtIGRuYSAwID0+IHYgbnJ1dGVyICAgIG5cOil2KGVyYXVxc19zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwicGVlayBvdCBzZWlydG5lIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},276:{x:"Delete every occurrence of x.",in:"One integer array A. Next line gives an integer x.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
if not (1 <= n <= 10**5 and -10**6 <= x <= 10**6):
    raise ValueError("n or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1
1`,"EMPTY"],["No matching entry",`2
1 3
2`,"1 3"],["Repeated",`3
2 2 3
2`,"3"],["One positive entry",`1
1
0`,"1"],["One negative entry",`1
-1
1`,"-1"],["Two zero values",`2
0 0
0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0
-1`,"1 0"],["All entries are negative and even",`3
-4 -2 -6
-4`,"-2 -6"],["All entries are copies of the same odd number",`3
5 5 5
5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3
2`,"0 1 3"],["Decreasing",`4
9 8 7 6
8`,"9 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5
3`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000
0`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28
1`,"2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3
-3`,"-7 -12 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
-3`,"5 -5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000`,"-1000000 -1000000","max"],["A single value",`1
-1000000
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6
-2`,"4 9 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
-9`,"-4 2 -6","neg"],["Only zeros",`4
0 0 0 0
0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4
0`,"-3 -4","zero"],["Zeros and positive values",`4
0 3 0 5
0`,"3 5","zero"],["A single zero",`1
0
0`,"EMPTY","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"-5 5 -2 2 -6","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"-5 5 0 -2 2 0 -6","neg"],["Everything on one line","3 2 2 3 2","3","layout"],["One value on each line",`3
2
2
3
2`,"3","layout"],["The same numbers, written in unusual ways",`+3
002 +02 +3
002`,"3","odd"],["Text where a number should be",`3
2 2 3
five`,0,"bad"],["Almost a number",`3
2 2.0 3
2`,0,"bad"],["A number just below the limits",`3
-1000001 2 3
2`,0,"out"],["A number just above the limits",`3
2 2 3
1000001`,0,"out"],["No numbers: the count is 0",`0
2`,0,"out"],["A negative count",`-1
2`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,269⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 2
2`,0,"miss"],["The last number is missing",`3
2 2 3
`,0,"miss"],["A number with 31 digits",`3
2 2 3
-1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 2 3
2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,269⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODIuNSw3MDQuMCw0MDQwLjBbOiJ5cCIsXTkwMDAwMSw5MDAwMSw5MDAxWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lbWl0IGhjYWUgc2VpcnRuZSBuIGV2b20gZGx1b2MgdHNpbCBkbG8gZWh0IG1vcmYgZW5vIHliIGVubyBzZWlydG5lIGVodCBnbml0ZWxlZCA7c3BldHMgbiBzZWthdCB0c2lsIHdlbiBhIGduaWRsaXVCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXXggPSEgdiBmaSBhIG5pIHYgcm9mIHZbID0gdHBla25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHggcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID08IHggPTwgNioqMDEtIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0xICsgblthdGFkKHRuaSA9IHhuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInBlZWsgb3Qgc2VpcnRuZSBlaHQgeXBvQyI6InQie1s6InRzaWwiew=="},277:{x:"Remove all prime values.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"1 0 -2"],["One prime",`1
2`,"EMPTY"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"4 9"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"1 4 9 25"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"0 1"],["Decreasing",`4
9 8 7 6`,"9 8 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 4 6 28"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"1 -13"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 0 -2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 4 3 2 3 11 9","4 9","layout"],["One value on each line",`6
4
3
2
3
11
9`,"4 9","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"4 9","odd"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,270⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,270⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDE6ImZlciIsXX1dMS44MiwyLjMyLDcuMTJbOiJ5cCIsXTIxNDE0MSw1OTA2MSw3NjUzWzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gdHBlaygqKHRuaXJwblxdKXYoZW1pcnBfc2kgdG9uIGZpIGEgbmkgdiByb2YgdlsgPSB0cGVrblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMi4zNCw1MC41LDUzMy4wWzoieXAiLF0wNzAxNzQxLDkzNjI2MSwxOTQ1MVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiluKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyB0cGVrKCoodG5pcnBuXF0pdihlbWlycF9zaSB0b24gZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},278:{x:"Keep only the first occurrence of each value.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0","zero"],["All positions hold the same value",`3
3 3 3`,"3"],["Several distinct values share a count",`5
5 1 1 5 2`,"5 1 2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Separated duplicates and a singleton",`7
7 -4 7 0 -4 0 3`,"7 -4 0 3"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 5","zero"],["Everything on one line","5 5 1 1 5 2","5 1 2","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1 2","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"5 1 2","odd"],["Text where a number should be",`5
5 1 1 5 x`,0,"bad"],["Almost a number",`5
5 1 3.5 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,271⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,271⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjkuOCwzMTUuMCw0MTUwLjBbOiJ5cCIsXTg1Nzk1MSw3MDA2MSwwMTYxWzoic3BldHMiLCIuc2V1bGF2IHRuZXJlZmZpZCBuIHRzb20gdGEgc2Rsb2ggdEkgLmVnYXJldmEgbm8gcGV0cyBlbm8gc2VrYXQgdGVzIGEgcm8geXJhbm9pdGNpZCBhIG5pIHB1IGV1bGF2IGEgZ25pa29vbCA7c2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXHN5YXRzIHN5YXdsYSB5cnRuZSB0c3JpZiBlaHQgOnl0cG1lIHJldmVuICMgICAgICAgICAgICAgICAgICl0cGVrKih0bmlycG5cKXYoZG5lcHBhLnRwZWsgICAgICAgIG5cKXYoZGRhLm5lZXMgICAgICAgIG5cOm5lZXMgbmkgdG9uIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cXVsgPSB0cGVrblwpKHRlcyA9IG5lZXNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibmVlcyBzZXVsYXYgZWh0IHJlYm1lbWVSIjoidCJ7WzoidHNpbCJ7"},279:{x:"Delete every occurrence of values that occur more than once.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0","zero"],["All positions hold the same value",`3
3 3 3`,"EMPTY"],["Several distinct values share a count",`5
5 1 1 5 2`,"2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Separated duplicates and a singleton",`7
7 -4 7 0 -4 0 3`,"3"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -12 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["Everything on one line","5 5 1 1 5 2","2","layout"],["One value on each line",`5
5
1
1
5
2`,"2","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"2","odd"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,272⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,272⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTguOCw2LjAsMzA2MC4wWzoieXAiLF0wNzc5MzEsNjAwNDEsMDE0MVs6InNwZXRzIiwiLnNldWxhdiBuIHRzb20gdGEgZGxvaCB0c2lsIHdlbiBlaHQgZG5hIHlyYW5vaXRjaWQgZWhUIC5lZ2FyZXZhIG5vIHBldHMgZW5vIHNla2F0IHlyYW5vaXRjaWQgYSBuaSBwdSBldWxhdiBhIGduaWtvb2wgO3NlaXJ0bmUgbiBlaHQgcmV2byBzZXNzYXAgb3dUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gdHBlaygqKHRuaXJwblxdMSA9PSBddltzdG51b2MgZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXDEgKyApMCAsdih0ZWcuc3RudW9jID0gXXZbc3RudW9jICAgIG5cOmEgbmkgdiByb2ZuXGRlZGRhIGVyZXcgeWVodCByZWRybyBlaHQgbmkgc3llayBzdGkgc3BlZWsgeXJhbm9pdGNpZCBhICMgICAgICAgICAgICAgICAgICB9eyA9IHN0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZW5vIGVsZ25pcyBlaHQgcGVlayBuZWh0ICx0c3JpZiB0bnVvQyI6InQie1s6InRzaWwiew=="},280:{x:"Put ones first. Preserve order within each group.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["All ones",`3
1 1 1`,"1 1 1"],["Mixed values",`7
3 0 4 1 -6 0 5`,"1 3 0 4 -6 0 5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"1 0 2 3"],["Decreasing",`4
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
0 3 0 5`,"0 3 0 5","zero"],["Everything on one line","7 3 0 4 1 -6 0 5","1 3 0 4 -6 0 5","layout"],["One value on each line",`7
3
0
4
1
-6
0
5`,"1 3 0 4 -6 0 5","layout"],["The same numbers, written in unusual ways",`+7
003 -0 +4 001 -06 -0 5`,"1 3 0 4 -6 0 5","odd"],["Text where a number should be",`7
3 0 4 1 -6 0 hello`,0,"bad"],["Almost a number",`7
3 0 4 --4 -6 0 5`,0,"bad"],["A number just below the limits",`7
-1000001 0 4 1 -6 0 5`,0,"out"],["A number just above the limits",`7
3 0 4 1 -6 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,273⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`7
3 0 4 1 -6 0`,0,"miss"],["A number with 31 digits",`7
3 0 4 1 -6 0 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 0 4 1 -6 0 5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,273⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMzguNSw0MDQuMCw3MTQwLjBbOiJ5cCIsXTcwMDAyMSw3MDAyMSw3MDIxWzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5wdW9yZyBzdGkgZm8gcmVkcm8gZWh0IGduaXBlZWsgaGNhZSAsc2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV0xID0hIHYgZmkgYSBuaSB2IHJvZiB2WyogLF0xID09IHYgZmkgYSBuaSB2IHJvZiB2WyoodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVodG8gZWh0IHJldGZhIGVubyBzcHVvcmcgZWh0IHlwb0MiOiJ0IntbOiJ0c2lsIns="},281:{x:"Put nonzero evens first, then zeros, then odds. Preserve order within each group.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["All ones",`3
1 1 1`,"1 1 1"],["Mixed values",`7
3 0 4 1 -6 0 5`,"4 -6 0 0 3 1 5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"0 1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"2 0 1 3"],["Decreasing",`4
9 8 7 6`,"8 6 9 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 2 0 -3 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2 4 6 28 1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12 -7 -3 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-2 2 0 5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 -2 6 9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 2 -6 -9","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 0 0 -3","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0 3 5","zero"],["Everything on one line","7 3 0 4 1 -6 0 5","4 -6 0 0 3 1 5","layout"],["One value on each line",`7
3
0
4
1
-6
0
5`,"4 -6 0 0 3 1 5","layout"],["The same numbers, written in unusual ways",`+7
003 -0 +4 001 -06 -0 5`,"4 -6 0 0 3 1 5","odd"],["Text where a number should be",`7
3 0 4 1 -6 0 ?`,0,"bad"],["Almost a number",`7
3 0 4 5a -6 0 5`,0,"bad"],["A number just below the limits",`7
-1000001 0 4 1 -6 0 5`,0,"out"],["A number just above the limits",`7
3 0 4 1 -6 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,274⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`7
3 0 4 1 -6 0`,0,"miss"],["A number with 31 digits",`7
3 0 4 1 -6 0 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 0 4 1 -6 0 5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,274⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjIuNiwxMTUuMCw4OTQwLjBbOiJ5cCIsXTAxMDA0MSwwMTA0MSwwMTQxWzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5wdW9yZyBzdGkgZm8gcmVkcm8gZWh0IGduaXBlZWsgaGNhZSAsc2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBlZXJoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblwpc2RkbyogLHNvcmV6KiAsc25ldmUqKHRuaXJwblxdMCA9ISAyICUgdiBmaSBhIG5pIHYgcm9mIHZbID0gc2Rkb25cXTAgPT0gdiBmaSBhIG5pIHYgcm9mIHZbID0gc29yZXpuXF0wID0hIHYgZG5hIDAgPT0gMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHNuZXZlblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRvIGVodCByZXRmYSBlbm8gc3B1b3JnIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},282:{x:"Put multiples of 3 first. Preserve order within each group.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["All ones",`3
1 1 1`,"1 1 1"],["Mixed values",`7
3 0 4 1 -6 0 5`,"3 0 -6 0 4 1 5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"0 1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 3 1 2"],["Decreasing",`4
9 8 7 6`,"9 6 8 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 0 2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"6 1 2 4 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3 -12 -3 -7 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0 5 -5 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9 6 4 -2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9 -6 -4 2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["Everything on one line","7 3 0 4 1 -6 0 5","3 0 -6 0 4 1 5","layout"],["One value on each line",`7
3
0
4
1
-6
0
5`,"3 0 -6 0 4 1 5","layout"],["The same numbers, written in unusual ways",`+7
003 -0 +4 001 -06 -0 5`,"3 0 -6 0 4 1 5","odd"],["Text where a number should be",`7
3 0 4 1 -6 0 five`,0,"bad"],["Almost a number",`7
3 0 4 2.0 -6 0 5`,0,"bad"],["A number just below the limits",`7
-1000001 0 4 1 -6 0 5`,0,"out"],["A number just above the limits",`7
3 0 4 1 -6 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,275⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`7
3 0 4 1 -6 0`,0,"miss"],["A number with 31 digits",`7
3 0 4 1 -6 0 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 0 4 1 -6 0 5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,275⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTUuNiw2NTQuMCw0NjQwLjBbOiJ5cCIsXTcwMDAyMSw3MDAyMSw3MDIxWzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5wdW9yZyBzdGkgZm8gcmVkcm8gZWh0IGduaXBlZWsgaGNhZSAsc2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV0wID0hIDMgJSB2IGZpIGEgbmkgdiByb2YgdlsqICxdMCA9PSAzICUgdiBmaSBhIG5pIHYgcm9mIHZbKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyZWh0byBlaHQgcmV0ZmEgZW5vIHNwdW9yZyBlaHQgeXBvQyI6InQie1s6InRzaWwiew=="},283:{x:"Reverse the order of every entry.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"2 2 3 3"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -2 0 3 -4 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"0 -1 1"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -2 -4"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"3 2 1 0"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5 0 2 -3 2"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28 6 4 2 1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3 -1 -12 -3 -7","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 2 -2 0 -5 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6 -2 9 4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 2 -9 -4","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 0 -3 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"5 0 3 0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -2 0 3 -4 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -2 0 3 -4 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -2 0 3 -4 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 abc`,0,"bad"],["Almost a number",`6
5 -4 12x 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,276⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,276⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTAuNiwzNTQuMCw0NTQwLjBbOiJ5cCIsXTkwMDAxMSw5MDAxMSw5MDExWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuc3Bhd3MgMi9uIHRzb20gdGEgZXJhIGVyZWh0IG9zICxlY2FscCBuaSBzZWlydG5lIG93dCBzdHVwIHBhd3MgaGNhRSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXDEgPS0gdGhnaXIgICAgblwxID0rIHRmZWwgICAgblxddGZlbFthICxddGhnaXJbYSA9IF10aGdpclthICxddGZlbFthICAgIG5cOnRoZ2lyIDwgdGZlbCBlbGlod25cMSAtIG4gLDAgPSB0aGdpciAsdGZlbG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZG5lIGh0b2IgbW9yZiBwYXdTIjoidCJ7WzoidHNpbCJ7"},284:{x:"Reverse the even entries within their original slots. Other positions stay fixed.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"5 -2 3 0 -4 1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -2 -4"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"2 1 0 3"],["Decreasing",`4
9 8 7 6`,"9 6 7 8"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0 -3 2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 28 6 4 2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 2 -2 0 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6 9 -2 4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 -9 2 -4","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","5 -2 3 0 -4 1","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 -2 3 0 -4 1","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"5 -2 3 0 -4 1","odd"],["Text where a number should be",`6
5 -4 3 0 -2 x`,0,"bad"],["Almost a number",`6
5 -4 3.5 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,277⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,277⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzUuNiw0NTUuMCw1MjUwLjBbOiJ5cCIsXTI1MDU1MSwyMTU1MSw4NjUxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGxhIG5pIHNwZXRzIG4gdHNvbSB0YSBvcyAsZW1pdCBhIHRhIHBldHMgZW5vICxyZWh0byBoY2FlIHNkcmF3b3QgZXZvbSBzbm9pdGlzb3Agb3d0IGVoVCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXCkwID09IDIgJSB2IDp2IGFkYm1hbChlcmVod19lc3JldmVyblxuXG5cMSA9LSB0aGdpciAgICAgICAgICAgIG5cMSA9KyB0ZmVsICAgICAgICAgICAgblxddGZlbFthICxddGhnaXJbYSA9IF10aGdpclthICxddGZlbFthICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblwxID0tIHRoZ2lyICAgICAgICAgICAgblw6KV10aGdpclthKHRzZXQgdG9uIGZpbGUgICAgICAgIG5cMSA9KyB0ZmVsICAgICAgICAgICAgblw6KV10ZmVsW2EodHNldCB0b24gZmkgICAgICAgIG5cOnRoZ2lyIDwgdGZlbCBlbGlodyAgICBuXDEgLSBuICwwID0gdGhnaXIgLHRmZWwgICAgblxzZG5lIGh0b2IgbW9yZiAsdHNldCBlaHQgc3NhcCB0YWh0IHNlaXJ0bmUgZWh0IHBhd3MgIyAgICAgOil0c2V0KGVyZWh3X2VzcmV2ZXIgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBnbmlwcGlrcyAsc2RuZSBodG9iIG1vcmYgcGF3UyI6InQie1s6InRzaWwiew=="},285:{x:"Reverse the positive entries within their original slots. Other positions stay fixed.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"2 2 3 3"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -4 3 0 -2 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 3 2 1"],["Decreasing",`4
9 8 7 6`,"6 7 8 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5 -3 2 0 2"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28 6 4 2 1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2 -5 0 -2 5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6 9 -2 4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 5 0 3","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 0 -2 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 0 -2 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -4 3 0 -2 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,278⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,278⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODEuNiw2ODQuMCw5OTQwLjBbOiJ5cCIsXTM0MDU1MSw4MDU1MSw4NTUxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGxhIG5pIHNwZXRzIG4gdHNvbSB0YSBvcyAsZW1pdCBhIHRhIHBldHMgZW5vICxyZWh0byBoY2FlIHNkcmF3b3QgZXZvbSBzbm9pdGlzb3Agb3d0IGVoVCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXCkwID4gdiA6diBhZGJtYWwoZXJlaHdfZXNyZXZlcm5cblxuXDEgPS0gdGhnaXIgICAgICAgICAgICBuXDEgPSsgdGZlbCAgICAgICAgICAgIG5cXXRmZWxbYSAsXXRoZ2lyW2EgPSBddGhnaXJbYSAsXXRmZWxbYSAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSA9LSB0aGdpciAgICAgICAgICAgIG5cOilddGhnaXJbYSh0c2V0IHRvbiBmaWxlICAgICAgICBuXDEgPSsgdGZlbCAgICAgICAgICAgIG5cOilddGZlbFthKHRzZXQgdG9uIGZpICAgICAgICBuXDp0aGdpciA8IHRmZWwgZWxpaHcgICAgblwxIC0gbiAsMCA9IHRoZ2lyICx0ZmVsICAgIG5cc2RuZSBodG9iIG1vcmYgLHRzZXQgZWh0IHNzYXAgdGFodCBzZWlydG5lIGVodCBwYXdzICMgICAgIDopdHNldChlcmVod19lc3JldmVyIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgZ25pcHBpa3MgLHNkbmUgaHRvYiBtb3JmIHBhd1MiOiJ0IntbOiJ0c2lsIns="},286:{x:"Rotate the array left by k places.",in:"One integer array A. Next line gives integer k.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 0 ≤ k ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k = int(data[n + 1])
if not (1 <= n <= 10**5 and 0 <= k <= 10**9):
    raise ValueError("n or k is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The day offset is zero",`2
1 2
0`,"1 2"],["Full turn",`2
1 2
2`,"1 2"],["More than length",`3
1 2 3
4`,"2 3 1"],["One positive, shift 0",`1
1
0`,"1"],["One negative, shift 1",`1
-1
1`,"-1"],["Two zeros, shift 3",`2
0 0
3`,"0 0"],["Three signs, shift 3",`3
1 -1 0
3`,"1 -1 0"],["Negative evens, shift 4",`3
-4 -2 -6
4`,"-2 -6 -4"],["Equal odd entries, shift 1000000000",`3
5 5 5
1000000000`,"5 5 5"],["Increasing from zero, shift 2",`4
0 1 2 3
2`,"2 3 0 1"],["Decreasing, shift 1",`4
9 8 7 6
1`,"8 7 6 9"],["Repeated nonadjacent value, shift 5",`5
2 -3 2 0 5
5`,"2 -3 2 0 5"],["Value limits, shift 4",`2
-1000000 1000000
4`,"-1000000 1000000"],["Mixed number properties, shift 3",`5
1 2 4 6 28
3`,"6 28 1 2 4"],["Every value is negative",`5
-7 -3 -12 -1 -3
7`,"-12 -1 -3 -7 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7`,"-5 0 -2 2 -5 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
0`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000
7`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
3`,"6 4 9 -2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
3`,"-6 -4 -9 2","neg"],["Only zeros",`4
0 0 0 0
3`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
3`,"-4 0 -3 0","zero"],["Zeros and positive values",`4
0 3 0 5
3`,"5 0 3 0","zero"],["A single zero",`1
0
3`,"0","zero"],["k is 0",`7
-5 5 0 -2 2 0 -6
0`,"-5 5 0 -2 2 0 -6","zero"],["Everything on one line","3 1 2 3 4","2 3 1","layout"],["One value on each line",`3
1
2
3
4`,"2 3 1","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004`,"2 3 1","odd"],["Text where a number should be",`3
1 2 3
hello`,0,"bad"],["Almost a number",`3
1 --4 3
4`,0,"bad"],["A number just below the limits",`3
-1000001 2 3
4`,0,"out"],["A number just above the limits",`3
1 2 1000001
4`,0,"out"],["k is just below its limits",`3
1 2 3
-1`,0,"out"],["k is just above its limits",`3
1 2 3
1000000001`,0,"out"],["No numbers: the count is 0",`0
4`,0,"out"],["A negative count",`-1
4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,279⟧
4`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2
4`,0,"miss"],["The last number is missing",`3
1 2 3
`,0,"miss"],["A number with 31 digits",`3
1 2 3
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3
4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,279⟧
1000000000`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMzMuMywxMjMuMCwzMzMwLjBbOiJ5cCIsXTkwMDA4LDkwMDgsOTA4Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHlwb2MgZWh0IGRuYSAsc3BldHMgbiBzZWthdCBzdHJhcCBvd3QgZWh0IGduaXlwb0MgLnNyZXR0YW0gayBmbyByZWRuaWFtZXIgZWh0IHlsbm8gb3MgLGduaWh0b24gc2VnbmFoYyBzZWNhbHAgbiB5YiBnbmlucnVUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldazpbYSogLF06a1thKih0bmlycG5cbnJ1dCBsbHVmIGEgc2kgdGZlbCBzZWNhbHAgbiAjICAgICAgICAgICAgICAgICAgICAgICBuID0lIGtuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik5KiowMSA9PCBrID08IDAgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpXTEgKyBuW2F0YWQodG5pID0ga25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwib3d0IG5pIHlhcnJhIGVodCB0dUMiOiJ0IntbOiJ0c2lsIns="},287:{x:"Rotate the array right by k places.",in:"One integer array A. Next line gives integer k.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 0 ≤ k ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k = int(data[n + 1])
if not (1 <= n <= 10**5 and 0 <= k <= 10**9):
    raise ValueError("n or k is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The day offset is zero",`2
1 2
0`,"1 2"],["Full turn",`2
1 2
2`,"1 2"],["More than length",`3
1 2 3
4`,"3 1 2"],["One positive, shift 0",`1
1
0`,"1"],["One negative, shift 1",`1
-1
1`,"-1"],["Two zeros, shift 3",`2
0 0
3`,"0 0"],["Three signs, shift 3",`3
1 -1 0
3`,"1 -1 0"],["Negative evens, shift 4",`3
-4 -2 -6
4`,"-6 -4 -2"],["Equal odd entries, shift 1000000000",`3
5 5 5
1000000000`,"5 5 5"],["Increasing from zero, shift 2",`4
0 1 2 3
2`,"2 3 0 1"],["Decreasing, shift 1",`4
9 8 7 6
1`,"6 9 8 7"],["Repeated nonadjacent value, shift 5",`5
2 -3 2 0 5
5`,"2 -3 2 0 5"],["Value limits, shift 4",`2
-1000000 1000000
4`,"-1000000 1000000"],["Mixed number properties, shift 3",`5
1 2 4 6 28
3`,"4 6 28 1 2"],["Every value is negative",`5
-7 -3 -12 -1 -3
7`,"-1 -3 -7 -3 -12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7`,"-5 5 -5 0 -2 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
0`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000
7`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
3`,"9 -2 6 4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
3`,"-9 2 -6 -4","neg"],["Only zeros",`4
0 0 0 0
3`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
3`,"-3 0 -4 0","zero"],["Zeros and positive values",`4
0 3 0 5
3`,"3 0 5 0","zero"],["A single zero",`1
0
3`,"0","zero"],["k is 0",`7
-5 5 0 -2 2 0 -6
0`,"-5 5 0 -2 2 0 -6","zero"],["Everything on one line","3 1 2 3 4","3 1 2","layout"],["One value on each line",`3
1
2
3
4`,"3 1 2","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004`,"3 1 2","odd"],["Text where a number should be",`3
1 2 3
?`,0,"bad"],["Almost a number",`3
1 5a 3
4`,0,"bad"],["A number just below the limits",`3
-1000001 2 3
4`,0,"out"],["A number just above the limits",`3
1 2 1000001
4`,0,"out"],["k is just below its limits",`3
1 2 3
-1`,0,"out"],["k is just above its limits",`3
1 2 3
1000000001`,0,"out"],["No numbers: the count is 0",`0
4`,0,"out"],["A negative count",`-1
4`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,280⟧
4`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2
4`,0,"miss"],["The last number is missing",`3
1 2 3
`,0,"miss"],["A number with 31 digits",`3
1 2 3
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3
4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,280⟧
1000000000`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDIuNCw5MzMuMCwyMzMwLjBbOiJ5cCIsXTkwMDA4LDkwMDgsOTA4Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHlwb2MgZWh0IGRuYSAsc3BldHMgbiBzZWthdCBzdHJhcCBvd3QgZWh0IGduaXlwb0MgLnNyZXR0YW0gayBmbyByZWRuaWFtZXIgZWh0IHlsbm8gb3MgLGduaWh0b24gc2VnbmFoYyBzZWNhbHAgbiB5YiBnbmlucnVUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldayAtIG46W2EqICxdOmsgLSBuW2EqKHRuaXJwblxucnV0IGxsdWYgYSBzaSB0aGdpciBzZWNhbHAgbiAjICAgICAgICAgICAgICAgICAgICAgICBuID0lIGtuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik5KiowMSA9PCBrID08IDAgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpXTEgKyBuW2F0YWQodG5pID0ga25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwib3d0IG5pIHlhcnJhIGVodCB0dUMiOiJ0IntbOiJ0c2lsIns="},288:{x:"Label even numbers yellow and odd numbers white.",in:"One integer array A.",out:"Prefix every even entry with `Y:` and every odd entry with `W:`. Keep the input order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"W:3"],["Only even values occur",`3
-2 0 4`,"Y:-2 Y:0 Y:4"],["Mixed parity",`5
9 8 7 6 4`,"W:9 Y:8 W:7 Y:6 Y:4"],["One positive entry",`1
1`,"W:1"],["One negative entry",`1
-1`,"W:-1"],["Two zero values",`2
0 0`,"Y:0 Y:0"],["Negative, zero and positive entries",`3
1 -1 0`,"W:1 W:-1 Y:0"],["All entries are negative and even",`3
-4 -2 -6`,"Y:-4 Y:-2 Y:-6"],["All entries are copies of the same odd number",`3
5 5 5`,"W:5 W:5 W:5"],["Increasing from zero",`4
0 1 2 3`,"Y:0 W:1 Y:2 W:3"],["Decreasing",`4
9 8 7 6`,"W:9 Y:8 W:7 Y:6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"Y:2 W:-3 Y:2 Y:0 W:5"],["Both value limits occur",`2
-1000000 1000000`,"Y:-1000000 Y:1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"W:1 Y:2 Y:4 Y:6 Y:28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"W:-7 W:-3 Y:-12 W:-1 W:-3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"W:5 W:-5 Y:0 Y:-2 Y:2 W:-5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"Y:1000000 Y:1000000 Y:1000000 Y:1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"Y:-1000000 Y:-1000000 Y:-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"Y:1000000 Y:-1000000 Y:1000000 Y:-1000000 Y:1000000","max"],["A single value",`1
-1000000`,"Y:-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"Y:4 W:9 Y:-2 Y:6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"Y:-4 W:-9 Y:2 Y:-6","neg"],["Only zeros",`4
0 0 0 0`,"Y:0 Y:0 Y:0 Y:0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"Y:0 W:-3 Y:0 Y:-4","zero"],["Zeros and positive values",`4
0 3 0 5`,"Y:0 W:3 Y:0 W:5","zero"],["A single zero",`1
0`,"Y:0","zero"],["Everything on one line","5 9 8 7 6 4","W:9 Y:8 W:7 Y:6 Y:4","layout"],["One value on each line",`5
9
8
7
6
4`,"W:9 Y:8 W:7 Y:6 Y:4","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"W:9 Y:8 W:7 Y:6 Y:4","odd"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,281⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,281⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNzEuMyw4NjIuMCw1ODIwLjBbOiJ5cCIsXTcwMDA1LDcwMDUsNzA1Wzoic3BldHMiLCIuc3R4ZXQgdHJvaHMgbiBzZGxvaCB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV1hIG5pIHYgcm9mICl2KHJ0cyArICkiXDpXIlwgZXNsZSAwID09IDIgJSB2IGZpICJcOlkiXChbKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},289:{x:"Separate even and odd values while preserving their order.",in:"One integer array A.",out:"Print evens on line 1 and odds on line 2. Use `EMPTY` for an empty row.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,`EMPTY
3`],["Only even values occur",`3
-2 0 4`,`-2 0 4
EMPTY`],["Mixed parity",`5
9 8 7 6 4`,`8 6 4
9 7`],["One positive entry",`1
1`,`EMPTY
1`],["One negative entry",`1
-1`,`EMPTY
-1`],["Two zero values",`2
0 0`,`0 0
EMPTY`],["Negative, zero and positive entries",`3
1 -1 0`,`0
1 -1`],["All entries are negative and even",`3
-4 -2 -6`,`-4 -2 -6
EMPTY`],["All entries are copies of the same odd number",`3
5 5 5`,`EMPTY
5 5 5`],["Increasing from zero",`4
0 1 2 3`,`0 2
1 3`],["Decreasing",`4
9 8 7 6`,`8 6
9 7`],["A value repeats after a gap",`5
2 -3 2 0 5`,`2 2 0
-3 5`],["Both value limits occur",`2
-1000000 1000000`,`-1000000 1000000
EMPTY`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`2 4 6 28
1`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-12
-7 -3 -1 -3`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`0 -2 2
5 -5 -5`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1000000 1000000 1000000 1000000
EMPTY`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`-1000000 -1000000 -1000000
EMPTY`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1000000 -1000000 1000000 -1000000 1000000
EMPTY`,"max"],["A single value",`1
-1000000`,`-1000000
EMPTY`,"one"],["One negative value among positive ones",`4
4 9 -2 6`,`4 -2 6
9`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-4 2 -6
-9`,"neg"],["Only zeros",`4
0 0 0 0`,`0 0 0 0
EMPTY`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0 0 -4
-3`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0 0
3 5`,"zero"],["A single zero",`1
0`,`0
EMPTY`,"zero"],["Everything on one line","5 9 8 7 6 4",`8 6 4
9 7`,"layout"],["One value on each line",`5
9
8
7
6
4`,`8 6 4
9 7`,"layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,`8 6 4
9 7`,"odd"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,282⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,282⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjMuNiwxNzQuMCw3NTQwLjBbOiJ5cCIsXTAxMDAyMSwwMTAyMSwwMTIxWzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5zZWlydG5lIG4gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHNkZG8oKih0bmlycG5cKSldIlxZVFBNRSJcWyBybyBzbmV2ZSgqKHRuaXJwblxdMCA9ISAyICUgdiBmaSBhIG5pIHYgcm9mIHZbID0gc2Rkb25cXTAgPT0gMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHNuZXZlblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIHJvZiB0c2lsIGVuTyI6InQie1s6InRzaWwiew=="},290:{x:"Reverse the even and odd entries separately in their original slots.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"1"],["Equal entries occupy different positions",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"1 -2 3 0 -4 5"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -2 -4"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"2 3 0 1"],["Decreasing",`4
9 8 7 6`,"7 6 9 8"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0 5 2 2 -3"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 28 6 4 2"],["Separated duplicates and a singleton",`7
7 -4 7 0 -4 0 3`,"3 0 7 -4 0 -4 7"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3 -1 -12 -3 -7","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5 2 -2 0 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6 9 -2 4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 -9 2 -4","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 5 0 3","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","1 -2 3 0 -4 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -2 3 0 -4 5","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"1 -2 3 0 -4 5","odd"],["Text where a number should be",`6
5 -4 3 0 -2 x`,0,"bad"],["Almost a number",`6
5 -4 3.5 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,283⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,283⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjIuOSw2OTYuMCwzMTcwLjBbOiJ5cCIsXTM0MDAzMiw5MDAzMiw3MDMyWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGxhIG5pIHNwZXRzIG4gdHNvbSB0YSBvcyAsZW1pdCBhIHRhIHBldHMgZW5vICxyZWh0byBoY2FlIHNkcmF3b3QgZXZvbSBzbm9pdGlzb3Agb3d0IGVoVCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXCkwID0hIDIgJSB2IDp2IGFkYm1hbChlcmVod19lc3JldmVyblwpMCA9PSAyICUgdiA6diBhZGJtYWwoZXJlaHdfZXNyZXZlcm5cblxuXDEgPS0gdGhnaXIgICAgICAgICAgICBuXDEgPSsgdGZlbCAgICAgICAgICAgIG5cXXRmZWxbYSAsXXRoZ2lyW2EgPSBddGhnaXJbYSAsXXRmZWxbYSAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSA9LSB0aGdpciAgICAgICAgICAgIG5cOilddGhnaXJbYSh0c2V0IHRvbiBmaWxlICAgICAgICBuXDEgPSsgdGZlbCAgICAgICAgICAgIG5cOilddGZlbFthKHRzZXQgdG9uIGZpICAgICAgICBuXDp0aGdpciA8IHRmZWwgZWxpaHcgICAgblwxIC0gbiAsMCA9IHRoZ2lyICx0ZmVsICAgIG5cc2RuZSBodG9iIG1vcmYgLHRzZXQgZWh0IHNzYXAgdGFodCBzZWlydG5lIGVodCBwYXdzICMgICAgIDopdHNldChlcmVod19lc3JldmVyIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgZ25pcHBpa3MgLHNkbmUgaHRvYiBtb3JmIHBhd1MiOiJ0IntbOiJ0c2lsIns="},291:{x:"Exchange every minimum with the maximum and vice versa.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
0`,"0","zero"],["All positions hold the same value",`3
3 3 3`,"3 3 3"],["Several distinct values share a count",`5
5 1 1 5 2`,"1 5 5 1 2"],["One positive entry",`1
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
1 2 4 6 28`,"28 2 4 6 1"],["Separated duplicates and a singleton",`7
7 -4 7 0 -4 0 3`,"-4 7 -4 0 7 0 3"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -1 -12 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 5 0 -2 2 5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 1000000 -1000000 1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 -2 9 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 2 -9 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 -4 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"5 3 5 0","zero"],["Everything on one line","5 5 1 1 5 2","1 5 5 1 2","layout"],["One value on each line",`5
5
1
1
5
2`,"1 5 5 1 2","layout"],["The same numbers, written in unusual ways",`+5
005 +01 +1 005 +02`,"1 5 5 1 2","odd"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,284⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,284⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTAuNiw0MzQuMCwzNDQwLjBbOiJ5cCIsXTgwMDA0MSw4MDA0MSw4MDQxWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lZ25haGN4ZSBlaHQgZG5hIG11bWl4YW0gZWh0ICxtdW1pbmltIGVodCA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBlZXJoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpXWEgbmkgdiByb2YgdiBlc2xlIGhnaWggPT0gdiBmaSB3b2wgZXNsZSB3b2wgPT0gdiBmaSBoZ2loWyoodG5pcnBuXClhKHhhbSAsKWEobmltID0gaGdpaCAsd29sblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInBhd3MgbmVodCAsaHRvYiBkbmlGIjoidCJ7WzoidHNpbCJ7"},292:{x:"Round each entry to the nearest integer, breaking half ties away from zero.",in:"One decimal array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero remains zero",`1
0`,"0","zero"],["Exact halves round away from zero",`2
-1.5 1.5`,"-2 2"],["Values on opposite sides of a half",`3
1.49 -1.51 2`,"1 -2 2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-10000 10000`,"-10000 10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-4 0 1 1"],["Both sides of the half-unit ties",`7
-0.51 -0.5 -0.49 0 0.49 0.5 0.51`,"-1 -1 0 0 0 1 1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-8 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"5 -5 0 -3 3 -5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000 10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-10000 -10000 -10000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000 -10000 10000 -10000 10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0 0 0 0 0","min"],["A single value",`1
-10000`,"-10000","one"],["Halves on both sides of zero",`6
0.5 -0.5 2.5 -2.5 3.5 -0.49`,"1 -1 3 -3 4 0","neg"],["Just below and above a half",`4
0.49 0.51 9999.5 -9999.5`,"0 1 10000 -10000","min"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"5 10 -3 7","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-5 -10 3 -7","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0 -4 0 -5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 4 0 6","zero"],["Everything on one line","3 1.49 -1.51 2","1 -2 2","layout"],["One value on each line",`3
1.49
-1.51
2`,"1 -2 2","layout"],["The same numbers, written in unusual ways",`+3
+1.490 -1.5100 +2.0`,"1 -2 2","odd"],["Text where a number should be",`3
1.49 -1.51 hello`,0,"bad"],["Almost a number",`3
1.49 --1.5 2`,0,"bad"],["A number just below the limits",`3
-10000.01 -1.51 2`,0,"out"],["A number just above the limits",`3
1.49 -1.51 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,285⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1.49 -1.51`,0,"miss"],["A number too large for a float",`3
1.49 -1.51 1e400`,0,"over"],["nan, which stands for “not a number”",`3
1.49 -1.51 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1.49 -1.51 2`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,285⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMy4xMSw4MDkuMCw1ODAuMFs6InlwIixdODAwMDQxLDgwMDQxLDgwNDFbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLnJ1b2JoZ2llbiBuZXZlIGVodCBvdCBzZXZsYWggc2RudW9yIHRpIGVzdWFjZWIgLDAgb3RuaSA1LjAgZG5hIDIgb3RuaSA1LjIgc25ydXQgKShkbnVvciBud28gcydub2h0eVAgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldYSBuaSB2IHJvZiApdih0c2VyYWVuWyoodG5pcnBuXG5cblxlemlzIGVzbGUgMCA8IHYgZmkgZXppcy0gbnJ1dGVyICAgIG5cMiBzaSAwMDEgLy8gKTA1ICsgMDUxKCBkbmEgLDA1MSBzaSA1LjEgOnNodGRlcmRudWggZWxvaHcgbmkgIyAgIDAwMSAvLyApMDUgKyApMDAxICogKXYoc2JhKGRudW9yKCA9IGV6aXMgICAgblw6KXYodHNlcmFlbiBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIG5naXMgZWh0IHR1cCBuZWh0ICxlemlzIGVodCBkbnVvUiI6InQie1s6InRzaWwiew=="},293:{x:"List nonempty subarrays.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
2`,"1 1"],["The same value occurs more than once",`2
1 1`,`1 1
1 2
2 2`],["Three entries",`3
3 1 2`,`1 1
1 2
1 3
2 2
2 3
3 3`],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"1 1"],["Two zero values",`2
0 0`,`1 1
1 2
2 2`],["Negative, zero and positive entries",`3
1 -1 0`,`1 1
1 2
1 3
2 2
2 3
3 3`],["All entries are negative and even",`3
-4 -2 -6`,`1 1
1 2
1 3
2 2
2 3
3 3`],["All entries are copies of the same odd number",`3
5 5 5`,`1 1
1 2
1 3
2 2
2 3
3 3`],["Increasing from zero",`4
0 1 2 3`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`],["Decreasing",`4
9 8 7 6`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`],["A value repeats after a gap",`5
2 -3 2 0 5`,`1 1
1 2
1 3
1 4
1 5
2 2
2 3
2 4
2 5
3 3
3 4
3 5
4 4
4 5
5 5`],["Both value limits occur",`2
-1000000 1000000`,`1 1
1 2
2 2`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 1
1 2
1 3
1 4
1 5
2 2
2 3
2 4
2 5
3 3
3 4
3 5
4 4
4 5
5 5`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`1 1
1 2
1 3
1 4
1 5
2 2
2 3
2 4
2 5
3 3
3 4
3 5
4 4
4 5
5 5`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`1 1
1 2
1 3
1 4
1 5
1 6
2 2
2 3
2 4
2 5
2 6
3 3
3 4
3 5
3 6
4 4
4 5
4 6
5 5
5 6
6 6`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`1 1
1 2
1 3
2 2
2 3
3 3`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1 1
1 2
1 3
1 4
1 5
2 2
2 3
2 4
2 5
3 3
3 4
3 5
4 4
4 5
5 5`,"max"],["A single value",`1
-1000000`,"1 1","one"],["One negative value among positive ones",`4
4 9 -2 6`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`,"neg"],["Only zeros",`4
0 0 0 0`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`,"zero"],["A single zero",`1
0`,"1 1","zero"],["Everything on one line","3 3 1 2",`1 1
1 2
1 3
2 2
2 3
3 3`,"layout"],["One value on each line",`3
3
1
2`,`1 1
1 2
1 3
2 2
2 3
3 3`,"layout"],["The same numbers, written in unusual ways",`+3
003 +01 +2`,`1 1
1 2
1 3
2 2
2 3
3 3`,"odd"],["Text where a number should be",`3
3 1 ?`,0,"bad"],["Almost a number",`3
3 5a 2`,0,"bad"],["A number just below the limits",`3
-1000001 1 2`,0,"out"],["A number just above the limits",`3
3 1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,286⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
3 1`,0,"miss"],["A number with 31 digits",`3
3 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,286⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM0LjEsNjMzLjAsNjk4MC4wWzoieXAiLF03MDYwMSw3MDgyLDI4N1s6InNwZXRzIiwiLmVubyB5cmV2ZSBzdG5pcnAgdGkgZG5hICwwMDEgPSBuIHJvZiAwNTAsNSAsc3lhcnJhYnVzIDIvKTEgKyBuKG4gZXJhIGVyZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXIgLGwodG5pcnAgICAgICAgIG5cOikxICsgbiAsbChlZ25hciBuaSByIHJvZiAgICBuXDopMSArIG4gLDEoZWduYXIgbmkgbCByb2ZuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNwb29sIG93VCI6InQie1s6InRzaWwiew=="},294:{x:"List subarrays of length at least 3.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Too short",`2
1 2`,"EMPTY"],["Exactly three",`3
3 2 1`,"1 3"],["Overlapping",`4
1 1 2 4`,`1 3
1 4
2 4`],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 3"],["All entries are negative and even",`3
-4 -2 -6`,"1 3"],["All entries are copies of the same odd number",`3
5 5 5`,"1 3"],["Increasing from zero",`4
0 1 2 3`,`1 3
1 4
2 4`],["Decreasing",`4
9 8 7 6`,`1 3
1 4
2 4`],["A value repeats after a gap",`5
2 -3 2 0 5`,`1 3
1 4
1 5
2 4
2 5
3 5`],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 3
1 4
1 5
2 4
2 5
3 5`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`1 3
1 4
1 5
2 4
2 5
3 5`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`1 3
1 4
1 5
1 6
2 4
2 5
2 6
3 5
3 6
4 6`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1 3
1 4
2 4`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1 3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1 3
1 4
1 5
2 4
2 5
3 5`,"max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,`1 3
1 4
2 4`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`1 3
1 4
2 4`,"neg"],["Only zeros",`4
0 0 0 0`,`1 3
1 4
2 4`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`1 3
1 4
2 4`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`1 3
1 4
2 4`,"zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","4 1 1 2 4",`1 3
1 4
2 4`,"layout"],["One value on each line",`4
1
1
2
4`,`1 3
1 4
2 4`,"layout"],["The same numbers, written in unusual ways",`+4
001 +01 +2 004`,`1 3
1 4
2 4`,"odd"],["Text where a number should be",`4
1 1 2 five`,0,"bad"],["Almost a number",`4
1 2.0 2 4`,0,"bad"],["A number just below the limits",`4
-1000001 1 2 4`,0,"out"],["A number just above the limits",`4
1 1 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,287⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 1 2`,0,"miss"],["A number with 31 digits",`4
1 1 2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1 2 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,287⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgyLjEsMjEzLjAsNDg3MC4wWzoieXAiLF0wMTIwMSwwMTYyLDU4Nls6InNwZXRzIiwiLmVubyB5cmV2ZSBzdG5pcnAgdGkgZG5hICwwMDEgPSBuIHJvZiAxNTgsNCAsbWVodCBmbyAyLykxIJKI4iBuKCkyIJKI4iBuKCBlcmEgZXJlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpciAsbCh0bmlycCAgICAgICAgblwzIHRzYWVsIHRhIHNpIDEgKyBsIC0gciBodGduZWwgIyAgIDopMSArIG4gLDIgKyBsKGVnbmFyIG5pIHIgcm9mICAgIG5cOikxICsgbiAsMShlZ25hciBuaSBsIHJvZm5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDozIDwgbiBmaW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3Bvb2wgb3dUIjoidCJ7WzoidHNpbCJ7"},295:{x:"List strictly increasing subarrays.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
5`,"1 1"],["Tied neighbors",`2
1 1`,`1 1
2 2`],["Break in order",`3
1 3 2`,`1 1
1 2
2 2
3 3`],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"1 1"],["Two zero values",`2
0 0`,`1 1
2 2`],["Negative, zero and positive entries",`3
1 -1 0`,`1 1
2 2
2 3
3 3`],["All entries are negative and even",`3
-4 -2 -6`,`1 1
1 2
2 2
3 3`],["All entries are copies of the same odd number",`3
5 5 5`,`1 1
2 2
3 3`],["Increasing from zero",`4
0 1 2 3`,`1 1
1 2
1 3
1 4
2 2
2 3
2 4
3 3
3 4
4 4`],["Decreasing",`4
9 8 7 6`,`1 1
2 2
3 3
4 4`],["A value repeats after a gap",`5
2 -3 2 0 5`,`1 1
2 2
2 3
3 3
4 4
4 5
5 5`],["Both value limits occur",`2
-1000000 1000000`,`1 1
1 2
2 2`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 1
1 2
1 3
1 4
1 5
2 2
2 3
2 4
2 5
3 3
3 4
3 5
4 4
4 5
5 5`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`1 1
1 2
2 2
3 3
3 4
4 4
5 5`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`1 1
2 2
2 3
3 3
4 4
4 5
5 5
6 6`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1 1
2 2
3 3
4 4`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`1 1
2 2
3 3`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1 1
2 2
2 3
3 3
4 4
4 5
5 5`,"max"],["A single value",`1
-1000000`,"1 1","one"],["One negative value among positive ones",`4
4 9 -2 6`,`1 1
1 2
2 2
3 3
3 4
4 4`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`1 1
2 2
2 3
3 3
4 4`,"neg"],["Only zeros",`4
0 0 0 0`,`1 1
2 2
3 3
4 4`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`1 1
2 2
2 3
3 3
4 4`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`1 1
1 2
2 2
3 3
3 4
4 4`,"zero"],["A single zero",`1
0`,"1 1","zero"],["Everything on one line","3 1 3 2",`1 1
1 2
2 2
3 3`,"layout"],["One value on each line",`3
1
3
2`,`1 1
1 2
2 2
3 3`,"layout"],["The same numbers, written in unusual ways",`+3
001 +03 +2`,`1 1
1 2
2 2
3 3`,"odd"],["Text where a number should be",`3
1 3 abc`,0,"bad"],["Almost a number",`3
1 12x 2`,0,"bad"],["A number just below the limits",`3
-1000001 3 2`,0,"out"],["A number just above the limits",`3
1 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,288⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 3`,0,"miss"],["A number with 31 digits",`3
1 3 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 3 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},1,1000000,288,0,us⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ0LjIsNTg0LjAsMjIxLjBbOiJ5cCIsXTc1NzUxLDIzMTQsMjMxMVs6InNwZXRzIiwiLnNlc2FlcmNuaSB5YXJyYSBlbG9odyBlaHQgbmVodyAsMi8pMSArIG4obiB0c29tIHRhIDpzdG5pcnAgdGkgeWFycmFidXMgaGNhZSByb2YgcGV0cyBlbm8gc2VvZCB0aSBvcyAsZXNhZXJjbmkgdG9uIHNlb2QgdGFodCB5cnRuZSB0c3JpZiBlaHQgdGEgc3BvdHMgdGkgdHJhdHMgaGNhZSByb0YiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwxID0rIHIgICAgICAgIG5ca2FlcmIgICAgICAgICAgICBuXHJlZ25vbCB0ZWcgdG9ubmFjIHRpICMgICA6XXJbYSA9PCBdMSArIHJbYSBybyBuID09IDEgKyByIGZpICAgICAgICBuXCkxICsgciAsMSArIGwodG5pcnAgICAgICAgIG5cOmV1clQgZWxpaHcgICAgblxsID0gciAgICBuXDopbihlZ25hciBuaSBsIHJvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VvZyB0aSBzYSByYWYgc2EgdHJhdHMgaGNhZSBoY3RlcnRTIjoidCJ7WzoidHNpbCJ7"},296:{x:"List strictly increasing subarrays containing the array maximum.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
5`,"1 1"],["Tied maxima",`2
2 2`,`1 1
2 2`],["Interior maximum",`3
1 3 2`,`1 2
2 2`],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"1 1"],["Two zero values",`2
0 0`,`1 1
2 2`],["Negative, zero and positive entries",`3
1 -1 0`,"1 1"],["All entries are negative and even",`3
-4 -2 -6`,`1 2
2 2`],["All entries are copies of the same odd number",`3
5 5 5`,`1 1
2 2
3 3`],["Increasing from zero",`4
0 1 2 3`,`1 4
2 4
3 4
4 4`],["Decreasing",`4
9 8 7 6`,"1 1"],["A value repeats after a gap",`5
2 -3 2 0 5`,`4 5
5 5`],["Both value limits occur",`2
-1000000 1000000`,`1 2
2 2`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 5
2 5
3 5
4 5
5 5`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`3 4
4 4`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1 1
2 2
3 3
4 4`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`1 1
2 2
3 3`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1 1
2 3
3 3
4 5
5 5`,"max"],["A single value",`1
-1000000`,"1 1","one"],["One negative value among positive ones",`4
4 9 -2 6`,`1 2
2 2`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`2 3
3 3`,"neg"],["Only zeros",`4
0 0 0 0`,`1 1
2 2
3 3
4 4`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`1 1
2 3
3 3`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`3 4
4 4`,"zero"],["A single zero",`1
0`,"1 1","zero"],["Everything on one line","3 1 3 2",`1 2
2 2`,"layout"],["One value on each line",`3
1
3
2`,`1 2
2 2`,"layout"],["The same numbers, written in unusual ways",`+3
001 +03 +2`,`1 2
2 2`,"odd"],["Text where a number should be",`3
1 3 x`,0,"bad"],["Almost a number",`3
1 3.5 2`,0,"bad"],["A number just below the limits",`3
-1000001 3 2`,0,"out"],["A number just above the limits",`3
1 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,289⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 3`,0,"miss"],["A number with 31 digits",`3
1 3 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 3 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},1,1000000,289,0,us⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEwNy4wLDM4MS4wLDMyNTAuMFs6InlwIixdODU5NTEsMzMyNCwzODExWzoic3BldHMiLCIuaGd1b25lIHNpIG5vc2lyYXBtb2MgZW5vIG9zICxlbm8gdHNhbCBlaHQgc2kgeXJ0bmUgdHNlZ3JhbCBlaHQgeWFycmFidXMgZ25pc2FlcmNuaSBuYSBuSSAuc3BldHMgMi8pMSArIG4obiB0c29tIHRhIDplc2FlcmNuaSB0b24gc2VvZCB0YWh0IHlydG5lIHRzcmlmIGVodCB0YSBzcG90cyB0aSB0cmF0cyBoY2FlIHJvRiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXDEgPSsgciAgICAgICAgblxrYWVyYiAgICAgICAgICAgIG5ccmVnbm9sIHRlZyB0b25uYWMgdGkgIyAgIDpdclthID08IF0xICsgclthIHJvIG4gPT0gMSArIHIgZmkgICAgICAgIG5cKTEgKyByICwxICsgbCh0bmlycCAgICAgICAgICAgIG5cdHNhbCBlbW9jIHlsbm8gbmFjIG11bWl4YW0gZWh0IDpnbmlzYWVyY25pICMgICAgICAgICAgOnBvdCA9PSBdclthIGZpICAgICAgICBuXDpldXJUIGVsaWh3ICAgIG5cbCA9IHIgICAgblw6KW4oZWduYXIgbmkgbCByb2ZuXClhKHhhbSA9IHBvdG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VvZyB0aSBzYSByYWYgc2EgdHJhdHMgaGNhZSBoY3RlcnRTIjoidCJ7WzoidHNpbCJ7"},297:{x:"Report the sum of each of the strictly increasing subarrays.",in:"One integer array A.",out:"Print the sums on one line in interval order.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"0","zero"],["Tied neighbors",`2
2 2`,"2 2"],["Positive and negative values occur together",`3
-1 2 3`,"-1 1 4 2 5 3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -6 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 3 6 1 3 6 2 5 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 -1 2 0 5 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 0 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 3 7 13 41 2 6 12 40 4 10 38 6 34 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -10 -3 -12 -13 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -5 0 -2 0 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 0 1000000 -1000000 0 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 13 9 -2 4 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 -7 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 3 0 5 5","zero"],["Everything on one line","3 -1 2 3","-1 1 4 2 5 3","layout"],["One value on each line",`3
-1
2
3`,"-1 1 4 2 5 3","layout"],["The same numbers, written in unusual ways",`+3
-01 +02 +3`,"-1 1 4 2 5 3","odd"],["Text where a number should be",`3
-1 2 two`,0,"bad"],["Almost a number",`3
-1 1O 3`,0,"bad"],["A number just below the limits",`3
-1000001 2 3`,0,"out"],["A number just above the limits",`3
-1 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,290⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-1 2`,0,"miss"],["A number with 31 digits",`3
-1 2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},1,1000000,290,0,us⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQzLjEsMzMuMCw2NDgwLjBbOiJ5cCIsXTkwNjAyLDkwMzUsOTA0MVs6InNwZXRzIiwiLnNtdXMgZWh0IGxsYSBzZGxvaCB0c2lsIGVoVCAuZXJvZmViIGVubyBlaHQgbW9yZiBzdHJhdHMgbXVzIGhjYWUgZXN1YWNlYiAsMi8pMSArIG4obiB0c29tIHRhICx5YXJyYWJ1cyBoY2FlIHJvZiBub2l0aWRkYSBlbk8iOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXClzbXVzKih0bmlycG5cKWxhdG90KGRuZXBwYS5zbXVzICAgICAgICBuXG5vaXRpZGRhIGVyb20gZW5vIDp5cnRuZSBlcm9tIGVubyAjICAgICAgICBdclthID0rIGxhdG90ICAgICAgICBuXDEgPSsgciAgICAgICAgblw6XXJbYSA+IF0xICsgclthIGRuYSBuIDwgMSArIHIgZWxpaHcgICAgblwpbGF0b3QoZG5lcHBhLnNtdXMgICAgblxdbFthICxsID0gbGF0b3QgLHIgICAgblw6KW4oZWduYXIgbmkgbCByb2ZuXF1bID0gc211c25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZW1pdCBhIHRhIHlydG5lIGVubyBkZEEiOiJ0IntbOiJ0c2lsIns="},298:{x:"Count strictly increasing subarrays of length at least 2.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 1500 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"0"],["Tied neighbors",`2
1 1`,"0"],["Strict rise",`3
1 2 3`,"3"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-1000000 1000000`,"1"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"10"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"2","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"0","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"0","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"2","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1","zero"],["Zeros and positive values",`4
0 3 0 5`,"2","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 1 2 3","3","layout"],["One value on each line",`3
1
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3`,"3","odd"],["Text where a number should be",`3
1 2 hello`,0,"bad"],["Almost a number",`3
1 --4 3`,0,"bad"],["A number just below the limits",`3
-1000001 2 3`,0,"out"],["A number just above the limits",`3
1 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`1501
⟦i,1501,0,9,291⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2`,0,"miss"],["A number with 31 digits",`3
1 2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,291⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMzEzLjAsOTIwLjAsMjQwMC4wWzoieXAiLF03MDA5LDcwOSw3OVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjAwNTEgPSBuIHJvZiBzeWFycmFidXMgbm9pbGxpbSBhIHJldm8gZWIgbmFjIGVyZWh0IGhndW9odGxhICx5cnRuZSBoY2FlIHJvZiBzbm9pdGlkZGEgb3d0IGRuYSBub3NpcmFwbW9jIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXGVyZWggZG5lIGVyb20gcm8gMiBodGduZWwgZm8gc3lhcnJhYnVzIHluYW0gdGFodCAjICAgICAgICAgMSAtIG51ciA9KyB0bnVvYyAgICBuXDEgZXNsZSBdMSAtIGlbYSA+IF1pW2EgZmkgMSArIG51ciA9IG51ciAgICBuXDopbiAsMShlZ25hciBuaSBpIHJvZm5cZXJlaCBzZG5lIHRhaHQgbnVyIGduaXNhZXJjbmkgZWh0IGZvIGh0Z25lbCAjICAgICAgICAgICAgICAgICAgICAgIDEgPSBudXJuXDAgPSB0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNTEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm51ciBlaHQgZm8gaHRnbmVsIGVodCB5YiB0bnVvQyI6InQie1s6InRzaWwiew=="},299:{x:"List all-positive subarrays of length at least 2.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 100 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
1`,"EMPTY"],["Zero separator",`3
2 0 3`,"EMPTY"],["All positive",`3
1 2 3`,`1 2
1 3
2 3`],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,`1 2
1 3
2 3`],["Increasing from zero",`4
0 1 2 3`,`2 3
2 4
3 4`],["Decreasing",`4
9 8 7 6`,`1 2
1 3
1 4
2 3
2 4
3 4`],["A value repeats after a gap",`5
2 -3 2 0 5`,"EMPTY"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 2
1 3
1 4
1 5
2 3
2 4
2 5
3 4
3 5
4 5`],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"EMPTY","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1 2
1 3
1 4
2 3
2 4
3 4`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1 2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"EMPTY","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"EMPTY","zero"],["Zeros and positive values",`4
0 3 0 5`,"EMPTY","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","3 2 0 3","EMPTY","layout"],["One value on each line",`3
2
0
3`,"EMPTY","layout"],["The same numbers, written in unusual ways",`+3
002 -0 +3`,"EMPTY","odd"],["Text where a number should be",`3
2 0 ?`,0,"bad"],["Almost a number",`3
2 5a 3`,0,"bad"],["A number just below the limits",`3
-1000001 0 3`,0,"out"],["A number just above the limits",`3
2 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`101
⟦i,101,0,9,292⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 0`,0,"miss"],["A number with 31 digits",`3
2 0 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 0 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},1,1000000,292⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcxLjIsNjQuMCw5MTEuMFs6InlwIixdOTA2MDIsOTAzNSw5MDQxWzoic3BldHMiLCIuc3BldHMgMi8pMSArIG4obiB0c29tIHRhIDpldml0aXNvcCB0b24gc2kgdGFodCB5cnRuZSB0c3JpZiBlaHQgdGEgc3BvdHMgdGkgdHJhdHMgaGNhZSByb0YiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmRudW9mIHRvbiBmaW5cMSA9KyByICAgICAgICBuXGV1clQgPSBkbnVvZiAgICAgICAgICAgIG5cKTEgKyByICwxICsgbCh0bmlycCAgICAgICAgICAgIG5cOmwgPiByIGZpICAgICAgICBuXDowID4gXXJbYSBkbmEgbiA8IHIgZWxpaHcgICAgblxsID0gciAgICBuXDopbihlZ25hciBuaSBsIHJvZm5cZXNsYUYgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VvZyB0aSBzYSByYWYgc2EgdHJhdHMgaGNhZSBoY3RlcnRTIjoidCJ7WzoidHNpbCJ7"},300:{x:"Count strictly decreasing subarrays, including singletons.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 1500 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The array contains a single entry",`1
2`,"1"],["Tied neighbors",`2
1 1`,"2"],["Strict fall",`3
3 2 1`,"6"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"2"],["Negative, zero and positive entries",`3
1 -1 0`,"4"],["All entries are negative and even",`3
-4 -2 -6`,"4"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"10"],["A value repeats after a gap",`5
2 -3 2 0 5`,"7"],["Both value limits occur",`2
-1000000 1000000`,"2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"5"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"7","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"9","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"3","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"7","max"],["A single value",`1
-1000000`,"1","one"],["One negative value among positive ones",`4
4 9 -2 6`,"5","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"6","neg"],["Only zeros",`4
0 0 0 0`,"4","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"6","zero"],["Zeros and positive values",`4
0 3 0 5`,"5","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 3 2 1","6","layout"],["One value on each line",`3
3
2
1`,"6","layout"],["The same numbers, written in unusual ways",`+3
003 +02 +1`,"6","odd"],["Text where a number should be",`3
3 2 five`,0,"bad"],["Almost a number",`3
3 2.0 1`,0,"bad"],["A number just below the limits",`3
-1000001 2 1`,0,"out"],["A number just above the limits",`3
3 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`1501
⟦i,1501,0,9,293⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
3 2`,0,"miss"],["A number with 31 digits",`3
3 2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,293⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dNDgzLjAsMzUzMC4wLDk0MDAuMFs6InlwIixdMDEwOSwwMTksMDAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuMDA1MSA9IG4gcm9mIHN5YXJyYWJ1cyBub2lsbGltIGEgcmV2byBlYiBuYWMgZXJlaHQgaGd1b2h0bGEgLHlydG5lIGhjYWUgcm9mIHNub2l0aWRkYSBvd3QgZG5hIG5vc2lyYXBtb2MgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cZXJlaCBkbmUgc3lhcnJhYnVzIGduaXNhZXJjZWQgeW5hbSB0YWh0ICMgICAgICAgICAgICAgbnVyID0rIHRudW9jICAgIG5cMSBlc2xlIF0xIC0gaVthIDwgXWlbYSBkbmEgMCA+IGkgZmkgMSArIG51ciA9IG51ciAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cZXJlaCBzZG5lIHRhaHQgbnVyIGduaXNhZXJjZWQgZWh0IGZvIGh0Z25lbCAjICAgICAgICAgICAgICAgICAgICAgIDAgPSBudXJuXDAgPSB0bnVvY25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNTEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm51ciBlaHQgZm8gaHRnbmVsIGVodCB5YiB0bnVvQyI6InQie1s6InRzaWwiew=="},301:{x:"Does A occur contiguously in B?",in:"Two integer arrays A, B, each with its own length.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n, m ≤ 1000, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 1000 and 1 <= m <= 1000 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Pattern longer",`2
2 1
1
2`,"0"],["Exact match",`2
1 2
2
1 2`,"1"],["Overlapping",`2
1 1
3
1 1 1`,"1"],["Equal zeros",`1
0
1
0`,"1"],["Disjoint singletons",`1
0
1
1`,"0"],["Longer first array",`2
1 2
1
1`,"0"],["Repeated second value",`1
1
2
1 1`,"1"],["Interior match",`1
1
3
0 1 2`,"1"],["Different signs",`2
-2 -1
2
0 1`,"0"],["Repeated overlaps",`2
2 2
3
2 2 2`,"1"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"0"],["Interleaved values",`2
1 5
2
2 4`,"0"],["Identical arrays",`2
-1 3
2
-1 3`,"1"],["Matches share one endpoint",`3
1 2 1
5
1 2 1 2 1`,"1"],["Adjacent nonoverlapping matches",`2
1 2
4
1 2 1 2`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"1","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"1","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"1","one"],["Every place matches",`3
4 4 4
8
4 4 4 4 4 4 4 4`,"1","max"],["Long partial matches",`4
1 1 1 2
9
1 1 1 1 1 2 1 1 1`,"1","max"],["Negative values",`2
-1 -2
5
-1 -1 -2 -1 -2`,"1","neg"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"0","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"0","zero"],["A single zero",`1
0
2
0 0`,"1","zero"],["Everything on one line","2 1 1 3 1 1 1","1","layout"],["One value on each line",`2
1
1
3
1
1
1`,"1","layout"],["The same numbers, written in unusual ways",`+2
001 +01
+3
001 +01 +1`,"1","odd"],["Text where a number should be",`2
1 1
3
1 1 abc`,0,"bad"],["Almost a number",`2
1 1
12x
1 1 1`,0,"bad"],["A number just below the limits",`2
-1000001 1
3
1 1 1`,0,"out"],["A number just above the limits",`2
1 1
3
1 1 1000001`,0,"out"],["No numbers: the count is 0",`0
3
1 1 1`,0,"out"],["A negative count",`-1
3
1 1 1`,0,"out"],["One number more than the limits allow",`1001
⟦i,1001,0,9,294⟧
3
1 1 1`,0,"out"],["The second array is empty",`2
1 1
0`,0,"out"],["The second count is negative",`2
1 1
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 1
3
1 1`,0,"miss"],["The second array is missing",`2
1 1`,0,"miss"],["A number with 31 digits",`2
1 1
3
1 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1
3
1 1 1`,0,"over"]],big:{tpl:`{h}
⟦i,{h-},1,1,1⟧ 2
{n}
⟦i,{n},1,1,1⟧`,n:1e3},s:"fV0wMDAxLDAwMSwwMVs6Im4iLDE6ImZlciIsXX1dNTM0LjAsMzQwLjAsNjAwLjBbOiJ5cCIsXTgwMDMxLDgwMzEsODMxWzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIGVsYmF0IGVoVCAubGxhIG5pIHNlbWl0IG0gKyBuIGxsYWYgeWxubyBuYWMgdGkgb3MgLGRhZXIgeXJ0bmUgaGNhZSByb2YgMSB0c29tIHRhIHliIHN3b3JnIGsgLkIgbmkga2NhYiBzZW9nIHJldmVuIHRpIG9zICxzZWhjdGFtIGxsaXRzIHRhaHQgQSBmbyB0cmF0cyByZXRyb2hzIGEgb3Qga2NhYiBzbGxhZiB0aSBoY3RhbXNpbSBhIHJldGZBIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW0gKyBuKE8iOiJlbWl0IiwiblwpMCBlc2xlIDAgPiB0bnVvYyBmaSAxKHRuaXJwblxwYWxyZXZvIHlhbSBzZWhjdGFtIDpubyBvZyAjICAgICAgXTEgLSBrW2tjYWIgPSBrICAgICAgICBuXDEgPSsgdG51b2MgICAgICAgIG5cOm4gPT0gayBmaSAgICBuXDEgPSsgayAgICAgICAgblw6XWtbYSA9PSB2IGZpICAgIG5cXTEgLSBrW2tjYWIgPSBrICAgICAgICBuXDpda1thID0hIHYgZG5hIDAgPiBrIGVsaWh3ICAgIG5cOmIgbmkgdiByb2ZuXHJhZiBvcyBoY3RhbSBBIGZvIHNlaXJ0bmUgeW5hbSB3b2ggIyAgICAgICAgICAgICAgICAgICAgICAgIDAgPSBrblwwID0gdG51b2NuXG5cayA9IF1pW2tjYWIgICAgblwxID0rIGsgICAgICAgIG5cOl1rW2EgPT0gXWlbYSBmaSAgICBuXF0xIC0ga1trY2FiID0gayAgICAgICAgblw6XWtbYSA9ISBdaVthIGRuYSAwID4gayBlbGlodyAgICBuXDopbiAsMShlZ25hciBuaSBpIHJvZm5cMCA9IGtuXF1pW2EgdGEgc2RuZSBvc2xhIHRyYXRzIHMnQSBmbyBoY3VtIHdvaCA6XWlba2NhYiAjICAgICAgICAgICAgICAgbiAqIF0wWyA9IGtjYWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+ICliICsgYSh4YW0gcm8gNioqMDEtIDwgKWIgKyBhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPT0gKWIobmVsIGRuYSAwMDAxID08IG0gPTwgMSBkbmEgMDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0dGFyUJOA4nNpcnJvTZOA4mh0dW5LIjoidCJ7LH1dNjE0LjAsODgxMC4wLDczMDAuMFs6InlwIixdMDE1NTUyLDA2MDMsMDlbOiJzcGV0cyIsIi5zZWlydG5lIG4gc2VpcG9jIGVjaWxzIGhjYUUgLnNwZXRzIG4gb3QgcHUgc2VrYXQgZW5vIGduaXJhcG1vYyBkbmEgLHNlY2FscCAxICsgbiCSiOIgbSBlcmEgZXJlaFQgLkIgZG5hIEEgZm8gc2h0Z25lbCBlaHQgZXJhIG0gZG5hIG4iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSC3wiBuKE8iOiJlbWl0IiwiblwpMCBlc2xlICkpMSArIG4gLSBtKGVnbmFyIG5pIGkgcm9mIGEgPT0gXW4gKyBpOmlbYih5bmEgZmkgMSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWIgKyBhKHhhbSBybyA2KiowMS0gPCApYiArIGEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbSA9PSApYihuZWwgZG5hIDAwMDEgPTwgbSA9PCAxIGRuYSAwMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0yICsgbSArIG46MiArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gYm5cKV0xICsgblthdGFkKHRuaSA9IG1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIHlyZXZlIHRhIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},302:{x:"Count occurrences of A as a contiguous block in B, including overlaps.",in:"Two integer arrays A, B, each with its own length.",out:"Print the count.",lim:"1 ≤ n, m ≤ 1000, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
if not (1 <= n <= 1000 and 1 <= m <= 1000 and len(b) == m):
    raise ValueError("a count is wrong")
if min(a + b) < -10**6 or max(a + b) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Pattern longer",`2
2 1
1
2`,"0"],["Exact match",`2
1 2
2
1 2`,"1"],["Overlapping",`2
1 1
3
1 1 1`,"2"],["Equal zeros",`1
0
1
0`,"1"],["Disjoint singletons",`1
0
1
1`,"0"],["Longer first array",`2
1 2
1
1`,"0"],["Repeated second value",`1
1
2
1 1`,"2"],["Interior match",`1
1
3
0 1 2`,"1"],["Different signs",`2
-2 -1
2
0 1`,"0"],["Repeated overlaps",`2
2 2
3
2 2 2`,"2"],["Unequal multiplicities",`3
0 3 3
3
0 0 3`,"0"],["Interleaved values",`2
1 5
2
2 4`,"0"],["Identical arrays",`2
-1 3
2
-1 3`,"1"],["Matches share one endpoint",`3
1 2 1
5
1 2 1 2 1`,"2"],["Adjacent nonoverlapping matches",`2
1 2
4
1 2 1 2`,"2"],["Every value is negative",`5
-7 -3 -12 -1 -3
6
-3 -3 -12 -1 -3 -7`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
7
-5 -5 0 -2 2 -5 5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
5
1000000 1000000 1000000 1000000 1000000`,"2","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
4
-1000000 -1000000 -1000000 -1000000`,"2","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
6
1000000 -1000000 1000000 -1000000 1000000 1000000`,"1","max"],["A single value",`1
-1000000
2
-1000000 -1000000`,"2","one"],["Every place matches",`3
4 4 4
8
4 4 4 4 4 4 4 4`,"6","max"],["Long partial matches",`4
1 1 1 2
9
1 1 1 1 1 2 1 1 1`,"1","max"],["Negative values",`2
-1 -2
5
-1 -1 -2 -1 -2`,"2","neg"],["One negative value among positive ones",`4
4 9 -2 6
5
9 -2 6 4 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
5
-9 2 -6 -4 -6`,"0","neg"],["Only zeros",`4
0 0 0 0
5
0 0 0 0 0`,"2","zero"],["Zeros and negative values",`4
0 -3 0 -4
5
-3 0 -4 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5
5
3 0 5 0 5`,"0","zero"],["A single zero",`1
0
2
0 0`,"2","zero"],["Everything on one line","2 1 1 3 1 1 1","2","layout"],["One value on each line",`2
1
1
3
1
1
1`,"2","layout"],["The same numbers, written in unusual ways",`+2
001 +01
+3
001 +01 +1`,"2","odd"],["Text where a number should be",`2
1 1
3
1 1 x`,0,"bad"],["Almost a number",`2
1 1
3.5
1 1 1`,0,"bad"],["A number just below the limits",`2
-1000001 1
3
1 1 1`,0,"out"],["A number just above the limits",`2
1 1
3
1 1 1000001`,0,"out"],["No numbers: the count is 0",`0
3
1 1 1`,0,"out"],["A negative count",`-1
3
1 1 1`,0,"out"],["One number more than the limits allow",`1001
⟦i,1001,0,9,295⟧
3
1 1 1`,0,"out"],["The second array is empty",`2
1 1
0`,0,"out"],["The second count is negative",`2
1 1
-1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 1
3
1 1`,0,"miss"],["The second array is missing",`2
1 1`,0,"miss"],["A number with 31 digits",`2
1 1
3
1 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 1
3
1 1 1`,0,"over"]],big:{tpl:`{h}
⟦i,{h},1,1,1⟧
{n}
⟦i,{n},1,1,1⟧`,n:1e3},s:"fV0wMDAxLDAwMSwwMVs6Im4iLDE6ImZlciIsXX1dMTYzLjAsNjYzMC4wLDU1MDAuMFs6InlwIixdMjEwMzEsMjEzMSwyNDFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggZWxiYXQgZWhUIC5sbGEgbmkgc2VtaXQgbSArIG4gbGxhZiB5bG5vIG5hYyB0aSBvcyAsZGFlciB5cnRuZSBoY2FlIHJvZiAxIHRzb20gdGEgeWIgc3dvcmcgayAuQiBuaSBrY2FiIHNlb2cgcmV2ZW4gdGkgb3MgLHNlaGN0YW0gbGxpdHMgdGFodCBBIGZvIHRyYXRzIHJldHJvaHMgYSBvdCBrY2FiIHNsbGFmIHRpIGhjdGFtc2ltIGEgcmV0ZkEiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5ccGFscmV2byB5YW0gc2VoY3RhbSA6bm8gb2cgIyAgICAgIF0xIC0ga1trY2FiID0gayAgICAgICAgblwxID0rIHRudW9jICAgICAgICBuXDpuID09IGsgZmkgICAgblwxID0rIGsgICAgICAgIG5cOl1rW2EgPT0gdiBmaSAgICBuXF0xIC0ga1trY2FiID0gayAgICAgICAgblw6XWtbYSA9ISB2IGRuYSAwID4gayBlbGlodyAgICBuXDpiIG5pIHYgcm9mblxyYWYgb3MgaGN0YW0gQSBmbyBzZWlydG5lIHluYW0gd29oICMgICAgICAgICAgICAgICAgICAgICAgICAwID0ga25cMCA9IHRudW9jblxuXGsgPSBdaVtrY2FiICAgIG5cMSA9KyBrICAgICAgICBuXDpda1thID09IF1pW2EgZmkgICAgblxdMSAtIGtba2NhYiA9IGsgICAgICAgIG5cOl1rW2EgPSEgXWlbYSBkbmEgMCA+IGsgZWxpaHcgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSBrblxdaVthIHRhIHNkbmUgb3NsYSB0cmF0cyBzJ0EgZm8gaGN1bSB3b2ggOl1pW2tjYWIgIyAgICAgICAgICAgICAgIG4gKiBdMFsgPSBrY2FiblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYiArIGEoeGFtIHJvIDYqKjAxLSA8ICliICsgYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID09ICliKG5lbCBkbmEgMDAwMSA9PCBtID08IDEgZG5hIDAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHRhclCTgOJzaXJyb02TgOJodHVuSyI6InQieyx9XTI1NC4wLDIyMC4wLDgzMDAuMFs6InlwIixdNDE1NjUyLDQ2MTMsNDAxWzoic3BldHMiLCIuc2VpcnRuZSBuIHNlaXBvYyBlY2lscyBoY2FFIC5zcGV0cyBuIG90IHB1IHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgMSArIG4gkojiIG0gZXJhIGVyZWhUIC5CIGRuYSBBIGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW0gt8IgbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDphID09IF1uICsgaTppW2IgZmkgICAgblxCIG5haHQgcmVnbm9sIHNpIEEgZmkgeXJ0IG90IGduaWh0b24gIyAgIDopMSArIG4gLSBtKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+ICliICsgYSh4YW0gcm8gNioqMDEtIDwgKWIgKyBhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPT0gKWIobmVsIGRuYSAwMDAxID08IG0gPTwgMSBkbmEgMDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCB5cmV2ZSB0YSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},303:{x:"Find the longest all-positive subarray.",in:"One integer array A.",out:"Print l and r. Use the smallest l, then the smallest r for ties. Print `NONE` if no such subarray exists.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 1500 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No entry is strictly positive",`2
0 -1`,"NONE"],["Length tie",`3
2 0 3`,"1 1"],["All positive",`3
1 2 3`,"1 3"],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0`,"1 1"],["All entries are negative and even",`3
-4 -2 -6`,"NONE"],["All entries are copies of the same odd number",`3
5 5 5`,"1 3"],["Increasing from zero",`4
0 1 2 3`,"2 4"],["Decreasing",`4
9 8 7 6`,"1 4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"1 1"],["Both value limits occur",`2
-1000000 1000000`,"2 2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 5"],["Two tied positive blocks",`5
1 2 -8 2 1`,"1 2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"NONE","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"NONE","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1 1","max"],["A single value",`1
-1000000`,"NONE","one"],["Two runs of the same length",`7
1 2 0 3 4 0 5`,"1 2","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1 2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3 3","neg"],["Only zeros",`4
0 0 0 0`,"NONE","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"NONE","zero"],["Zeros and positive values",`4
0 3 0 5`,"2 2","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","3 2 0 3","1 1","layout"],["One value on each line",`3
2
0
3`,"1 1","layout"],["The same numbers, written in unusual ways",`+3
002 -0 +3`,"1 1","odd"],["Text where a number should be",`3
2 0 two`,0,"bad"],["Almost a number",`3
2 1O 3`,0,"bad"],["A number just below the limits",`3
-1000001 0 3`,0,"out"],["A number just above the limits",`3
2 0 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`1501
⟦i,1501,0,9,296⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 0`,0,"miss"],["A number with 31 digits",`3
2 0 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 0 3`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,296⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMTQyLjAsNjUyMC4wLDQ0MDAuMFs6InlwIixdMzIwOSw3MTksNTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV0iXEVOT04iXFsgZXNsZSAwID4gdHNlYiBmaSApdHNlYiArIHRyYXRzICwxICsgdHJhdHMoKih0bmlycG5cMSArIG51ciAtIGkgLG51ciA9IHRyYXRzICx0c2ViICAgICAgICBuXHN5YXRzIG51ciB0c29tdGZlbCBlaHQgOnJlZ25vbCB5bHRjaXJ0cyAjICAgICAgICAgICA6dHNlYiA+IG51ciBmaSAgICBuXDAgZXNsZSAwID4gXWlbYSBmaSAxICsgbnVyID0gbnVyICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbnVyblwwID0gdHJhdHNuXHN0cmF0cyB0aSBlcmVodyBkbmEgLG51ciB0c2Vnbm9sIGVodCBmbyBodGduZWwgIyAgICAgICAgICAgICAgICAgICAgIDAgPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDA1MSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIG51ciB0c2Vnbm9sIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},304:{x:"Find a subarray with sum M.",in:"One integer array A. Next line gives integer M.",out:"Print l and r. Use the smallest l, then the smallest r for ties. Print `NONE` if no such subarray exists.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁹ ≤ M ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
M = int(data[n + 1])
if not (1 <= n <= 1500 and -10**9 <= M <= 10**9):
    raise ValueError("n or M is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No nonempty interval qualifies",`1
1
0`,"NONE"],["The shortest first interval wins this tie",`2
0 0
0`,"1 1"],["The required interval contains a negative",`3
2 -1 3
1`,"1 2"],["One negative entry",`1
-1
1`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0
-1`,"2 2"],["All entries are negative and even",`3
-4 -2 -6
-4`,"1 1"],["All entries are copies of the same odd number",`3
5 5 5
5`,"1 1"],["Increasing from zero",`4
0 1 2 3
2`,"3 3"],["Decreasing",`4
9 8 7 6
8`,"2 2"],["A value repeats after a gap",`5
2 -3 2 0 5
3`,"NONE"],["Both value limits occur",`2
-1000000 1000000
0`,"1 2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28
1`,"1 1"],["Nonempty zero sums in different positions",`4
3 -3 7 -7
0`,"1 2"],["Every value is negative",`5
-7 -3 -12 -1 -3
-3`,"2 2","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
-3`,"5 6","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000000`,"NONE","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-1000000000`,"NONE","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000000`,"NONE","max"],["A single value",`1
-1000000
-1000000000`,"NONE","one"],["A negative target",`5
3 -4 1 -2 5
-5`,"2 4","neg"],["A target that is out of reach",`3
1000000 1000000 1000000
1000000000`,"NONE","max"],["One negative value among positive ones",`4
4 9 -2 6
-2`,"3 3","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
-9`,"2 2","neg"],["Only zeros",`4
0 0 0 0
0`,"1 1","zero"],["Zeros and negative values",`4
0 -3 0 -4
0`,"1 1","zero"],["Zeros and positive values",`4
0 3 0 5
0`,"1 1","zero"],["A single zero",`1
0
0`,"1 1","zero"],["M is 0",`7
-5 5 0 -2 2 0 -6
0`,"1 2","zero"],["M is negative",`7
-5 5 0 -2 2 0 -6
-3`,"NONE","neg"],["Everything on one line","3 2 -1 3 1","1 2","layout"],["One value on each line",`3
2
-1
3
1`,"1 2","layout"],["The same numbers, written in unusual ways",`+3
002 -01 +3
001`,"1 2","odd"],["Text where a number should be",`3
2 -1 3
hello`,0,"bad"],["Almost a number",`3
2 --4 3
1`,0,"bad"],["A number just below the limits",`3
-1000001 -1 3
1`,0,"out"],["A number just above the limits",`3
2 -1 1000001
1`,0,"out"],["M is just below its limits",`3
2 -1 3
-1000000001`,0,"out"],["M is just above its limits",`3
2 -1 3
1000000001`,0,"out"],["No numbers: the count is 0",`0
1`,0,"out"],["A negative count",`-1
1`,0,"out"],["One number more than the limits allow",`1501
⟦i,1501,0,9,297⟧
1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1
1`,0,"miss"],["The last number is missing",`3
2 -1 3
`,0,"miss"],["A number with 31 digits",`3
2 -1 3
-1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 3
1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,297⟧
1`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDE6ImZlciIsXX1dNzQuMCw5NDQwLjAsNjAwLjBbOiJ5cCIsXTQxMDIxLDQxMjEsNDMxWzoic3BldHMiLCIuc3JlYm11biBuIGRsb2ggaHRvQiAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCBwdS1rb29sIGEgZXJlaHcgLHlyYW5vaXRjaWQgYSBodGl3IGVubyBkbmEgc211cyB4aWZlcnAgZWh0IHJvZiBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKih0bmlycG5cXU0gKyBdMSAtIGxbeGlmZXJwW3RzZXJhZW4gLGwgPSByZXdzbmEgICAgICAgIG5cOnRzZXJhZW4gbmkgTSArIF0xIC0gbFt4aWZlcnAgZmkgICAgblxsID0gXV1sW3hpZmVycFt0c2VyYWVuICAgIG5cdHNhbCBzZW1vYyBsIHRzZWxsYW1zIGVodCB0YWh0IG9zICx0aGdpciBlaHQgbW9yZiAjICAgIDopMS0gLDAgLG4oZWduYXIgbmkgbCByb2ZuXHRpIGh0aXcgbmVlcyByIHRzZWxsYW1zIGVodCA+LSBtdXMgeGlmZXJwICMgICAgICAgICAgICAgICAgIH17ID0gdHNlcmFlbm5cXSJcRU5PTiJcWyA9IHJld3NuYW5cLl0xIC0gbFt4aWZlcnAgLSBdclt4aWZlcnAgbXVzIGVodCBzYWggci4ubCB5YXJyYWJ1cyBBICNuXG5cKXYgKyBdMS1beGlmZXJwKGRuZXBwYS54aWZlcnAgICAgblw6YSBuaSB2IHJvZm5cc2VpcnRuZSBpIHRzcmlmIGVodCBmbyBtdXMgZWh0ID0gXWlbeGlmZXJwICMgICAgICAgICAgICAgICAgIF0wWyA9IHhpZmVycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIE0gcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTkqKjAxID08IE0gPTwgOSoqMDEtIGRuYSAwMDUxID08IG4gPTwgMSggdG9uIGZpblwpXTEgKyBuW2F0YWQodG5pID0gTW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicHUgbXVzIHhpZmVycCBnbmlzc2ltIGVodCBrb29MIjoidCJ7LH1dMi44NSwzMzQuMCwyOTAwLjBbOiJ5cCIsXTI2MjY4MzMsNzg4NDMsMjY0Wzoic3BldHMiLCIuZXJvZmViIGVubyBlaHQgbW9yZiBzdHJhdHMgbXVzIGhjYUUgLjAwNTEgPSBuIHJvZiBub2lsbGltIDEuMSA6c25vaXRpZGRhIDIvKTEgKyBuKG4gdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyoodG5pcnBuXG5cblxdIlxFTk9OIlxbIG5ydXRlciAgICBuXDEgKyByICwxICsgbCBucnV0ZXIgICAgICAgICAgICAgICAgblw6TSA9PSBsYXRvdCBmaSAgICAgICAgICAgIG5cXXJbYSA9KyBsYXRvdCAgICAgICAgICAgIG5cOiluICxsKGVnbmFyIG5pIHIgcm9mICAgICAgICBuXDAgPSBsYXRvdCAgICAgICAgblw6KW4oZWduYXIgbmkgbCByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBNIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik5KiowMSA9PCBNID08IDkqKjAxLSBkbmEgMDA1MSA9PCBuID08IDEoIHRvbiBmaW5cKV0xICsgblthdGFkKHRuaSA9IE1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRuZSBkbmEgdHJhdHMgeXJldmUgeXJUIjoidCJ7WzoidHNpbCJ7"},305:{x:"Find an all-positive subarray of maximum sum.",in:"One integer array A.",out:"Print l and r. Use the smallest l, then the smallest r for ties. Print `NONE` if no such subarray exists.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 1500 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No entry is strictly positive",`2
-2 0`,"NONE"],["Tied sums",`3
2 0 2`,"1 1"],["Separated runs",`4
1 2 -1 5`,"4 4"],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0`,"1 1"],["All entries are negative and even",`3
-4 -2 -6`,"NONE"],["All entries are copies of the same odd number",`3
5 5 5`,"1 3"],["Increasing from zero",`4
0 1 2 3`,"2 4"],["Decreasing",`4
9 8 7 6`,"1 4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5 5"],["Both value limits occur",`2
-1000000 1000000`,"2 2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 5"],["Two tied positive blocks",`5
1 2 -8 2 1`,"1 2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"NONE","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"NONE","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1 1","max"],["A single value",`1
-1000000`,"NONE","one"],["Two runs with the same sum",`5
2 3 -1 4 1`,"1 2","one"],["One negative value among positive ones",`4
4 9 -2 6`,"1 2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3 3","neg"],["Only zeros",`4
0 0 0 0`,"NONE","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"NONE","zero"],["Zeros and positive values",`4
0 3 0 5`,"4 4","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","4 1 2 -1 5","4 4","layout"],["One value on each line",`4
1
2
-1
5`,"4 4","layout"],["The same numbers, written in unusual ways",`+4
001 +02 -01 005`,"4 4","odd"],["Text where a number should be",`4
1 2 -1 ?`,0,"bad"],["Almost a number",`4
1 5a -1 5`,0,"bad"],["A number just below the limits",`4
-1000001 2 -1 5`,0,"out"],["A number just above the limits",`4
1 2 -1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`1501
⟦i,1501,0,9,298⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 2 -1`,0,"miss"],["A number with 31 digits",`4
1 2 -1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 -1 5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,298⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMzUyLjAsMTUyMC4wLDU0MDAuMFs6InlwIixdMTk4MDEsMDMxMSw2MzFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5yZXR0YW0gc251ciBlbG9odyB5bG5vIG9zICxyZWdyYWwgbXVzIHN0aSBzZWthbSBzeWF3bGEgcmVnbm9sIHNyZWJtdW4gZXZpdGlzb3AgZm8gbnVyIGEgZ25pa2FNIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKih0bmlycG5cMCA9IGxhdG90ICAgICAgICBuXDplc2xlICAgIG5cMSArIGkgLDEgKyB0cmF0cyA9IHJld3NuYSAgICAgICAgICAgIG5cbGF0b3QgPSB0c2ViICAgICAgICAgICAgblxzeWF0cyBudXIgdHNvbXRmZWwgZWh0IDpyZWdyYWwgeWx0Y2lydHMgIyAgICAgOnRzZWIgPiBsYXRvdCBmaSAgICAgICAgblxdaVthID0rIGxhdG90ICAgICAgICBuXGkgPSB0cmF0cyAgICAgICAgICAgIG5cOjAgPT0gbGF0b3QgZmkgICAgICAgIG5cOjAgPiBdaVthIGZpICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxlcmVoIHNkbmUgdGFodCBudXIgZXZpdGlzb3AgZWh0IGZvIG11cyAjICAgICAgICAgICAgICAgICAgICAwID0gbGF0b3RuXF0iXEVOT04iXFsgPSByZXdzbmFuXDAgPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDA1MSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIG51ciB0c2ViIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},306:{x:"Find a nonempty subarray of maximum sum.",in:"One integer array A.",out:"Print l and r. Use the smallest l, then the smallest r for ties.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 1500 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["The result must be nonempty",`2
-3 -1`,"2 2"],["The earliest start and end break the tie",`2
0 0`,"1 1"],["A negative entry lies inside the best block",`4
2 -1 3 -5`,"1 3"],["One positive entry",`1
1`,"1 1"],["One negative entry",`1
-1`,"1 1"],["Negative, zero and positive entries",`3
1 -1 0`,"1 1"],["All entries are negative and even",`3
-4 -2 -6`,"2 2"],["All entries are copies of the same odd number",`3
5 5 5`,"1 3"],["Increasing from zero",`4
0 1 2 3`,"1 4"],["Decreasing",`4
9 8 7 6`,"1 4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3 5"],["Both value limits occur",`2
-1000000 1000000`,"2 2"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 5"],["Two tied positive blocks",`5
1 2 -8 2 1`,"1 2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"4 4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"1 1","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1 4","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"1 1","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1 1","max"],["A single value",`1
-1000000`,"1 1","one"],["Zeros before the best part",`5
-1 0 0 5 -9`,"2 4","one"],["The best sum crosses a negative entry",`5
4 -1 2 -7 5`,"1 3","neg"],["One negative value among positive ones",`4
4 9 -2 6`,"1 4","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"3 3","neg"],["Only zeros",`4
0 0 0 0`,"1 1","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"1 1","zero"],["Zeros and positive values",`4
0 3 0 5`,"1 4","zero"],["A single zero",`1
0`,"1 1","zero"],["Everything on one line","4 2 -1 3 -5","1 3","layout"],["One value on each line",`4
2
-1
3
-5`,"1 3","layout"],["The same numbers, written in unusual ways",`+4
002 -01 +3 -05`,"1 3","odd"],["Text where a number should be",`4
2 -1 3 five`,0,"bad"],["Almost a number",`4
2 2.0 3 -5`,0,"bad"],["A number just below the limits",`4
-1000001 -1 3 -5`,0,"out"],["A number just above the limits",`4
2 -1 3 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`1501
⟦i,1501,0,9,299⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
2 -1 3`,0,"miss"],["A number with 31 digits",`4
2 -1 3 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 3 -5`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,299⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMjYyLjAsMzgyMC4wLDk0MDAuMFs6InlwIixdOTY2MDEsOTExMSw3MzFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5zcGV0cyAyLykxICsgbihuIGVrYXQgZGx1b3cgeWFycmFidXMgeXJldmUgZ25peXJUIC50aSBlcm9mZWIgdHN1aiBzZG5lIHRhaHQgZW5vIHRzZWIgZWh0IG1vcmYgc2Vtb2MgeXJ0bmUgbmEgdGEgc2RuZSB0YWh0IG11cyB0c2ViIGVodCA6c3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSoodG5pcnBuXDEgKyBpICwxICsgdHJhdHMgPSByZXdzbmEgICAgICAgIG5cbGF0b3QgPSB0c2ViICAgICAgICBuXDp0c2ViID4gbGF0b3Qgcm8gZW5vTiBzaSB0c2ViIGZpICAgIG5caSB0YSBzZG5lIHRhaHQgbXVzIHRzZWIgZWh0ICMgICAgICAgICAgICBdaVthID0rIGxhdG90ICAgIG5caSAsMCA9IHRyYXRzICxsYXRvdCAgICAgICAgblxlc3JvdyB0aSBzZWthbSB5bG5vIF1pW2EgZXJvZmViIG11cyBldml0YWdlbiBhICMgICAgICAgICAgICA6MCA8IGxhdG90IGZpICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gdHJhdHNuXDAgPSBsYXRvdG5cZW5vTiA9IHRzZWJuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDUxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtaHRpcm9nbGEgcydlbmFkYUsiOiJ0IntbOiJ0c2lsIns="},307:{x:"List odd entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"3"],["Only even values occur",`3
-2 0 4`,"EMPTY"],["Mixed parity",`5
9 8 7 6 4`,"9 7"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"EMPTY"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"1 3"],["Decreasing",`4
9 8 7 6`,"9 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 5"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","5 9 8 7 6 4","9 7","layout"],["One value on each line",`5
9
8
7
6
4`,"9 7","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"9 7","odd"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,300⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,300⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDEuNCw1OTIuMCw1OTIwLjBbOiJ5cCIsXTQzOTk4LDUzMDksNzA5Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wID0hIDIgJSB2IGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},308:{x:"Create a new array containing only the negative entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["A single zero",`1
0`,"EMPTY","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"-3 -1 -3"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"-2"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"-1"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"EMPTY"],["Increasing from zero",`4
0 1 2 3`,"EMPTY"],["Decreasing",`4
9 8 7 6`,"EMPTY"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3"],["Both value limits occur",`2
-1000000 1000000`,"-1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"EMPTY"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 -6","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"EMPTY","zero"],["Everything on one line","5 5 0 -2 5 1","-2","layout"],["One value on each line",`5
5
0
-2
5
1`,"-2","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"-2","odd"],["Text where a number should be",`5
5 0 -2 5 x`,0,"bad"],["Almost a number",`5
5 0 3.5 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,301⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,301⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNTQuMywzNjIuMCw4MjAuMFs6InlwIixdNDQ5OTgsMDk5OCw1MTlbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXTAgPCB2IGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},309:{x:"For every position, report the sum of its existing immediate neighbors.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["An isolated entry has no neighbors",`1
9`,"0"],["Each endpoint has just one neighbor",`2
2 3`,"3 2"],["Interior entries have two neighbors",`4
1 -5 2 0`,"-5 3 -5 2"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 1 -1"],["All entries are negative and even",`3
-4 -2 -6`,"-2 -10 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 10 5"],["Increasing from zero",`4
0 1 2 3`,"1 2 4 2"],["Decreasing",`4
9 8 7 6`,"8 16 14 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"-3 4 -3 7 0"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2 5 8 32 6"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3 -19 -4 -15 -1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 5 -7 2 -7 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 2000000 2000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -2000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 2000000 -2000000 2000000 -1000000","max"],["A single value",`1
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"9 2 15 -2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-9 -2 -15 2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-3 0 -7 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 0 8 0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","4 1 -5 2 0","-5 3 -5 2","layout"],["One value on each line",`4
1
-5
2
0`,"-5 3 -5 2","layout"],["The same numbers, written in unusual ways",`+4
001 -05 +2 -0`,"-5 3 -5 2","odd"],["Text where a number should be",`4
1 -5 2 two`,0,"bad"],["Almost a number",`4
1 1O 2 0`,0,"bad"],["A number just below the limits",`4
-1000001 -5 2 0`,0,"out"],["A number just above the limits",`4
1 -5 2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,302⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 -5 2`,0,"miss"],["A number with 31 digits",`4
1 -5 2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 -5 2 0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,302⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNDMuNCwzNTMuMCw4NTMwLjBbOiJ5cCIsXTkwMDA4LDkwMDgsOTA4Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblwpc211cyoodG5pcnBuXCl0aGdpciArIHRmZWwoZG5lcHBhLnNtdXMgICAgblwwIGVzbGUgMSAtIG4gPCBpIGZpIF0xICsgaVthID0gdGhnaXIgICAgblwwIGVzbGUgMCA+IGkgZmkgXTEgLSBpW2EgPSB0ZmVsICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxdWyA9IHNtdXNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiMCBzYSBzdG51b2MgcnVvYmhnaWVuIGduaXNzaW0gQSI6InQie1s6InRzaWwiew=="},310:{x:"Create a new array containing only the prime entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"EMPTY"],["2 is the smallest prime",`1
2`,"2"],["A prime occurs at two different positions",`6
4 3 2 3 11 9`,"3 2 3 11"],["One positive entry",`1
1`,"EMPTY"],["One negative entry",`1
-1`,"EMPTY"],["Two zero values",`2
0 0`,"EMPTY"],["Negative, zero and positive entries",`3
1 -1 0`,"EMPTY"],["Primes, squares and one",`8
1 2 3 4 9 25 97 101`,"2 3 97 101"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"2 3"],["Decreasing",`4
9 8 7 6`,"7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"EMPTY"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"2"],["Repeated primes, one and a negative",`6
97 97 101 1 -13 2`,"97 97 101 2"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"EMPTY","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 2","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"EMPTY","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"EMPTY","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"EMPTY","max"],["A single value",`1
-1000000`,"EMPTY","one"],["One negative value among positive ones",`4
4 9 -2 6`,"EMPTY","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"2","neg"],["Only zeros",`4
0 0 0 0`,"EMPTY","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"EMPTY","zero"],["Zeros and positive values",`4
0 3 0 5`,"3 5","zero"],["A single zero",`1
0`,"EMPTY","zero"],["Everything on one line","6 4 3 2 3 11 9","3 2 3 11","layout"],["One value on each line",`6
4
3
2
3
11
9`,"3 2 3 11","layout"],["The same numbers, written in unusual ways",`+6
004 +03 +2 003 +011 +9`,"3 2 3 11","odd"],["Text where a number should be",`6
4 3 2 3 11 hello`,0,"bad"],["Almost a number",`6
4 3 --4 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,303⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,303⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC40NCw0LjEyLDIuOTFbOiJ5cCIsXTUyMDYwNiw1MjUyNiw5MDI4Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSl2KGVtaXJwX3NpIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTExMiw0LjkxLDk0LjFbOiJ5cCIsXTM3Njk2MzcsNDM1OTg2LDYwMzE3Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0pdihlbWlycF9zaSBmaSBhIG5pIHYgcm9mIHZbID0gZG51b2ZuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="}};
