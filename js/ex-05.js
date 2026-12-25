EX_BODY[5]={122:{x:"Find the largest entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,116⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODEsMzQuMSw0MjEuMFs6InlwIixdMTEwMDAzLDExMDAzLDExMDNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdHNlYih0bmlycG5cdiA9IHRzZWIgICAgICAgIG5cOnRzZWIgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXF0wW2EgPSB0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWdyYWwgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},123:{x:"Where does the minimum first occur?",in:"One integer array A.",out:"Print its position.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","3 3 1 0","3","layout"],["One value on each line",`3
3
1
0`,"3","layout"],["Text where a number should be",`3
3 1 hello`,0,"bad"],["Almost a number",`3
3 --4 0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,117⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC44MSw5My4xLDIyMS4wWzoieXAiLF0yMTAwMDMsMTEwMDMsMDEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXDEgdGEgdHJhdHMgc25vaXRpc29wICMgICAgICAgICAgICAgICkxICsgdHNlYih0bmlycG5caSA9IHRzZWIgICAgICAgIG5cc3lhdHMgbXVtaW5pbSB0c3JpZiBlaHQgb3MgLHJlbGxhbXMgeWx0Y2lydHMgIyAgICAgICA6XXRzZWJbYSA8IF1pW2EgZmkgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSB0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB0c2VsbGFtcyBlaHQgZm8gbm9pdGlzb3AgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},124:{x:"Is any entry even and strictly below 2004?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","2 -2 0","1","layout"],["One value on each line",`2
-2
0`,"1","layout"],["Text where a number should be",`2
-2 ?`,0,"bad"],["Almost a number",`2
5a 0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,118⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC45LDQwNy4wLDYyNTAuMFs6InlwIixdMjEwMDAxLDIxMDAxLDIxMDFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClkbnVvZih0bmlycG5caGd1b25lIHNpIGVubyAjICAgICAgICAgICAgICAgIGthZXJiICAgICAgICBuXDEgPSBkbnVvZiAgICAgICAgblw6NDAwMiA8IHYgZG5hIDAgPT0gMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGRudW9mblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},125:{x:"Count prime entries below 100.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 2 2 99","2","layout"],["One value on each line",`3
2
2
99`,"2","layout"],["Text where a number should be",`3
2 2 five`,0,"bad"],["Almost a number",`3
2 2.0 99`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,119⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy41MSwxLjEsNDU5MC4wWzoieXAiLF05MDAwMDMsODAwMDMsODAwM1s6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBhIG5pIHB1IGV1bGF2IGEgZ25pa29vTCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDpTRU1JUlAgbmkgdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cfTc5ICw5OCAsMzggLDk3ICwzNyAsMTcgLDc2ICwxNiAsOTUgLDM1ICw3NCAsMzQgLDE0ICw3MyAsMTMgLDkyICwzMiAsOTEgLDcxICwzMSAsMTEgLDcgLDUgLDMgLDJ7ID0gU0VNSVJQblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIjAwMSB3b2xlYiBzZW1pcnAgNTIgZWh0IHdvbksiOiJ0IntbOiJ0c2lsIns="},126:{x:"Sum only the negative entries.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 abc`,0,"bad"],["Almost a number",`5
2.5 0 1.2.3 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,120⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4xMiw0Ni4xLDE0MS4wWzoieXAiLF0xNDk5NDMsOTQ5NDMsMzI1M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6MCA8IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},127:{x:"Sort the array in nondecreasing order.",in:"One decimal array A.",out:"Print the sorted array.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2 0 1 2.5 2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2 0 1 2.5 2.5","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,121⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dODguNCw2NjMuMCw2MzMwLjBbOiJ5cCIsXTYwMDAxLDYwMDEsNjAxWzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBvdCBwdSBkbmEgLLWB4jAxID0gbiByb2Ygbm9pbGxpbSA3LjEgLHNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgOnJlZHJvIG5pIHlkYWVybGEgZXJhIHRhaHQgc3RyYXAgZWh0IHNlc3Ugb3NsYSB0YWh0IHRyb3MgZWdyZW0gYSBzaSB0cm9zIHMnbm9odHlQIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKSh0cm9zLmFuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0cm9zIG5pLXRsaXViIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},128:{x:"Read and store the array.",in:"One decimal array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5 0 -2 2.5 1","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5 0 -2 2.5 1","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,122⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOS4zLDQxMy4wLDkxMzAuMFs6InlwIixdNTAwMDEsNTAwMSw1MDFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLnlydG5lIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBhIG5pIHNyZWJtdW4gZWh0IGVyb3RTIjoidCJ7WzoidHNpbCJ7"},129:{x:"Read and store the array.",in:"One integer array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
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
5 0 -2 5 hello`,0,"bad"],["Almost a number",`5
5 0 --4 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,123⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjAuNCwyOTIuMCw4OTIwLjBbOiJ5cCIsXTUwMDAyLDUwMDIsNTAyWzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC55cnRuZSBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3JlYm11biBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},130:{x:"Write the array on one line.",in:"One decimal array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5 0 -2 2.5 1","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5 0 -2 2.5 1","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 ?`,0,"bad"],["Almost a number",`5
2.5 0 3.5a 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,124⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dODUuMywzMTMuMCwzMjMwLjBbOiJ5cCIsXTUwMDAxLDUwMDEsNTAxWzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC55cnRuZSBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgYSBuaSBzcmVibXVuIGVodCBlcm90UyI6InQie1s6InRzaWwiew=="},131:{x:"Write the array on one line.",in:"One integer array A.",out:"Print the entries unchanged in input order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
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
5 0 -2 5 five`,0,"bad"],["Almost a number",`5
5 0 2.0 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,125⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMS40LDM5Mi4wLDg5MjAuMFs6InlwIixdNTAwMDIsNTAwMiw1MDJbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLnlydG5lIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgYSBuaSBzcmVibXVuIGVodCBlcm90UyI6InQie1s6InRzaWwiew=="},132:{x:"List all even values.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","5 9 8 7 6 4","8 6 4","layout"],["One value on each line",`5
9
8
7
6
4`,"8 6 4","layout"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,126⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzkuMyw4NjIuMCw0NjIwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wID09IDIgJSB2IGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},133:{x:"List the positions of negative entries.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"EMPTY"],["No entry is zero or positive",`3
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
-10000`,"1","one"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,127⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dNi4yMSwxMzkuMCw4OTgwLjBbOiJ5cCIsXTYwMDAwMSw2MDAwMSw2MDAxWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wIDwgXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxICsgaVsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},134:{x:"Find the largest entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,128⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS45MSwxNS4xLDIxLjBbOiJ5cCIsXTcxMDAwMywzMTAwMywzMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRzZWIodG5pcnBuXHYgPSB0c2ViICAgICAgICBuXDp0c2ViID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblxdMFthID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB0c2VncmFsIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},135:{x:"Find the first positive entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No matching entry",`1
0`,"-1"],["Exactly one entry qualifies",`1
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
-10000`,"-1","one"],["Everything on one line","4 -3 0 4 1","4","layout"],["One value on each line",`4
-3
0
4
1`,"4","layout"],["Text where a number should be",`4
-3 0 4 hello`,0,"bad"],["Almost a number",`4
-3 --1.5 4 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,129⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4zMSw4NjguMCw0NDgwLjBbOiJ5cCIsXTIxMDAwMSwyMTAwMSwyMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},136:{x:"Find the last even entry.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","5 9 8 7 6 4","4","layout"],["One value on each line",`5
9
8
7
6
4`,"4","layout"],["Text where a number should be",`5
9 8 7 6 ?`,0,"bad"],["Almost a number",`5
9 8 5a 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,130⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODIuOCw5NjUuMCw5MTUwLjBbOiJ5cCIsXTAxMDAwMSwwMTAwMSwwMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAueWFycmEgZWh0IG5pIGVubyB0c2FsIGVodCBoY3RhbSB0c3JpZiBlaHQgc2VrYW0gZG5lIGVodCBtb3JmIGduaXRyYXRTIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOjAgPT0gMiAlIHYgZmkgICAgblxkbmUgZWh0IG1vcmYgIyAgICAgICAgOilhKGRlc3JldmVyIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbmUgZWh0IG1vcmYgaGNyYWVTIjoidCJ7WzoidHNpbCJ7"},137:{x:"Find the position of the smallest entry.",in:"One decimal array A.",out:"Print the first minimum position.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"1"],["No entry is zero or positive",`3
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
-10000`,"1","one"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 ten`,0,"bad"],["Almost a number",`5
2.5 0 0.5. 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,131⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4zMiwzNy4xLDM1MS4wWzoieXAiLF05MTAwMDMsNjEwMDMsMjEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXDEgdGEgdHJhdHMgc25vaXRpc29wICMgICAgICAgICAgICAgICkxICsgdHNlYih0bmlycG5caSA9IHRzZWIgICAgICAgIG5cc3lhdHMgbXVtaW5pbSB0c3JpZiBlaHQgb3MgLHJlbGxhbXMgeWx0Y2lydHMgIyAgICAgICA6XXRzZWJbYSA8IF1pW2EgZmkgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSB0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWxsYW1zIGVodCBmbyBub2l0aXNvcCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},138:{x:"Find the position of the first even entry.",in:"One integer array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","5 9 8 7 6 4","2","layout"],["One value on each line",`5
9
8
7
6
4`,"2","layout"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,132⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNjYuOSw3NzUuMCw5MTUwLjBbOiJ5cCIsXTYxMDAwMSw2MTAwMSw2MTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblwxICsgaSA9IHJld3NuYSAgICAgICAgblw6MCA9PSAyICUgXWlbYSBmaSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMS0gPSByZXdzbmFuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},139:{x:"Find the position of the last perfect number.",in:"One integer array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","4 28 6 5 28","4","layout"],["One value on each line",`4
28
6
5
28`,"4","layout"],["Text where a number should be",`4
28 6 5 x`,0,"bad"],["Almost a number",`4
28 3.5 5 28`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,133⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNC4wMiwyOC4xLDE1MS4wWzoieXAiLF05MDAwMDQsOTAwMDQsOTAwNFs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXDEgKyBpID0gcmV3c25hICAgICAgICBuXDopXWlbYSh0Y2VmcmVwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgIDopMS0gLDEtICwxIC0gbihlZ25hciBuaSBpIHJvZm5cMS0gPSByZXdzbmFuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDEwMiwzLjkxWzoieXAiLF1sbHVuLDE5MTAwODYsMzE0MTg2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXDEgKyBpID0gcmV3c25hICAgICAgICBuXDopXWlbYSh0Y2VmcmVwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgIDopMS0gLDEtICwxIC0gbihlZ25hciBuaSBpIHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},140:{x:"Find the smallest positive entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No matching entry",`1
0`,"-1"],["Exactly one entry qualifies",`1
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
-10000`,"-1","one"],["Everything on one line","4 -3 4 1 1","1","layout"],["One value on each line",`4
-3
4
1
1`,"1","layout"],["Text where a number should be",`4
-3 4 1 two`,0,"bad"],["Almost a number",`4
-3 4..5 1 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,134⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4wMiwyNy4xLDY0MS4wWzoieXAiLF01MTAwMDMsMjEwMDMsMDEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSB0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIGV2aXRpc29wIHRzZWxsYW1zIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},141:{x:"Find the position of the smallest positive entry.",in:"One decimal array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No matching entry",`1
0`,"-1"],["Exactly one entry qualifies",`1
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
-10000`,"-1","one"],["Everything on one line","4 -3 4 1 1","3","layout"],["One value on each line",`4
-3
4
1
1`,"3","layout"],["Text where a number should be",`4
-3 4 1 hello`,0,"bad"],["Almost a number",`4
-3 --1.5 1 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,135⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy42Miw1NC4yLDM4MS4wWzoieXAiLF02MTAwMDMsNDEwMDMsMjEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkxLSBlc2xlIDAgPT4gdHNlYiBmaSAxICsgdHNlYih0bmlycG5caSA9IHRzZWIgICAgICAgIG5cOilddHNlYlthIDwgXWlbYSBybyAxLSA9PSB0c2ViKCBkbmEgMCA+IF1pW2EgZmkgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXDEtID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGV2aXRpc29wIHRzZWxsYW1zIGVodCBmbyBub2l0aXNvcCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},142:{x:"Find the smallest entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 ?`,0,"bad"],["Almost a number",`5
2.5 0 3.5a 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,136⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi43MSwyLjEsNDExLjBbOiJ5cCIsXTIxMDAwMywwMTAwMywwMTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRzZWIodG5pcnBuXHYgPSB0c2ViICAgICAgICBuXDp0c2ViIDwgdiBmaSAgICBuXDphIG5pIHYgcm9mblxdMFthID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB0c2VsbGFtcyBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},143:{x:"Find the first even entry.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","5 9 8 7 6 4","8","layout"],["One value on each line",`5
9
8
7
6
4`,"8","layout"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,137⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTUuOCwyMjYuMCw3MjUwLjBbOiJ5cCIsXTAxMDAwMSwwMTAwMSwwMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID09IDIgJSB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},144:{x:"Find the first prime.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","6 4 3 2 3 11 9","3","layout"],["One value on each line",`6
4
3
2
3
11
9`,"3","layout"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,138⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4wMywxLjAyLDIuODFbOiJ5cCIsXTE5MTIwMSwxOTEyMSwxOTEzWzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMTIuOSw3LjAsNzA2MC4wWzoieXAiLF0yMjEwMDEsMjIxMDEsMjIxMVs6InNwZXRzIiwiLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyB0SSAutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},145:{x:"Find the first perfect number.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","4 28 6 5 28","28","layout"],["One value on each line",`4
28
6
5
28`,"28","layout"],["Text where a number should be",`4
28 6 5 x`,0,"bad"],["Almost a number",`4
28 3.5 5 28`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,139⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNC41MSwyMy4xLDQzMS4wWzoieXAiLF0xNzE5OTIsOTAwMDQsOTAwNFs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDIwMiw1LjkxWzoieXAiLF1sbHVuLDI0NDU2NzYsODIzOTc2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},146:{x:"Find the first negative entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No negatives",`1
0`,"-1"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,140⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMzEsNDA5LjAsMjc4MC4wWzoieXAiLF0wMTAwMDEsMDEwMDEsMDEwMVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6MCA8IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},147:{x:"Find the last positive entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No matching entry",`1
0`,"-1"],["Exactly one entry qualifies",`1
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
-10000`,"-1","one"],["Everything on one line","5 -3 4 0 1 -1","1","layout"],["One value on each line",`5
-3
4
0
1
-1`,"1","layout"],["Text where a number should be",`5
-3 4 0 1 hello`,0,"bad"],["Almost a number",`5
-3 4 --1.5 1 -1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,141⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS40MSw5NjkuMCw3NjgwLjBbOiJ5cCIsXTAxMDAwMSwyMTAwMSwwMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAueWFycmEgZWh0IG5pIGVubyB0c2FsIGVodCBoY3RhbSB0c3JpZiBlaHQgc2VrYW0gZG5lIGVodCBtb3JmIGduaXRyYXRTIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOjAgPiB2IGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgICAgIDopYShkZXNyZXZlciBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbmUgZWh0IG1vcmYgaGNyYWVTIjoidCJ7WzoidHNpbCJ7"},148:{x:"Find the last prime.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","6 4 3 2 3 11 9","11","layout"],["One value on each line",`6
4
3
2
3
11
9`,"11","layout"],["Text where a number should be",`6
4 3 2 3 11 ?`,0,"bad"],["Almost a number",`6
4 3 5a 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,142⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMDMsMS4xMiw1LjkxWzoieXAiLF01MDMyMDEsNjYyMjEsNzkxM1s6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLraB4jAxID0gViByb2Ygbm9pbGxpbSAxLjIgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICBuXGRuZSBlaHQgbW9yZiAjICAgICAgICA6KWEoZGVzcmV2ZXIgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMS4wMSw1NTguMCw5NzgwLjBbOiJ5cCIsXTM2MjEwMSwxMTYzMSw3MTMyWzoic3BldHMiLCIuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIHRJIC62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICBuXGRuZSBlaHQgbW9yZiAjICAgICAgICA6KWEoZGVzcmV2ZXIgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},149:{x:"Find the last perfect number.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","4 28 6 5 28","28","layout"],["One value on each line",`4
28
6
5
28`,"28","layout"],["Text where a number should be",`4
28 6 5 five`,0,"bad"],["Almost a number",`4
28 2.0 5 28`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},10000,1000000,143⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNS41MSwyMy4xLDUxMS4wWzoieXAiLF05MDAwMDQsOTAwMDQsOTAwNFs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblxkbmUgZWh0IG1vcmYgIyAgICAgICAgOilhKGRlc3JldmVyIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblxuXFRDRUZSRVAgbmkgdiBucnV0ZXIgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblw2XjAxIG90IHB1IHJlYm11biB0Y2VmcmVwIHlyZXZlICMgICB9ODIxOCAsNjk0ICw4MiAsNnsgPSBUQ0VGUkVQblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQieyx9XWxsdW4sbGx1biw5LjkzWzoieXAiLF1sbHVuLGxsdW4sMjcyMzgzMVs6InNwZXRzIiwiLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgc3JpYXAgbmkgeXJ0bmUgZW5vIGZvIHNyb3NpdmlkIGVodCBnbmlkbmlGIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgIG5cZG5lIGVodCBtb3JmICMgICAgICAgIDopYShkZXNyZXZlciBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},150:{x:"Find the largest negative entry.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No negatives",`1
0`,"-1"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 abc`,0,"bad"],["Almost a number",`5
2.5 0 1.2.3 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,144⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4wMiwyNS4xLDQ0MS4wWzoieXAiLF0wMjAwMDMsNTEwMDMsMjEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPCB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSB0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIGV2aXRhZ2VuIHRzZWdyYWwgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},151:{x:"Find the largest prime.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","6 4 3 2 3 11 9","11","layout"],["One value on each line",`6
4
3
2
3
11
9`,"11","layout"],["Text where a number should be",`6
4 3 2 3 11 x`,0,"bad"],["Almost a number",`6
4 3 3.5 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,145,0,s⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC45MywxLjIyLDUuOTFbOiJ5cCIsXTEzOTUwNCw5MzUyNCw2MDI2Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXYoZW1pcnBfc2kgZG5hICl0c2ViID4gdiBybyBlbm9OIHNpIHRzZWIoIGZpICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSB0c2ViblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMDEyLDkuODEsOTguMVs6InlwIixdNjU4MDIyNywzOTU1OTYsMzY1OTZbOiJzcGV0cyIsIi62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAxLSh0bmlycG5cdiA9IHRzZWIgICAgICAgIG5cOil2KGVtaXJwX3NpIGRuYSApdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdHNlYm5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},152:{x:"Find the smallest perfect number.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1","one"],["Everything on one line","4 28 6 5 28","6","layout"],["One value on each line",`4
28
6
5
28`,"6","layout"],["Text where a number should be",`4
28 6 5 two`,0,"bad"],["Almost a number",`4
28 1O 5 28`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,146⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMi44MSw3My4xLDcyMS4wWzoieXAiLF05MDAwMDQsOTAwMDQsOTAwNFs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hICl2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDEwMiw0LjkxWzoieXAiLF1sbHVuLDg0MzA2ODYsNDk5MzA3Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hICl2KHRjZWZyZXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},153:{x:"Find the smallest even entry.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","5 9 8 7 6 4","4","layout"],["One value on each line",`5
9
8
7
6
4`,"4","layout"],["Text where a number should be",`5
9 8 7 6 hello`,0,"bad"],["Almost a number",`5
9 8 --4 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,147⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC43MSwxMi4xLDIxMS4wWzoieXAiLF0zMjAwMDMsMTIwMDMsNTEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDEtKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPT0gMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIG5ldmUgdHNlbGxhbXMgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},154:{x:"Find the position of the smallest negative entry.",in:"One decimal array A.",out:"Print the position, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No negatives",`1
0`,"-1"],["No entry is zero or positive",`3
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
-10000`,"1","one"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 ?`,0,"bad"],["Almost a number",`5
2.5 0 3.5a 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,148⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy44MiwxNS4yLDE4MS4wWzoieXAiLF02MTAwMDMsNjEwMDMsMzEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkxLSBlc2xlIDAgPT4gdHNlYiBmaSAxICsgdHNlYih0bmlycG5caSA9IHRzZWIgICAgICAgIG5cOilddHNlYlthIDwgXWlbYSBybyAxLSA9PSB0c2ViKCBkbmEgMCA8IF1pW2EgZmkgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXDEtID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGV2aXRhZ2VuIHRzZWxsYW1zIGVodCBmbyBub2l0aXNvcCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},155:{x:"Which entry is farthest from x?",in:"One decimal array A. Next line gives a decimal x.",out:"Print the first value in case of a tie.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
x = float(data[n + 1])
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
-10000`,"-10000","one"],["Everything on one line","3 -1 4.5 9 2","9","layout"],["One value on each line",`3
-1
4.5
9
2`,"9","layout"],["Text where a number should be",`3
-1 4.5 9
ten`,0,"bad"],["Almost a number",`3
-1 0.5. 9
2`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,149⟧
0.5`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS44NSwzNS41LDE0LjBbOiJ5cCIsXTEyMDAwMyw4MTAwMyw3MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGF1cWUgZXRpdXEgdG9uIGVyYSAxLjAgkojiIDMuMCBkbmEgMy4wIJKI4iA1LjAgLHN0YW9sZiBzYSA6dGNheGUgc2VpdCBla2FtIHNodGRlcmRudWggZWxvaFcgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClddHNlYlthKHRuaXJwblxpID0gdHNlYiAgICAgICAgblw6KXggLSApMDAxICogXXRzZWJbYShkbnVvcihzYmEgPiApeCAtICkwMDEgKiBdaVthKGRudW9yKHNiYSBmaSAgICBuXDopbiAsMShlZ25hciBuaSBpIHJvZm5cMCA9IHRzZWJuXHRjYXhlIGVyYSBzZWl0IHRhaHQgb3MgLHNodGRlcmRudWggZWxvaHcgbmkga3JvdyAjICAgICAgICAgICApMDAxICogeChkbnVvciA9IHhuXG5cKV0xICsgblthdGFkKHRhb2xmID0geG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgeXJ0bmUgdHNlaHRyYWYgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},156:{x:"Which entry is closest to x?",in:"One decimal array A. Next line gives a decimal x.",out:"Print the first value in case of a tie.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
x = float(data[n + 1])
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
-10000`,"-10000","one"],["Everything on one line","3 -1 4.5 9 4","4.5","layout"],["One value on each line",`3
-1
4.5
9
4`,"4.5","layout"],["Text where a number should be",`3
-1 4.5 9
abc`,0,"bad"],["Almost a number",`3
-1 1.2.3 9
4`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,150⟧
0.5`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4zNSw2LjQsODA0LjBbOiJ5cCIsXTAyMDAwMyw4MTAwMyw2MTAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGF1cWUgZXRpdXEgdG9uIGVyYSAxLjAgkojiIDMuMCBkbmEgMy4wIJKI4iA1LjAgLHN0YW9sZiBzYSA6dGNheGUgc2VpdCBla2FtIHNodGRlcmRudWggZWxvaFcgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClddHNlYlthKHRuaXJwblxpID0gdHNlYiAgICAgICAgblw6KXggLSApMDAxICogXXRzZWJbYShkbnVvcihzYmEgPCApeCAtICkwMDEgKiBdaVthKGRudW9yKHNiYSBmaSAgICBuXDopbiAsMShlZ25hciBuaSBpIHJvZm5cMCA9IHRzZWJuXHRjYXhlIGVyYSBzZWl0IHRhaHQgb3MgLHNodGRlcmRudWggZWxvaHcgbmkga3JvdyAjICAgICAgICAgICApMDAxICogeChkbnVvciA9IHhuXG5cKV0xICsgblthdGFkKHRhb2xmID0geG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgeXJ0bmUgdHNlc29sYyBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},157:{x:"Find the shortest closed interval [l, r] containing every entry.",in:"One decimal array A.",out:"Print l and r.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0 0"],["No entry is zero or positive",`3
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
-10000`,"-10000 -10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2 2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2 2.5","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,151⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS45MSw0LjEsOTIxLjBbOiJ5cCIsXTQyMDAwNCw4MTAwNCw0MTA0Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWhnaWggLHdvbCh0bmlycG5cdiA9IGhnaWggICAgICAgIG5cOmhnaWggPiB2IGZpICAgIG5cdiA9IHdvbCAgICAgICAgblw6d29sIDwgdiBmaSAgICBuXDphIG5pIHYgcm9mblxdMFthID0gaGdpaCA9IHdvbG5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIHRzZWdyYWwgZWh0IGRuYSB0c2VsbGFtcyBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},158:{x:"Find the least x ≥ 0 for which [−x, x] contains every entry.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-10000`,"10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","2.5","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2.5","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,152⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4wMiwzNS4xLDM1MS4wWzoieXAiLF04MTAwMDMsNjEwMDMsMzEwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl4KHRuaXJwblwpdihzYmEgPSB4ICAgICAgICBuXDp4ID4gKXYoc2JhIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB4blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiMCBtb3JmIGVjbmF0c2lkIHRzZWdyYWwgZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},159:{x:"Find the first value above 2003.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"-1","one"],["Everything on one line","3 3 2005 2004","2005","layout"],["One value on each line",`3
3
2005
2004`,"2005","layout"],["Text where a number should be",`3
3 2005 hello`,0,"bad"],["Almost a number",`3
3 --1.5 2004`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,153⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTEsNzE5LjAsNDY4MC4wWzoieXAiLF0wMTAwMDEsMDEwMDEsMDEwMVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6MzAwMiA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},160:{x:"Find the last value strictly between −1 and 0.",in:"One decimal array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"-1","one"],["Everything on one line","3 -0.3 -0.8 1","-0.8","layout"],["One value on each line",`3
-0.3
-0.8
1`,"-0.8","layout"],["Text where a number should be",`3
-0.3 -0.8 ?`,0,"bad"],["Almost a number",`3
-0.3 3.5a 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},0,10000,154⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTIsMjcuMSwxNTEuMFs6InlwIixdNzAwMDAzLDcwMDAzLDcwMDNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC55YXJyYSBlaHQgbmkgZW5vIHRzYWwgZWh0IGhjdGFtIHRzcmlmIGVodCBzZWthbSBkbmUgZWh0IG1vcmYgZ25pdHJhdFMgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cdiA9IHJld3NuYSAgICAgICAgblw6MCA8IHYgPCAxLSBmaSAgICBuXGRuZSBlaHQgbW9yZiAjICAgICAgICA6KWEoZGVzcmV2ZXIgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZG5lIGVodCBtb3JmIGhjcmFlUyI6InQie1s6InRzaWwiew=="},161:{x:"Find the first value in [l, r].",in:"One decimal array A. Next line gives decimals l, r.",out:"Print the value or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ l ≤ r ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
l, r = map(float, data[n + 1:n + 3])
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
-10000 10000`,"-10000","one"],["Everything on one line","4 -2 3 4 7 -2 4","-2","layout"],["One value on each line",`4
-2
3
4
7
-2
4`,"-2","layout"],["Text where a number should be",`4
-2 3 4 7
-2 ten`,0,"bad"],["Almost a number",`4
-2 3 0.5. 7
-2 4`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,155⟧
-100 100`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4yMSw4OTguMCw4MzkwLjBbOiJ5cCIsXTUwMzAwMSw1MDMwMSw1MDMxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDpyID08IHYgPTwgbCBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpXTMgKyBuOjEgKyBuW2F0YWQgLHRhb2xmKHBhbSA9IHIgLGxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},162:{x:"Find the first interior position i that satisfies the equality.",in:"One decimal array A.",out:"Print its position or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-0.5 1 -2`,"2","neg"],["Everything on one line","3 2 6 3","2","layout"],["One value on each line",`3
2
6
3`,"2","layout"],["Text where a number should be",`3
2 6 abc`,0,"bad"],["Almost a number",`3
2 1.2.3 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,156⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4xNCwxMi4zLDM5Mi4wWzoieXAiLF00MDAwMDQsNDAwMDQsNDAwNFs6InNwZXRzIiwiLnNyZWJtdW4gbiBmbyB0c2lsIGRub2NlcyBhIG5pICxzaHRkZXJkbnVoIG5pIHNrcm93IHRpIG9zICwzMC4wIHlsdGNheGUgdG9uIHNpIDMuMCC3wiAxLjAgLHN0YW9sZiBzQSAuaGN0YW0gdHNyaWYgZWh0IHRhIGduaXBwb3RzICx5cnRuZSBoY2FlIHJvZiBub3NpcmFwbW9jIGVubyBkbmEgbm9pdGFjaWxwaXRsdW0gZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXDEgKyBpID0gcmV3c25hICAgICAgICBuXDpdMSArIGlbaCAqIF0xIC0gaVtoID09IDAwMSAqIF1pW2ggZmkgICAgblw6KTEgLSBuICwxKGVnbmFyIG5pIGkgcm9mblwxLSA9IHJld3NuYW5cdGNheGUgZXJhIHN0Y3Vkb3JwIGVodCB0YWh0IG9zICxzaHRkZXJkbnVoIGVsb2h3ICMgICBdYSBuaSB2IHJvZiApMDAxICogdihkbnVvclsgPSBoblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIG93dCBuZWV3dGViIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},163:{x:"Find the first nonnegative square.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No matching entry",`2
-1 2`,"-1"],["Exactly one entry qualifies",`1
0`,"0"],["More than one entry qualifies",`4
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
-1000000`,"-1","one"],["Everything on one line","4 9 2 16 9","9","layout"],["One value on each line",`4
9
2
16
9`,"9","layout"],["Text where a number should be",`4
9 2 16 x`,0,"bad"],["Almost a number",`4
9 3.5 16 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,157⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4wMSw4MTcuMCw5NTgwLjBbOiJ5cCIsXTU4OTAwMSw1ODkwMSw1ODkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdihlcmF1cXNfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMS0gPSByZXdzbmFuXG5cblx2ID09IDIgKiogKXYodHJxc2kuaHRhbSBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlcmF1cXNfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsInRvb3IgZWxvaHcgc3RpIGh0aXcgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},164:{x:"Find the first nonnegative palindrome.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No matching entry",`2
-11 12`,"-1"],["Exactly one entry qualifies",`1
0`,"0"],["More than one entry qualifies",`3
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
-1000000`,"-1","one"],["Everything on one line","3 23 121 9","121","layout"],["One value on each line",`3
23
121
9`,"121","layout"],["Text where a number should be",`3
23 121 two`,0,"bad"],["Almost a number",`3
23 1O 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,158⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS45LDIyOC4wLDc1MS4wWzoieXAiLF0wNDMyMDEsMDQzMjEsMDQzM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDopdihlbW9yZG5pbGFwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDEtID0gcmV3c25hblxuXG5cXTEtOjpbKXYocnRzID09ICl2KHJ0cyBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlbW9yZG5pbGFwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRlc3JldmVyIGZsZXN0aSBodGl3IHJlYm11biBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},165:{x:"Find the first entry with an odd leading digit.",in:"One integer array A.",out:"Print the value, or −1 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No matching entry",`1
0`,"-1"],["Exactly one entry qualifies",`3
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
-1000000`,"-1000000","one"],["Everything on one line","4 123 135 555 -5","123","layout"],["One value on each line",`4
123
135
555
-5`,"123","layout"],["Text where a number should be",`4
123 135 555 hello`,0,"bad"],["Almost a number",`4
123 --4 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,159⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODIuOSw5NTUuMCwyMzUwLjBbOiJ5cCIsXTIxMDAwMSwyMTAwMSwyMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAudHNyaWYgZGVwcG9yZCBzaSBuZ2lzIGVoVCAuNyB0c29tIHRhIDpzdGlnaWQgZm8gcmVibXVuIHN0aSBzaSBkIGVyZWh3ICxzcGV0cyBkIHNla2F0IGVubyBmbyBzdGlnaWQgZWh0IHRhIGduaWtvb0wgLnNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4oTyI6ImVtaXQiLCJuXClyZXdzbmEodG5pcnBuXGthZXJiICAgICAgICBuXHYgPSByZXdzbmEgICAgICAgIG5cOiJcOTc1MzEiXCBuaSBdMFspKXYoc2JhKHJ0cyBmaSAgICBuXDphIG5pIHYgcm9mblwxLSA9IHJld3NuYW5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},166:{x:"Find the first power of two present in the array.",in:"One integer array A.",out:"Print the value, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 3 8 2","8","layout"],["One value on each line",`3
3
8
2`,"8","layout"],["Text where a number should be",`3
3 8 ?`,0,"bad"],["Almost a number",`3
3 5a 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,0,160⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMjEsODQ4LjAsMTI4MC4wWzoieXAiLF03MDAwMDMsNzAwMDMsNzAwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnRpIGVyb2ZlYiByZWJtdW4gZWh0IGh0aXcgbm9tbW9jIG5pIHRpYiBvbiBzYWggdGkgb3MgLHRpYiAxIGVsZ25pcyBhIHNhaCBvd3QgZm8gcmV3b3AgQSAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKHRuaXJwblxrYWVyYiAgICAgICAgblx2ID0gcmV3c25hICAgICAgICBuXDowID09ICkxIC0gdiggJiB2IGRuYSAwID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gcmV3c25hblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN0aWIgZWh0IHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},167:{x:"Find the largest entry with only odd digits.",in:"One integer array A.",out:"Print the value, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No matching entry",`1
0`,"0"],["Exactly one entry qualifies",`3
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
-13 -8 -7 20`,"-7","neg"],["Everything on one line","4 123 135 555 -5","555","layout"],["One value on each line",`4
123
135
555
-5`,"555","layout"],["Text where a number should be",`4
123 135 555 five`,0,"bad"],["Almost a number",`4
123 2.0 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,161⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi44NSwxNy40LDI0LjBbOiJ5cCIsXTU1NDUxNyw2MzkxNywwOTE3Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAudHNyaWYgZGVwcG9yZCBzaSBuZ2lzIGVoVCAuNyB0c29tIHRhIDpzdGlnaWQgZm8gcmVibXVuIHN0aSBzaSBkIGVyZWh3ICxzcGV0cyBkIHNla2F0IGVubyBmbyBzdGlnaWQgZWh0IHRhIGduaWtvb0wgLnNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDAodG5pcnBuXHYgPSB0c2ViICAgICAgICBuXDopdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgKSkpdihzYmEocnRzIG5pIGMgcm9mICJcOTc1MzEiXCBuaSBjKGxsYSBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2VncmFsIGVodCBwZWVrICxzdGlnaWQgZWh0IHRzZVQiOiJ0IntbOiJ0c2lsIns="},168:{x:"Find the largest power of five present in the array.",in:"One integer array A.",out:"Print the value, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 5 125 25","125","layout"],["One value on each line",`3
5
125
25`,"125","layout"],["Text where a number should be",`3
5 125 abc`,0,"bad"],["Almost a number",`3
5 12x 25`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,162⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy45MSw2NS4xLDgzMS4wWzoieXAiLF00ODQyMTUsNjAzMTUsOTMxNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnNub2lzaXZpZCA5IHRzb20gdGEgc2VrYXQgZW5vIGduaXRzZXQgb3MgLHJlbGxhbXMgc2VtaXQgZXZpZiByZWJtdW4gYSBzZWthbSBub2lzaXZpZCBoY2FFIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sIG4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpIDAodG5pcnBuXHYgPSB0c2ViICAgICAgICBuXDopdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgKTUgLHYocmV3b3Bfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cZW5vTiA9IHRzZWJuXG5cblwxID09IHYgbnJ1dGVyICAgIG5cZXNhYiA9Ly8gdiAgICAgICAgblw6MCA9PSBlc2FiICUgdiBkbmEgMSA+IHYgZWxpaHcgICAgblw6KWVzYWIgLHYocmV3b3Bfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibmFjIHVveSBlbGlodyA1IHliIGVkaXZpRCI6InQie1s6InRzaWwiew=="},169:{x:"Find the smallest even integer strictly above every entry.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["Negative",`1
-3`,"-2"],["A single zero",`1
0`,"2"],["Even maximum",`3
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
-1000000`,"-999998","one"],["Everything on one line","3 5 6 4","8","layout"],["One value on each line",`3
5
6
4`,"8","layout"],["Text where a number should be",`3
5 6 x`,0,"bad"],["Almost a number",`3
5 3.5 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,163⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC4wMSw2MDYuMCwyOTUwLjBbOiJ5cCIsXTYwMDAwMSw2MDAwMSw2MDAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGd1b25lIHNpIHRzZXQgZW5vICx0YWh0IHJldGZhIDt5cnRuZSB0c2VncmFsIGVodCBzZG5pZiBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpMiArIG0gZXNsZSAxID09IDIgJSBtIGZpIDEgKyBtKHRuaXJwblwpYSh4YW0gPSBtblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIHRzZWdyYWwgZWh0IG1vcmYgcHUgcGV0UyI6InQie1s6InRzaWwiew=="},170:{x:"Find the smallest prime strictly above every entry.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
492113 5`,"492227","max"],["Everything on one line","3 7 9 4","11","layout"],["One value on each line",`3
7
9
4`,"11","layout"],["Text where a number should be",`3
7 9 two`,0,"bad"],["Almost a number",`3
7 1O 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,164⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4xMSw4MzguMCwxMTEuMFs6InlwIixdODIwMjAxLDI2MDIxLDI2MDNbOiJzcGV0cyIsIi5zbm9pc2l2aWQgMDAwLDEgdHNvbSB0YSBzZWthdCB0c2V0IGhjYWUgZG5hICw0MTEgbmFodCByZWdub2wgc2kgc2VtaXJwIG5lZXd0ZWIgcGFnIG9uIDMgKyC2geIwMSB3b2xlQiAuZW1pcnAgdHhlbiBlaHQgb3QgZWNuYXRzaWQgZWh0IGcgZG5hIHlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4mcgKyBuKE8iOiJlbWl0IiwiblwpZXRhZGlkbmFjKHRuaXJwblwxID0rIGV0YWRpZG5hYyAgICBuXDopZXRhZGlkbmFjKGVtaXJwX3NpIHRvbiBlbGlod25cKTIgLDEgKyApYSh4YW0oeGFtID0gZXRhZGlkbmFjblxuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIHRzZWdyYWwgZWh0IG1vcmYgcHUgcGV0UyI6InQie1s6InRzaWwiew=="},171:{x:"Find the nonnegative greatest common divisor of all entries.",in:"One integer array A.",out:"Print one integer.",lim:"1 ≤ n ≤ 100, −1000 ≤ aᵢ ≤ 1000. The GCD of all zeros is 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Positive and negative values occur together",`2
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
-1000`,"1000","one"],["Everything on one line","3 4 0 8","4","layout"],["One value on each line",`3
4
0
8`,"4","layout"],["Text where a number should be",`3
4 0 hello`,0,"bad"],["Almost a number",`3
4 --4 8`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000,1000,165⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2MjAuMCw0MTAuMCw5NzAwLjBbOiJ5cCIsXTIxNiwyMTMsMjYxWzoic3BldHMiLCIubGxhIG5pIHNlbWl0IFYgZ29sIHR1b2JhIGtuaXJocyB5bG5vIG5hYyBnIGRuYSAscmVsbGFtcyBnIHNla2FtIHlydG5lIG5hIHJvZiBvd3QgdHNyaWYgZWh0IHJldGZhIG1odGlyb2dsYSBzJ2RpbGN1RSBmbyBwZXRzIGhjYUUgLnlydG5lIG5hIGZvIGV6aXMgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbCArIG4oTyI6ImVtaXQiLCJuXClnKHRuaXJwblx2ICUgZyAsdiA9IHYgLGcgICAgICAgIG5cOjAgPiB2IGVsaWh3ICAgIG5cKXYoc2JhID0gdiAgICBuXDphIG5pIHYgcm9mblx2ID0gKXYgLDAoZGNnICMgICAgICAgICAgICAgICAgICAgICAgICAwID0gZ25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSB5YiB5cnRuZSAsbWh0aXJvZ2xhIHMnZGlsY3VFIjoidCJ7WzoidHNpbCJ7"},172:{x:"Find the nonnegative least common multiple of all entries.",in:"One integer array A.",out:"Print one integer.",lim:"1 ≤ n ≤ 100, −1000 ≤ aᵢ ≤ 1000. The LCM is 0 when any input is 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["All zero",`1
0`,"0"],["Coprime factors",`2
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
-4 -6`,"12","neg"],["Everything on one line","3 4 6 8","24","layout"],["One value on each line",`3
4
6
8`,"24","layout"],["Text where a number should be",`3
4 6 ?`,0,"bad"],["Almost a number",`3
4 5a 8`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000,1000,166⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgyMzAuMCw4NTEwLjAsNDgwMC4wWzoieXAiLF04MDUsODUyLDMzMVs6InNwZXRzIiwiLjAwMyB0c29tIHRhIGV2aWcgc2VpcnRuZSAwMDEgdHViICxzdGlnaWQgMzM0IGZvIGVscGl0bHVtIG5vbW1vYyBhIGV2YWggMDAwMSBvdCAxIG1vcmYgc3JlYm11biBlaHQgOmdub2wgdGVnIG5hYyB0bHVzZXIgZWhUIC5oY2FlIHNwZXRzIFYgZ29sIHR1b2JhICx5cnRuZSBoY2FlIHJvZiByb3NpdmlkIG5vbW1vYyB0c2V0YWVyZyBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2wgbihPIjoiZW1pdCIsIm5cKXRsdXNlcih0bmlycG5cdiAqICl2ICx0bHVzZXIoZGNnLmh0YW0gLy8gdGx1c2VyID0gdGx1c2VyICAgIG5cKXYoc2JhID0gdiAgICBuXGthZXJiICAgICAgICBuXDAgc2kgMCBmbyBlbHBpdGx1bSB5cmV2ZSAjICAgICAgICAgICAwID0gdGx1c2VyICAgICAgICBuXDowID09IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMSA9IHRsdXNlcm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwiZW5vIHliIGVubyBuaSBzZWlydG5lIGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},173:{x:"Which of the digits present occurs least often?",in:"One integer array A.",out:"Print the smallest tied digit.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Frequency tie",`2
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
-1000000`,"1","one"],["Everything on one line","3 -111 20 0","2","layout"],["One value on each line",`3
-111
20
0`,"2","layout"],["Text where a number should be",`3
-111 20 five`,0,"bad"],["Almost a number",`3
-111 2.0 0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,167⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dMi44NiwxNy41LDU1NC4wWzoieXAiLF0yNTY4MzcsODM4MzcsMjE0N1s6InNwZXRzIiwiLnNpIG4gcmV2ZXRhaHcgLGhndW9uZSBlcmEgc3JldG51b2MgbmVUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKXRzZWIodG5pcnBuXHRpZ2lkIHJlbGxhbXMgZWh0IHNwZWVrIGVpdCBhICMgICAgICAgICB0aWdpZCA9IHRzZWIgICAgICAgIG5cOilddHNlYltzdG51b2MgPCBddGlnaWRbc3RudW9jIHJvIDEtID09IHRzZWIoIGRuYSAwID4gXXRpZ2lkW3N0bnVvYyBmaSAgICBuXDopMDEoZWduYXIgbmkgdGlnaWQgcm9mblwxLSA9IHRzZWJuXDEgPSsgXSljKHRuaVtzdG51b2MgICAgICAgIG5cOikpdihzYmEocnRzIG5pIGMgcm9mICAgIG5cOmEgbmkgdiByb2ZuXDAxICogXTBbID0gc3RudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpZ2lkIGhjYWUgdG51b0MiOiJ0IntbOiJ0c2lsIns="},174:{x:"List all pairs of values from distinct positions, smaller value first.",in:"One decimal array A.",out:"Print one sorted pair per line in lexicographic order.",lim:"3 ≤ n ≤ 200, −10⁴ ≤ aᵢ ≤ 10⁴. All entries differ.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
0.01 0.02`,"min"],["Everything on one line","4 9 1 7 3",`1 3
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
7 9`,"layout"],["Text where a number should be",`4
9 1 7 abc`,0,"bad"],["Almost a number",`4
9 1.2.3 7 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,168,0,u⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMzLjUsOTg3LjAsMjkxLjBbOiJ5cCIsXTYwMjAxLDYwNjIsMTg2Wzoic3BldHMiLCIucmVkcm8gbmkgdHVvIGVtb2Mgc3JpYXAgZWh0IGRuYSAsdHNyaWYgc2Vtb2Mgc3lhd2xhIHJpYXAgYSBmbyBldWxhdiByZWxsYW1zIGVodCAsZ25pdHJvcyByZXRmQSAuZWNubyBkZXRuaXJwIHNpIGhjYWUgZG5hICwwMDIgPSBuIHJvZiAwMDksOTEgLHNyaWFwIDIvKTEgkojiIG4obiBlcmEgZXJlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpXWpbYSAsXWlbYSh0bmlycCAgICAgICAgblw6KW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwpKHRyb3MuYW5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInB1IHJpYXAgbmVodCAsdHNyaWYgdHJvUyI6InQie1s6InRzaWwiew=="},175:{x:"Find the pair from different positions with the smallest absolute difference.",in:"One decimal array A.",out:"Print the lexicographically first sorted pair.",lim:"3 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. All entries differ.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
0.01 -0.01 0 0.02 -0.02`,"-0.02 -0.01","min"],["Everything on one line","4 10 0 2 9","9 10","layout"],["One value on each line",`4
10
0
2
9`,"9 10","layout"],["Text where a number should be",`4
10 0 2 x`,0,"bad"],["Almost a number",`4
10 2,5 2 9`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,169,0,u⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy41NiwyNS40LDIzMy4wWzoieXAiLF00MDAwMDUsNDAwMDUsNDAwNVs6InNwZXRzIiwiLnNyZWJtdW4gbiBzZGxvaCB5cG9jIGRldHJvcyBlaFQgLnNyaWFwIDIvssJuIGZvIGRhZXRzbmkgLGhndW9uZSBzaSBzcnVvYmhnaWVuIDEgkojiIG4gZWh0IHJldm8gc3NhcCBlbm8gb3MgLGVkaXMgeWIgZWRpcyBzZG5hdHMgcmlhcCB0c2Vzb2xjIGVodCByZWRybyBkZXRyb3MgbkkgLnNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblwpMDAxIC8gXTEgKyB0c2ViW2IgLDAwMSAvIF10c2ViW2IodG5pcnBuXGkgPSB0c2ViICAgICAgICBuXDpddHNlYltiIC0gXTEgKyB0c2ViW2IgPCBdaVtiIC0gXTEgKyBpW2IgZmkgICAgblw6KTEgLSBuICwxKGVnbmFyIG5pIGkgcm9mblwwID0gdHNlYm5cdGNheGUgZXJhIHNlaXQgdGFodCBvcyAsc2h0ZGVyZG51aCBlbG9odyAjICAgKWEgbmkgdiByb2YgKTAwMSAqIHYoZG51b3IoZGV0cm9zID0gYm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXNvbGMgZWIgbmFjIHNydW9iaGdpZW4geWxuTyI6InQie1s6InRzaWwiew=="},176:{x:"List negative entries.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"EMPTY"],["No entry is zero or positive",`3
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
-10000`,"-10000","one"],["Everything on one line","5 2.5 0 -2 2.5 1","-2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"-2","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,170⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODEuNiwxODQuMCw4MDUwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wIDwgdiBmaSBhIG5pIHYgcm9mIHZbID0gZG51b2ZuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},177:{x:"List all values in [l, r].",in:"One decimal array A. Next line gives decimals l, r.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ l ≤ r ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
l, r = map(float, data[n + 1:n + 3])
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
-10000 10000`,"-10000","one"],["Everything on one line","4 -2 3 4 7 -2 4","-2 3 4","layout"],["One value on each line",`4
-2
3
4
7
-2
4`,"-2 3 4","layout"],["Text where a number should be",`4
-2 3 4 7
-2 hello`,0,"bad"],["Almost a number",`4
-2 3 --1.5 7
-2 4`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,171⟧
-100 100`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS45MSw1My4xLDMyMS4wWzoieXAiLF03MDAwMDIsNzAwMDIsNzAwMls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdciA9PCB2ID08IGwgZmkgYSBuaSB2IHJvZiB2WyA9IGRudW9mblxuXCldMyArIG46MSArIG5bYXRhZCAsdGFvbGYocGFtID0gciAsbG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},178:{x:"List all even values in [l, r].",in:"One integer array A. Next line gives integers l, r.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁴ ≤ l ≤ r ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
l, r = map(int, data[n + 1:n + 3])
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
-10000 10000`,"EMPTY","one"],["Everything on one line","4 -2 3 4 7 -2 4","-2 4","layout"],["One value on each line",`4
-2
3
4
7
-2
4`,"-2 4","layout"],["Text where a number should be",`4
-2 3 4 7
-2 ?`,0,"bad"],["Almost a number",`4
-2 3 5a 7
-2 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,172⟧
-100 100`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTEsMzAuMSw2ODgwLjBbOiJ5cCIsXTcwMDAwMiw3MDAwMiw3MDAyWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wID09IDIgJSB2IGRuYSByID08IHYgPTwgbCBmaSBhIG5pIHYgcm9mIHZbID0gZG51b2ZuXG5cKV0zICsgbjoxICsgblthdGFkICx0bmkocGFtID0gciAsbG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},179:{x:"List the entries that satisfy both conditions.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"EMPTY","one"],["Everything on one line","4 4 -2 6 1","4 6","layout"],["One value on each line",`4
4
-2
6
1`,"4 6","layout"],["Text where a number should be",`4
4 -2 6 ten`,0,"bad"],["Almost a number",`4
4 0.5. 6 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,173⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dOC43MSw2LjEsMTIxLjBbOiJ5cCIsXTUwMDAwMSw1MDAwMSw1MDAxWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0pXTEgKyBpW2Eoc2JhID4gXWlbYSBmaSApMSAtIG4oZWduYXIgbmkgaSByb2YgXWlbYVsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInR4ZW4gZWh0IGh0aXcgeXJ0bmUgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},180:{x:"List the interior entries that satisfy both strict inequalities.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"EMPTY","one"],["Everything on one line","4 2 2 3 4","3","layout"],["One value on each line",`4
2
2
3
4`,"3","layout"],["Text where a number should be",`4
2 2 3 abc`,0,"bad"],["Almost a number",`4
2 1.2.3 3 4`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,174⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4yMyw5OS4yLDEyMi4wWzoieXAiLF00MDAwMDIsNDAwMDIsNDAwMls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKV0xICsgaVthKHNiYSA8IF1pW2EgPCApXTEgLSBpW2Eoc2JhIGZpICkxIC0gbiAsMShlZ25hciBuaSBpIHJvZiBdaVthWyA9IGRudW9mblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBodG9iIGh0aXcgeXJ0bmUgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},181:{x:"List even entries next to at least one even entry.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","4 2 0 4 1","2 0 4","layout"],["One value on each line",`4
2
0
4
1`,"2 0 4","layout"],["Text where a number should be",`4
2 0 4 x`,0,"bad"],["Almost a number",`4
2 3.5 4 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,175⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dMS4wMiwyNy4xLDM0MS4wWzoieXAiLF0wNDU3ODEsMjk3ODEsNDc4MVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKSkxICsgaSh0YV9uZXZlIHJvICkxIC0gaSh0YV9uZXZlKCBkbmEgKWkodGFfbmV2ZSBmaSApbihlZ25hciBuaSBpIHJvZiBdaVthWyA9IGRudW9mblxuXG5cMCA9PSAyICUgXWlbYSBkbmEgbiA8IGkgPTwgMCBucnV0ZXIgICAgblw/aSB4ZWRuaSB0YSB5cnRuZSBuZXZlIG5hIGVyZWh0IHNpICMgICAgICAgICAgICAgIDopaSh0YV9uZXZlIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gaHRvYiB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},182:{x:"List values next to at least one value of the opposite sign.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["Zero has no opposite sign",`1
0`,"EMPTY"],["Zero separates the two signs",`3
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
-10000`,"EMPTY","one"],["Everything on one line","4 -1 2 -3 4","-1 2 -3 4","layout"],["One value on each line",`4
-1
2
-3
4`,"-1 2 -3 4","layout"],["Text where a number should be",`4
-1 2 -3 two`,0,"bad"],["Almost a number",`4
-1 4..5 -3 4`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,176⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOS40MSwzMS4xLDUwMS4wWzoieXAiLF05MzA1MTEsNTk0MTEsMTUxMVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblwpXWlbYShkbmVwcGEuZG51b2YgICAgICAgIG5cOnRoZ2lyIHJvIHRmZWwgZmkgICAgblwwIDwgXTEgKyBpW2EgKiBdaVthIGRuYSAxIC0gbiA8IGkgPSB0aGdpciAgICBuXHNuZ2lzIGV0aXNvcHBvIDp0Y3Vkb3JwIGV2aXRhZ2VuIGEgIyAgICAgICAwIDwgXWlbYSAqIF0xIC0gaVthIGRuYSAwID4gaSA9IHRmZWwgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXF1bID0gZG51b2ZuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIGh0b2IgdGEga29vTCI6InQie1s6InRzaWwiew=="},183:{x:"List the positions of entries equal to the maximum.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"1"],["No entry is zero or positive",`3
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
-10000`,"1","one"],["Everything on one line","5 2.5 0 -2 2.5 1","1 4","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"1 4","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 hello`,0,"bad"],["Almost a number",`5
2.5 0 --1.5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,177⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi45MSwxNi4xLDYyMS4wWzoieXAiLF02MDAwMDIsNjAwMDIsNjAwMls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxtdW1peGFtIGVodCByb2YgZW5vIDpzZWlydG5lIG4gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblx5dHBtZSByZXZlbiAjICAgKV1wb3QgPT0gXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpYSh4YW0gPSBwb3RuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGlzb3Agc3RpIG5laHQgLG11bWl4YW0gZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},184:{x:"List the positions of prime entries.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","6 4 3 2 3 11 9","2 3 4 5","layout"],["One value on each line",`6
4
3
2
3
11
9`,"2 3 4 5","layout"],["Text where a number should be",`6
4 3 2 3 11 ?`,0,"bad"],["Almost a number",`6
4 3 5a 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,178⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNi4yNCw1LjEyLDUuODFbOiJ5cCIsXTQ3MTIwMyw0NzEyMyw0NzE1Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dODAyLDMuOTEsMzQuMVs6InlwIixdMjY2MDcwNyw4MjIxNzYsOTUxNjZbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},185:{x:"List the positions of nonnegative perfect squares.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No squares",`2
-1 2`,"EMPTY"],["A single zero",`1
0`,"1"],["Multiple positions",`4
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
-1000000`,"EMPTY","one"],["Everything on one line","4 9 2 16 9","1 3 4","layout"],["One value on each line",`4
9
2
16
9`,"1 3 4","layout"],["Text where a number should be",`4
9 2 16 five`,0,"bad"],["Almost a number",`4
9 2.0 16 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,179⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4xMiw1OS4xLDI1MS4wWzoieXAiLF04MDAwMDMsODAwMDMsODAwM1s6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKV1pW2EoZXJhdXFzX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cdiA9PSAyICoqICl2KHRycXNpLmh0YW0gZG5hIDAgPT4gdiBucnV0ZXIgICAgblw6KXYoZXJhdXFzX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJ0b29yIGVsb2h3IHN0aSBodGl3IHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},186:{x:"List the positions of entries equal to the first negative value.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No matching entry",`1
0`,"EMPTY"],["Exactly one entry qualifies",`1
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
-10000`,"1","one"],["Everything on one line","3 -2 -3 -2","1 3","layout"],["One value on each line",`3
-2
-3
-2`,"1 3","layout"],["Text where a number should be",`3
-2 -3 abc`,0,"bad"],["Almost a number",`3
-2 1.2.3 -2`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,180⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS42MSw2My4xLDUyMS4wWzoieXAiLF0xMTAwMDIsMTEwMDIsMTEwMls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxldWxhdiBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxddGVncmF0ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbID0gZG51b2ZuXGthZXJiICAgICAgICBuXGV1bGF2IGV2aXRhZ2VuIHRzcmlmIGVodCAjICAgICAgICAgICB2ID0gdGVncmF0ICAgICAgICBuXDowIDwgdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdGVncmF0blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRpc29wIHN0aSBuZWh0ICxldWxhdiBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},187:{x:"List the positions of entries equal to the smallest positive value.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["No matching entry",`1
0`,"EMPTY"],["Exactly one entry qualifies",`1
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
-10000`,"EMPTY","one"],["Everything on one line","4 1 -3 1 5","1 3","layout"],["One value on each line",`4
1
-3
1
5`,"1 3","layout"],["Text where a number should be",`4
1 -3 1 x`,0,"bad"],["Almost a number",`4
1 2,5 1 5`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,181⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy42Miw4OS4xLDc3MS4wWzoieXAiLF05MTAwMDQsNzEwMDQsNTEwNFs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxldWxhdiBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxddGVncmF0ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbID0gZG51b2ZuXHJhZiBvcyBldWxhdiBldml0aXNvcCB0c2VsbGFtcyBlaHQgIyAgICAgICAgICAgdiA9IHRlZ3JhdCAgICAgICAgblw6KXRlZ3JhdCA8IHYgcm8gZW5vTiBzaSB0ZWdyYXQoIGRuYSAwID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdGVncmF0blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRpc29wIHN0aSBuZWh0ICxldWxhdiBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},188:{x:"List the positions of entries equal to the largest even value.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No matching entry",`1
3`,"EMPTY"],["Exactly one entry qualifies",`1
0`,"1"],["The largest even value occurs twice",`4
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
-1000000`,"1","one"],["Everything on one line","4 -4 2 3 2","2 4","layout"],["One value on each line",`4
-4
2
3
2`,"2 4","layout"],["Text where a number should be",`4
-4 2 3 two`,0,"bad"],["Almost a number",`4
-4 1O 3 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,182⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy4yMiwxNy4xLDM1MS4wWzoieXAiLF05MTAwMDQsNjEwMDQsNTEwNFs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxldWxhdiBlaHQgcm9mIGVubyA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxddGVncmF0ID09IF1pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMSArIGlbID0gZG51b2ZuXHJhZiBvcyBldWxhdiBuZXZlIHRzZWdyYWwgZWh0ICMgICAgICAgICAgIHYgPSB0ZWdyYXQgICAgICAgIG5cOil0ZWdyYXQgPiB2IHJvIGVub04gc2kgdGVncmF0KCBkbmEgMCA9PSAyICUgdiBmaSAgICBuXDphIG5pIHYgcm9mblxlbm9OID0gdGVncmF0blxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNub2l0aXNvcCBzdGkgbmVodCAsZXVsYXYgZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},189:{x:"List entries with an odd leading digit.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"EMPTY"],["Positive and negative values occur together",`3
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
-1000000`,"-1000000","one"],["Everything on one line","4 123 135 555 -5","123 135 555 -5","layout"],["One value on each line",`4
123
135
555
-5`,"123 135 555 -5","layout"],["Text where a number should be",`4
123 135 555 hello`,0,"bad"],["Almost a number",`4
123 --4 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,183⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzMuNiw1ODQuMCw0ODQwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdIlw5NzUzMSJcIG5pIF0wWykpdihzYmEocnRzIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},190:{x:"List entries whose digits are all odd.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"EMPTY"],["Positive and negative values occur together",`3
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
-1000000`,"EMPTY","one"],["Everything on one line","4 123 135 555 -5","135 555 -5","layout"],["One value on each line",`4
123
135
555
-5`,"135 555 -5","layout"],["Text where a number should be",`4
123 135 555 ?`,0,"bad"],["Almost a number",`4
123 5a 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,184⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS44NSw1NS41LDcxNC4wWzoieXAiLF02OTE0MTYsNjIyMTYsNjMxNls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuNyB0c29tIHRhIDpzdGlnaWQgZm8gcmVibXVuIHN0aSBzaSBkIGVyZWh3ICxzcGV0cyBkIHNla2F0IGVubyBmbyBzdGlnaWQgZWh0IHRhIGduaWtvb0wgLnNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIilkILfCIG4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSkpKXYoc2JhKHJ0cyBuaSBjIHJvZiAiXDk3NTMxIlwgbmkgYyhsbGEgZmkgYSBuaSB2IHJvZiB2WyA9IGRudW9mblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpZ2lkIHlyZXZlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},191:{x:"List strict local maxima.",in:"One decimal array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"EMPTY","one"],["Everything on one line","5 0 -1 3 1 0","0 3","layout"],["One value on each line",`5
0
-1
3
1
0`,"0 3","layout"],["Text where a number should be",`5
0 -1 3 1 ten`,0,"bad"],["Almost a number",`5
0 -1 0.5. 1 0`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,185⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dNy4yMiw0Ny4xLDU1MS4wWzoieXAiLF03MDAwNTEsNzAwNTEsNzA1MVs6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdKWkoa2FlcF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiBdaVthWyA9IGRudW9mblxuXG5cKV1pW2EgPCBdMSArIGlbYSBybyAxIC0gbiA9PSBpKCBkbmEgKV1pW2EgPCBdMSAtIGlbYSBybyAwID09IGkoIGRuYSAxID4gbiBucnV0ZXIgICAgblxlbm8gdHNhZWwgdGEgc2FoIHRpIGRuYSAsc2FoIHRpIHJ1b2JoZ2llbiB5cmV2ZSBuYWh0IHJlZ3JhbCAjICAgICAgICAgICAgICA6KWkoa2FlcF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gc3RpIGh0aXcgeXJ0bmUgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},192:{x:"List entries with an even leading digit.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Positive and negative values occur together",`3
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
-1000000`,"EMPTY","one"],["Everything on one line","4 123 135 555 -5","EMPTY","layout"],["One value on each line",`4
123
135
555
-5`,"EMPTY","layout"],["Text where a number should be",`4
123 135 555 abc`,0,"bad"],["Almost a number",`4
123 12x 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,186⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODMuNiw3NjQuMCw5NjQwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdIlw4NjQyMCJcIG5pIF0wWykpdihzYmEocnRzIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},193:{x:"List entries of the form 3ᵏ for integer k ≥ 0.",in:"One integer array A.",out:"Print the matching values in input order, or 0 if absent.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","4 3 9 10 27","3 9 27","layout"],["One value on each line",`4
3
9
10
27`,"3 9 27","layout"],["Text where a number should be",`4
3 9 10 x`,0,"bad"],["Almost a number",`4
3 3.5 10 27`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,187⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOTEsNTYuMSw0MjEuMFs6InlwIixdMDU3NDI0LDA4NDI0LDkwMjRbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLnNub2lzaXZpZCAzMSB0c29tIHRhIHNla2F0IGVubyBnbml0c2V0IG9zICxyZWxsYW1zIHNlbWl0IGVlcmh0IHJlYm11biBhIHNla2FtIG5vaXNpdmlkIGhjYUUgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpViBnb2wgbihPIjoiZW1pdCIsIm5cKSldMFsgcm8gZG51b2YoKih0bmlycG5cXSkzICx2KHJld29wX3NpIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblxuXDEgPT0gdiBucnV0ZXIgICAgblxlc2FiID0vLyB2ICAgICAgICBuXDowID09IGVzYWIgJSB2IGRuYSAxID4gdiBlbGlodyAgICBuXDopZXNhYiAsdihyZXdvcF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuYWMgdW95IGVsaWh3IDMgeWIgZWRpdmlEIjoidCJ7WzoidHNpbCJ7"},194:{x:"Find all distinct value pairs from different positions with the smallest absolute difference.",in:"One integer array A.",out:"Print one sorted pair per line in lexicographic order.",lim:"3 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
4 4`,"one"],["Everything on one line","4 7 7 8 8",`7 7
8 8`,"layout"],["One value on each line",`4
7
7
8
8`,`7 7
8 8`,"layout"],["Text where a number should be",`4
7 7 8 two`,0,"bad"],["Almost a number",`4
7 1O 8 8`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-10000,10000,188⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNi4xMSw4NTYuMCwzMTUwLjBbOiJ5cCIsXTcxNDAzMSwxOTEyMSwxMTIxWzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBlc3UgeWFtIHRyb3Mgcydub2h0eVAgLmxsYSBtZWh0IGRuaWYgc3J1b2JoZ2llbiBlaHQgcmV2byBzZXNzYXAgb3d0IG9zICxlZGlzIHliIGVkaXMgc2RuYXRzIHN5YXdsYSByaWFwIHRzZXNvbGMgYSByZWRybyBkZXRyb3MgbkkgLnNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblxyaWFwID0gdHNhbCAgICAgICAgblwpcmlhcCoodG5pcnAgICAgICAgIG5cZWRpcyB5YiBlZGlzIGRuYXRzIHNyaWFwIGxhdXFlICMgICA6dHNhbCA9ISByaWFwIGRuYSBwYWcgPT0gXWlbYSAtIF0xICsgaVthIGZpICAgIG5cKV0xICsgaVthICxdaVthKCA9IHJpYXAgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblxlbm9OID0gdHNhbG5cKSkxIC0gbihlZ25hciBuaSBpIHJvZiBdaVthIC0gXTEgKyBpW2EobmltID0gcGFnblwpKHRyb3MuYW5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2Vzb2xjIGViIG5hYyBzcnVvYmhnaWVuIHlsbk8iOiJ0IntbOiJ0c2lsIns="},196:{x:"List negative entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"EMPTY"],["No entry is zero or positive",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 0 -2 5 1","-2","layout"],["One value on each line",`5
5
0
-2
5
1`,"-2","layout"],["Text where a number should be",`5
5 0 -2 5 hello`,0,"bad"],["Almost a number",`5
5 0 --4 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,189⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzUuMyw0NTIuMCwyNzIwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wIDwgdiBmaSBhIG5pIHYgcm9mIHZbID0gZG51b2ZuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},197:{x:"List entries with an odd leading digit.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"EMPTY"],["Positive and negative values occur together",`3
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
-1000000`,"-1000000","one"],["Everything on one line","4 123 135 555 -5","123 135 555 -5","layout"],["One value on each line",`4
123
135
555
-5`,"123 135 555 -5","layout"],["Text where a number should be",`4
123 135 555 ?`,0,"bad"],["Almost a number",`4
123 5a 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,190⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjUuNiw3MDUuMCwyOTQwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblxdIlw5NzUzMSJcIG5pIF0wWykpdihzYmEocnRzIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCB0c3JpZiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},198:{x:"List the positions of entries equal to the maximum.",in:"One decimal array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"1"],["No entry is zero or positive",`3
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
-10000`,"1","one"],["Everything on one line","5 2.5 0 -2 2.5 1","1 4","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"1 4","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 ten`,0,"bad"],["Almost a number",`5
2.5 0 0.5. 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,191⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi44MSwyMy4xLDgyMS4wWzoieXAiLF02MDAwMDIsNjAwMDIsNjAwMls6InNwZXRzIiwiLnNlaXJ0bmUgbiB0c29tIHRhIHNkbG9oIHNkbGl1YiB0aSB0c2lsIGVoVCAuc25vaXRpc29wIHN0aSByb2YgZW5vICxtdW1peGFtIGVodCByb2YgZW5vIDpzZWlydG5lIG4gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblx5dHBtZSByZXZlbiAjICAgKV1wb3QgPT0gXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpYSh4YW0gPSBwb3RuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGlzb3Agc3RpIG5laHQgLG11bWl4YW0gZWh0IGRuaUYiOiJ0IntbOiJ0c2lsIns="},199:{x:"List the positions of prime entries.",in:"One integer array A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","6 4 3 2 3 11 9","2 3 4 5","layout"],["One value on each line",`6
4
3
2
3
11
9`,"2 3 4 5","layout"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,192⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOC41NCwyLjMyLDguOTFbOiJ5cCIsXTQ3MTIwMyw0NzEyMyw3NjE1Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dOTEyLDUuMjIsOTkuMVs6InlwIixdNjQ3MjcxNyw4OTkwNTcsNTQ0NDdbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IGRudW9mblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},200:{x:"Sum every entry.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 0 -2 5 1","9","layout"],["One value on each line",`5
5
0
-2
5
1`,"9","layout"],["Text where a number should be",`5
5 0 -2 5 x`,0,"bad"],["Almost a number",`5
5 0 3.5 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,193⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTEsNzg5LjAsNjc5MC4wWzoieXAiLF03MDAwMDMsNzAwMDMsNzAwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLnNub2l0aWRkYSBuIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZW5vIHliIGVubyBzZWlydG5lIGVodCBkZEEiOiJ0IntbOiJ0c2lsIns="},201:{x:"Sum positive entries.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"0","one"],["Everything on one line","4 1 -5 4 16","21","layout"],["One value on each line",`4
1
-5
4
16`,"21","layout"],["Text where a number should be",`4
1 -5 4 two`,0,"bad"],["Almost a number",`4
1 4..5 4 16`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,194⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4zMiwyNi4xLDk0MS4wWzoieXAiLF0yODg5NDMsMjk4NDMsMjk0M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6MCA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},202:{x:"Sum entries with an odd leading digit.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Positive and negative values occur together",`3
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
-1000000`,"-1000000","one"],["Everything on one line","4 123 135 555 -5","808","layout"],["One value on each line",`4
123
135
555
-5`,"808","layout"],["Text where a number should be",`4
123 135 555 hello`,0,"bad"],["Almost a number",`4
123 --4 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,195⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4xMyw4OS4yLDUyMi4wWzoieXAiLF0wMDU1NTMsMjE1NTMsMTQ1M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgIG5cOiJcOTc1MzEiXCBuaSBdMFspKXYoc2JhKHJ0cyBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGlnaWQgdHNyaWYgZWh0IHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},203:{x:"Sum entries whose tens digit is 5.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 150 15 55","205","layout"],["One value on each line",`3
150
15
55`,"205","layout"],["Text where a number should be",`3
150 15 ?`,0,"bad"],["Almost a number",`3
150 5a 55`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,196⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC4zMiw3LjEsNjEuMFs6InlwIixdNzY5OTAzLDU2OTAzLDIwMTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5ub2h0eVAgbmkgNpKI4iBzaSAwMSAvLyA5NZKI4iBlc3VhY2ViICx0c3JpZiBkZXBwb3JkIHNpIG5naXMgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgIG5cOjUgPT0gMDEgJSAwMSAvLyApdihzYmEgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInR1byB0aWdpZCBzbmV0IGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},204:{x:"Sum entries larger than their immediate predecessor.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"0","one"],["Everything on one line","4 1 3 2 5","8","layout"],["One value on each line",`4
1
3
2
5`,"8","layout"],["Text where a number should be",`4
1 3 2 ten`,0,"bad"],["Almost a number",`4
1 0.5. 2 5`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,197⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOTIsODMuMiw0MTIuMFs6InlwIixdNjU4OTQzLDMwMDUzLDgxNTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1pW2EgPSsgbGF0b3QgICAgICAgIG5cOl0xIC0gaVthID4gXWlbYSBmaSAgICBuXDopbiAsMShlZ25hciBuaSBpIHJvZm5cMCA9IGxhdG90blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJvZmViIGVubyBlaHQgaHRpdyB5cnRuZSBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},205:{x:"Sum the entries that satisfy both conditions.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"0","one"],["Everything on one line","4 4 -2 6 1","10","layout"],["One value on each line",`4
4
-2
6
1`,"10","layout"],["Text where a number should be",`4
4 -2 6 abc`,0,"bad"],["Almost a number",`4
4 1.2.3 6 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,198⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4yMyw3OS4yLDQ0Mi4wWzoieXAiLF05Njk0MjMsNzc0MjMsODYyM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cXWlbYSA9KyBsYXRvdCAgICAgICAgblw6KV0xICsgaVthKHNiYSA+IF1pW2EgZmkgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0eGVuIGVodCBodGl3IHlydG5lIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},206:{x:"Sum strict local maxima.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"0","one"],["Everything on one line","5 0 -1 3 1 0","3","layout"],["One value on each line",`5
0
-1
3
1
0`,"3","layout"],["Text where a number should be",`5
0 -1 3 1 x`,0,"bad"],["Almost a number",`5
0 -1 2,5 1 0`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,199⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4zMyw5LjIsOTIyLjBbOiJ5cCIsXTUwMzMzMywzMzMzMywyNDMzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkpaShrYWVwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIF1pW2EobXVzKHRuaXJwblxuXG5cKV1pW2EgPCBdMSArIGlbYSBybyAxIC0gbiA9PSBpKCBkbmEgKV1pW2EgPCBdMSAtIGlbYSBybyAwID09IGkoIGRuYSAxID4gbiBucnV0ZXIgICAgblxlbm8gdHNhZWwgdGEgc2FoIHRpIGRuYSAsc2FoIHRpIHJ1b2JoZ2llbiB5cmV2ZSBuYWh0IHJlZ3JhbCAjICAgICAgICAgICAgICA6KWkoa2FlcF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gc3RpIGh0aXcgeXJ0bmUgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},207:{x:"Sum strict local maxima and minima.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"0","one"],["Everything on one line","5 0 -1 3 1 0","2","layout"],["One value on each line",`5
0
-1
3
1
0`,"2","layout"],["Text where a number should be",`5
0 -1 3 1 two`,0,"bad"],["Almost a number",`5
0 -1 4..5 1 0`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,200⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi42NCw3OS4zLDMyMy4wWzoieXAiLF00MjMzMzQsOTYzMzQsMzQzNFs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpKWkoeWVsbGF2X3NpIHJvIClpKGthZXBfc2kgZmkgKW4oZWduYXIgbmkgaSByb2YgXWlbYShtdXModG5pcnBuXG5cblwpXWlbYSA+IF0xICsgaVthIHJvIDEgLSBuID09IGkoIGRuYSApXWlbYSA+IF0xIC0gaVthIHJvIDAgPT0gaSggZG5hIDEgPiBuIG5ydXRlciAgICBuXGVubyB0c2FlbCB0YSBzYWggdGkgZG5hICxzYWggdGkgcnVvYmhnaWVuIHlyZXZlIG5haHQgcmVsbGFtcyAjICAgICAgICAgICAgOilpKHllbGxhdl9zaSBmZWRuXG5cblwpXWlbYSA8IF0xICsgaVthIHJvIDEgLSBuID09IGkoIGRuYSApXWlbYSA8IF0xIC0gaVthIHJvIDAgPT0gaSggZG5hIDEgPiBuIG5ydXRlciAgICBuXGVubyB0c2FlbCB0YSBzYWggdGkgZG5hICxzYWggdGkgcnVvYmhnaWVuIHlyZXZlIG5haHQgcmVncmFsICMgICAgICAgICAgICAgIDopaShrYWVwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBzdGkgaHRpdyB5cnRuZSBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},208:{x:"Sum nonnegative perfect squares.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No squares",`2
-1 2`,"0"],["A single zero",`1
0`,"0"],["Repeated squares",`4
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
-1000000`,"0","one"],["Everything on one line","4 9 2 16 9","34","layout"],["One value on each line",`4
9
2
16
9`,"34","layout"],["Text where a number should be",`4
9 2 16 hello`,0,"bad"],["Almost a number",`4
9 --4 16 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,201⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4wMiw0NS4xLDkzMS4wWzoieXAiLF02NjAwMDQsNTEwMDQsOTAwNFs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6KXYoZXJhdXFzX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBsYXRvdG5cblxuXHYgPT0gMiAqKiApdih0cnFzaS5odGFtIGRuYSAwID0+IHYgbnJ1dGVyICAgIG5cOil2KGVyYXVxc19zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwidG9vciBlbG9odyBzdGkgaHRpdyB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},209:{x:"Sum nonnegative palindromes.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Negative excluded",`2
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
-1000000`,"0","one"],["Everything on one line","3 101 44 6","151","layout"],["One value on each line",`3
101
44
6`,"151","layout"],["Text where a number should be",`3
101 44 ?`,0,"bad"],["Almost a number",`3
101 5a 6`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,202⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNjIsNjEuMiw1OTEuMFs6InlwIixdMzAxMDA0LDIxMDA0LDkwMDRbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC43IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgZW5vIGZvIHN0aWdpZCBlaHQgdGEgZ25pa29vTCAuc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWQgt8IgbihPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgICAgICBuXDopdihlbW9yZG5pbGFwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBsYXRvdG5cblxuXF0xLTo6Wyl2KHJ0cyA9PSApdihydHMgZG5hIDAgPT4gdiBucnV0ZXIgICAgblw6KXYoZW1vcmRuaWxhcF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkZXNyZXZlciBmbGVzdGkgaHRpdyByZWJtdW4gaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},210:{x:"Sum entries with an even leading digit.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Positive and negative values occur together",`3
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
-1000000`,"0","one"],["Everything on one line","4 123 135 555 -5","0","layout"],["One value on each line",`4
123
135
555
-5`,"0","layout"],["Text where a number should be",`4
123 135 555 five`,0,"bad"],["Almost a number",`4
123 2.0 555 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,203⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4xMywzNS4yLDYxMi4wWzoieXAiLF00NzI0NDMsNDgzNDMsNzU0M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgIG5cOiJcODY0MjAiXCBuaSBdMFspKXYoc2JhKHJ0cyBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGlnaWQgdHNyaWYgZWh0IHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},211:{x:"Find the arithmetic mean of prime entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One integer array A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"NONE","one"],["Everything on one line","6 4 3 2 3 11 9","4.75","layout"],["One value on each line",`6
4
3
2
3
11
9`,"4.75","layout"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,204⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNS40NCwzLjIyLDEuOTFbOiJ5cCIsXTA0OTkwNCw4ODkyNCwwNTI2Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSB0bnVvYyAvIGxhdG90KHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNzEyLDcuMTIsODQuMVs6InlwIixdOTc2NjEzNywxMTg1NjcsMTk3OTZbOiJzcGV0cyIsIi62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpIlxFTk9OIlwgZXNsZSAwID4gdG51b2MgZmkgdG51b2MgLyBsYXRvdCh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblx2ID0rIGxhdG90ICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXDAgPSBsYXRvdG5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},212:{x:"Find the arithmetic mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal array A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"NONE","one"],["Everything on one line","4 1 -5 4 16","7","layout"],["One value on each line",`4
1
-5
4
16`,"7","layout"],["Text where a number should be",`4
1 -5 4 x`,0,"bad"],["Almost a number",`4
1 2,5 4 16`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,205⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi40MiwyMC4yLDU1MS4wWzoieXAiLF02MzYwMDQsMDUwMDQsNDIwNFs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSB0bnVvYyAvIGxhdG90KHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgIG5cOjAgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidG51b2MgZWh0IGRuYSBtdXMgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},213:{x:"Find the arithmetic mean of values strictly above x. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal array A. Next line gives a decimal x.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
x = float(data[n + 1])
`,m:'<math display="block"><mrow><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mfrac></mrow></math>',real:1e-6,t:[["Equality with x does not qualify",`1
0
0`,"NONE"],["Only one entry exceeds x",`2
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
-10000`,"NONE","one"],["Everything on one line","3 2 3 -1 -1","2.5","layout"],["One value on each line",`3
2
3
-1
-1`,"2.5","layout"],["Text where a number should be",`3
2 3 -1
two`,0,"bad"],["Almost a number",`3
2 4..5 -1
-1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,206⟧
0.5`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4zMiw5Ni4yLDQ1MS4wWzoieXAiLF03NjEwMDQsNzQwMDQsNzg5M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSB0bnVvYyAvIGxhdG90KHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgIG5cOnggPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXCldMSArIG5bYXRhZCh0YW9sZiA9IHhuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidG51b2MgZWh0IGRuYSBtdXMgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},214:{x:"Find the geometric mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal array A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"NONE","one"],["Everything on one line","4 1 -5 4 16","4","layout"],["One value on each line",`4
1
-5
4
16`,"4","layout"],["Text where a number should be",`4
1 -5 4 hello`,0,"bad"],["Almost a number",`4
1 --1.5 4 16`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,207⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4zMiw0LjIsMjcxLjBbOiJ5cCIsXTM4ODk5MywxMjk5MywzMzA0Wzoic3BldHMiLCIubm9pbGxpbSBhIHdvbGViIHN5YXRzIHNtaHRpcmFnb2wgZWh0IGZvIG11cyBlaHQgO3Rhb2xmIGEgcm9mIGVncmFsIG9vdCByYWYgLDAwMCwwMDEgcmV3b3AgZWh0IG90ILSB4jAxIGhjYWVyIGRsdW9jIGZsZXN0aSB0Y3Vkb3JwIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSJcRU5PTiJcIGVzbGUgMCA+IHRudW9jIGZpICl0bnVvYyAvIGxhdG90KHB4ZS5odGFtKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXHNnb2wgZWh0IGZvIG11cyBlaHQgc2kgdGN1ZG9ycCBhIGZvIGdvbCBlaHQgIyAgKXYoZ29sLmh0YW0gPSsgbGF0b3QgICAgICAgIG5cOjAgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSB0bnVvY25cMCA9IGxhdG90blxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImduaXlscGl0bHVtIGZvIGRhZXRzbmkgc21odGlyYWdvbCBkZEEiOiJ0IntbOiJ0c2lsIns="},215:{x:"Find the mean absolute difference over all pairs of distinct positions i < j.",in:"One decimal array A.",out:"Print the value.",lim:"2 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
0.01 -0.01 0 0.02 -0.02`,"0.02","min"],["Everything on one line","3 1 2 5","2.666667","layout"],["One value on each line",`3
1
2
5`,"2.666667","layout"],["Text where a number should be",`3
1 2 ?`,0,"bad"],["Almost a number",`3
1 3.5a 5`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,208⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dODQsNCwyNTIuMFs6InlwIixdODAwMDAzLDgwMDAzLDgwMDNbOiJzcGV0cyIsIi5zZWNhbHAgYXJ0eGUgMi9uIGVzdSB5YW0gdHJvcyBzJ25vaHR5UCAuc3BldHMgbiBzZWthdCB0aSByZXRmYSBzc2FwIGVodCA7c25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBnbml0cm9TIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXCkpMiAvICkxIC0gbiggKiBuKCAvIGxhdG90KHRuaXJwblwpMSArIG4gLSBpICogMiggKiBdaVthID0rIGxhdG90ICAgIG5caSAtIDEgLSBuIGZvIGVubyByZWxsYW1zIGVodCBkbmEgc3JpYXAgaSBmbyBlbm8gcmVncmFsIGVodCBzaSBdaVthICMgICAgICAgICAgIDopbihlZ25hciBuaSBpIHJvZm5cMCA9IGxhdG90blwpKHRyb3MuYW5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRlZGRhIHNpIHlydG5lIGhjYWUgbmV0Zm8gd29oIHRudW9jIG5laHQgLHRyb1MiOiJ0InssfV1sbHVuLGxsdW4sNy44OFs6InlwIixdbGx1bixsbHVuLDcwMDIwMDFbOiJzcGV0cyIsIi53b2xzIG9vdCByYWYgc2kgaGNpaHcgLLWB4jAxID0gbiByb2Ygbm9pbGxpYiA1IDpzcmlhcCAyLykxIJKI4iBuKG4iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKTIgLyApMSAtIG4oICogbiggLyBsYXRvdCh0bmlycG5cKV1qW2EgLSBdaVthKHNiYSA9KyBsYXRvdCAgICAgICAgblw6KW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyaWFwIHlyZXZlIHlyVCI6InQie1s6InRzaWwiew=="},216:{x:"Count all even values, including zero.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","5 9 8 7 6 4","3","layout"],["One value on each line",`5
9
8
7
6
4`,"3","layout"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,209⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4xMiw3My4xLDczMS4wWzoieXAiLF00NzIwNTMsNjcwNTMsNzA1M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA9PSAyICUgdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},217:{x:"Count positive multiples of 7.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Opposite signs",`2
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
-1000000`,"0","one"],["Everything on one line","3 14 14 3","2","layout"],["One value on each line",`3
14
14
3`,"2","layout"],["Text where a number should be",`3
14 14 abc`,0,"bad"],["Almost a number",`3
14 12x 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,210⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4xMiw1My4xLDcyMS4wWzoieXAiLF01NDI3MDMsNTc3MDMsMzkwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA9PSA3ICUgdiBkbmEgMCA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjbm8geWFycmEgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},218:{x:"Count nonnegative palindromes.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"1"],["Negative excluded",`2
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
-1000000`,"0","one"],["Everything on one line","3 101 44 6","3","layout"],["One value on each line",`3
101
44
6`,"3","layout"],["Text where a number should be",`3
101 44 x`,0,"bad"],["Almost a number",`3
101 3.5 6`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,211⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi45MiwxOS4yLDcwMi4wWzoieXAiLF0yMjEwMDQsMzIwMDQsMDEwNFs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLjcgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCBlbm8gZm8gc3RpZ2lkIGVodCB0YSBnbmlrb29MIC5zZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOil2KGVtb3JkbmlsYXBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXG5cXTEtOjpbKXYocnRzID09ICl2KHJ0cyBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlbW9yZG5pbGFwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRlc3JldmVyIGZsZXN0aSBodGl3IHJlYm11biBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},219:{x:"Count entries equal to x.",in:"One integer array A. Next line gives an integer x.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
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
-1000000`,"1","one"],["Everything on one line","3 0 -1 0 0","2","layout"],["One value on each line",`3
0
-1
0
0`,"2","layout"],["Text where a number should be",`3
0 -1 0
two`,0,"bad"],["Almost a number",`3
0 1O 0
0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,212⟧
1`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC44MSw2LjEsMzExLjBbOiJ5cCIsXTgwMDAwMyw4MDAwMyw4MDAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDp4ID09IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXCldMSArIG5bYXRhZCh0bmkgPSB4blwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},220:{x:"Count entries ending in the digit 5.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Negative ending",`1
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
-1000000`,"0","one"],["Everything on one line","3 15 25 52","2","layout"],["One value on each line",`3
15
25
52`,"2","layout"],["Text where a number should be",`3
15 25 hello`,0,"bad"],["Almost a number",`3
15 --4 52`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,213⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4xMiwzNy4xLDQ0MS4wWzoieXAiLF05MDEwMTMsOTAwMTMsNzkwM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6NSA9PSAwMSAlICl2KHNiYSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNubyB5YXJyYSBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},221:{x:"Compare the number of even entries with the number of odd entries.",in:"One integer array A.",out:"Print −1 if evens outnumber odds, 0 for a tie, or 1 if odds outnumber evens.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["Even values outnumber odd values",`1
0`,"-1"],["Equal counts",`2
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
-1000000`,"-1","one"],["Everything on one line","3 1 3 4","1","layout"],["One value on each line",`3
1
3
4`,"1","layout"],["Text where a number should be",`3
1 3 ?`,0,"bad"],["Almost a number",`3
1 5a 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,214⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC42MSwyMi4xLDIxMS4wWzoieXAiLF02MjEwNTMsNzQwNTMsMTk0M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgc25ldmUgPiBzZGRvIGZpIDEgZXNsZSBzZGRvID4gc25ldmUgZmkgMS0odG5pcnBuXHNuZXZlIC0gbiA9IHNkZG9uXDEgPSsgc25ldmUgICAgICAgIG5cOjAgPT0gMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHNuZXZlblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRkbyBlcmEgdHNlciBlaHQgO3NuZXZlIGVodCB0bnVvQyI6InQie1s6InRzaWwiew=="},222:{x:"Count strict local maxima and minima.",in:"One decimal array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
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
-10000`,"0","one"],["Everything on one line","5 0 -1 3 1 0","4","layout"],["One value on each line",`5
0
-1
3
1
0`,"4","layout"],["Text where a number should be",`5
0 -1 3 1 ten`,0,"bad"],["Almost a number",`5
0 -1 0.5. 1 0`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,215⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC40NCw5LjMsNDEzLjBbOiJ5cCIsXTQzNDMzNCwzNjMzNCw0MzM0Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkpaSh5ZWxsYXZfc2kgcm8gKWkoa2FlcF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiAxKG11cyh0bmlycG5cblxuXCldaVthID4gXTEgKyBpW2Egcm8gMSAtIG4gPT0gaSggZG5hICldaVthID4gXTEgLSBpW2Egcm8gMCA9PSBpKCBkbmEgMSA+IG4gbnJ1dGVyICAgIG5cZW5vIHRzYWVsIHRhIHNhaCB0aSBkbmEgLHNhaCB0aSBydW9iaGdpZW4geXJldmUgbmFodCByZWxsYW1zICMgICAgICAgICAgICA6KWkoeWVsbGF2X3NpIGZlZG5cblxuXCldaVthIDwgXTEgKyBpW2Egcm8gMSAtIG4gPT0gaSggZG5hICldaVthIDwgXTEgLSBpW2Egcm8gMCA9PSBpKCBkbmEgMSA+IG4gbnJ1dGVyICAgIG5cZW5vIHRzYWVsIHRhIHNhaCB0aSBkbmEgLHNhaCB0aSBydW9iaGdpZW4geXJldmUgbmFodCByZWdyYWwgIyAgICAgICAgICAgICAgOilpKGthZXBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIHN0aSBodGl3IHlydG5lIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},223:{x:"Count prime entries.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","6 4 3 2 3 11 9","4","layout"],["One value on each line",`6
4
3
2
3
11
9`,"4","layout"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,216⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNC43NCwyLjYyLDUuMDJbOiJ5cCIsXTkzMTYwNCwzNzUyNCwwMTI2Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMjEyLDUuOTEsMy4xWzoieXAiLF00Mzk2OTM3LDIzNjMyNywwMDgxNls6InNwZXRzIiwiLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IHRudW9jblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},224:{x:"Count perfect numbers.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","4 28 6 5 28","3","layout"],["One value on each line",`4
28
6
5
28`,"3","layout"],["Text where a number should be",`4
28 6 5 x`,0,"bad"],["Almost a number",`4
28 3.5 5 28`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,217⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dOS42MSwzMy4xLDYyMS4wWzoieXAiLF05MDAwMDQsOTAwMDQsOTAwNFs6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV1sbHVuLDU5MSwxLjgxWzoieXAiLF1sbHVuLDYzODc3NzYsMjQyNjc2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gdG51b2NuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},225:{x:"Count entries equal to the maximum.",in:"One decimal array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"1"],["No entry is zero or positive",`3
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
-10000`,"1","one"],["Everything on one line","5 2.5 0 -2 2.5 1","2","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"2","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,218⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy4zMiwxMC4yLDgxLjBbOiJ5cCIsXTgwMDAwNCw4MDAwNCw4MDA0Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubXVtaXhhbSB3ZW4gaGNhZSB0YSBuaWFnYSBzdHJhdHMgdG51b2MgZWh0IDpoZ3VvbmUgc2kgc3NhcCBlbk8gLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6dHNlYiA9PSB2IGZpbGUgICAgblwxICx2ID0gdG51b2MgLHRzZWIgICAgICAgIG5cbmlhZ2EgZ25pdG51b2MgdHJhdHMgOm11bWl4YW0gd2VuIGEgIyAgICAgICAgICAgICA6dHNlYiA+IHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCAsXTBbYSA9IHRudW9jICx0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGNyYWVzIHVveSBlbGlodyB0bnVvQyI6InQie1s6InRzaWwiew=="},226:{x:"Count adjacent pairs where both are even.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 2 3 4","0","layout"],["One value on each line",`3
2
3
4`,"0","layout"],["Text where a number should be",`3
2 3 hello`,0,"bad"],["Almost a number",`3
2 --4 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,219⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTIsNi4xLDg0MS4wWzoieXAiLF00ODA1MjMsNTc0MjMsNjcyM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA9PSAyICUgXTEgKyBpW2EgZG5hIDAgPT0gMiAlIF1pW2EgZmkgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBmbyByaWFwIGhjYWUgdGEga29vTCI6InQie1s6InRzaWwiew=="},227:{x:"Count adjacent pairs where their signs are opposite.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 -1 0 1","0","layout"],["One value on each line",`3
-1
0
1`,"0","layout"],["Text where a number should be",`3
-1 0 ?`,0,"bad"],["Almost a number",`3
-1 5a 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,220⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4zMiw2OC4xLDg2MS4wWzoieXAiLF03NDk5NDMsNDg5NDMsMzI1M1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmV0aXNvcHBvIGVyYSBzbmdpcyByaWVodCBuZWh3IHlsdGNheGUgZXZpdGFnZW4gc2kgc3JlYm11biBvd3QgZm8gdGN1ZG9ycCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA8IF0xICsgaVthICogXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIGZvIHJpYXAgaGNhZSB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},228:{x:"Count adjacent pairs where they have the same nonzero sign and the second has greater absolute value.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","4 -2 -3 1 4","2","layout"],["One value on each line",`4
-2
-3
1
4`,"2","layout"],["Text where a number should be",`4
-2 -3 1 five`,0,"bad"],["Almost a number",`4
-2 2.0 1 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,221⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTMsMjMuMyw5NDIuMFs6InlwIixdMzUwNTIzLDkyNTIzLDg2MjNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOildaVthKHNiYSA+ICldMSArIGlbYShzYmEgZG5hIDAgPiBdMSArIGlbYSAqIF1pW2EgZmkgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBmbyByaWFwIGhjYWUgdGEga29vTCI6InQie1s6InRzaWwiew=="},229:{x:"How many different values occur?",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"1"],["All positions hold the same value",`3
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
-1000000`,"1","one"],["Everything on one line","5 5 1 1 5 2","3","layout"],["One value on each line",`5
5
1
1
5
2`,"3","layout"],["Text where a number should be",`5
5 1 1 5 abc`,0,"bad"],["Almost a number",`5
5 1 12x 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,222⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC40MSw5ODguMCwyNDYwLjBbOiJ5cCIsXTUwMDAwMiw1MDAwMiw1MDAyWzoic3BldHMiLCIuc2V1bGF2IHRuZXJlZmZpZCBuIHRzb20gdGEgc2Rsb2ggdEkgLmVnYXJldmEgbm8gcGV0cyBlbm8gc2VrYXQgdGVzIGEgcm8geXJhbm9pdGNpZCBhIG5pIHB1IGV1bGF2IGEgZ25pa29vbCA7c2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpKWEodGVzKG5lbCh0bmlycG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzdGFlcGVyIGVodCBwb3JkIHRlcyBhIHRlTCI6InQie1s6InRzaWwiew=="},230:{x:"Report each distinct value and its frequency.",in:"One integer array A.",out:"Print one value and count per line in first-appearance order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0 1"],["All positions hold the same value",`3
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
-1000000`,"-1000000 1","one"],["Everything on one line","5 5 1 1 5 2",`5 2
1 2
2 1`,"layout"],["One value on each line",`5
5
1
1
5
2`,`5 2
1 2
2 1`,"layout"],["Text where a number should be",`5
5 1 1 5 x`,0,"bad"],["Almost a number",`5
5 1 3.5 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,223⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNDkuNiw0NDUuMCw2NTAuMFs6InlwIixdMzQ5OTQsNTAwNSw3MDVbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXNlbWl0ICx2KHRuaXJwICAgIG5cOikoc21ldGkuc3RudW9jIG5pIHNlbWl0ICx2IHJvZm5cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},231:{x:"Which values occur exactly once?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0"],["All positions hold the same value",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 1 1 5 2","2","layout"],["One value on each line",`5
5
1
1
5
2`,"2","layout"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,224⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDMuOSw1MzcuMCw5NDcwLjBbOiJ5cCIsXTQwOTk3LDgwMDgsODA4Wzoic3BldHMiLCIuc2V1bGF2IHRuZXJlZmZpZCBuIHRzb20gdGEgc2Rsb2ggdEkgLmVnYXJldmEgbm8gcGV0cyBlbm8gc2VrYXQgdGVzIGEgcm8geXJhbm9pdGNpZCBhIG5pIHB1IGV1bGF2IGEgZ25pa29vbCA7c2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXTEgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2WyA9IGRudW9mblwxICsgKTAgLHYodGVnLnN0bnVvYyA9IF12W3N0bnVvYyAgICBuXDphIG5pIHYgcm9mblxkZWRkYSBlcmV3IHllaHQgcmVkcm8gZWh0IG5pIHN5ZWsgc3RpIHNwZWVrIHlyYW5vaXRjaWQgYSAjICAgICAgICAgICAgICAgICAgfXsgPSBzdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJhbm9pdGNpZCBhIGh0aXcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},232:{x:"Which values occur at least twice?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"EMPTY"],["All positions hold the same value",`3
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
-1000000`,"EMPTY","one"],["Everything on one line","5 5 1 1 5 2","5 1","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1","layout"],["Text where a number should be",`5
5 1 1 5 hello`,0,"bad"],["Almost a number",`5
5 1 --4 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,225⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC40NCw5NS4zLDY2Mi4wWzoieXAiLF03MDY3OTMsNTg5OTMsODAwNFs6InNwZXRzIiwiLnNldWxhdiB0bmVyZWZmaWQgbiB0c29tIHRhIHNkbG9oIHRJIC5lZ2FyZXZhIG5vIHBldHMgZW5vIHNla2F0IHRlcyBhIHJvIHlyYW5vaXRjaWQgYSBuaSBwdSBldWxhdiBhIGduaWtvb2wgO3NlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0yID0+IF12W3N0bnVvYyBmaSBzdG51b2MgbmkgdiByb2YgdlsgPSBkbnVvZm5cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},233:{x:"Report each distinct value and its frequency.",in:"One integer array A.",out:"Print one value and count per line in first-appearance order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0 1"],["All positions hold the same value",`3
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
-1000000`,"-1000000 1","one"],["Everything on one line","5 5 1 1 5 2",`5 2
1 2
2 1`,"layout"],["One value on each line",`5
5
1
1
5
2`,`5 2
1 2
2 1`,"layout"],["Text where a number should be",`5
5 1 1 5 ?`,0,"bad"],["Almost a number",`5
5 1 5a 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,226⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOTUuNyw1NS4wLDk3NTAuMFs6InlwIixdMzU5OTQsNTAwNSw3MDVbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXNlbWl0ICx2KHRuaXJwICAgIG5cOikoc21ldGkuc3RudW9jIG5pIHNlbWl0ICx2IHJvZm5cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},234:{x:"How many distinct values occur in exactly one array?",in:"Two integer arrays A, B, each with its own length.",out:"Print the count.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1000000 -1000000`,"0","one"],["Everything on one line","3 1 1 2 2 2 3","2","layout"],["One value on each line",`3
1
1
2
2
2
3`,"2","layout"],["Text where a number should be",`3
1 1 2
2
2 five`,0,"bad"],["Almost a number",`3
1 1 2.0
2
2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,227⟧
{n}
⟦i,{n},-1000000,1000000,1227⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMi4yNSw2My40LDI5MS4wWzoieXAiLF03MDAwMDQsNzAwMDQsNzAwNFs6InNwZXRzIiwiLmVjbm8gcHUgZGVrb29sIHNpIGV1bGF2IGhjYWUgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIG0gKyBuIHNla2F0IHN0ZXMgZWh0IGduaWRsaXVCIC5zeWFycmEgZWh0IGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cc3RlcyBlaHQgZm8gZW5vIHlsbm8gbmkgZXJhIHRhaHQgc2V1bGF2IGVodCBzcGVlayBeICMgICAgKSkpYih0ZXMgXiApYSh0ZXMobmVsKHRuaXJwblxuXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3RlcyBvd3QgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},235:{x:"List distinct values appearing in exactly one array.",in:"Two integer arrays A, B, each with its own length.",out:"Print in ascending order, or `EMPTY`.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1000000 -1000000`,"EMPTY","one"],["Everything on one line","3 1 1 2 2 2 3","1 3","layout"],["One value on each line",`3
1
1
2
2
2
3`,"1 3","layout"],["Text where a number should be",`3
1 1 2
2
2 abc`,0,"bad"],["Almost a number",`3
1 1 12x
2
2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,228⟧
{n}
⟦i,{n},-1000000,1000000,1228⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNjguOCwzOTUuMCw0MTQwLjBbOiJ5cCIsXTQ0ODk1LDMwMDYsODA2Wzoic3BldHMiLCIuZW1pdCB0c29tIGVodCBzZWthdCB0bHVzZXIgZWh0IGduaXRyb1MgLmVjbm8gcHUgZGVrb29sIHNpIGV1bGF2IGhjYWUgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIG0gKyBuIHNla2F0IHN0ZXMgZWh0IGduaWRsaXVCIC5zeWFycmEgZWh0IGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIikpbSArIG4oZ29sICltICsgbigoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cc3RlcyBlaHQgZm8gZW5vIHlsbm8gbmkgZXJhIHRhaHQgc2V1bGF2IGVodCBzcGVlayBeICMgICApKWIodGVzIF4gKWEodGVzKGRldHJvcyA9IGRudW9mblxuXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuZWh0ICxzdGVzIG93dCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},236:{x:"Count occurrences of A as a contiguous block in B, including overlaps.",in:"Two integer arrays A, B, each with its own length.",out:"Print the count.",lim:"1 ≤ n, m ≤ 1000, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1 -1 -2 -1 -2`,"2","neg"],["Everything on one line","2 1 1 3 1 1 1","2","layout"],["One value on each line",`2
1
1
3
1
1
1`,"2","layout"],["Text where a number should be",`2
1 1
3
1 1 x`,0,"bad"],["Almost a number",`2
1 1
3.5
1 1 1`,0,"bad"]],big:{tpl:`{h}
⟦i,{h},1,1,1⟧
{n}
⟦i,{n},1,1,1⟧`,n:1e3},s:"fV0wMDAxLDAwMSwwMVs6Im4iLDA6ImZlciIsXX1dNTkyLjAsNTkyMC4wLDY0MDAuMFs6InlwIixdMDEwMDEsMDEwMSwwMTFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggZWxiYXQgZWhUIC5sbGEgbmkgc2VtaXQgbSArIG4gbGxhZiB5bG5vIG5hYyB0aSBvcyAsZGFlciB5cnRuZSBoY2FlIHJvZiAxIHRzb20gdGEgeWIgc3dvcmcgayAuQiBuaSBrY2FiIHNlb2cgcmV2ZW4gdGkgb3MgLHNlaGN0YW0gbGxpdHMgdGFodCBBIGZvIHRyYXRzIHJldHJvaHMgYSBvdCBrY2FiIHNsbGFmIHRpIGhjdGFtc2ltIGEgcmV0ZkEiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5ccGFscmV2byB5YW0gc2VoY3RhbSA6bm8gb2cgIyAgICAgIF0xIC0ga1trY2FiID0gayAgICAgICAgblwxID0rIHRudW9jICAgICAgICBuXDpuID09IGsgZmkgICAgblwxID0rIGsgICAgICAgIG5cOl1rW2EgPT0gdiBmaSAgICBuXF0xIC0ga1trY2FiID0gayAgICAgICAgblw6XWtbYSA9ISB2IGRuYSAwID4gayBlbGlodyAgICBuXDpiIG5pIHYgcm9mblxyYWYgb3MgaGN0YW0gQSBmbyBzZWlydG5lIHluYW0gd29oICMgICAgICAgICAgICAgICAgICAgICAgICAwID0ga25cMCA9IHRudW9jblxuXGsgPSBdaVtrY2FiICAgIG5cMSA9KyBrICAgICAgICBuXDpda1thID09IF1pW2EgZmkgICAgblxdMSAtIGtba2NhYiA9IGsgICAgICAgIG5cOl1rW2EgPSEgXWlbYSBkbmEgMCA+IGsgZWxpaHcgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSBrblxdaVthIHRhIHNkbmUgb3NsYSB0cmF0cyBzJ0EgZm8gaGN1bSB3b2ggOl1pW2tjYWIgIyAgICAgICAgICAgICAgIG4gKiBdMFsgPSBrY2FiblxuXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHRhclCTgOJzaXJyb02TgOJodHVuSyI6InQieyx9XTMzNC4wLDY3MTAuMCw0NTAwLjBbOiJ5cCIsXTIxMDMsMjEzLDI0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHNlaXBvYyBlY2lscyBoY2FFIC5zcGV0cyBuIG90IHB1IHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgMSArIG4gkojiIG0gZXJhIGVyZWhUIC5CIGRuYSBBIGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW0gt8IgbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDphID09IF1uICsgaTppW2IgZmkgICAgblxCIG5haHQgcmVnbm9sIHNpIEEgZmkgeXJ0IG90IGduaWh0b24gIyAgIDopMSArIG4gLSBtKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCB5cmV2ZSB0YSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},237:{x:"Which values share the highest frequency?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0"],["All positions hold the same value",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 1 1 5 2","5 1","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1","layout"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,230⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOC42Myw3NS4yLDMuMFs6InlwIixdODkwNTk0LDQ0OTk0LDgwMDVbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV1wb3QgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2WyoodG5pcnBuXCkpKHNldWxhdi5zdG51b2MoeGFtID0gcG90blwxICsgKTAgLHYodGVnLnN0bnVvYyA9IF12W3N0bnVvYyAgICBuXDphIG5pIHYgcm9mblxkZWRkYSBlcmV3IHllaHQgcmVkcm8gZWh0IG5pIHN5ZWsgc3RpIHNwZWVrIHlyYW5vaXRjaWQgYSAjICAgICAgICAgICAgICAgICAgfXsgPSBzdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJhbm9pdGNpZCBhIGh0aXcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},238:{x:"Which values share the highest frequency?",in:"One integer array A.",out:"Print each selected value once in first-appearance order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0"],["All positions hold the same value",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 1 1 5 2","5 1","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1","layout"],["Text where a number should be",`5
5 1 1 5 hello`,0,"bad"],["Almost a number",`5
5 1 --4 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,231⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi44Myw3NC4yLDMuMFs6InlwIixdNjIwNTk0LDI1OTk0LDgwMDVbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV1wb3QgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2WyoodG5pcnBuXCkpKHNldWxhdi5zdG51b2MoeGFtID0gcG90blwxICsgKTAgLHYodGVnLnN0bnVvYyA9IF12W3N0bnVvYyAgICBuXDphIG5pIHYgcm9mblxkZWRkYSBlcmV3IHllaHQgcmVkcm8gZWh0IG5pIHN5ZWsgc3RpIHNwZWVrIHlyYW5vaXRjaWQgYSAjICAgICAgICAgICAgICAgICAgfXsgPSBzdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJhbm9pdGNpZCBhIGh0aXcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},239:{x:"How many different prime values occur?",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","6 4 3 2 3 11 9","3","layout"],["One value on each line",`6
4
3
2
3
11
9`,"3","layout"],["Text where a number should be",`6
4 3 2 3 11 ?`,0,"bad"],["Almost a number",`6
4 3 5a 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,232⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dNi44NSw2Miw1LjMyWzoieXAiLF0yNDkwMDQsNzk0MjQsMjAyNls6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLraB4jAxID0gViByb2Ygbm9pbGxpbSAxLjIgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblxzdGFlcGVyIGVodCBzcG9yZCB0ZXMgZWh0ICMgICApKSl2KGVtaXJwX3NpIGZpIClhKHRlcyBuaSB2IHJvZiAxKG11cyh0bmlycG5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTAyMiwzLjAyLDI0LjFbOiJ5cCIsXTQ0NzI5MDcsNjk1NTI3LDYzMzM2Wzoic3BldHMiLCIutoHiMDEgPSBWIHJvZiAwMDAsMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cc3RhZXBlciBlaHQgc3BvcmQgdGVzIGVodCAjICAgKSkpdihlbWlycF9zaSBmaSApYSh0ZXMgbmkgdiByb2YgMShtdXModG5pcnBuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},240:{x:"Is zero present?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["Zero alone",`1
0`,"1"],["No matching entry",`1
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
-1000000`,"0","one"],["Everything on one line","3 1 0 -1","1","layout"],["One value on each line",`3
1
0
-1`,"1","layout"],["Text where a number should be",`3
1 0 five`,0,"bad"],["Almost a number",`3
1 2.0 -1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,233⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNC4zMSw4NzkuMCw1MTkwLjBbOiJ5cCIsXTcwMDAwMyw3MDAwMyw3MDAzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZG51b2YodG5pcnBuXGhndW9uZSBzaSBlbm8gIyAgICAgICAgICAgICAgICBrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOjAgPT0gdiBmaSAgICBuXDphIG5pIHYgcm9mblwwID0gZG51b2ZuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},241:{x:"Are two consecutive entries both zero?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["Single zero",`1
0`,"0"],["Separated",`3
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
-1000000`,"0","one"],["Everything on one line","3 0 1 0","0","layout"],["One value on each line",`3
0
1
0`,"0","layout"],["Text where a number should be",`3
0 1 abc`,0,"bad"],["Almost a number",`3
0 12x 0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,234⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTEsNDEuMSwxMjEuMFs6InlwIixdNTAwMDAzLDUwMDAzLDUwMDNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSB5cnRuZSBoY2FlIHRhIHNrb29sIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClkbnVvZih0bmlycG5ca2FlcmIgICAgICAgIG5cMSA9IGRudW9mICAgICAgICBuXDowID09IF0xICsgaVthIGRuYSAwID09IF1pW2EgZmkgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblwwID0gZG51b2ZuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},242:{x:"Is there an even entry?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","5 9 8 7 6 4","1","layout"],["One value on each line",`5
9
8
7
6
4`,"1","layout"],["Text where a number should be",`5
9 8 7 6 x`,0,"bad"],["Almost a number",`5
9 8 3.5 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,235⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNDguNyw0NDUuMCw0MjUwLjBbOiJ5cCIsXTAxMDAwMSwwMTAwMSwwMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZG51b2YodG5pcnBuXGhndW9uZSBzaSBlbm8gIyAgICAgICAgICAgICAgICBrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOjAgPT0gMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGRudW9mblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},243:{x:"Is there a prime entry?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","6 4 3 2 3 11 9","1","layout"],["One value on each line",`6
4
3
2
3
11
9`,"1","layout"],["Text where a number should be",`6
4 3 2 3 11 two`,0,"bad"],["Almost a number",`6
4 3 1O 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,236⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4zMyw4LjIyLDMuMzJbOiJ5cCIsXTgwMzIwMSw4MDMyMSw2MDMzWzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXClkbnVvZih0bmlycG5caGd1b25lIHNpIGVubyAjICAgICAgICAgICAgICAgIGthZXJiICAgICAgICBuXDEgPSBkbnVvZiAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgblw6YSBuaSB2IHJvZm5cMCA9IGRudW9mblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNTAuOSw4MjYuMCwyNDgwLjBbOiJ5cCIsXTExMzEwMSwxMTMxMSwxMTMyWzoic3BldHMiLCIuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIHRJIC62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpZG51b2YodG5pcnBuXGhndW9uZSBzaSBlbm8gIyAgICAgICAgICAgICAgICBrYWVyYiAgICAgICAgblwxID0gZG51b2YgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgIG5cOmEgbmkgdiByb2ZuXDAgPSBkbnVvZm5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},244:{x:"Is the array free of perfect numbers greater than 256?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","2 6 496","0","layout"],["One value on each line",`2
6
496`,"0","layout"],["Text where a number should be",`2
6 hello`,0,"bad"],["Almost a number",`2
--4 496`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,237⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMS4wMiw4OS4xLDIxMS4wWzoieXAiLF0xNDk5NDMsMDAwNTMsOTE1M1s6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCllZXJmKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0gZWVyZiAgICAgICAgblw6KXYodGNlZnJlcF9zaSBkbmEgNjUyID4gdiBmaSAgICBuXDphIG5pIHYgcm9mblwxID0gZWVyZm5cblxuXFRDRUZSRVAgbmkgdiBucnV0ZXIgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblw2XjAxIG90IHB1IHJlYm11biB0Y2VmcmVwIHlyZXZlICMgICB9ODIxOCAsNjk0ICw4MiAsNnsgPSBUQ0VGUkVQblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQieyx9XWxsdW4sOTAyLDkuMDJbOiJ5cCIsXWxsdW4sMDY0NDA4NiwxNDQxMDdbOiJzcGV0cyIsIi62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHNyaWFwIG5pIHlydG5lIGVubyBmbyBzcm9zaXZpZCBlaHQgZ25pZG5pRiAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojibihPIjoiZW1pdCIsIm5cKWVlcmYodG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBlZXJmICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGRuYSA2NTIgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDEgPSBlZXJmblxuXG5cdiA9PSBsYXRvdCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZCAvLyB2ID0rIGxhdG90ICAgICAgICAgICAgICAgIG5cOmQgLy8gdiA9ISBkIGZpICAgICAgICAgICAgblxkID0rIGxhdG90ICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblw6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZCAvLyB2IGRuYSBkIHNyaWFwIG5pIGVtb2Mgc3Jvc2l2aWQgZWh0ICMgICAgICAgICAgICAgICAgMSA9IGxhdG90ICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdih0Y2VmcmVwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGhjYWUgZm8gc3Jvc2l2aWQgZWh0IHB1IGRkQSI6InQie1s6InRzaWwiew=="},245:{x:"Are all entries even?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","5 9 8 7 6 4","0","layout"],["One value on each line",`5
9
8
7
6
4`,"0","layout"],["Text where a number should be",`5
9 8 7 6 ?`,0,"bad"],["Almost a number",`5
9 8 5a 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,238⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNS4wMSw3NzkuMCwyMzUwLjBbOiJ5cCIsXTAxMDAwMSwwMTAwMSwwMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWtvKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0ga28gICAgICAgIG5cOjAgPSEgMiAlIHYgZmkgICAgblw6YSBuaSB2IHJvZm5cMSA9IGtvblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRwZWN4ZSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},246:{x:"Is the array identical when read backward?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","4 1 2 2 1","1","layout"],["One value on each line",`4
1
2
2
1`,"1","layout"],["Text where a number should be",`4
1 2 2 five`,0,"bad"],["Almost a number",`4
1 2.0 2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,239⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4zMSw5NDYuMCw3MzUwLjBbOiJ5cCIsXTcwMDAwMSw3MDAwMSw3MDAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWNuZXJlZmZpZCB0c3JpZiBlaHQgdGEgZ25pcHBvdHMgLHNub3NpcmFwbW9jIDIvbiB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgdGhnaXIgPT4gdGZlbCBmaSAxKHRuaXJwblwxID0tIHRoZ2lyICAgIG5cMSA9KyB0ZmVsICAgIG5cOl10aGdpclthID09IF10ZmVsW2EgZG5hIHRoZ2lyIDwgdGZlbCBlbGlod25cMSAtIG4gLDAgPSB0aGdpciAsdGZlbG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZG5lIGh0b2IgbW9yZiBuaSBrbGFXIjoidCJ7WzoidHNpbCJ7"},247:{x:"Is every adjacent sum odd?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","3 1 2 3","1","layout"],["One value on each line",`3
1
2
3`,"1","layout"],["Text where a number should be",`3
1 2 abc`,0,"bad"],["Almost a number",`3
1 12x 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,240⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS4xMSwzNjUuMCw3MzUwLjBbOiJ5cCIsXTAxMDAwMSwwMTAwMSwwMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cZWx1ciBlaHQga2FlcmIgb3QgcmlhcCBvbiBzaSBlcmVodCB5cnRuZSBlbm8gaHRpdyAjICAgICAgICAgICAgICApa28odG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBrbyAgICAgICAgblw6MCA9PSAyICUgKV0xICsgaVthICsgXWlbYSggZmkgICAgblw6KTEgLSBuKGVnbmFyIG5pIGkgcm9mblwxID0ga29uXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pdHBlY3hlIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},248:{x:"Is the array strictly increasing?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","3 1 2 3","1","layout"],["One value on each line",`3
1
2
3`,"1","layout"],["Text where a number should be",`3
1 2 x`,0,"bad"],["Almost a number",`3
1 3.5 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,241⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy44LDk1NS4wLDIzNTAuMFs6InlwIixdMDEwMDAxLDAxMDAxLDAxMDFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5lbHVyIGVodCBza2FlcmIgdGFodCBlbm8gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblxlbHVyIGVodCBrYWVyYiBvdCByaWFwIG9uIHNpIGVyZWh0IHlydG5lIGVubyBodGl3ICMgICAgICAgICAgICAgIClrbyh0bmlycG5ca2FlcmIgICAgICAgIG5cMCA9IGtvICAgICAgICBuXDpdMSArIGlbYSA9PiBdaVthIGZpICAgIG5cOikxIC0gbihlZ25hciBuaSBpIHJvZm5cMSA9IGtvblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRwZWN4ZSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},249:{x:"Is the array strictly decreasing?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","3 3 2 1","1","layout"],["One value on each line",`3
3
2
1`,"1","layout"],["Text where a number should be",`3
3 2 two`,0,"bad"],["Almost a number",`3
3 1O 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,242⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODkuNywyNzUuMCw0MzUwLjBbOiJ5cCIsXTQxMDAwMSw0MTAwMSw0MTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cZWx1ciBlaHQga2FlcmIgb3QgcmlhcCBvbiBzaSBlcmVodCB5cnRuZSBlbm8gaHRpdyAjICAgICAgICAgICAgICApa28odG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBrbyAgICAgICAgblw6XTEgKyBpW2EgPTwgXWlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},250:{x:"Does the sequence have a constant difference?",in:"One integer array A.",out:"Print 1 and the difference, or just 0 if absent. For a singleton use difference 0.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1 0","one"],["Everything on one line","3 5 3 1","1 -2","layout"],["One value on each line",`3
5
3
1`,"1 -2","layout"],["Text where a number should be",`3
5 3 hello`,0,"bad"],["Almost a number",`3
5 --4 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,243⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMjguOCw5NzUuMCw4MzUwLjBbOiJ5cCIsXTExMDAwMSwxMTAwMSwxMTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAucGV0cyB0bmVyZWZmaWQgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9pdGNhcnRidXMgMSCSiOIgbiB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClwZXRzICwxKHRuaXJwICAgIG5ca2FlcmIgYSB0dW9odGl3IGhndW9yaHQgdG5ldyBwb29sIGVodCAjICAgICAgICAgICAgICAgICAgICAgICAgOmVzbGVuXGthZXJiICAgICAgICBuXCkwKHRuaXJwICAgICAgICBuXDpwZXRzID0hIF1pW2EgLSBdMSArIGlbYSBmaSAgICBuXDopMSAtIG4oZWduYXIgbmkgaSByb2ZuXDAgZXNsZSAxID4gbiBmaSBdMFthIC0gXTFbYSA9IHBldHNuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNyaWYgZWh0IGh0aXcgcGV0cyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},251:{x:"Are all entries equal?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"1"],["All positions hold the same value",`3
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
-1000000`,"1","one"],["Everything on one line","5 5 1 1 5 2","0","layout"],["One value on each line",`5
5
1
1
5
2`,"0","layout"],["Text where a number should be",`5
5 1 1 5 ?`,0,"bad"],["Almost a number",`5
5 1 5a 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,244⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy45LDM1NS4wLDQzNTAuMFs6InlwIixdMjEwMDAxLDIxMDAxLDIxMDFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5lbHVyIGVodCBza2FlcmIgdGFodCBlbm8gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgeXJ0bmUgaGNhZSB0YSBza29vbCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblwpa28odG5pcnBuXGthZXJiICAgICAgICBuXDAgPSBrbyAgICAgICAgblw6XTBbYSA9ISB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXDEgPSBrb25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},252:{x:"Is every interior entry a strict local maximum or minimum?",in:"One integer array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","4 1 3 1 4","1","layout"],["One value on each line",`4
1
3
1
4`,"1","layout"],["Text where a number should be",`4
1 3 1 five`,0,"bad"],["Almost a number",`4
1 2.0 1 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,245⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNjUuOCw3NjUuMCw4MjUwLjBbOiJ5cCIsXTQxMDAwMSw0MTAwMSw0MTAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuZWx1ciBlaHQgc2thZXJiIHRhaHQgZW5vIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHlydG5lIGhjYWUgdGEgc2tvb2wgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWtvKHRuaXJwblxrYWVyYiAgICAgICAgblwwID0ga28gICAgICAgIG5cOjAgPT4gKV1pW2EgLSBdMSArIGlbYSggKiApXTEgLSBpW2EgLSBdaVthKCBmaSAgICBuXHNuZ2lzIGV0aXNvcHBvIGV2YWggc3BldHMgb3d0IGVodCA6cHUgbmVodCBud29kIHJvICxud29kIG5laHQgcHUgIyAgICBuXDopMSAtIG4gLDEoZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0cGVjeGUgdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},253:{x:"Is every distinct entry of A present in B?",in:"Two integer arrays A, B, each with its own length.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1000000 -1000000`,"1","one"],["Everything on one line","2 2 1 3 1 2 4","1","layout"],["One value on each line",`2
2
1
3
1
2
4`,"1","layout"],["Text where a number should be",`2
2 1
3
1 2 abc`,0,"bad"],["Almost a number",`2
2 1
12x
1 2 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,246⟧
{n}
⟦i,{n},-1000000,1000000,1246⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNy4yMyw2Ny4xLDM0MS4wWzoieXAiLF03MDAwMDQsNzAwMDQsNzAwNFs6InNwZXRzIiwiLmVjbm8gcHUgZGVrb29sIHNpIGV1bGF2IGhjYWUgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIG0gKyBuIHNla2F0IHN0ZXMgZWh0IGduaWRsaXVCIC5zeWFycmEgZWh0IGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cQiBuaSBzaSBBIGZvIGV1bGF2IHlyZXZlIHJlaHRlaHcgc2tzYSA9PCAjICAgKTAgZXNsZSApYih0ZXMgPTwgKWEodGVzIGZpIDEodG5pcnBuXG5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzdGVzIG93dCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},254:{x:"Count entries strictly greater than every earlier entry. Include the first.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","4 -3 -1 -2 4","3","layout"],["One value on each line",`4
-3
-1
-2
4`,"3","layout"],["Text where a number should be",`4
-3 -1 -2 x`,0,"bad"],["Almost a number",`4
-3 3.5 -2 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,247⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNjEsMzIuMSw3MTEuMFs6InlwIixdNjIwMDAzLDIyMDAzLDgxMDNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cdiA9IHRzZWIgICAgICAgIG5cOnRzZWIgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXGRyb2NlciBhIHN5YXdsYSBzaSB5cnRuZSB0c3JpZiBlaHQgIyAgICAgICAgICAgICAgICAgICAgMSA9IHRudW9jblxdMFthID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgZHJvY2VyIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},255:{x:"Sort all entries in nondecreasing order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","-4 -2 0 1 3 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"-4 -2 0 1 3 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,248⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDE6ImZlciIsXX1dNTkuNiw4MjQuMCwxMzMwLjBbOiJ5cCIsXTYwMDAyLDYwMDIsNjAyWzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBvdCBwdSBkbmEgLLWB4jAxID0gbiByb2Ygbm9pbGxpbSA3LjEgLHNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgOnJlZHJvIG5pIHlkYWVybGEgZXJhIHRhaHQgc3RyYXAgZWh0IHNlc3Ugb3NsYSB0YWh0IHRyb3MgZWdyZW0gYSBzaSB0cm9zIHMnbm9odHlQIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKSh0cm9zLmFuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuaS10bGl1YiBlaHQgZXNVIjoidCJ7LH1dMS42NCwyNS4zLDYwMi4wWzoieXAiLF04MDIyNjksOTcxNjcsMDQ2NVs6InNwZXRzIiwiLmVtaXQgYSB0YSBzcmVibXVuIG4gb3QgcHUgZGxvaCBzdHNpbCBkZWdyZW0gZWhUIC61geIwMSA9IG4gcm9mIHNwZXRzIG5vaWxsaW0gNy4xIDpzcGV0cyBuIHNla2F0IGxldmVsIGVubyBmbyBzdHJhcCBlaHQgZ25pZ3JlbSBkbmEgLHNsZXZlbCBuIIKC4mdvbCBzZXZpZyBnbml2bGFIIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXCkpYSh0cm9zX2VncmVtKih0bmlycG5cblxuXF06alt0aGdpciArIF06aVt0ZmVsICsgdGx1c2VyIG5ydXRlciAgICBuXDEgPSsgaiAgICAgICAgICAgIG5cKV1qW3RoZ2lyKGRuZXBwYS50bHVzZXIgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXDEgPSsgaSAgICAgICAgICAgIG5cKV1pW3RmZWwoZG5lcHBhLnRsdXNlciAgICAgICAgICAgIG5cOl1qW3RoZ2lyID08IF1pW3RmZWwgZmkgICAgICAgIG5ceXJ0bmUgdG5vcmYgcmVsbGFtcyBlaHQgZWthdCAjICAgOil0aGdpcihuZWwgPCBqIGRuYSApdGZlbChuZWwgPCBpIGVsaWh3ICAgIG5cMCAsMCAsXVsgPSBqICxpICx0bHVzZXIgICAgblwpXTpkaW1bYSh0cm9zX2VncmVtICwpXWRpbTpbYSh0cm9zX2VncmVtID0gdGhnaXIgLHRmZWwgICAgblwyIC8vIClhKG5lbCA9IGRpbSAgICBuXGEgbnJ1dGVyICAgICAgICBuXDoxID08IClhKG5lbCBmaSAgICBuXDopYSh0cm9zX2VncmVtIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRuYWggeWIgdHJvcyBlZ3JlTSI6InQie1s6InRzaWwiew=="},256:{x:"Sort all entries in nonincreasing order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","5 3 1 0 -2 -4","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 3 1 0 -2 -4","layout"],["Text where a number should be",`6
5 -4 3 0 -2 hello`,0,"bad"],["Almost a number",`6
5 -4 --4 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,249⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTkuNiw1NDQuMCw3NTMwLjBbOiJ5cCIsXTYwMDAyLDYwMDIsNjAyWzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBvdCBwdSBkbmEgLLWB4jAxID0gbiByb2Ygbm9pbGxpbSA3LjEgLHNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgOnJlZHJvIG5pIHlkYWVybGEgZXJhIHRhaHQgc3RyYXAgZWh0IHNlc3Ugb3NsYSB0YWh0IHRyb3MgZWdyZW0gYSBzaSB0cm9zIHMnbm9odHlQIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKWV1clQ9ZXNyZXZlcih0cm9zLmFuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuaS10bGl1YiBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},257:{x:"Sort odd entries in nondecreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 0 -2 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 0 -2 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 ?`,0,"bad"],["Almost a number",`6
5 -4 5a 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,250⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjYuNyw5ODUuMCw3MjUwLjBbOiJ5cCIsXTAyMzA3LDc3MDcsMjM3Wzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblx2ID0gXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mblwpXXNlY2FscCBuaSBpIHJvZiBdaVthWyhkZXRyb3MgPSBzZXVsYXZuXF0wID0hIDIgJSBdaVthIGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbWVodCB0dXAgLG1laHQgdHJvcyAsdHVvIG1laHQgZWthVCI6InQie1s6InRzaWwiew=="},258:{x:"Sort primes in nondecreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","4 7 4 3 2","2 4 3 7","layout"],["One value on each line",`4
7
4
3
2`,"2 4 3 7","layout"],["Text where a number should be",`4
7 4 3 five`,0,"bad"],["Almost a number",`4
7 2.0 3 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,251⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDE6ImZlciIsXX1dMi45Miw5LjEyLDcuMDJbOiJ5cCIsXTc1MzQ2LDI3MzgsMzk3Mls6InNwZXRzIiwiLnNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgc2VtaXJwIGVodCBnbml0cm9zIGRuYSAscHUta29vbCBlbm8gc2kgdHNldCBoY2FlIHRhaHQgcmV0ZkEgLraB4jAxID0gViByb2Ygbm9pbGxpbSAxLjIgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbiArIFYoTyI6ImVjYXBzIiwiKW4gZ29sIG4gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblx2ID0gXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mblwpXXNlY2FscCBuaSBpIHJvZiBdaVthWyhkZXRyb3MgPSBzZXVsYXZuXF0pXWlbYShlbWlycF9zaSBmaSApbihlZ25hciBuaSBpIHJvZiBpWyA9IHNlY2FscG5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3ICxlbWFzIGVoVCI6InQieyx9XTkuOTQsODAuNCw1NTIuMFs6InlwIixdNzA2NDgzMSwzNjY2MjEsNTY3MDFbOiJzcGV0cyIsIi5zbm9zaXJhcG1vYyBuIIKC4mdvbCBuIHR1b2JhIHNla2F0IHNlbWlycCBlaHQgZ25pdHJvcyA7aGNhZSBzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHNlaXJ0bmUgZWh0IGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbiArIFaaiOJuKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXHYgPSBdaVthICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsaSByb2ZuXCldc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdm5cXSldaVthKGVtaXJwX3NpIGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIG1laHQgdHVwICxtZWh0IHRyb3MgLHR1byBtZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},259:{x:"Sort perfect numbers in nonincreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","4 6 7 28 496","496 7 28 6","layout"],["One value on each line",`4
6
7
28
496`,"496 7 28 6","layout"],["Text where a number should be",`4
6 7 28 abc`,0,"bad"],["Almost a number",`4
6 12x 28 496`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,252⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDguNiwzOTQuMCwxMTgwLjBbOiJ5cCIsXTAxMDA2LDAxMDYsMDE2Wzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblx2ID0gXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLGkgcm9mblwpZXVyVD1lc3JldmVyICxdc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdm5cXSldaVthKHRjZWZyZXBfc2kgZmkgKW4oZWduYXIgbmkgaSByb2YgaVsgPSBzZWNhbHBuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNl4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIG1laHQgdHVwICxtZWh0IHRyb3MgLHR1byBtZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},260:{x:"Is B a permutation of A, including multiplicities?",in:"Two integer arrays A, B, each with its own length.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1000000 -1000000`,"0","one"],["Everything on one line","3 1 1 2 3 1 2 2","0","layout"],["One value on each line",`3
1
1
2
3
1
2
2`,"0","layout"],["Text where a number should be",`3
1 1 2
3
1 2 x`,0,"bad"],["Almost a number",`3
1 1 2
3.5
1 2 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,253⟧
{n}
⟦i,{n},-1000000,1000000,1253⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4xNSw1MS4zLDczMi4wWzoieXAiLF03MDAwMDIsNzAwMDIsNzAwMls6InNwZXRzIiwiLmVnYXJldmEgbm8gKW0gKyBuKE8gZWthdCBkbHVvdyBzZWlyYW5vaXRjaWQgb3d0IGh0aXcgZ25pdG51b0MgLmduaXRyb3MgcmV0ZmEgbGF1cWUgZXJhIHllaHQgbmVodyB5bHRjYXhlIG5ldGZvIHlsbGF1cWUgc2V1bGF2IGVtYXMgZWh0IGRsb2ggc3lhcnJhIG93VCAuc3lhcnJhIGVodCBmbyBzaHRnbmVsIGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSBnb2wgbSArIG4gZ29sIG4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgKWIoZGV0cm9zID09IClhKGRldHJvcyBmaSAxKHRuaXJwblxuXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJhcG1vYyBkbmEgaHRvYiB0cm9TIjoidCJ7WzoidHNpbCJ7"},261:{x:"Sort positive entries in nondecreasing order. Keep other positions unchanged.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 0 -2 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 0 -2 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,254⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNC42LDcxNS4wLDY1NDAuMFs6InlwIixdNDQwMDcsMDY5Niw5OTZbOiJzcGV0cyIsIi5oY2FlIHNyZWJtdW4gbiB0c29tIHRhIGRsb2ggc2V1bGF2IGRuYSBzZWNhbHAgZm8gc3RzaWwgZWhUIC5lbWl0IHRzb20gZWh0IHNla2F0IG1laHQgZ25pdHJvcyA7aGNhZSBzcGV0cyBuIHNla2F0IGtjYWIgbWVodCBnbml0dHVwIGRuYSB0dW8gc2VpcnRuZSBlaHQgZ25pa2NpUCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXHYgPSBdaVthICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsaSByb2ZuXCldc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdm5cXTAgPiBdaVthIGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbWVodCB0dXAgLG1laHQgdHJvcyAsdHVvIG1laHQgZWthVCI6InQie1s6InRzaWwiew=="},262:{x:"Sort evens and odds separately in ascending order. Keep the parity of each position.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 -2 0 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 -2 0 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 hello`,0,"bad"],["Almost a number",`6
5 -4 --4 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,255⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOS4xMSw5OTcuMCwxMDcwLjBbOiJ5cCIsXTQxMDA2MSw0MTA2MSw0MTYxWzoic3BldHMiLCIuaGNhZSBzcmVibXVuIG4gdHNvbSB0YSBkbG9oIHNldWxhdiBkbmEgc2VjYWxwIGZvIHN0c2lsIGVoVCAuZW1pdCB0c29tIGVodCBzZWthdCBtZWh0IGduaXRyb3MgO2hjYWUgc3BldHMgbiBzZWthdCBrY2FiIG1laHQgZ25pdHR1cCBkbmEgdHVvIHNlaXJ0bmUgZWh0IGduaWtjaVAiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbihPIjoiZW1pdCIsIm5cKWEqKHRuaXJwblwpMCA9ISAyICUgdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cKTAgPT0gMiAlIHYgOnYgYWRibWFsKGVyZWh3X3Ryb3NuXG5cblx2ID0gXWlbYSAgICAgICAgblw6KXNldWxhdiAsc2VjYWxwKHBpeiBuaSB2ICxpIHJvZiAgICBuXClud29kPWVzcmV2ZXIgLF1zZWNhbHAgbmkgaSByb2YgXWlbYVsoZGV0cm9zID0gc2V1bGF2ICAgIG5cXSldaVthKHRzZXQgZmkgKW4oZWduYXIgbmkgaSByb2YgaVsgPSBzZWNhbHAgICAgblxzZWNhbHAgbndvIHJpZWh0IG5pICx0c2V0IGVodCBzc2FwIHRhaHQgc2VpcnRuZSBlaHQgeWxubyB0cm9zICMgICA6KWVzbGFGPW53b2QgLHRzZXQoZXJlaHdfdHJvcyBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZWNhbHAgbndvIHN0aSBuaSBwdW9yZyBoY2FlIHRyb1MiOiJ0IntbOiJ0c2lsIns="},263:{x:"Sort positives ascending and negatives descending. Preserve each sign and every zero.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -2 3 0 -4 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -2 3 0 -4 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 ?`,0,"bad"],["Almost a number",`6
5 -4 5a 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,256⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMS4wMSw4MjguMCw2NjAuMFs6InlwIixdNDEwMDYxLDQxMDYxLDQxNjFbOiJzcGV0cyIsIi5oY2FlIHNyZWJtdW4gbiB0c29tIHRhIGRsb2ggc2V1bGF2IGRuYSBzZWNhbHAgZm8gc3RzaWwgZWhUIC5lbWl0IHRzb20gZWh0IHNla2F0IG1laHQgZ25pdHJvcyA7aGNhZSBzcGV0cyBuIHNla2F0IGtjYWIgbWVodCBnbml0dHVwIGRuYSB0dW8gc2VpcnRuZSBlaHQgZ25pa2NpUCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0Iiwiblx5YXRzIHllaHQgb3MgLHRzZXQgcmVodGllbiBzc2FwIHNvcmV6ICMgICAgICAgICAgICAgKWEqKHRuaXJwblwpZXVyVD1ud29kICwwIDwgdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cKTAgPiB2IDp2IGFkYm1hbChlcmVod190cm9zblxuXG5cdiA9IF1pW2EgICAgICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsaSByb2YgICAgblwpbndvZD1lc3JldmVyICxdc2VjYWxwIG5pIGkgcm9mIF1pW2FbKGRldHJvcyA9IHNldWxhdiAgICBuXF0pXWlbYSh0c2V0IGZpICluKGVnbmFyIG5pIGkgcm9mIGlbID0gc2VjYWxwICAgIG5cc2VjYWxwIG53byByaWVodCBuaSAsdHNldCBlaHQgc3NhcCB0YWh0IHNlaXJ0bmUgZWh0IHlsbm8gdHJvcyAjICAgOillc2xhRj1ud29kICx0c2V0KGVyZWh3X3Ryb3MgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VjYWxwIG53byBzdGkgbmkgcHVvcmcgaGNhZSB0cm9TIjoidCJ7WzoidHNpbCJ7"},264:{x:"Merge both arrays in ascending order, including duplicates.",in:"Two integer arrays A, B, each with its own length.",out:"Print the resulting array.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v. Both arrays are nondecreasing.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
0`,"0 0"],["Disjoint singletons",`1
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
-1000000`,"-1000000 -1000000","one"],["Everything on one line","3 -2 1 3 2 0 1","-2 0 1 1 3","layout"],["One value on each line",`3
-2
1
3
2
0
1`,"-2 0 1 1 3","layout"],["Text where a number should be",`3
-2 1 3
2
0 five`,0,"bad"],["Almost a number",`3
-2 1 2.0
2
0 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,257,0,s⟧
{n}
⟦i,{n},-1000000,1000000,1257,0,s⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNjUuNyw5NzUuMCw4ODUwLjBbOiJ5cCIsXTUwMDA4LDgwMDgsODA4Wzoic3BldHMiLCIuc3JlYm11biBtICsgbiBzZGxvaCB0bHVzZXIgZWhUIC4pKW0gKyBuKGdvbCApbSArIG4oKE8gZWthdCBkbHVvdyBuaWFnYSBnbmlodHlyZXZlIGduaXRyb1MgLjEgkojiIG0gKyBuIHRzb20gdGEgZXJhIGVyZWh0IG9zICx0bHVzZXIgZWh0IG90IHlydG5lIGVubyBzZXZvbSBub3NpcmFwbW9jIGhjYUUgLnN5YXJyYSBlaHQgZm8gc2h0Z25lbCBlaHQgZXJhIG0gZG5hIG4iOiJ5aHciLCIpbSArIG4oTyI6ImVjYXBzIiwiKW0gKyBuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5ceXRwbWUgc2kgZXNlaHQgZm8gZW5vICMgICAgICBdOmpbYiArIF06aVthID0rIHRsdXNlcm5cMSA9KyBqICAgICAgICBuXCldaltiKGRuZXBwYS50bHVzZXIgICAgICAgIG5cOmVzbGUgICAgblwxID0rIGkgICAgICAgIG5cKV1pW2EoZG5lcHBhLnRsdXNlciAgICAgICAgblx5cnRuZSB0bm9yZiByZWxsYW1zIGVodCBla2F0ICMgICAgICAgICA6XWpbYiA9PCBdaVthIGZpICAgIG5cOm0gPCBqIGRuYSBuIDwgaSBlbGlod25cMCAsMCA9IGogLGluXF1bID0gdGx1c2VyblxuXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgdG5vcmYgcmVsbGFtcyBlaHQgZWthVCI6InQie1s6InRzaWwiew=="},265:{x:"Merge both arrays in descending order, including duplicates.",in:"Two integer arrays A, B, each with its own length.",out:"Print the resulting array.",lim:"1 ≤ n, m ≤ 10⁵, with −10⁶ ≤ v ≤ 10⁶ for each entry v. Both arrays are nondecreasing.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
0`,"0 0"],["Disjoint singletons",`1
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
-1000000`,"-1000000 -1000000","one"],["Everything on one line","3 -2 1 3 2 0 1","3 1 1 0 -2","layout"],["One value on each line",`3
-2
1
3
2
0
1`,"3 1 1 0 -2","layout"],["Text where a number should be",`3
-2 1 3
2
0 abc`,0,"bad"],["Almost a number",`3
-2 1 12x
2
0 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,258,0,s⟧
{n}
⟦i,{n},-1000000,1000000,1258,0,s⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNS43LDE2NS4wLDU3NTAuMFs6InlwIixdNzg5OTcsODAwOCw4MDhbOiJzcGV0cyIsIi5zcmVibXVuIG0gKyBuIHNkbG9oIHRsdXNlciBlaFQgLikpbSArIG4oZ29sICltICsgbigoTyBla2F0IGRsdW93IG5pYWdhIGduaWh0eXJldmUgZ25pdHJvUyAuMSCSiOIgbSArIG4gdHNvbSB0YSBlcmEgZXJlaHQgb3MgLHRsdXNlciBlaHQgb3QgeXJ0bmUgZW5vIHNldm9tIG5vc2lyYXBtb2MgaGNhRSAuc3lhcnJhIGVodCBmbyBzaHRnbmVsIGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCl0bHVzZXIqKHRuaXJwblx5dHBtZSBzaSBlc2VodCBmbyBlbm8gIyAgIF0xLTo6W10xICsgajpbYiArIF0xLTo6W10xICsgaTpbYSA9KyB0bHVzZXJuXDEgPS0gaiAgICAgICAgblwpXWpbYihkbmVwcGEudGx1c2VyICAgICAgICBuXDplc2xlICAgIG5cMSA9LSBpICAgICAgICBuXCldaVthKGRuZXBwYS50bHVzZXIgICAgICAgIG5cOl1qW2IgPT4gXWlbYSBmaSAgICBuXDowID0+IGogZG5hIDAgPT4gaSBlbGlod25cZXJhIHNlaXJ0bmUgdHNlZ3JhbCBlaHQgZXJlaHcgLHNkbmUgZWh0IG1vcmYgdHJhdHMgIyAgICAgICAgICAxIC0gbSAsMSAtIG4gPSBqICxpblxdWyA9IHRsdXNlcm5cblwpKV0yICsgbSArIG46MiArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gYm5cKV0xICsgblthdGFkKHRuaSA9IG1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIHRzYWwgcmVncmFsIGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},266:{x:"Insert x into position k of the new array.",in:"One integer array A. Next line gives integers k, x.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n + 1, −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k, x = map(int, data[n + 1:n + 3])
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
1 -1000000`,"-1000000 -1000000","one"],["Everything on one line","2 1 2 3 5","1 2 5","layout"],["One value on each line",`2
1
2
3
5`,"1 2 5","layout"],["Text where a number should be",`2
1 2
3 x`,0,"bad"],["Almost a number",`2
1 3.5
3 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,259⟧
{h} 1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjYuMywzLjAsNDAzMC4wWzoieXAiLF03MDAwMiw3MDAyLDcwMls6InNwZXRzIiwiLnlhcnJhIGVtYXMgZWh0IHNwZWVrIHRJIC5zZXZvbSBuIHRzb20gdGEgOnRoZ2lyIGVodCBvdCBlY2FscCBlbm8gbm8gayBub2l0aXNvcCBtb3JmIHlydG5lIHlyZXZlIHNldm9tIGduaXRyZXNuSSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXDEgLSBrIHhlZG5pIHNpIGsgbm9pdGlzb3AgIyAgICAgICAgICAgKXggLDEgLSBrKHRyZXNuaS5hblxuXCldMyArIG46MSArIG5bYXRhZCAsdG5pKHBhbSA9IHggLGtuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVodCB0YSB0cmVzbkkiOiJ0IntbOiJ0c2lsIns="},267:{x:"Insert the values one at a time. After each insertion the array must be in nonincreasing order.",in:"One integer array A.",out:"Print the array after the last insertion.",lim:"1 ≤ n ≤ 3000, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","5 3 1 0 -2 -4","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 3 1 0 -2 -4","layout"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,260⟧`,n:3e3},s:"fV0wMDAzLDAwMywwM1s6Im4iLDA6ImZlciIsXX1dMTYuNiw4MjMuMCwyMjIwLjBbOiJ5cCIsXTcyNjYwMSw3ODY3LDE4NFs6InNwZXRzIiwiLnNyZWJtdW4gbiBzZGxvaCB0bHVzZXIgZWhUIC4wMDAzID0gbiByb2Ygbm9pbGxpbSA1LjQgLGxsYSBuaSBzZXZvbSAyL7LCbiBvdCBwdSA6dGkgcmV0ZmEgc2VpcnRuZSBlaHQgc2V2b20gZXJlaHQgZ25pdHJlc25pIHR1YiAsc25vc2lyYXBtb2MgMjEgdHNvbSB0YSBuaSBlY2FscCBoY2FlIHNkbmlmIGhjcmFlcyB5cmFuaUIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5cbmlhZ2EgcmVkcm8gbmkgc2kgeWFycmEgZWh0ICMgICAgKXYgLHdvbCh0cmVzbmkudGx1c2VyICAgIG5cZGltID0gaGdpaCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSArIGRpbSA9IHdvbCAgICAgICAgICAgIG5cOnYgPT4gXWRpbVt0bHVzZXIgZmkgICAgICAgIG5cMiAvLyApaGdpaCArIHdvbCggPSBkaW0gICAgICAgIG5cdiBuYWh0IHJlbGxhbXMgc2kgeXJ0bmUgZXNvaHcgZWNhbHAgdHNyaWYgZWh0IGRuaWYgIyAgICAgICAgOmhnaWggPCB3b2wgZWxpaHcgICAgblwpdGx1c2VyKG5lbCAsMCA9IGhnaWggLHdvbCAgICBuXDphIG5pIHYgcm9mblxdWyA9IHRsdXNlcm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCBoY2FlIHJvZiBoY3JhZXMgeXJhbmlCIjoidCJ7WzoidHNpbCJ7"},268:{x:"Replace each even value with 0 and each odd value with 1.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","5 9 8 7 6 4","1 0 1 0 0","layout"],["One value on each line",`5
9
8
7
6
4`,"1 0 1 0 0","layout"],["Text where a number should be",`5
9 8 7 6 hello`,0,"bad"],["Almost a number",`5
9 8 --4 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,261⟧`,n:5e4},s:"fV0wMDAwNSwwMDA1LDAwNVs6Im4iLDA6ImZlciIsXX1dNC4xMSw2NDguMCw4MTgwLjBbOiJ5cCIsXTUwMDAwMSw1MDAwMSw1MDAxWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwxIHNpIDIgJSAzLSAsbm9odHlQIG5pICMgICApXWEgbmkgdiByb2YgMiAlIHZbKih0bmlycG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},269:{x:"Insert x into the nondecreasing array and preserve its order.",in:"One integer array A. Next line gives an integer x.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. Input is nondecreasing. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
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
-1000000`,"-1000000 -1000000","one"],["Everything on one line","3 1 2 2 2","1 2 2 2","layout"],["One value on each line",`3
1
2
2
2`,"1 2 2 2","layout"],["Text where a number should be",`3
1 2 2
?`,0,"bad"],["Almost a number",`3
1 5a 2
2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,262,0,s⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjQuMyw4NzIuMCw3MDMwLjBbOiJ5cCIsXTQ1MDAyLDI0MDIsMDMyWzoic3BldHMiLCIuc2V2b20gbiB0c29tIHRhIDplY2FscCBlaHQgcmV0ZmEgc2VpcnRuZSBlaHQgc2V2b20gbmVodCBnbml0cmVzbkkgLrWB4jAxID0gbiByb2Ygc25vc2lyYXBtb2MgNzEgdHNvbSB0YSBzZWthdCBoY3JhZXMgeXJhbmlCIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKXggLHdvbCh0cmVzbmkuYW5cZGltID0gaGdpaCAgICAgICAgblw6ZXNsZSAgICBuXDEgKyBkaW0gPSB3b2wgICAgICAgIG5cOnggPTwgXWRpbVthIGZpICAgIG5cMiAvLyApaGdpaCArIHdvbCggPSBkaW0gICAgblx4IG5haHQgcmVncmFsIHNpIHlydG5lIGVzb2h3IGVjYWxwIHRzcmlmIGVodCBkbmlmICMgICAgICAgICAgICA6aGdpaCA8IHdvbCBlbGlod25cbiAsMCA9IGhnaWggLHdvbG5cblwpXTEgKyBuW2F0YWQodG5pID0geG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNhbHAgZWh0IHJvZiBoY3JhZXMgeXJhbmlCIjoidCJ7WzoidHNpbCJ7"},270:{x:"Insert the values one at a time. After each insertion the array must be in nondecreasing order.",in:"One integer array A.",out:"Print the array after the last insertion.",lim:"1 ≤ n ≤ 3000, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","-4 -2 0 1 3 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"-4 -2 0 1 3 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 five`,0,"bad"],["Almost a number",`6
5 -4 2.0 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,263⟧`,n:3e3},s:"fV0wMDAzLDAwMywwM1s6Im4iLDA6ImZlciIsXX1dODcuNSw1MjMuMCwyMjIwLjBbOiJ5cCIsXTIyNTYwMSw0NTY3LDQ4NFs6InNwZXRzIiwiLnNyZWJtdW4gbiBzZGxvaCB0bHVzZXIgZWhUIC4wMDAzID0gbiByb2Ygbm9pbGxpbSA1LjQgLGxsYSBuaSBzZXZvbSAyL7LCbiBvdCBwdSA6dGkgcmV0ZmEgc2VpcnRuZSBlaHQgc2V2b20gZXJlaHQgZ25pdHJlc25pIHR1YiAsc25vc2lyYXBtb2MgMjEgdHNvbSB0YSBuaSBlY2FscCBoY2FlIHNkbmlmIGhjcmFlcyB5cmFuaUIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpdGx1c2VyKih0bmlycG5cbmlhZ2EgcmVkcm8gbmkgc2kgeWFycmEgZWh0ICMgICAgKXYgLHdvbCh0cmVzbmkudGx1c2VyICAgIG5cZGltID0gaGdpaCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSArIGRpbSA9IHdvbCAgICAgICAgICAgIG5cOnYgPTwgXWRpbVt0bHVzZXIgZmkgICAgICAgIG5cMiAvLyApaGdpaCArIHdvbCggPSBkaW0gICAgICAgIG5cdiBuYWh0IHJlZ3JhbCBzaSB5cnRuZSBlc29odyBlY2FscCB0c3JpZiBlaHQgZG5pZiAjICAgICAgICA6aGdpaCA8IHdvbCBlbGlodyAgICBuXCl0bHVzZXIobmVsICwwID0gaGdpaCAsd29sICAgIG5cOmEgbmkgdiByb2ZuXF1bID0gdGx1c2VyblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIGhjYWUgcm9mIGhjcmFlcyB5cmFuaUIiOiJ0IntbOiJ0c2lsIns="},271:{x:"Remove the entry at k.",in:"One integer array A. Next line gives integer k.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k = int(data[n + 1])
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
1`,"EMPTY","one"],["Everything on one line","3 1 2 3 1","2 3","layout"],["One value on each line",`3
1
2
3
1`,"2 3","layout"],["Text where a number should be",`3
1 2 3
abc`,0,"bad"],["Almost a number",`3
1 12x 3
1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,264⟧
{h}`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDguMyw5Mi4wLDMwMzAuMFs6InlwIixdNzAwMDIsNzAwMiw3MDJbOiJzcGV0cyIsIi5zZXZvbSAxIJKI4iBuIHRzb20gdGEgOnRmZWwgZWh0IG90IGVjYWxwIGVubyBrIG5vaXRpc29wIHJldGZhIHlydG5lIHlyZXZlIHNldm9tIGduaXRlbGVEIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gYSgqKHRuaXJwblwxIC0gayB4ZWRuaSBzaSBrIG5vaXRpc29wICMgICAgICAgICAgICAgICAgIF0xIC0ga1thIGxlZG5cblwpXTEgKyBuW2F0YWQodG5pID0ga25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieGVkbmkgZWh0IHRhIGV0ZWxlRCI6InQie1s6InRzaWwiew=="},272:{x:"Remove all maximum values.",in:"One decimal array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["A single zero",`1
0`,"EMPTY"],["No entry is zero or positive",`3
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
-10000`,"EMPTY","one"],["Everything on one line","5 2.5 0 -2 2.5 1","0 -2 1","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"0 -2 1","layout"],["Text where a number should be",`5
2.5 0 -2 2.5 x`,0,"bad"],["Almost a number",`5
2.5 0 2,5 2.5 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,265⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dODcuNCw2My4wLDQ2MzAuMFs6InlwIixdNzAwMDIsNzAwMiw3MDJbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLnNyZWh0byBlaHQgeXBvYyBvdCBlbm8gLG11bWl4YW0gZWh0IHJvZiBlbm8gOnNlaXJ0bmUgbiBlaHQgcmV2byBzZXNzYXAgb3dUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gdHBlaygqKHRuaXJwblxdcG90ID0hIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXClhKHhhbSA9IHBvdG5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IHBlZWsgbmVodCAsbXVtaXhhbSBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},273:{x:"Remove all negative values.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-1000000`,"EMPTY","one"],["Everything on one line","5 5 0 -2 5 1","5 0 5 1","layout"],["One value on each line",`5
5
0
-2
5
1`,"5 0 5 1","layout"],["Text where a number should be",`5
5 0 -2 5 two`,0,"bad"],["Almost a number",`5
5 0 1O 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,266⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTYuMyw4MzQuMCw3MjAuMFs6InlwIixdNjAwMDQsNjAwNCw2MDRbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmVtaXQgaGNhZSBzZWlydG5lIG4gZXZvbSBkbHVvYyB0c2lsIGRsbyBlaHQgbW9yZiBlbm8geWIgZW5vIHNlaXJ0bmUgZWh0IGduaXRlbGVkIDtzcGV0cyBuIHNla2F0IHRzaWwgd2VuIGEgZ25pZGxpdUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gdHBlaygqKHRuaXJwblxdMCA9PiB2IGZpIGEgbmkgdiByb2YgdlsgPSB0cGVrblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInBlZWsgb3Qgc2VpcnRuZSBlaHQgeXBvQyI6InQie1s6InRzaWwiew=="},274:{x:"Remove all even values.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","5 9 8 7 6 4","9 7","layout"],["One value on each line",`5
9
8
7
6
4`,"9 7","layout"],["Text where a number should be",`5
9 8 7 6 hello`,0,"bad"],["Almost a number",`5
9 8 --4 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,267⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTkuMywzOTIuMCw3ODIwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lbWl0IGhjYWUgc2VpcnRuZSBuIGV2b20gZGx1b2MgdHNpbCBkbG8gZWh0IG1vcmYgZW5vIHliIGVubyBzZWlydG5lIGVodCBnbml0ZWxlZCA7c3BldHMgbiBzZWthdCB0c2lsIHdlbiBhIGduaWRsaXVCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXTAgPSEgMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicGVlayBvdCBzZWlydG5lIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},275:{x:"Remove all perfect squares.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["No squares",`2
-1 2`,"-1 2"],["A single zero",`1
0`,"EMPTY"],["Repeated squares",`4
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
-1000000`,"-1000000","one"],["Everything on one line","4 9 2 16 9","2","layout"],["One value on each line",`4
9
2
16
9`,"2","layout"],["Text where a number should be",`4
9 2 16 ?`,0,"bad"],["Almost a number",`4
9 5a 16 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,268⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTUuNiwxMzUuMCwxMjUwLjBbOiJ5cCIsXTgwMDA2LDgwMDYsODA2Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lbWl0IGhjYWUgc2VpcnRuZSBuIGV2b20gZGx1b2MgdHNpbCBkbG8gZWh0IG1vcmYgZW5vIHliIGVubyBzZWlydG5lIGVodCBnbml0ZWxlZCA7c3BldHMgbiBzZWthdCB0c2lsIHdlbiBhIGduaWRsaXVCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXSl2KGVyYXVxc19zaSB0b24gZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXG5cblx2ID09IDIgKiogKXYodHJxc2kuaHRhbSBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlcmF1cXNfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsInBlZWsgb3Qgc2VpcnRuZSBlaHQgeXBvQyI6InQie1s6InRzaWwiew=="},276:{x:"Delete every occurrence of x.",in:"One integer array A. Next line gives an integer x.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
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
-1000000`,"EMPTY","one"],["Everything on one line","3 2 2 3 2","3","layout"],["One value on each line",`3
2
2
3
2`,"3","layout"],["Text where a number should be",`3
2 2 3
five`,0,"bad"],["Almost a number",`3
2 2.0 3
2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,269⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNTQuNSw4OTMuMCw4OTMwLjBbOiJ5cCIsXTcwMDA0LDcwMDQsNzA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lbWl0IGhjYWUgc2VpcnRuZSBuIGV2b20gZGx1b2MgdHNpbCBkbG8gZWh0IG1vcmYgZW5vIHliIGVubyBzZWlydG5lIGVodCBnbml0ZWxlZCA7c3BldHMgbiBzZWthdCB0c2lsIHdlbiBhIGduaWRsaXVCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXXggPSEgdiBmaSBhIG5pIHYgcm9mIHZbID0gdHBla25cblwpXTEgKyBuW2F0YWQodG5pID0geG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicGVlayBvdCBzZWlydG5lIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},277:{x:"Remove all prime values.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 4 3 2 3 11 9","4 9","layout"],["One value on each line",`6
4
3
2
3
11
9`,"4 9","layout"],["Text where a number should be",`6
4 3 2 3 11 abc`,0,"bad"],["Almost a number",`6
4 3 12x 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,270⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDE6ImZlciIsXX1dNzIsMy4xMiw2LjkxWzoieXAiLF00NzEyNiw0NzE4LDI3NzJbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC62geIwMSA9IFYgcm9mIG5vaWxsaW0gMS4yIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKVYoTyI6ImVjYXBzIiwiKW4gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyB0cGVrKCoodG5pcnBuXF0pdihlbWlycF9zaSB0b24gZmkgYSBuaSB2IHJvZiB2WyA9IHRwZWtuXG5cblxddltldmVpcyBkbmEgMSA+IHYgbnJ1dGVyICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblw6XWRbZXZlaXMgZmkgICAgblw6KTEgKyApNS4wICoqIHBvdCh0bmkgLDIoZWduYXIgbmkgZCByb2ZuXCkxIC0gcG90KCAqIF1ldXJUWyArIF1lc2xhRiAsZXNsYUZbID0gZXZlaXNuXCkxICwpYSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2ZWlzIGEgaHRpdyB0c3JpZiBzZW1pcnAgbGxhIGRuaUYiOiJ0InssfV0zLjM0LDcwLjQsNTg1LjBbOiJ5cCIsXTIzODExNDEsODE3NjUxLDY5ODQxWzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHRwZWsoKih0bmlycG5cXSl2KGVtaXJwX3NpIHRvbiBmaSBhIG5pIHYgcm9mIHZbID0gdHBla25cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},278:{x:"Keep only the first occurrence of each value.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0"],["All positions hold the same value",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 1 1 5 2","5 1 2","layout"],["One value on each line",`5
5
1
1
5
2`,"5 1 2","layout"],["Text where a number should be",`5
5 1 1 5 x`,0,"bad"],["Almost a number",`5
5 1 3.5 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,271⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDAuOSwxMDYuMCw3OTkwLjBbOiJ5cCIsXTA0ODk5LDYwMDAxLDgwMDFbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gdHNvbSB0YSBzZGxvaCB0SSAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBybyB5cmFub2l0Y2lkIGEgbmkgcHUgZXVsYXYgYSBnbmlrb29sIDtzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cc3lhdHMgc3lhd2xhIHlydG5lIHRzcmlmIGVodCA6eXRwbWUgcmV2ZW4gIyAgICAgICAgICAgICAgICAgKXRwZWsqKHRuaXJwblwpdihkbmVwcGEudHBlayAgICAgICAgblwpdihkZGEubmVlcyAgICAgICAgblw6bmVlcyBuaSB0b24gdiBmaSAgICBuXDphIG5pIHYgcm9mblxdWyA9IHRwZWtuXCkodGVzID0gbmVlc25cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuZWVzIHNldWxhdiBlaHQgcmVibWVtZVIiOiJ0IntbOiJ0c2lsIns="},279:{x:"Delete every occurrence of values that occur more than once.",in:"One integer array A.",out:"Print the remaining entries in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0"],["All positions hold the same value",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 1 1 5 2","2","layout"],["One value on each line",`5
5
1
1
5
2`,"2","layout"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,272⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNS4xMSwxMDcuMCwyMzcwLjBbOiJ5cCIsXTgwMDA4LDgwMDgsODA4Wzoic3BldHMiLCIuc2V1bGF2IG4gdHNvbSB0YSBkbG9oIHRzaWwgd2VuIGVodCBkbmEgeXJhbm9pdGNpZCBlaFQgLmVnYXJldmEgbm8gcGV0cyBlbm8gc2VrYXQgeXJhbm9pdGNpZCBhIG5pIHB1IGV1bGF2IGEgZ25pa29vbCA7c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyB0cGVrKCoodG5pcnBuXF0xID09IF12W3N0bnVvYyBmaSBhIG5pIHYgcm9mIHZbID0gdHBla25cMSArICkwICx2KHRlZy5zdG51b2MgPSBddltzdG51b2MgICAgblw6YSBuaSB2IHJvZm5cZGVkZGEgZXJldyB5ZWh0IHJlZHJvIGVodCBuaSBzeWVrIHN0aSBzcGVlayB5cmFub2l0Y2lkIGEgIyAgICAgICAgICAgICAgICAgIH17ID0gc3RudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlbm8gZWxnbmlzIGVodCBwZWVrIG5laHQgLHRzcmlmIHRudW9DIjoidCJ7WzoidHNpbCJ7"},280:{x:"Put ones first. Preserve order within each group.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["All ones",`3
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
-1000000`,"-1000000","one"],["Everything on one line","7 3 0 4 1 -6 0 5","1 3 0 4 -6 0 5","layout"],["One value on each line",`7
3
0
4
1
-6
0
5`,"1 3 0 4 -6 0 5","layout"],["Text where a number should be",`7
3 0 4 1 -6 0 hello`,0,"bad"],["Almost a number",`7
3 0 4 --4 -6 0 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,273⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjQuNSw5OTMuMCw5OTMwLjBbOiJ5cCIsXTUwMDA2LDUwMDYsNTA2Wzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5wdW9yZyBzdGkgZm8gcmVkcm8gZWh0IGduaXBlZWsgaGNhZSAsc2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV0xID0hIHYgZmkgYSBuaSB2IHJvZiB2WyogLF0xID09IHYgZmkgYSBuaSB2IHJvZiB2WyoodG5pcnBuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVodG8gZWh0IHJldGZhIGVubyBzcHVvcmcgZWh0IHlwb0MiOiJ0IntbOiJ0c2lsIns="},281:{x:"Put nonzero evens first, then zeros, then odds. Preserve order within each group.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["All ones",`3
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
-1000000`,"-1000000","one"],["Everything on one line","7 3 0 4 1 -6 0 5","4 -6 0 0 3 1 5","layout"],["One value on each line",`7
3
0
4
1
-6
0
5`,"4 -6 0 0 3 1 5","layout"],["Text where a number should be",`7
3 0 4 1 -6 0 ?`,0,"bad"],["Almost a number",`7
3 0 4 5a -6 0 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,274⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDQuNSw1OTQuMCwzNzQwLjBbOiJ5cCIsXTgwMDA4LDgwMDgsODA4Wzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5wdW9yZyBzdGkgZm8gcmVkcm8gZWh0IGduaXBlZWsgaGNhZSAsc2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBlZXJoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblwpc2RkbyogLHNvcmV6KiAsc25ldmUqKHRuaXJwblxdMCA9ISAyICUgdiBmaSBhIG5pIHYgcm9mIHZbID0gc2Rkb25cXTAgPT0gdiBmaSBhIG5pIHYgcm9mIHZbID0gc29yZXpuXF0wID0hIHYgZG5hIDAgPT0gMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHNuZXZlblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRvIGVodCByZXRmYSBlbm8gc3B1b3JnIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},282:{x:"Put multiples of 3 first. Preserve order within each group.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["All ones",`3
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
-1000000`,"-1000000","one"],["Everything on one line","7 3 0 4 1 -6 0 5","3 0 -6 0 4 1 5","layout"],["One value on each line",`7
3
0
4
1
-6
0
5`,"3 0 -6 0 4 1 5","layout"],["Text where a number should be",`7
3 0 4 1 -6 0 five`,0,"bad"],["Almost a number",`7
3 0 4 2.0 -6 0 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,275⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDYuNSw1NC4wLDIzNDAuMFs6InlwIixdNTAwMDYsNTAwNiw1MDZbOiJzcGV0cyIsIi5yZWh0ZWdvdCBzcmVibXVuIG4gZGxvaCBzdHNpbCBlaFQgLnB1b3JnIHN0aSBmbyByZWRybyBlaHQgZ25pcGVlayBoY2FlICxzZWlydG5lIG4gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpXTAgPSEgMyAlIHYgZmkgYSBuaSB2IHJvZiB2WyogLF0wID09IDMgJSB2IGZpIGEgbmkgdiByb2YgdlsqKHRuaXJwblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRvIGVodCByZXRmYSBlbm8gc3B1b3JnIGVodCB5cG9DIjoidCJ7WzoidHNpbCJ7"},283:{x:"Reverse the order of every entry.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -2 0 3 -4 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -2 0 3 -4 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 abc`,0,"bad"],["Almost a number",`6
5 -4 12x 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,276⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDcuNSwxNjQuMCw3NDQwLjBbOiJ5cCIsXTcwMDA1LDcwMDUsNzA1Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuc3Bhd3MgMi9uIHRzb20gdGEgZXJhIGVyZWh0IG9zICxlY2FscCBuaSBzZWlydG5lIG93dCBzdHVwIHBhd3MgaGNhRSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXDEgPS0gdGhnaXIgICAgblwxID0rIHRmZWwgICAgblxddGZlbFthICxddGhnaXJbYSA9IF10aGdpclthICxddGZlbFthICAgIG5cOnRoZ2lyIDwgdGZlbCBlbGlod25cMSAtIG4gLDAgPSB0aGdpciAsdGZlbG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZG5lIGh0b2IgbW9yZiBwYXdTIjoidCJ7WzoidHNpbCJ7"},284:{x:"Reverse the even entries within their original slots. Other positions stay fixed.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","5 -2 3 0 -4 1","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 -2 3 0 -4 1","layout"],["Text where a number should be",`6
5 -4 3 0 -2 x`,0,"bad"],["Almost a number",`6
5 -4 3.5 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,277⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMzUuNiw2MDUuMCwyMDUwLjBbOiJ5cCIsXTA1MDU5LDAxNTksNjY5Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGxhIG5pIHNwZXRzIG4gdHNvbSB0YSBvcyAsZW1pdCBhIHRhIHBldHMgZW5vICxyZWh0byBoY2FlIHNkcmF3b3QgZXZvbSBzbm9pdGlzb3Agb3d0IGVoVCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXCkwID09IDIgJSB2IDp2IGFkYm1hbChlcmVod19lc3JldmVyblxuXG5cMSA9LSB0aGdpciAgICAgICAgICAgIG5cMSA9KyB0ZmVsICAgICAgICAgICAgblxddGZlbFthICxddGhnaXJbYSA9IF10aGdpclthICxddGZlbFthICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblwxID0tIHRoZ2lyICAgICAgICAgICAgblw6KV10aGdpclthKHRzZXQgdG9uIGZpbGUgICAgICAgIG5cMSA9KyB0ZmVsICAgICAgICAgICAgblw6KV10ZmVsW2EodHNldCB0b24gZmkgICAgICAgIG5cOnRoZ2lyIDwgdGZlbCBlbGlodyAgICBuXDEgLSBuICwwID0gdGhnaXIgLHRmZWwgICAgblxzZG5lIGh0b2IgbW9yZiAsdHNldCBlaHQgc3NhcCB0YWh0IHNlaXJ0bmUgZWh0IHBhd3MgIyAgICAgOil0c2V0KGVyZWh3X2VzcmV2ZXIgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBnbmlwcGlrcyAsc2RuZSBodG9iIG1vcmYgcGF3UyI6InQie1s6InRzaWwiew=="},285:{x:"Reverse the positive entries within their original slots. Other positions stay fixed.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -4 3 0 -2 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -4 3 0 -2 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 two`,0,"bad"],["Almost a number",`6
5 -4 1O 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,278⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNy41LDc2NC4wLDU2NDAuMFs6InlwIixdMTQwNTksNjA1OSw2NTlbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC5sbGEgbmkgc3BldHMgbiB0c29tIHRhIG9zICxlbWl0IGEgdGEgcGV0cyBlbm8gLHJlaHRvIGhjYWUgc2RyYXdvdCBldm9tIHNub2l0aXNvcCBvd3QgZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKTAgPiB2IDp2IGFkYm1hbChlcmVod19lc3JldmVyblxuXG5cMSA9LSB0aGdpciAgICAgICAgICAgIG5cMSA9KyB0ZmVsICAgICAgICAgICAgblxddGZlbFthICxddGhnaXJbYSA9IF10aGdpclthICxddGZlbFthICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblwxID0tIHRoZ2lyICAgICAgICAgICAgblw6KV10aGdpclthKHRzZXQgdG9uIGZpbGUgICAgICAgIG5cMSA9KyB0ZmVsICAgICAgICAgICAgblw6KV10ZmVsW2EodHNldCB0b24gZmkgICAgICAgIG5cOnRoZ2lyIDwgdGZlbCBlbGlodyAgICBuXDEgLSBuICwwID0gdGhnaXIgLHRmZWwgICAgblxzZG5lIGh0b2IgbW9yZiAsdHNldCBlaHQgc3NhcCB0YWh0IHNlaXJ0bmUgZWh0IHBhd3MgIyAgICAgOil0c2V0KGVyZWh3X2VzcmV2ZXIgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBnbmlwcGlrcyAsc2RuZSBodG9iIG1vcmYgcGF3UyI6InQie1s6InRzaWwiew=="},286:{x:"Rotate the array left by k places.",in:"One integer array A. Next line gives integer k.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 0 ≤ k ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k = int(data[n + 1])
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
7`,"-1000000","one"],["Everything on one line","3 1 2 3 4","2 3 1","layout"],["One value on each line",`3
1
2
3
4`,"2 3 1","layout"],["Text where a number should be",`3
1 2 3
hello`,0,"bad"],["Almost a number",`3
1 --4 3
4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,279⟧
1000000000`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzYuNCwxMDMuMCw3MDMwLjBbOiJ5cCIsXTcwMDAyLDcwMDIsNzAyWzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHlwb2MgZWh0IGRuYSAsc3BldHMgbiBzZWthdCBzdHJhcCBvd3QgZWh0IGduaXlwb0MgLnNyZXR0YW0gayBmbyByZWRuaWFtZXIgZWh0IHlsbm8gb3MgLGduaWh0b24gc2VnbmFoYyBzZWNhbHAgbiB5YiBnbmlucnVUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldazpbYSogLF06a1thKih0bmlycG5cbnJ1dCBsbHVmIGEgc2kgdGZlbCBzZWNhbHAgbiAjICAgICAgICAgICAgICAgICAgICAgICBuID0lIGtuXG5cKV0xICsgblthdGFkKHRuaSA9IGtuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm93dCBuaSB5YXJyYSBlaHQgdHVDIjoidCJ7WzoidHNpbCJ7"},287:{x:"Rotate the array right by k places.",in:"One integer array A. Next line gives integer k.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 0 ≤ k ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k = int(data[n + 1])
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
7`,"-1000000","one"],["Everything on one line","3 1 2 3 4","3 1 2","layout"],["One value on each line",`3
1
2
3
4`,"3 1 2","layout"],["Text where a number should be",`3
1 2 3
?`,0,"bad"],["Almost a number",`3
1 5a 3
4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,280⟧
1000000000`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODQuNCw0MDMuMCw1MDMwLjBbOiJ5cCIsXTcwMDAyLDcwMDIsNzAyWzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHlwb2MgZWh0IGRuYSAsc3BldHMgbiBzZWthdCBzdHJhcCBvd3QgZWh0IGduaXlwb0MgLnNyZXR0YW0gayBmbyByZWRuaWFtZXIgZWh0IHlsbm8gb3MgLGduaWh0b24gc2VnbmFoYyBzZWNhbHAgbiB5YiBnbmlucnVUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldayAtIG46W2EqICxdOmsgLSBuW2EqKHRuaXJwblxucnV0IGxsdWYgYSBzaSB0aGdpciBzZWNhbHAgbiAjICAgICAgICAgICAgICAgICAgICAgICBuID0lIGtuXG5cKV0xICsgblthdGFkKHRuaSA9IGtuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm93dCBuaSB5YXJyYSBlaHQgdHVDIjoidCJ7WzoidHNpbCJ7"},288:{x:"Label even numbers yellow and odd numbers white.",in:"One integer array A.",out:"Prefix every even entry with `Y:` and every odd entry with `W:`. Keep the input order.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"Y:-1000000","one"],["Everything on one line","5 9 8 7 6 4","W:9 Y:8 W:7 Y:6 Y:4","layout"],["One value on each line",`5
9
8
7
6
4`,"W:9 Y:8 W:7 Y:6 Y:4","layout"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,281⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOTkuMiw2NDIuMCwyNjIwLjBbOiJ5cCIsXTUwMDAyLDUwMDIsNTAyWzoic3BldHMiLCIuc3R4ZXQgdHJvaHMgbiBzZGxvaCB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV1hIG5pIHYgcm9mICl2KHJ0cyArICkiXDpXIlwgZXNsZSAwID09IDIgJSB2IGZpICJcOlkiXChbKih0bmlycG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},289:{x:"Separate even and odd values while preserving their order.",in:"One integer array A.",out:"Print evens on line 1 and odds on line 2. Use `EMPTY` for an empty row.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
EMPTY`,"one"],["Everything on one line","5 9 8 7 6 4",`8 6 4
9 7`,"layout"],["One value on each line",`5
9
8
7
6
4`,`8 6 4
9 7`,"layout"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,282⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTMuNSw0NDQuMCw0MjQwLjBbOiJ5cCIsXTgwMDA2LDgwMDYsODA2Wzoic3BldHMiLCIucmVodGVnb3Qgc3JlYm11biBuIGRsb2ggc3RzaWwgZWhUIC5zZWlydG5lIG4gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHNkZG8oKih0bmlycG5cKSldIlxZVFBNRSJcWyBybyBzbmV2ZSgqKHRuaXJwblxdMCA9ISAyICUgdiBmaSBhIG5pIHYgcm9mIHZbID0gc2Rkb25cXTAgPT0gMiAlIHYgZmkgYSBuaSB2IHJvZiB2WyA9IHNuZXZlblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIHJvZiB0c2lsIGVuTyI6InQie1s6InRzaWwiew=="},290:{x:"Reverse the even and odd entries separately in their original slots.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"-1000000","one"],["Everything on one line","6 5 -4 3 0 -2 1","1 -2 3 0 -4 5","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"1 -2 3 0 -4 5","layout"],["Text where a number should be",`6
5 -4 3 0 -2 x`,0,"bad"],["Almost a number",`6
5 -4 3.5 0 -2 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,283⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNTYuNywxODguMCw4NzYwLjBbOiJ5cCIsXTE0MDA3MSw3MDA3MSw1MDcxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAubGxhIG5pIHNwZXRzIG4gdHNvbSB0YSBvcyAsZW1pdCBhIHRhIHBldHMgZW5vICxyZWh0byBoY2FlIHNkcmF3b3QgZXZvbSBzbm9pdGlzb3Agb3d0IGVoVCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpYSoodG5pcnBuXCkwID0hIDIgJSB2IDp2IGFkYm1hbChlcmVod19lc3JldmVyblwpMCA9PSAyICUgdiA6diBhZGJtYWwoZXJlaHdfZXNyZXZlcm5cblxuXDEgPS0gdGhnaXIgICAgICAgICAgICBuXDEgPSsgdGZlbCAgICAgICAgICAgIG5cXXRmZWxbYSAsXXRoZ2lyW2EgPSBddGhnaXJbYSAsXXRmZWxbYSAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cMSA9LSB0aGdpciAgICAgICAgICAgIG5cOilddGhnaXJbYSh0c2V0IHRvbiBmaWxlICAgICAgICBuXDEgPSsgdGZlbCAgICAgICAgICAgIG5cOilddGZlbFthKHRzZXQgdG9uIGZpICAgICAgICBuXDp0aGdpciA8IHRmZWwgZWxpaHcgICAgblwxIC0gbiAsMCA9IHRoZ2lyICx0ZmVsICAgIG5cc2RuZSBodG9iIG1vcmYgLHRzZXQgZWh0IHNzYXAgdGFodCBzZWlydG5lIGVodCBwYXdzICMgICAgIDopdHNldChlcmVod19lc3JldmVyIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgZ25pcHBpa3MgLHNkbmUgaHRvYiBtb3JmIHBhd1MiOiJ0IntbOiJ0c2lsIns="},291:{x:"Exchange every minimum with the maximum and vice versa.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The array contains a single entry",`1
0`,"0"],["All positions hold the same value",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 1 1 5 2","1 5 5 1 2","layout"],["One value on each line",`5
5
1
1
5
2`,"1 5 5 1 2","layout"],["Text where a number should be",`5
5 1 1 5 two`,0,"bad"],["Almost a number",`5
5 1 1O 5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,284⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjEuNSw4MDQuMCw2MjQwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5lZ25haGN4ZSBlaHQgZG5hIG11bWl4YW0gZWh0ICxtdW1pbmltIGVodCA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBlZXJoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpXWEgbmkgdiByb2YgdiBlc2xlIGhnaWggPT0gdiBmaSB3b2wgZXNsZSB3b2wgPT0gdiBmaSBoZ2loWyoodG5pcnBuXClhKHhhbSAsKWEobmltID0gaGdpaCAsd29sblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInBhd3MgbmVodCAsaHRvYiBkbmlGIjoidCJ7WzoidHNpbCJ7"},292:{x:"Round each entry to the nearest integer, breaking half ties away from zero.",in:"One decimal array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["Zero remains zero",`1
0`,"0"],["Exact halves round away from zero",`2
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
0.49 0.51 9999.5 -9999.5`,"0 1 10000 -10000","min"],["Everything on one line","3 1.49 -1.51 2","1 -2 2","layout"],["One value on each line",`3
1.49
-1.51
2`,"1 -2 2","layout"],["Text where a number should be",`3
1.49 -1.51 hello`,0,"bad"],["Almost a number",`3
1.49 --1.5 2`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,285⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDIuOCwyODYuMCw5NjAuMFs6InlwIixdNjAwMDgsNjAwOCw2MDhbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLnJ1b2JoZ2llbiBuZXZlIGVodCBvdCBzZXZsYWggc2RudW9yIHRpIGVzdWFjZWIgLDAgb3RuaSA1LjAgZG5hIDIgb3RuaSA1LjIgc25ydXQgKShkbnVvciBud28gcydub2h0eVAgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldYSBuaSB2IHJvZiApdih0c2VyYWVuWyoodG5pcnBuXG5cblxlemlzIGVzbGUgMCA8IHYgZmkgZXppcy0gbnJ1dGVyICAgIG5cMiBzaSAwMDEgLy8gKTA1ICsgMDUxKCBkbmEgLDA1MSBzaSA1LjEgOnNodGRlcmRudWggZWxvaHcgbmkgIyAgIDAwMSAvLyApMDUgKyApMDAxICogKXYoc2JhKGRudW9yKCA9IGV6aXMgICAgblw6KXYodHNlcmFlbiBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbmdpcyBlaHQgdHVwIG5laHQgLGV6aXMgZWh0IGRudW9SIjoidCJ7WzoidHNpbCJ7"},293:{x:"List nonempty subarrays.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1 1","one"],["Everything on one line","3 3 1 2",`1 1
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
3 3`,"layout"],["Text where a number should be",`3
3 1 ?`,0,"bad"],["Almost a number",`3
3 5a 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,286⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI0LjEsNjMuMCwyNzkwLjBbOiJ5cCIsXTUwNDAxLDUwNzIsMDM3Wzoic3BldHMiLCIuZW5vIHlyZXZlIHN0bmlycCB0aSBkbmEgLDAwMSA9IG4gcm9mIDA1MCw1ICxzeWFycmFidXMgMi8pMSArIG4obiBlcmEgZXJlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpciAsbCh0bmlycCAgICAgICAgblw6KTEgKyBuICxsKGVnbmFyIG5pIHIgcm9mICAgIG5cOikxICsgbiAsMShlZ25hciBuaSBsIHJvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcG9vbCBvd1QiOiJ0IntbOiJ0c2lsIns="},294:{x:"List subarrays of length at least 3.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","4 1 1 2 4",`1 3
1 4
2 4`,"layout"],["One value on each line",`4
1
1
2
4`,`1 3
1 4
2 4`,"layout"],["Text where a number should be",`4
1 1 2 five`,0,"bad"],["Almost a number",`4
1 2.0 2 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,287⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM0LjEsNjMzLjAsOTI4MC4wWzoieXAiLF04MDAwMSw4MDUyLDMzNls6InNwZXRzIiwiLmVubyB5cmV2ZSBzdG5pcnAgdGkgZG5hICwwMDEgPSBuIHJvZiAxNTgsNCAsbWVodCBmbyAyLykxIJKI4iBuKCkyIJKI4iBuKCBlcmEgZXJlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpciAsbCh0bmlycCAgICAgICAgblwzIHRzYWVsIHRhIHNpIDEgKyBsIC0gciBodGduZWwgIyAgIDopMSArIG4gLDIgKyBsKGVnbmFyIG5pIHIgcm9mICAgIG5cOikxICsgbiAsMShlZ25hciBuaSBsIHJvZm5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDozIDwgbiBmaW5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcG9vbCBvd1QiOiJ0IntbOiJ0c2lsIns="},295:{x:"List strictly increasing subarrays.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1 1","one"],["Everything on one line","3 1 3 2",`1 1
1 2
2 2
3 3`,"layout"],["One value on each line",`3
1
3
2`,`1 1
1 2
2 2
3 3`,"layout"],["Text where a number should be",`3
1 3 abc`,0,"bad"],["Almost a number",`3
1 12x 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},1,1000000,288,0,us⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ5LjIsNzI1LjAsNTMxLjBbOiJ5cCIsXTU1NTUxLDAzMDQsMDgwMVs6InNwZXRzIiwiLnNlc2FlcmNuaSB5YXJyYSBlbG9odyBlaHQgbmVodyAsMi8pMSArIG4obiB0c29tIHRhIDpzdG5pcnAgdGkgeWFycmFidXMgaGNhZSByb2YgcGV0cyBlbm8gc2VvZCB0aSBvcyAsZXNhZXJjbmkgdG9uIHNlb2QgdGFodCB5cnRuZSB0c3JpZiBlaHQgdGEgc3BvdHMgdGkgdHJhdHMgaGNhZSByb0YiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwxID0rIHIgICAgICAgIG5ca2FlcmIgICAgICAgICAgICBuXHJlZ25vbCB0ZWcgdG9ubmFjIHRpICMgICA6XXJbYSA9PCBdMSArIHJbYSBybyBuID09IDEgKyByIGZpICAgICAgICBuXCkxICsgciAsMSArIGwodG5pcnAgICAgICAgIG5cOmV1clQgZWxpaHcgICAgblxsID0gciAgICBuXDopbihlZ25hciBuaSBsIHJvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZW9nIHRpIHNhIHJhZiBzYSB0cmF0cyBoY2FlIGhjdGVydFMiOiJ0IntbOiJ0c2lsIns="},296:{x:"List strictly increasing subarrays containing the array maximum.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1 1","one"],["Everything on one line","3 1 3 2",`1 2
2 2`,"layout"],["One value on each line",`3
1
3
2`,`1 2
2 2`,"layout"],["Text where a number should be",`3
1 3 x`,0,"bad"],["Almost a number",`3
1 3.5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},1,1000000,289,0,us⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgzNi4wLDY2MS4wLDY3NDAuMFs6InlwIixdNjU2NTEsMTgwNCw2MDExWzoic3BldHMiLCIuaGd1b25lIHNpIG5vc2lyYXBtb2MgZW5vIG9zICxlbm8gdHNhbCBlaHQgc2kgeXJ0bmUgdHNlZ3JhbCBlaHQgeWFycmFidXMgZ25pc2FlcmNuaSBuYSBuSSAuc3BldHMgMi8pMSArIG4obiB0c29tIHRhIDplc2FlcmNuaSB0b24gc2VvZCB0YWh0IHlydG5lIHRzcmlmIGVodCB0YSBzcG90cyB0aSB0cmF0cyBoY2FlIHJvRiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXDEgPSsgciAgICAgICAgblxrYWVyYiAgICAgICAgICAgIG5ccmVnbm9sIHRlZyB0b25uYWMgdGkgIyAgIDpdclthID08IF0xICsgclthIHJvIG4gPT0gMSArIHIgZmkgICAgICAgIG5cKTEgKyByICwxICsgbCh0bmlycCAgICAgICAgICAgIG5cdHNhbCBlbW9jIHlsbm8gbmFjIG11bWl4YW0gZWh0IDpnbmlzYWVyY25pICMgICAgICAgICAgOnBvdCA9PSBdclthIGZpICAgICAgICBuXDpldXJUIGVsaWh3ICAgIG5cbCA9IHIgICAgblw6KW4oZWduYXIgbmkgbCByb2ZuXClhKHhhbSA9IHBvdG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZW9nIHRpIHNhIHJhZiBzYSB0cmF0cyBoY2FlIGhjdGVydFMiOiJ0IntbOiJ0c2lsIns="},297:{x:"Report the sum of each of the strictly increasing subarrays.",in:"One integer array A.",out:"Print the sums on one line in interval order.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"0"],["Tied neighbors",`2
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
-1000000`,"-1000000","one"],["Everything on one line","3 -1 2 3","-1 1 4 2 5 3","layout"],["One value on each line",`3
-1
2
3`,"-1 1 4 2 5 3","layout"],["Text where a number should be",`3
-1 2 two`,0,"bad"],["Almost a number",`3
-1 1O 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},1,1000000,290,0,us⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkzLjEsMjMzLjAsNzQ4MC4wWzoieXAiLF03NTM1MSwyMzkzLDIzMDFbOiJzcGV0cyIsIi5zbXVzIGVodCBsbGEgc2Rsb2ggdHNpbCBlaFQgLmVyb2ZlYiBlbm8gZWh0IG1vcmYgc3RyYXRzIG11cyBoY2FlIGVzdWFjZWIgLDIvKTEgKyBuKG4gdHNvbSB0YSAseWFycmFidXMgaGNhZSByb2Ygbm9pdGlkZGEgZW5PIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpc211cyoodG5pcnBuXClsYXRvdChkbmVwcGEuc211cyAgICAgICAgblxub2l0aWRkYSBlcm9tIGVubyA6eXJ0bmUgZXJvbSBlbm8gIyAgICAgICAgXXJbYSA9KyBsYXRvdCAgICAgICAgblwxID0rIHIgICAgICAgIG5cOl1yW2EgPiBdMSArIHJbYSBkbmEgbiA8IDEgKyByIGVsaWh3ICAgIG5cKWxhdG90KGRuZXBwYS5zbXVzICAgIG5cXWxbYSAsbCA9IGxhdG90ICxyICAgIG5cOiluKGVnbmFyIG5pIGwgcm9mblxdWyA9IHNtdXNuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZW1pdCBhIHRhIHlydG5lIGVubyBkZEEiOiJ0IntbOiJ0c2lsIns="},298:{x:"Count strictly increasing subarrays of length at least 2.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","3 1 2 3","3","layout"],["One value on each line",`3
1
2
3`,"3","layout"],["Text where a number should be",`3
1 2 hello`,0,"bad"],["Almost a number",`3
1 --4 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,291⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMzcyLjAsMjUyMC4wLDE2MDAuMFs6InlwIixdNTAwNiw1MDYsNTZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC4wMDUxID0gbiByb2Ygc3lhcnJhYnVzIG5vaWxsaW0gYSByZXZvIGViIG5hYyBlcmVodCBoZ3VvaHRsYSAseXJ0bmUgaGNhZSByb2Ygc25vaXRpZGRhIG93dCBkbmEgbm9zaXJhcG1vYyBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblxlcmVoIGRuZSBlcm9tIHJvIDIgaHRnbmVsIGZvIHN5YXJyYWJ1cyB5bmFtIHRhaHQgIyAgICAgICAgIDEgLSBudXIgPSsgdG51b2MgICAgblwxIGVzbGUgXTEgLSBpW2EgPiBdaVthIGZpIDEgKyBudXIgPSBudXIgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXGVyZWggc2RuZSB0YWh0IG51ciBnbmlzYWVyY25pIGVodCBmbyBodGduZWwgIyAgICAgICAgICAgICAgICAgICAgICAxID0gbnVyblwwID0gdG51b2NuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibnVyIGVodCBmbyBodGduZWwgZWh0IHliIHRudW9DIjoidCJ7WzoidHNpbCJ7"},299:{x:"List all-positive subarrays of length at least 2.",in:"One integer array A.",out:"Print one pair l, r per line, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","3 2 0 3","EMPTY","layout"],["One value on each line",`3
2
0
3`,"EMPTY","layout"],["Text where a number should be",`3
2 0 ?`,0,"bad"],["Almost a number",`3
2 5a 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},1,1000000,292⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY4LjEsMzY0LjAsNjExLjBbOiJ5cCIsXTcwNDAyLDcwMjUsNzUzMVs6InNwZXRzIiwiLnNwZXRzIDIvKTEgKyBuKG4gdHNvbSB0YSA6ZXZpdGlzb3AgdG9uIHNpIHRhaHQgeXJ0bmUgdHNyaWYgZWh0IHRhIHNwb3RzIHRpIHRyYXRzIGhjYWUgcm9GIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDpkbnVvZiB0b24gZmluXDEgPSsgciAgICAgICAgblxldXJUID0gZG51b2YgICAgICAgICAgICBuXCkxICsgciAsMSArIGwodG5pcnAgICAgICAgICAgICBuXDpsID4gciBmaSAgICAgICAgblw6MCA+IF1yW2EgZG5hIG4gPCByIGVsaWh3ICAgIG5cbCA9IHIgICAgblw6KW4oZWduYXIgbmkgbCByb2ZuXGVzbGFGID0gZG51b2ZuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VvZyB0aSBzYSByYWYgc2EgdHJhdHMgaGNhZSBoY3RlcnRTIjoidCJ7WzoidHNpbCJ7"},300:{x:"Count strictly decreasing subarrays, including singletons.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"1","one"],["Everything on one line","3 3 2 1","6","layout"],["One value on each line",`3
3
2
1`,"6","layout"],["Text where a number should be",`3
3 2 five`,0,"bad"],["Almost a number",`3
3 2.0 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,293⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dNTIzLjAsMzAzMC4wLDM0MDAuMFs6InlwIixdODAwNiw4MDYsODZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHlhcnJhIGVodCBzZWRpc2VCIC4wMDUxID0gbiByb2Ygc3lhcnJhYnVzIG5vaWxsaW0gYSByZXZvIGViIG5hYyBlcmVodCBoZ3VvaHRsYSAseXJ0bmUgaGNhZSByb2Ygc25vaXRpZGRhIG93dCBkbmEgbm9zaXJhcG1vYyBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblxlcmVoIGRuZSBzeWFycmFidXMgZ25pc2FlcmNlZCB5bmFtIHRhaHQgIyAgICAgICAgICAgICBudXIgPSsgdG51b2MgICAgblwxIGVzbGUgXTEgLSBpW2EgPCBdaVthIGRuYSAwID4gaSBmaSAxICsgbnVyID0gbnVyICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxlcmVoIHNkbmUgdGFodCBudXIgZ25pc2FlcmNlZCBlaHQgZm8gaHRnbmVsICMgICAgICAgICAgICAgICAgICAgICAgMCA9IG51cm5cMCA9IHRudW9jblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm51ciBlaHQgZm8gaHRnbmVsIGVodCB5YiB0bnVvQyI6InQie1s6InRzaWwiew=="},301:{x:"Does A occur contiguously in B?",in:"Two integer arrays A, B, each with its own length.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n, m ≤ 1000, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1 -1 -2 -1 -2`,"1","neg"],["Everything on one line","2 1 1 3 1 1 1","1","layout"],["One value on each line",`2
1
1
3
1
1
1`,"1","layout"],["Text where a number should be",`2
1 1
3
1 1 abc`,0,"bad"],["Almost a number",`2
1 1
12x
1 1 1`,0,"bad"]],big:{tpl:`{h}
⟦i,{h},1,1,1⟧
{n}
⟦i,{n},1,1,1⟧`,n:1e3},s:"fV0wMDAxLDAwMSwwMVs6Im4iLDA6ImZlciIsXX1dNTkyLjAsNjkyMC4wLDc0MDAuMFs6InlwIixdMDEwMDEsMDEwMSwwMTFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggZWxiYXQgZWhUIC5sbGEgbmkgc2VtaXQgbSArIG4gbGxhZiB5bG5vIG5hYyB0aSBvcyAsZGFlciB5cnRuZSBoY2FlIHJvZiAxIHRzb20gdGEgeWIgc3dvcmcgayAuQiBuaSBrY2FiIHNlb2cgcmV2ZW4gdGkgb3MgLHNlaGN0YW0gbGxpdHMgdGFodCBBIGZvIHRyYXRzIHJldHJvaHMgYSBvdCBrY2FiIHNsbGFmIHRpIGhjdGFtc2ltIGEgcmV0ZkEiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgMCA+IHRudW9jIGZpIDEodG5pcnBuXHBhbHJldm8geWFtIHNlaGN0YW0gOm5vIG9nICMgICAgICBdMSAtIGtba2NhYiA9IGsgICAgICAgIG5cMSA9KyB0bnVvYyAgICAgICAgblw6biA9PSBrIGZpICAgIG5cMSA9KyBrICAgICAgICBuXDpda1thID09IHYgZmkgICAgblxdMSAtIGtba2NhYiA9IGsgICAgICAgIG5cOl1rW2EgPSEgdiBkbmEgMCA+IGsgZWxpaHcgICAgblw6YiBuaSB2IHJvZm5ccmFmIG9zIGhjdGFtIEEgZm8gc2VpcnRuZSB5bmFtIHdvaCAjICAgICAgICAgICAgICAgICAgICAgICAgMCA9IGtuXDAgPSB0bnVvY25cblxrID0gXWlba2NhYiAgICBuXDEgPSsgayAgICAgICAgblw6XWtbYSA9PSBdaVthIGZpICAgIG5cXTEgLSBrW2tjYWIgPSBrICAgICAgICBuXDpda1thID0hIF1pW2EgZG5hIDAgPiBrIGVsaWh3ICAgIG5cOiluICwxKGVnbmFyIG5pIGkgcm9mblwwID0ga25cXWlbYSB0YSBzZG5lIG9zbGEgdHJhdHMgcydBIGZvIGhjdW0gd29oIDpdaVtrY2FiICMgICAgICAgICAgICAgICBuICogXTBbID0ga2NhYm5cblwpKV0yICsgbSArIG46MiArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gYm5cKV0xICsgblthdGFkKHRuaSA9IG1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInR0YXJQk4Dic2lycm9Nk4DiaHR1bksiOiJ0InssfV0xODQwLjAsMzcwMC4wLDM0MDAuMFs6InlwIixdOTA1MSw5NTEsNDJbOiJzcGV0cyIsIi5zZWlydG5lIG4gc2VpcG9jIGVjaWxzIGhjYUUgLnNwZXRzIG4gb3QgcHUgc2VrYXQgZW5vIGduaXJhcG1vYyBkbmEgLHNlY2FscCAxICsgbiCSiOIgbSBlcmEgZXJlaFQgLkIgZG5hIEEgZm8gc2h0Z25lbCBlaHQgZXJhIG0gZG5hIG4iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSC3wiBuKE8iOiJlbWl0IiwiblwpMCBlc2xlICkpMSArIG4gLSBtKGVnbmFyIG5pIGkgcm9mIGEgPT0gXW4gKyBpOmlbYih5bmEgZmkgMSh0bmlycG5cblwpKV0yICsgbSArIG46MiArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gYm5cKV0xICsgblthdGFkKHRuaSA9IG1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIHlyZXZlIHRhIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},302:{x:"Count occurrences of A as a contiguous block in B, including overlaps.",in:"Two integer arrays A, B, each with its own length.",out:"Print the count.",lim:"1 ≤ n, m ≤ 1000, with −10⁶ ≤ v ≤ 10⁶ for each entry v.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
m = int(data[n + 1])
b = list(map(int, data[n + 2:n + m + 2]))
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
-1 -1 -2 -1 -2`,"2","neg"],["Everything on one line","2 1 1 3 1 1 1","2","layout"],["One value on each line",`2
1
1
3
1
1
1`,"2","layout"],["Text where a number should be",`2
1 1
3
1 1 x`,0,"bad"],["Almost a number",`2
1 1
3.5
1 1 1`,0,"bad"]],big:{tpl:`{h}
⟦i,{h},1,1,1⟧
{n}
⟦i,{n},1,1,1⟧`,n:1e3},s:"fV0wMDAxLDAwMSwwMVs6Im4iLDA6ImZlciIsXX1dNjkyLjAsNjkyMC4wLDY0MDAuMFs6InlwIixdMDEwMDEsMDEwMSwwMTFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggZWxiYXQgZWhUIC5sbGEgbmkgc2VtaXQgbSArIG4gbGxhZiB5bG5vIG5hYyB0aSBvcyAsZGFlciB5cnRuZSBoY2FlIHJvZiAxIHRzb20gdGEgeWIgc3dvcmcgayAuQiBuaSBrY2FiIHNlb2cgcmV2ZW4gdGkgb3MgLHNlaGN0YW0gbGxpdHMgdGFodCBBIGZvIHRyYXRzIHJldHJvaHMgYSBvdCBrY2FiIHNsbGFmIHRpIGhjdGFtc2ltIGEgcmV0ZkEiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5ccGFscmV2byB5YW0gc2VoY3RhbSA6bm8gb2cgIyAgICAgIF0xIC0ga1trY2FiID0gayAgICAgICAgblwxID0rIHRudW9jICAgICAgICBuXDpuID09IGsgZmkgICAgblwxID0rIGsgICAgICAgIG5cOl1rW2EgPT0gdiBmaSAgICBuXF0xIC0ga1trY2FiID0gayAgICAgICAgblw6XWtbYSA9ISB2IGRuYSAwID4gayBlbGlodyAgICBuXDpiIG5pIHYgcm9mblxyYWYgb3MgaGN0YW0gQSBmbyBzZWlydG5lIHluYW0gd29oICMgICAgICAgICAgICAgICAgICAgICAgICAwID0ga25cMCA9IHRudW9jblxuXGsgPSBdaVtrY2FiICAgIG5cMSA9KyBrICAgICAgICBuXDpda1thID09IF1pW2EgZmkgICAgblxdMSAtIGtba2NhYiA9IGsgICAgICAgIG5cOl1rW2EgPSEgXWlbYSBkbmEgMCA+IGsgZWxpaHcgICAgblw6KW4gLDEoZWduYXIgbmkgaSByb2ZuXDAgPSBrblxdaVthIHRhIHNkbmUgb3NsYSB0cmF0cyBzJ0EgZm8gaGN1bSB3b2ggOl1pW2tjYWIgIyAgICAgICAgICAgICAgIG4gKiBdMFsgPSBrY2FiblxuXCkpXTIgKyBtICsgbjoyICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBiblwpXTEgKyBuW2F0YWQodG5pID0gbW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHRhclCTgOJzaXJyb02TgOJodHVuSyI6InQieyx9XTgzNC4wLDc3MTAuMCwyMzAwLjBbOiJ5cCIsXTIxMDMsMjEzLDI0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHNlaXBvYyBlY2lscyBoY2FFIC5zcGV0cyBuIG90IHB1IHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgMSArIG4gkojiIG0gZXJhIGVyZWhUIC5CIGRuYSBBIGZvIHNodGduZWwgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW0gt8IgbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDphID09IF1uICsgaTppW2IgZmkgICAgblxCIG5haHQgcmVnbm9sIHNpIEEgZmkgeXJ0IG90IGduaWh0b24gIyAgIDopMSArIG4gLSBtKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cKSldMiArIG0gKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IGJuXCldMSArIG5bYXRhZCh0bmkgPSBtblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCB5cmV2ZSB0YSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},303:{x:"Find the longest all-positive subarray.",in:"One integer array A.",out:"Print l and r. Use the smallest l, then the smallest r for ties. Print `NONE` if no such subarray exists.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
1 2 0 3 4 0 5`,"1 2","one"],["Everything on one line","3 2 0 3","1 1","layout"],["One value on each line",`3
2
0
3`,"1 1","layout"],["Text where a number should be",`3
2 0 two`,0,"bad"],["Almost a number",`3
2 1O 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,296⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMjIuMCwxMjIwLjAsNzMwMC4wWzoieXAiLF05MTA2LDMxNiwxN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldIlxFTk9OIlxbIGVzbGUgMCA+IHRzZWIgZmkgKXRzZWIgKyB0cmF0cyAsMSArIHRyYXRzKCoodG5pcnBuXDEgKyBudXIgLSBpICxudXIgPSB0cmF0cyAsdHNlYiAgICAgICAgblxzeWF0cyBudXIgdHNvbXRmZWwgZWh0IDpyZWdub2wgeWx0Y2lydHMgIyAgICAgICAgICAgOnRzZWIgPiBudXIgZmkgICAgblwwIGVzbGUgMCA+IF1pW2EgZmkgMSArIG51ciA9IG51ciAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMCA9IG51cm5cMCA9IHRyYXRzblxzdHJhdHMgdGkgZXJlaHcgZG5hICxudXIgdHNlZ25vbCBlaHQgZm8gaHRnbmVsICMgICAgICAgICAgICAgICAgICAgICAwID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgbnVyIHRzZWdub2wgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},304:{x:"Find a subarray with sum M.",in:"One integer array A. Next line gives integer M.",out:"Print l and r. Use the smallest l, then the smallest r for ties. Print `NONE` if no such subarray exists.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁹ ≤ M ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
M = int(data[n + 1])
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
1000000000`,"NONE","max"],["Everything on one line","3 2 -1 3 1","1 2","layout"],["One value on each line",`3
2
-1
3
1`,"1 2","layout"],["Text where a number should be",`3
2 -1 3
hello`,0,"bad"],["Almost a number",`3
2 --4 3
1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,297⟧
1`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDE6ImZlciIsXX1dMzA0LjAsMjA0MC4wLDI1MDAuMFs6InlwIixdMTEwOSwxMTksMTAxWzoic3BldHMiLCIuc3JlYm11biBuIGRsb2ggaHRvQiAuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCBwdS1rb29sIGEgZXJlaHcgLHlyYW5vaXRjaWQgYSBodGl3IGVubyBkbmEgc211cyB4aWZlcnAgZWh0IHJvZiBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpcmV3c25hKih0bmlycG5cXU0gKyBdMSAtIGxbeGlmZXJwW3RzZXJhZW4gLGwgPSByZXdzbmEgICAgICAgIG5cOnRzZXJhZW4gbmkgTSArIF0xIC0gbFt4aWZlcnAgZmkgICAgblxsID0gXV1sW3hpZmVycFt0c2VyYWVuICAgIG5cdHNhbCBzZW1vYyBsIHRzZWxsYW1zIGVodCB0YWh0IG9zICx0aGdpciBlaHQgbW9yZiAjICAgIDopMS0gLDAgLG4oZWduYXIgbmkgbCByb2ZuXHRpIGh0aXcgbmVlcyByIHRzZWxsYW1zIGVodCA+LSBtdXMgeGlmZXJwICMgICAgICAgICAgICAgICAgIH17ID0gdHNlcmFlbm5cXSJcRU5PTiJcWyA9IHJld3NuYW5cLl0xIC0gbFt4aWZlcnAgLSBdclt4aWZlcnAgbXVzIGVodCBzYWggci4ubCB5YXJyYWJ1cyBBICNuXG5cKXYgKyBdMS1beGlmZXJwKGRuZXBwYS54aWZlcnAgICAgblw6YSBuaSB2IHJvZm5cc2VpcnRuZSBpIHRzcmlmIGVodCBmbyBtdXMgZWh0ID0gXWlbeGlmZXJwICMgICAgICAgICAgICAgICAgIF0wWyA9IHhpZmVycG5cblwpXTEgKyBuW2F0YWQodG5pID0gTW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicHUgbXVzIHhpZmVycCBnbmlzc2ltIGVodCBrb29MIjoidCJ7LH1dNC4wNiwzMTQuMCw4ODAwLjBbOiJ5cCIsXTk1MjM4MzMsNDg1NDMsOTI0Wzoic3BldHMiLCIuZXJvZmViIGVubyBlaHQgbW9yZiBzdHJhdHMgbXVzIGhjYUUgLjAwNTEgPSBuIHJvZiBub2lsbGltIDEuMSA6c25vaXRpZGRhIDIvKTEgKyBuKG4gdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyoodG5pcnBuXG5cblxdIlxFTk9OIlxbIG5ydXRlciAgICBuXDEgKyByICwxICsgbCBucnV0ZXIgICAgICAgICAgICAgICAgblw6TSA9PSBsYXRvdCBmaSAgICAgICAgICAgIG5cXXJbYSA9KyBsYXRvdCAgICAgICAgICAgIG5cOiluICxsKGVnbmFyIG5pIHIgcm9mICAgICAgICBuXDAgPSBsYXRvdCAgICAgICAgblw6KW4oZWduYXIgbmkgbCByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cKV0xICsgblthdGFkKHRuaSA9IE1uXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRuZSBkbmEgdHJhdHMgeXJldmUgeXJUIjoidCJ7WzoidHNpbCJ7"},305:{x:"Find an all-positive subarray of maximum sum.",in:"One integer array A.",out:"Print l and r. Use the smallest l, then the smallest r for ties. Print `NONE` if no such subarray exists.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
2 3 -1 4 1`,"1 2","one"],["Everything on one line","4 1 2 -1 5","4 4","layout"],["One value on each line",`4
1
2
-1
5`,"4 4","layout"],["Text where a number should be",`4
1 2 -1 ?`,0,"bad"],["Almost a number",`4
1 5a -1 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,298⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dMTMyLjAsNTQyMC4wLDI0MDAuMFs6InlwIixdNzg4Nyw2MjgsMjAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAucmV0dGFtIHNudXIgZWxvaHcgeWxubyBvcyAscmVncmFsIG11cyBzdGkgc2VrYW0gc3lhd2xhIHJlZ25vbCBzcmVibXVuIGV2aXRpc29wIGZvIG51ciBhIGduaWthTSAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxzZWlydG5lIG4gZWh0IHJldm8gc3NhcCBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXJld3NuYSoodG5pcnBuXDAgPSBsYXRvdCAgICAgICAgblw6ZXNsZSAgICBuXDEgKyBpICwxICsgdHJhdHMgPSByZXdzbmEgICAgICAgICAgICBuXGxhdG90ID0gdHNlYiAgICAgICAgICAgIG5cc3lhdHMgbnVyIHRzb210ZmVsIGVodCA6cmVncmFsIHlsdGNpcnRzICMgICAgIDp0c2ViID4gbGF0b3QgZmkgICAgICAgIG5cXWlbYSA9KyBsYXRvdCAgICAgICAgblxpID0gdHJhdHMgICAgICAgICAgICBuXDowID09IGxhdG90IGZpICAgICAgICBuXDowID4gXWlbYSBmaSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cZXJlaCBzZG5lIHRhaHQgbnVyIGV2aXRpc29wIGVodCBmbyBtdXMgIyAgICAgICAgICAgICAgICAgICAgMCA9IGxhdG90blxdIlxFTk9OIlxbID0gcmV3c25hblwwID0gdHNlYm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgbnVyIHRzZWIgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},306:{x:"Find a nonempty subarray of maximum sum.",in:"One integer array A.",out:"Print l and r. Use the smallest l, then the smallest r for ties.",lim:"1 ≤ n ≤ 1500, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
4 -1 2 -7 5`,"1 3","neg"],["Everything on one line","4 2 -1 3 -5","1 3","layout"],["One value on each line",`4
2
-1
3
-5`,"1 3","layout"],["Text where a number should be",`4
2 -1 3 five`,0,"bad"],["Almost a number",`4
2 2.0 3 -5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,299⟧`,n:1500},s:"fV0wMDUxLDA1MSw1MVs6Im4iLDA6ImZlciIsXX1dNDQyLjAsNzYyMC4wLDU0MDAuMFs6InlwIixdNTY2Nyw1MTgsMzAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx5YXJyYSBlaHQgc2VkaXNlQiAuc3BldHMgMi8pMSArIG4obiBla2F0IGRsdW93IHlhcnJhYnVzIHlyZXZlIGduaXlyVCAudGkgZXJvZmViIHRzdWogc2RuZSB0YWh0IGVubyB0c2ViIGVodCBtb3JmIHNlbW9jIHlydG5lIG5hIHRhIHNkbmUgdGFodCBtdXMgdHNlYiBlaHQgOnNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClyZXdzbmEqKHRuaXJwblwxICsgaSAsMSArIHRyYXRzID0gcmV3c25hICAgICAgICBuXGxhdG90ID0gdHNlYiAgICAgICAgblw6dHNlYiA+IGxhdG90IHJvIGVub04gc2kgdHNlYiBmaSAgICBuXGkgdGEgc2RuZSB0YWh0IG11cyB0c2ViIGVodCAjICAgICAgICAgICAgXWlbYSA9KyBsYXRvdCAgICBuXGkgLDAgPSB0cmF0cyAsbGF0b3QgICAgICAgIG5cZXNyb3cgdGkgc2VrYW0geWxubyBdaVthIGVyb2ZlYiBtdXMgZXZpdGFnZW4gYSAjICAgICAgICAgICAgOjAgPCBsYXRvdCBmaSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMCA9IHRyYXRzblwwID0gbGF0b3RuXGVub04gPSB0c2ViblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm1odGlyb2dsYSBzJ2VuYWRhSyI6InQie1s6InRzaWwiew=="},307:{x:"List odd entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","5 9 8 7 6 4","9 7","layout"],["One value on each line",`5
9
8
7
6
4`,"9 7","layout"],["Text where a number should be",`5
9 8 7 6 abc`,0,"bad"],["Almost a number",`5
9 8 12x 6 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,300⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTguMyw4NzIuMCw0NzIwLjBbOiJ5cCIsXTYwMDA0LDYwMDQsNjA0Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0wID0hIDIgJSB2IGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},308:{x:"Create a new array containing only the negative entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["A single zero",`1
0`,"EMPTY"],["No entry is zero or positive",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 0 -2 5 1","-2","layout"],["One value on each line",`5
5
0
-2
5
1`,"-2","layout"],["Text where a number should be",`5
5 0 -2 5 x`,0,"bad"],["Almost a number",`5
5 0 3.5 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,301⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTUuMyw0Mi4wLDQ1MjAuMFs6InlwIixdNjAwMDQsNjAwNCw2MDRbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXTAgPCB2IGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY25vIHlhcnJhIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},309:{x:"For every position, report the sum of its existing immediate neighbors.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"0","one"],["Everything on one line","4 1 -5 2 0","-5 3 -5 2","layout"],["One value on each line",`4
1
-5
2
0`,"-5 3 -5 2","layout"],["Text where a number should be",`4
1 -5 2 two`,0,"bad"],["Almost a number",`4
1 1O 2 0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,302⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMTkuNCw4MzMuMCwxMzMwLjBbOiJ5cCIsXTcwMDA1LDcwMDUsNzA1Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLHNlaXJ0bmUgbiBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblwpc211cyoodG5pcnBuXCl0aGdpciArIHRmZWwoZG5lcHBhLnNtdXMgICAgblwwIGVzbGUgMSAtIG4gPCBpIGZpIF0xICsgaVthID0gdGhnaXIgICAgblwwIGVzbGUgMCA+IGkgZmkgXTEgLSBpW2EgPSB0ZmVsICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxdWyA9IHNtdXNuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiMCBzYSBzdG51b2MgcnVvYmhnaWVuIGduaXNzaW0gQSI6InQie1s6InRzaWwiew=="},310:{x:"Create a new array containing only the prime entries.",in:"One integer array A.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
-1000000`,"EMPTY","one"],["Everything on one line","6 4 3 2 3 11 9","3 2 3 11","layout"],["One value on each line",`6
4
3
2
3
11
9`,"3 2 3 11","layout"],["Text where a number should be",`6
4 3 2 3 11 hello`,0,"bad"],["Almost a number",`6
4 3 --4 3 11 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,303⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMy4wNCw4LjAyLDMuOTFbOiJ5cCIsXTQ3MTIwMyw0NzEyMyw0NzE1Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cXSl2KGVtaXJwX3NpIGZpIGEgbmkgdiByb2YgdlsgPSBkbnVvZm5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLClhKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTgxMiw2LjcxLDg0LjFbOiJ5cCIsXTIyODU2MTcsMzgxOTY2LDE3Mjk2Wzoic3BldHMiLCIuc2VpcnRuZSBuIHRzb20gdGEgc2Rsb2ggc2RsaXViIHRpIHRzaWwgZWhUIC62geIwMSA9IFYgcm9mIDAwMCwxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVaaiOJuKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXF0pdihlbWlycF9zaSBmaSBhIG5pIHYgcm9mIHZbID0gZG51b2ZuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="}};
