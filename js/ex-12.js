EX_BODY[12]={778:{x:"Define a generic list type and store integer values.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0","EMPTY"],["The head is also the last node",`1
5`,"5"],["Several nodes",`3
2 -1 2`,"2 -1 2"],["One positive entry",`1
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
-1000000`,"-1000000","one"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["Text where a number should be",`3
2 -1 two`,0,"bad"],["Almost a number",`3
2 1O 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,692⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOS4wMSw5MzcuMCw5MzgwLjBbOiJ5cCIsXTcxMDA2Miw3MTA2Miw3MTYyWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKXNyZWJtdW4odHNpbCgqKHRuaXJwblwpdihkbmVwcGEuc3JlYm11biAgICBuXDphIG5pIHYgcm9mblwpKHRzaUxkZWtuaUwgPSBzcmVibXVublxuXG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgICAgIG5cZXVsYXYuZWRvbiBkbGVpeSAgICAgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgICAgIG5cZGFlaC5mbGVzID0gZWRvbiAgICAgICAgblxzZXVsYXYgZWh0IGhndW9yaHQga2xhdyApLi4uKih0bmlycCBybyApKHRzaWwgLHBvb2wgcm9mIGEgc3RlbCAjICAgICAgOilmbGVzKF9fcmV0aV9fIGZlZCAgICBuXG5cZWRvbiA9IGxpYXQuZmxlcyAgICAgICAgblxlZG9uID0gdHhlbi5saWF0LmZsZXMgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoLmZsZXMgICAgICAgICAgICBuXDplbm9OIHNpIGRhZWguZmxlcyBmaSAgICAgICAgblwpZXVsYXYoZWRvTiA9IGVkb24gICAgICAgIG5cOilldWxhdiAsZmxlcyhkbmVwcGEgZmVkICAgIG5cblxlbm9OID0gbGlhdC5mbGVzICAgICAgICBuXGVub04gPSBkYWVoLmZsZXMgICAgICAgIG5cOilmbGVzKF9fdGluaV9fIGZlZCAgICBuXGVweXQgeW5hIGZvIHNldWxhdiByb2Ygc2tyb3cgIyAgICAgICAgICAgIDp0c2lMZGVrbmlMIHNzYWxjblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgZWxvaHcgZWh0IHJvZiBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},779:{x:"Build a singly linked list of fractions.",in:"Line 1 gives n. Each of the next n lines has one value. Integers p, q representing p/q.",out:"Print each node on its own line in input order, or `EMPTY`. Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"The count n is between 0 and 10⁴ inclusive. −10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
`,t:[["The list initially contains no nodes","0","EMPTY"],["The fraction has a zero numerator",`1
0 3`,"0 1"],["A denominator is negative",`2
2 -4
3 5`,`-1 2
3 5`],["One pair",`1
1 2`,"1 2"],["Negative first",`1
-1 3`,"-1 3"],["Proportional pairs",`2
1 2
2 4`,`1 2
1 2`],["Zero then negative",`2
0 1
-2 3`,`0 1
-2 3`],["Shared first field",`3
1 3
1 2
1 1`,`1 3
1 2
1 1`],["Decreasing second field",`3
1 1
1 2
1 3`,`1 1
1 2
1 3`],["Different denominators",`3
1 2
2 3
1 3`,`1 2
2 3
1 3`],["Three leading zeros",`3
0 1
0 2
0 3`,`0 1
0 1
0 1`],["Negative second field",`3
1 -2
2 3
3 5`,`-1 2
2 3
3 5`],["Four entries",`4
2 4
3 5
5 8
6 9`,`1 2
3 5
5 8
2 3`],["Negative numerators and denominators",`3
-6 -8
6 -8
-6 8`,`3 4
-3 4
-3 4`,"neg"],["Largest and smallest values",`2
1000000 -1000000
-1000000 999999`,`-1 1
-1000000 999999`,"max"],["A single zero",`1
0 -1000000`,"0 1","one"],["Everything on one line","2 2 -4 3 5",`-1 2
3 5`,"layout"],["One value on each line",`2
2
-4
3
5`,`-1 2
3 5`,"layout"],["Text where a number should be",`2
2 -4
3 hello`,0,"bad"],["Almost a number",`2
2 --4
3 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{2n},1,1000000,779,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMS4yMSwxNDguMCw0NTgwLjBbOiJ5cCIsXTYxMDA0MSw2MTA0MSw2MTQxWzoic3BldHMiLCIuZWNubyBzZWRvbiBuIGVodCBmbyBoY2FlIHRpc2l2IHNrbmlsIGVodCBnbml3b2xsb2YgZG5hIHRzaWwgZWh0IGduaWRsaXVCIC5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgaGNhZSBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgLnJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVYgZ29sIG4oTyI6ImVtaXQiLCJuXHR4ZW4uZWRvbiA9IGVkb24gICAgblwpZXVsYXYuZWRvbioodG5pcnAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cZGFlaCA9IGVkb25uXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblwpXXNyaWFwIG5pIHEgLHAgcm9mIClxICxwKGVjdWRlclsoZGxpdWIgPSBkYWVoblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblxdKW4oZWduYXIgbmkgaSByb2YgKSldMiArIGkgKiAyW2F0YWQodG5pICwpXTEgKyBpICogMlthdGFkKHRuaShbID0gc3JpYXBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiB5cmV2ZSBuaSBlbHB1dCBBIjoidCJ7WzoidHNpbCJ7"},780:{x:"Build a singly linked list of complex numbers.",in:"Line 1 gives n. Each of the next n lines has one value. Decimals a, b for a + bi.",out:"Print each node on its own line in input order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]
`,real:1e-6,t:[["The list initially contains no nodes","0","EMPTY"],["Imaginary",`1
0 1`,"0 1"],["Mixed parts",`2
0 0
1 -2.5`,`0 0
1 -2.5`],["One pair",`1
1 2`,"1 2"],["Negative first",`1
-1 3`,"-1 3"],["Proportional pairs",`2
1 2
2 4`,`1 2
2 4`],["Zero then negative",`2
0 1
-2 3`,`0 1
-2 3`],["Shared first field",`3
1 3
1 2
1 1`,`1 3
1 2
1 1`],["Decreasing second field",`3
1 1
1 2
1 3`,`1 1
1 2
1 3`],["Three pairs",`3
1 2
2 3
1 3`,`1 2
2 3
1 3`],["Three leading zeros",`3
0 1
0 2
0 3`,`0 1
0 2
0 3`],["Negative second field",`3
1 -2
2 3
3 5`,`1 -2
2 3
3 5`],["Four entries",`4
2 4
3 5
5 8
6 9`,`2 4
3 5
5 8
6 9`],["Negative values",`2
-1.5 -2
-0.25 -1000`,`-1.5 -2
-0.25 -1000`,"neg"],["Largest and smallest values",`2
1000 -1000
-1000 1000`,`1000 -1000
-1000 1000`,"max"],["Values very close to zero",`2
0.01 -0.01
0 0.01`,`0.01 -0.01
0 0.01`,"min"],["Everything on one line","2 0 0 1 -2.5",`0 0
1 -2.5`,"layout"],["One value on each line",`2
0
0
1
-2.5`,`0 0
1 -2.5`,"layout"],["Text where a number should be",`2
0 0
1 ?`,0,"bad"],["Almost a number",`2
0 3.5a
1 -2.5`,0,"bad"]],big:{tpl:`{n}
⟦d,{2n},-1000,1000,780,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNS40MSwzMi4xLDExLjBbOiJ5cCIsXTQxMDAwMSw0MTAwMSw0MTAxWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXHR4ZW4uZWRvbiA9IGVkb24gICAgblwpZXVsYXYuZWRvbioodG5pcnAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cZGFlaCA9IGVkb25uXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblx0cmFwIHlyYW5pZ2FtaSBlaHQgZG5hIGxhZXIgZWh0IDpyaWFwIGEgc2kgZXVsYXYgaGNhZSAjICAgICAgICAgIClzcmlhcChkbGl1YiA9IGRhZWhuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXF0pbihlZ25hciBuaSBpIHJvZiApKV0yICsgaSAqIDJbYXRhZCh0YW9sZiAsKV0xICsgaSAqIDJbYXRhZCh0YW9sZihbID0gc3JpYXBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIHlyZXZlIG5pIHJpYXAgQSI6InQie1s6InRzaWwiew=="},781:{x:"Create a fresh empty list. Apply the given number of front insertions in order.",in:"An integer array, possibly empty.",out:"Print the initial size on line 1, then the final list or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0",`0
EMPTY`],["The head is also the last node",`1
5`,`0
5`],["Several nodes",`3
2 -1 2`,`0
2 -1 2`],["One positive entry",`1
1`,`0
1`],["One negative entry",`1
-1`,`0
-1`],["Two zero values",`2
0 0`,`0
0 0`],["Negative, zero and positive entries",`3
1 -1 0`,`0
0 -1 1`],["All entries are negative and even",`3
-4 -2 -6`,`0
-6 -2 -4`],["All entries are copies of the same odd number",`3
5 5 5`,`0
5 5 5`],["Increasing from zero",`4
0 1 2 3`,`0
3 2 1 0`],["Decreasing",`4
9 8 7 6`,`0
6 7 8 9`],["A value repeats after a gap",`5
2 -3 2 0 5`,`0
5 0 2 -3 2`],["Both value limits occur",`2
-1000000 1000000`,`0
1000000 -1000000`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`0
28 6 4 2 1`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`0
-3 -1 -12 -3 -7`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`0
-5 2 -2 0 -5 5`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`0
1000000 1000000 1000000 1000000`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`0
-1000000 -1000000 -1000000`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`0
1000000 -1000000 1000000 -1000000 1000000`,"max"],["A single value",`1
-1000000`,`0
-1000000`,"one"],["Everything on one line","3 2 -1 2",`0
2 -1 2`,"layout"],["One value on each line",`3
2
-1
2`,`0
2 -1 2`,"layout"],["Text where a number should be",`3
2 -1 five`,0,"bad"],["Almost a number",`3
2 2.0 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,695⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOC4yMSwxNDcuMCw0NzAuMFs6InlwIixdNTEwMDAyLDUxMDAyLDUxMDJbOiJzcGV0cyIsIi5zZWRvbiBuIHNkbG9oIHRzaWwgZWhUIC5yZWRybyBldGlzb3BwbyBlaHQgbmkgdHVvIGVtb2Mgc2V1bGF2IGVoVCAuc2kgdHNpbCBlaHQgZ25vbCByZXZld29oICxzcGV0cyBmbyByZWJtdW4gZGV4aWYgYSBzZWthdCB0bm9yZiBlaHQgdGEgbm9pdHJlc25pIGhjYUUiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRhZWgod29oc25cMSA9KyBlemlzICAgIG5cZWRvbiA9IGRhZWggICAgblx3b24gZG5vY2VzIHNlbW9jIGVkb24gdHNyaWYgZGxvIGVodCAjICAgICAgICAgZGFlaCA9IHR4ZW4uZWRvbiAgICBuXCl2KGVkb04gPSBlZG9uICAgIG5cOmEgbmkgdiByb2ZuXCllemlzKHRuaXJwblwwID0gZXppc25cc2Vkb24gb24gc2FoIHRzaWwgaHNlcmYgYSAjICAgICAgICAgICAgICAgICAgZW5vTiA9IGRhZWhuXG5cblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3ICAgIG5cXVsgPSBzZXVsYXYgICAgblxzZXVsYXYgZWh0IHRuaXJwIGRuYSBza25pbCBlaHQgd29sbG9mICMgICAgICAgICAgICAgIDopZWRvbih3b2hzIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c3JpZiBlZG9uIHdlbiB5cmV2ZSB0dVAiOiJ0IntbOiJ0c2lsIns="},782:{x:"Create a single generic node with no successor.",in:"A text value on one line.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"1 to 50 printable characters.",rd:`import sys

text = sys.stdin.read()
`,txt:1,t:[["Single letter","X",`X
NULL`],["Digit text","0",`0
NULL`],["Two words","Red fox",`Red fox
NULL`],["One letter","A",`A
NULL`],["Two letters","AB",`AB
NULL`],["The input contains one digit","1",`1
NULL`],["Punctuation","Hello!",`Hello!
NULL`],["Space","x y",`x y
NULL`],["Several spaces","a b c",`a b c
NULL`],["Longest text","ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ",`ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ
NULL`],["Initial zeros belong to the input text","007",`007
NULL`],["Digits that are text","-12.50",`-12.50
NULL`,"other"],["Only punctuation","; , . ! ?",`; , . ! ?
NULL`,"other"],["The longest text, with spaces","Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Zz",`Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Zz
NULL`,"max"],["Extra blank lines",`
Red fox

`,`Red fox
NULL`,"layout"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTQwMC4wWzoieXAiLF05Wzoic3BldHMiLCIudGkgb3QgZWNuZXJlZmVyIGEgc3BlZWsgZWRvbiBlaFQgLnNyZXRjYXJhaGMgMDUgdHNvbSB0YSAsdHhldCBlaHQgZm8gaHRnbmVsIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24odG5pcnBuXCkpIlxuXFwiXChwaXJ0cy50eGV0KGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="},783:{x:"Create a single fraction node with no successor.",in:"Integers p, q representing p/q.",out:"Print its stored fields in reduced form. Print the reduced numerator and positive denominator, using 0 1 for zero. On the next line print `NULL`.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["The fraction has a zero numerator","0 5",`0 1
NULL`],["Reducible","-6 8",`-3 4
NULL`],["Negative divisor","3 -4",`-3 4
NULL`],["Both fields equal one","1 1",`1 1
NULL`],["Negative integer","-1 1",`-1 1
NULL`],["Zero with a negative denominator","0 -1",`0 1
NULL`],["Small positive","1 1000000",`1 1000000
NULL`],["Top numerator bound","1000000 1",`1000000 1
NULL`],["Both fields are negative","-2 -4",`1 2
NULL`],["Reducible with negative denominator","12 -18",`-2 3
NULL`],["Proper fraction","2 3",`2 3
NULL`],["Equal parts","8 8",`1 1
NULL`],["Zero reducible","0 10",`0 1
NULL`],["Both fields at their lower limit","-1000000 -1000000",`1 1
NULL`,"min"],["Negative values","-7 -3",`7 3
NULL`,"neg"],["Largest allowed values","1000000 1000000",`1 1
NULL`,"max"],["Largest and smallest values in turn","1000000 -1000000",`-1 1
NULL`,"max"],["Smallest and largest values in turn","-1000000 1000000",`-1 1
NULL`,"neg"],["One value on each line",`0
5`,`0 1
NULL`,"layout"],["Extra spaces and blank lines",`
0   5
`,`0 1
NULL`,"layout"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 3.5",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dOTAwLjBbOiJ5cCIsXTYxWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgLnJlYm11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKih0bmlycG5cKSlxICxwKGVjdWRlcihlZG9OID0gZWRvbm5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},L01:{x:"Insert x at the front of the list.",in:"An integer array, possibly empty. The last line gives integer x.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
`,t:[["Empty list",`0
7`,"7"],["The same value occurs more than once",`1
5
5`,"5 5"],["Positive and negative values occur together",`2
2 -3
0`,"0 2 -3"],["1 original nodes",`1
0
2`,"2 0"],["2 original nodes",`2
0 1
1`,"1 0 1"],["3 original nodes",`3
2 1 0
0`,"0 2 1 0"],["4 original nodes",`4
0 1 2 3
-1`,"-1 0 1 2 3"],["5 original nodes",`5
4 3 2 1 0
-2`,"-2 4 3 2 1 0"],["6 original nodes",`6
0 1 2 3 4 5
-3`,"-3 0 1 2 3 4 5"],["7 original nodes",`7
6 5 4 3 2 1 0
-4`,"-4 6 5 4 3 2 1 0"],["8 original nodes",`8
0 1 2 3 4 5 6 7
-5`,"-5 0 1 2 3 4 5 6 7"],["Every value is negative",`5
-7 -3 -12 -1 -3
-3`,"-3 -7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
-3`,"-3 5 -5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000`,"1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-1000000`,"-1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000`,"1000000 1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000
-1000000`,"-1000000 -1000000","one"],["Everything on one line","2 2 -3 0","0 2 -3","layout"],["One value on each line",`2
2
-3
0`,"0 2 -3","layout"],["Text where a number should be",`2
2 -3
two`,0,"bad"],["Almost a number",`2
2 1O
0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,698⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzcuNywzMDYuMCw3MDYwLjBbOiJ5cCIsXTQyMDAwMiw0MjAwMiw0MjAyWzoic3BldHMiLCIuc2Vkb24gMSArIG4gc2Rsb2ggdHNpbCBlaFQgLmVjbm8gZWRvbiBoY2FlIHRpc2l2IHRpIGduaXRuaXJwIGRuYSB0c2lsIGVodCBnbmlkbGl1QiAuc3BldHMgZm8gcmVibXVuIGRleGlmIGEgc2VrYXQgZmxlc3RpIG5vaXRyZXNuaSBlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRhZWgod29oc25cZWRvbiA9IGRhZWhuXHdvbiBkbm9jZXMgc2Vtb2MgZWRvbiB0c3JpZiBkbG8gZWh0ICMgICAgICAgICAgICAgZGFlaCA9IHR4ZW4uZWRvbm5cKXgoZWRvTiA9IGVkb25uXClhKGRsaXViID0gZGFlaG5cblxuXCkpXSJcWVRQTUUiXFsgcm8gc2V1bGF2KCoodG5pcnAgICAgblx0eGVuLmVkb24gPSBlZG9uICAgICAgICBuXClldWxhdi5lZG9uKGRuZXBwYS5zZXVsYXYgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgblxdWyA9IHNldWxhdiAgICBuXHNldWxhdiBlaHQgdG5pcnAgZG5hIHNrbmlsIGVodCB3b2xsb2YgIyAgICAgICAgICAgICAgOillZG9uKHdvaHMgZmVkblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpXTEgKyBuW2F0YWQodG5pID0geG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZGFlaCBkbG8gZWh0IG90IGVkb24gd2VuIGVodCBrbmlMIjoidCJ7WzoidHNpbCJ7"},784:{x:"Traverse the nodes from head to tail.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0","EMPTY"],["The head is also the last node",`1
5`,"5"],["Several nodes",`3
2 -1 2`,"2 -1 2"],["One positive entry",`1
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
-1000000`,"-1000000","one"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["Text where a number should be",`3
2 -1 hello`,0,"bad"],["Almost a number",`3
2 --4 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,699⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjcuOCw5OTYuMCw3MC4wWzoieXAiLF00MTAwMDIsNDEwMDIsNDEwMls6InNwZXRzIiwiLnNlZG9uIG4gc2Rsb2ggdHNpbCBlaFQgLmVjbm8gZWRvbiBoY2FlIHN0aXNpdiBza25pbCBlaHQgZ25pd29sbG9GIC5ud29uayBzeWF3bGEgc2kgZWRvbiB0c2FsIGVodCBlc3VhY2ViICxldWxhdiBoY2FlIHJvZiBwZXRzIGVubyBzZWthdCB0c2lsIGVodCBnbmlkbGl1QiI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwblx0eGVuLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICBuXGVubyB0eGVuIG9uIHNhaCBlZG9uIHRzYWwgZWh0ICMgICAgICA6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cKWEoZGxpdWIgPSBlZG9ublxdWyA9IHNldWxhdm5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2tuaWwgZWh0IHdvbGxvRiI6InQie1s6InRzaWwiew=="},785:{x:"Print a singly linked list of fractions.",in:"Line 1 gives n. Each of the next n lines has one value. Integers p, q representing p/q.",out:"Print each node on its own line in input order, or `EMPTY`. Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"The count n is between 0 and 10⁴ inclusive. −10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
`,t:[["The list initially contains no nodes","0","EMPTY"],["One fraction",`1
1 2`,"1 2"],["Signs and reduction",`2
2 4
1 -2`,`1 2
-1 2`],["Negative first",`1
-1 3`,"-1 3"],["Proportional pairs",`2
1 2
2 4`,`1 2
1 2`],["Zero then negative",`2
0 1
-2 3`,`0 1
-2 3`],["Shared first field",`3
1 3
1 2
1 1`,`1 3
1 2
1 1`],["Decreasing second field",`3
1 1
1 2
1 3`,`1 1
1 2
1 3`],["Different denominators",`3
1 2
2 3
1 3`,`1 2
2 3
1 3`],["Three leading zeros",`3
0 1
0 2
0 3`,`0 1
0 1
0 1`],["Negative second field",`3
1 -2
2 3
3 5`,`-1 2
2 3
3 5`],["Four entries",`4
2 4
3 5
5 8
6 9`,`1 2
3 5
5 8
2 3`],["Negative numerators and denominators",`3
-6 -8
6 -8
-6 8`,`3 4
-3 4
-3 4`,"neg"],["Largest and smallest values",`2
1000000 -1000000
-1000000 999999`,`-1 1
-1000000 999999`,"max"],["A single zero",`1
0 -1000000`,"0 1","one"],["Everything on one line","2 2 4 1 -2",`1 2
-1 2`,"layout"],["One value on each line",`2
2
4
1
-2`,`1 2
-1 2`,"layout"],["Text where a number should be",`2
2 4
1 ?`,0,"bad"],["Almost a number",`2
2 5a
1 -2`,0,"bad"]],big:{tpl:`{n}
⟦i,{2n},1,1000000,779,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMi4xMSwxNjguMCwxMzgwLjBbOiJ5cCIsXTYxMDA0MSw2MTA0MSw2MTQxWzoic3BldHMiLCIuZWNubyBzZWRvbiBuIGVodCBmbyBoY2FlIHRpc2l2IHNrbmlsIGVodCBnbml3b2xsb2YgZG5hIHRzaWwgZWh0IGduaWRsaXVCIC5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgaGNhZSBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgLnJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVYgZ29sIG4oTyI6ImVtaXQiLCJuXHR4ZW4uZWRvbiA9IGVkb24gICAgblwpZXVsYXYuZWRvbioodG5pcnAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cZGFlaCA9IGVkb25uXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblwpXXNyaWFwIG5pIHEgLHAgcm9mIClxICxwKGVjdWRlclsoZGxpdWIgPSBkYWVoblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblxdKW4oZWduYXIgbmkgaSByb2YgKSldMiArIGkgKiAyW2F0YWQodG5pICwpXTEgKyBpICogMlthdGFkKHRuaShbID0gc3JpYXBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiB5cmV2ZSBuaSBlbHB1dCBBIjoidCJ7WzoidHNpbCJ7"},786:{x:"Read integer values into a generic linked list.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0","EMPTY"],["The head is also the last node",`1
5`,"5"],["Several nodes",`3
2 -1 2`,"2 -1 2"],["One positive entry",`1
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
-1000000`,"-1000000","one"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["Text where a number should be",`3
2 -1 five`,0,"bad"],["Almost a number",`3
2 2.0 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,701⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOTEuOSw4NTcuMCw1NTgwLjBbOiJ5cCIsXTcxMDA0Miw3MTA0Miw3MTQyWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKSlhdGFkKGRhZXIudHNpTGRla25pTCh0c2lsKCoodG5pcnBuXG5cblx0eGVuLmVkb24gPSBlZG9uICAgICAgICAgICAgblxldWxhdi5lZG9uIGRsZWl5ICAgICAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICAgICAgblxkYWVoLmZsZXMgPSBlZG9uICAgICAgICBuXHNldWxhdiBlaHQgaGd1b3JodCBrbGF3ICkuLi4qKHRuaXJwIHJvICkodHNpbCAscG9vbCByb2YgYSBzdGVsICMgICAgICA6KWZsZXMoX19yZXRpX18gZmVkICAgIG5cblxzcmVibXVuIG5ydXRlciAgICAgICAgblwpKWRyb3codG5pKGRuZXBwYS5zcmVibXVuICAgICAgICAgICAgblw6XTEgKyApXTBbc2Ryb3codG5pOjFbc2Ryb3cgbmkgZHJvdyByb2YgICAgICAgIG5cKShzbGMgPSBzcmVibXVuICAgICAgICBuXHNldWxhdiBmbyByZWJtdW4gZWh0IHNpIGRyb3cgdHNyaWYgZWh0ICMgICAgOilzZHJvdyAsc2xjKGRhZXIgZmVkICAgIG5cZG9odGVtc3NhbGNAICAgIG5cblxlZG9uID0gbGlhdC5mbGVzICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQuZmxlcyAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWguZmxlcyAgICAgICAgICAgIG5cOmVub04gc2kgZGFlaC5mbGVzIGZpICAgICAgICBuXClldWxhdihlZG9OID0gZWRvbiAgICAgICAgblw6KWV1bGF2ICxmbGVzKGRuZXBwYSBmZWQgICAgblxuXGVub04gPSBsaWF0LmZsZXMgICAgICAgIG5cZW5vTiA9IGRhZWguZmxlcyAgICAgICAgblw6KWZsZXMoX190aW5pX18gZmVkICAgIG5cZXB5dCB5bmEgZm8gc2V1bGF2IHJvZiBza3JvdyAjICAgICAgICAgICAgOnRzaUxkZWtuaUwgc3NhbGNuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBzZGFlciB0YWh0IHRzaWwgQSI6InQie1s6InRzaWwiew=="},787:{x:"Build a linked list, display it and add its values.",in:"An integer array, possibly empty.",out:"Print the list or `EMPTY` on line 1, then the sum on line 2.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0",`EMPTY
0`],["The head is also the last node",`1
5`,`5
5`],["Several nodes",`3
2 -1 2`,`2 -1 2
3`],["One positive entry",`1
1`,`1
1`],["One negative entry",`1
-1`,`-1
-1`],["Two zero values",`2
0 0`,`0 0
0`],["Negative, zero and positive entries",`3
1 -1 0`,`1 -1 0
0`],["All entries are negative and even",`3
-4 -2 -6`,`-4 -2 -6
-12`],["All entries are copies of the same odd number",`3
5 5 5`,`5 5 5
15`],["Increasing from zero",`4
0 1 2 3`,`0 1 2 3
6`],["Decreasing",`4
9 8 7 6`,`9 8 7 6
30`],["A value repeats after a gap",`5
2 -3 2 0 5`,`2 -3 2 0 5
6`],["Both value limits occur",`2
-1000000 1000000`,`-1000000 1000000
0`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 2 4 6 28
41`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-7 -3 -12 -1 -3
-26`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`5 -5 0 -2 2 -5
-5`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1000000 1000000 1000000 1000000
4000000`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`-1000000 -1000000 -1000000
-3000000`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1000000 -1000000 1000000 -1000000 1000000
1000000`,"max"],["A single value",`1
-1000000`,`-1000000
-1000000`,"one"],["Everything on one line","3 2 -1 2",`2 -1 2
3`,"layout"],["One value on each line",`3
2
-1
2`,`2 -1 2
3`,"layout"],["Text where a number should be",`3
2 -1 abc`,0,"bad"],["Almost a number",`3
2 12x 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,702⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOC45LDgxNy4wLDg2NzAuMFs6InlwIixdMDIwMDQyLDAyMDQyLDAyNDJbOiJzcGV0cyIsIi5zZWRvbiBuIHNkbG9oIHRzaWwgZWhUIC5lY25vIGVkb24gaGNhZSBzdGlzaXYgc2tuaWwgZWh0IGduaXdvbGxvRiAubndvbmsgc3lhd2xhIHNpIGVkb24gdHNhbCBlaHQgZXN1YWNlYiAsZXVsYXYgaGNhZSByb2YgcGV0cyBlbm8gc2VrYXQgdHNpbCBlaHQgZ25pZGxpdUIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx0eGVuLmVkb24gPSBlZG9uICAgIG5cZXVsYXYuZWRvbiA9KyBsYXRvdCAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3blxkYWVoID0gZWRvbm5cMCA9IGxhdG90blwpZGFlaCh3b2hzblwpYShkbGl1YiA9IGRhZWhuXG5cblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3ICAgIG5cXVsgPSBzZXVsYXYgICAgblxzZXVsYXYgZWh0IHRuaXJwIGRuYSBza25pbCBlaHQgd29sbG9mICMgICAgICAgICAgICAgIDopZWRvbih3b2hzIGZlZG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNpd3Qgc2tuaWwgZWh0IHdvbGxvRiI6InQie1s6InRzaWwiew=="},788:{x:"Is the given linked list empty?",in:"An integer array, possibly empty.",out:"Print 1 for yes and 0 for no.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0","1"],["The head is also the last node",`1
5`,"0"],["Several nodes",`3
2 -1 2`,"0"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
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
-1000000`,"0","one"],["Everything on one line","3 2 -1 2","0","layout"],["One value on each line",`3
2
-1
2`,"0","layout"],["Text where a number should be",`3
2 -1 x`,0,"bad"],["Almost a number",`3
2 3.5 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,703⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi4yMyw1OC4yLDk3MS4wWzoieXAiLF0xMTAwMDgsMTEwMDgsMTEwOFs6InNwZXRzIiwiLmVjbm8gc2V1bGF2IG4gZWh0IGZvIGhjYWUgc3Rpc2l2IHRzaWwgZWh0IGduaWRsaXVCIC5wZXRzIGVubyBzZWthdCB0c2V0IGVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblxlZG9uIHRzcmlmIG9uIHNhaCB0c2lsIHl0cG1lIG5hICMgICApMCBlc2xlIGVub04gc2kgKWEoZGxpdWIgZmkgMSh0bmlycG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZGFlaCBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},789:{x:"Insert x at the end of the list.",in:"An integer array, possibly empty. The last line gives integer x.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
`,t:[["Empty list",`0
7`,"7"],["The same value occurs more than once",`1
5
5`,"5 5"],["Positive and negative values occur together",`2
2 -3
0`,"2 -3 0"],["1 original nodes",`1
0
2`,"0 2"],["2 original nodes",`2
0 1
1`,"0 1 1"],["3 original nodes",`3
2 1 0
0`,"2 1 0 0"],["4 original nodes",`4
0 1 2 3
-1`,"0 1 2 3 -1"],["5 original nodes",`5
4 3 2 1 0
-2`,"4 3 2 1 0 -2"],["6 original nodes",`6
0 1 2 3 4 5
-3`,"0 1 2 3 4 5 -3"],["7 original nodes",`7
6 5 4 3 2 1 0
-4`,"6 5 4 3 2 1 0 -4"],["8 original nodes",`8
0 1 2 3 4 5 6 7
-5`,"0 1 2 3 4 5 6 7 -5"],["Every value is negative",`5
-7 -3 -12 -1 -3
-3`,"-7 -3 -12 -1 -3 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
-3`,"5 -5 0 -2 2 -5 -3","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
1000000`,"1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
-1000000`,"-1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
1000000`,"1000000 -1000000 1000000 -1000000 1000000 1000000","max"],["A single value",`1
-1000000
-1000000`,"-1000000 -1000000","one"],["Everything on one line","2 2 -3 0","2 -3 0","layout"],["One value on each line",`2
2
-3
0`,"2 -3 0","layout"],["Text where a number should be",`2
2 -3
two`,0,"bad"],["Almost a number",`2
2 1O
0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,704⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjIuOSw4MTcuMCwxODAuMFs6InlwIixdOTIwMDYyLDkyMDYyLDkyNjJbOiJzcGV0cyIsIi5lY25vIGVkb24gaGNhZSB0aXNpdiB0aSBnbml0bmlycCBkbmEgdGkgZ25pZGxpdUIgLmVkb24gdHNhbCBzdGkgc3dvbmsgdHNpbCBlaHQgZXN1YWNlYiAsc3BldHMgZm8gcmVibXVuIGRleGlmIGEgc2VrYXQgZmxlc3RpIG5vaXRyZXNuaSBlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXNyZWJtdW4qKHRuaXJwblxsaWF0IHN0aSBzd29uayB0c2lsIGVodCA6a2xhdyBvbiAjICAgICAgICAgICAgKXgoZG5lcHBhLnNyZWJtdW5uXCl2KGRuZXBwYS5zcmVibXVuICAgIG5cOmEgbmkgdiByb2ZuXCkodHNpTGRla25pTCA9IHNyZWJtdW5uXG5cblx0eGVuLmVkb24gPSBlZG9uICAgICAgICAgICAgblxldWxhdi5lZG9uIGRsZWl5ICAgICAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICAgICAgblxkYWVoLmZsZXMgPSBlZG9uICAgICAgICBuXHNldWxhdiBlaHQgaGd1b3JodCBrbGF3ICkuLi4qKHRuaXJwIHJvICkodHNpbCAscG9vbCByb2YgYSBzdGVsICMgICAgICA6KWZsZXMoX19yZXRpX18gZmVkICAgIG5cblxlZG9uID0gbGlhdC5mbGVzICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQuZmxlcyAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWguZmxlcyAgICAgICAgICAgIG5cOmVub04gc2kgZGFlaC5mbGVzIGZpICAgICAgICBuXClldWxhdihlZG9OID0gZWRvbiAgICAgICAgblw6KWV1bGF2ICxmbGVzKGRuZXBwYSBmZWQgICAgblxuXGVub04gPSBsaWF0LmZsZXMgICAgICAgIG5cZW5vTiA9IGRhZWguZmxlcyAgICAgICAgblw6KWZsZXMoX190aW5pX18gZmVkICAgIG5cZXB5dCB5bmEgZm8gc2V1bGF2IHJvZiBza3JvdyAjICAgICAgICAgICAgOnRzaUxkZWtuaUwgc3NhbGNuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKV0xICsgblthdGFkKHRuaSA9IHhuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gdHNhbCBlaHQgcmVibWVtZVIiOiJ0InssfV01OS45LDU2Ni4wLDYwNzAuMFs6InlwIixdNDIwMDIyLDQyMDIyLDQyMjJbOiJzcGV0cyIsIi5zZWRvbiAxICsgbiBzZGxvaCB0c2lsIGVoVCAudHJlc25pIG5hYyB0aSBlcm9mZWIgc2Vkb24gbiBsbGEgc3Rpc2l2IGtsYXcgZWhUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClkYWVoKHdvaHNuXCl4KGVkb04gPSB0eGVuLmVkb24gICAgblx0eGVuLmVkb24gPSBlZG9uICAgICAgICBuXDplbm9OIHRvbiBzaSB0eGVuLmVkb24gZWxpaHcgICAgblxkYWVoID0gZWRvbiAgICBuXDplc2xlblwpeChlZG9OID0gZGFlaCAgICBuXGVubyB5bG5vIGVodCBzaSBlZG9uIHdlbiBlaHQgIyAgICAgICAgICAgICA6ZW5vTiBzaSBkYWVoIGZpblwpYShkbGl1YiA9IGRhZWhuXG5cblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3ICAgIG5cXVsgPSBzZXVsYXYgICAgblxzZXVsYXYgZWh0IHRuaXJwIGRuYSBza25pbCBlaHQgd29sbG9mICMgICAgICAgICAgICAgIDopZWRvbih3b2hzIGZlZG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKV0xICsgblthdGFkKHRuaSA9IHhuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gdHNhbCBlaHQgb3Qga2xhVyI6InQie1s6InRzaWwiew=="},790:{x:"Insert x after node k.",in:"One integer array A. The last line gives integers k, x.",out:"Print the linked values in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k, x = map(int, data[n + 1:n + 3])
`,t:[["The list contains exactly one node",`1
5
1 0`,"5 0"],["Last node",`2
1 2
2 9`,"1 2 9"],["The same value occurs more than once",`3
1 2 2
2 -1`,"1 2 -1 2"],["1 original nodes",`1
0
1 2`,"0 2"],["2 original nodes",`2
0 1
2 1`,"0 1 1"],["3 original nodes",`3
2 1 0
1 0`,"2 0 1 0"],["4 original nodes",`4
0 1 2 3
4 -1`,"0 1 2 3 -1"],["5 original nodes",`5
4 3 2 1 0
1 -2`,"4 -2 3 2 1 0"],["6 original nodes",`6
0 1 2 3 4 5
6 -3`,"0 1 2 3 4 5 -3"],["7 original nodes",`7
6 5 4 3 2 1 0
1 -4`,"6 -4 5 4 3 2 1 0"],["8 original nodes",`8
0 1 2 3 4 5 6 7
8 -5`,"0 1 2 3 4 5 6 7 -5"],["Every value is negative",`5
-7 -3 -12 -1 -3
1 -3`,"-7 -3 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
1 -3`,"5 -3 -5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
4 1000000`,"1000000 1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
1 -1000000`,"-1000000 -1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
5 1000000`,"1000000 -1000000 1000000 -1000000 1000000 1000000","max"],["A single value",`1
-1000000
1 -1000000`,"-1000000 -1000000","one"],["Everything on one line","3 1 2 2 2 -1","1 2 -1 2","layout"],["One value on each line",`3
1
2
2
2
-1`,"1 2 -1 2","layout"],["Text where a number should be",`3
1 2 2
2 hello`,0,"bad"],["Almost a number",`3
1 2 --4
2 -1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,705⟧
{h} 1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNi43LDQyNi4wLDY0NjAuMFs6InlwIixdNDIwMDIyLDQyMDIyLDQyMjJbOiJzcGV0cyIsIi5zZWRvbiAxICsgbiBzZGxvaCB0c2lsIGVoVCAucmVibXVuIGRleGlmIGEgc2VrYXQgZWRvbiB3ZW4gZWh0IGduaWtuaWwgZG5hICxzcGV0cyAxIJKI4iBuIHRzb20gdGEgc2VrYXQgayBlZG9uIG90IGtsYXcgZWhUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClkYWVoKHdvaHNuXGVubyB3ZW4gZWh0IG90IGsgZWRvbiBrbmlsIG5laHQgIyAgICAgICAgICAgICAgd2VuID0gdHhlbi5lZG9ublx0c2lsIGVodCBmbyB0c2VyIGVodCBvdCBlZG9uIHdlbiBlaHQga25pbCB0c3JpZiAjICAgICAgICAgdHhlbi5lZG9uID0gdHhlbi53ZW5uXCl4KGVkb04gPSB3ZW5uXHR4ZW4uZWRvbiA9IGVkb24gICAgblxrIGVkb24gb3Qga2xhdyAjICAgICAgIDopMSAtIGsoZWduYXIgbmkgXyByb2ZuXGRhZWggPSBlZG9ublwpYShkbGl1YiA9IGRhZWhuXG5cblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3ICAgIG5cXVsgPSBzZXVsYXYgICAgblxzZXVsYXYgZWh0IHRuaXJwIGRuYSBza25pbCBlaHQgd29sbG9mICMgICAgICAgICAgICAgIDopZWRvbih3b2hzIGZlZG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKV0zICsgbjoxICsgblthdGFkICx0bmkocGFtID0geCAsa25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwia25pbCBuZWh0ICxrIGVkb24gb3Qga2xhVyI6InQie1s6InRzaWwiew=="},791:{x:"Insert x before node k.",in:"One integer array A. The last line gives integers k, x.",out:"Print the linked values in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k, x = map(int, data[n + 1:n + 3])
`,t:[["The list contains exactly one node",`1
5
1 0`,"0 5"],["Last node",`2
1 2
2 9`,"1 9 2"],["The same value occurs more than once",`3
1 2 2
2 -1`,"1 -1 2 2"],["1 original nodes",`1
0
1 2`,"2 0"],["2 original nodes",`2
0 1
2 1`,"0 1 1"],["3 original nodes",`3
2 1 0
1 0`,"0 2 1 0"],["4 original nodes",`4
0 1 2 3
4 -1`,"0 1 2 -1 3"],["5 original nodes",`5
4 3 2 1 0
1 -2`,"-2 4 3 2 1 0"],["6 original nodes",`6
0 1 2 3 4 5
6 -3`,"0 1 2 3 4 -3 5"],["7 original nodes",`7
6 5 4 3 2 1 0
1 -4`,"-4 6 5 4 3 2 1 0"],["8 original nodes",`8
0 1 2 3 4 5 6 7
8 -5`,"0 1 2 3 4 5 6 -5 7"],["Every value is negative",`5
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
1 -1000000`,"-1000000 -1000000","one"],["Everything on one line","3 1 2 2 2 -1","1 -1 2 2","layout"],["One value on each line",`3
1
2
2
2
-1`,"1 -1 2 2","layout"],["Text where a number should be",`3
1 2 2
2 ?`,0,"bad"],["Almost a number",`3
1 2 5a
2 -1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,706⟧
{h} 1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDkuOCwzNDYuMCwzMzYwLjBbOiJ5cCIsXTMyMDAyMiwzMjAyMiwzMjIyWzoic3BldHMiLCIuc2Vkb24gMSArIG4gc2Rsb2ggdHNpbCBlaFQgLnJlYm11biBkZXhpZiBhIHNla2F0IGVkb24gd2VuIGVodCBnbmlrbmlsIGRuYSAsc3BldHMgMSCSiOIgbiB0c29tIHRhIHNla2F0IGsgZWRvbiBvdCBrbGF3IGVoVCAucmVpbHJhZSBlZG9uIGVubyBwb3RzIG90IHNhaCBrbGF3IGVodCBvcyAsZHJhd3JvZiBvZyB5bG5vIHNrbmlsIGVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZGFlaCh3b2hzblx3ZW4gPSB0eGVuLmVkb24gICAgblx0eGVuLmVkb24gPSB0eGVuLndlbiAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cayBlZG9uIGVyb2ZlYiBlZG9uIGVodCBvdCBrbGF3ICMgICA6KTIgLSBrKGVnbmFyIG5pIF8gcm9mICAgIG5cZGFlaCA9IGVkb24gICAgblw6ZXNsZW5cd2VuID0gZGFlaCAgICBuXGRhZWggPSB0eGVuLndlbiAgICBuXGVubyB0c3JpZiBlaHQgc2Vtb2NlYiBlZG9uIHdlbiBlaHQgIyAgICAgICAgICAgICAgICAgICA6MSA9PSBrIGZpblwpeChlZG9OID0gd2VublwpYShkbGl1YiA9IGRhZWhuXG5cblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3ICAgIG5cXVsgPSBzZXVsYXYgICAgblxzZXVsYXYgZWh0IHRuaXJwIGRuYSBza25pbCBlaHQgd29sbG9mICMgICAgICAgICAgICAgIDopZWRvbih3b2hzIGZlZG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKV0zICsgbjoxICsgblthdGFkICx0bmkocGFtID0geCAsa25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJvZmViIGVkb24gZWh0IG90IGtsYVciOiJ0IntbOiJ0c2lsIns="},792:{x:"Remove the first node if the list is nonempty.",in:"An integer array, possibly empty.",out:"Print the removed value or `NONE`, then the remaining list or `EMPTY` on a new line.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0",`NONE
EMPTY`],["The head is also the last node",`1
5`,`5
EMPTY`],["Several nodes",`3
2 -1 2`,`2
-1 2`],["One positive entry",`1
1`,`1
EMPTY`],["One negative entry",`1
-1`,`-1
EMPTY`],["Two zero values",`2
0 0`,`0
0`],["Negative, zero and positive entries",`3
1 -1 0`,`1
-1 0`],["All entries are negative and even",`3
-4 -2 -6`,`-4
-2 -6`],["All entries are copies of the same odd number",`3
5 5 5`,`5
5 5`],["Increasing from zero",`4
0 1 2 3`,`0
1 2 3`],["Decreasing",`4
9 8 7 6`,`9
8 7 6`],["A value repeats after a gap",`5
2 -3 2 0 5`,`2
-3 2 0 5`],["Both value limits occur",`2
-1000000 1000000`,`-1000000
1000000`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1
2 4 6 28`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-7
-3 -12 -1 -3`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`5
-5 0 -2 2 -5`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1000000
1000000 1000000 1000000`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`-1000000
-1000000 -1000000`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1000000
-1000000 1000000 -1000000 1000000`,"max"],["A single value",`1
-1000000`,`-1000000
EMPTY`,"one"],["Everything on one line","3 2 -1 2",`2
-1 2`,"layout"],["One value on each line",`3
2
-1
2`,`2
-1 2`,"layout"],["Text where a number should be",`3
2 -1 five`,0,"bad"],["Almost a number",`3
2 2.0 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,707⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjAuOCw1OTYuMCw0MDYwLjBbOiJ5cCIsXTcxMDAwMiw3MTAwMiw3MTAyWzoic3BldHMiLCIuZWNubyBlZG9uIGhjYWUgdGlzaXYgdGkgZ25pdG5pcnAgZG5hIHRzaWwgZWh0IGduaWRsaXVCIC5wZXRzIGVubyBzZWthdCBmbGVzdGkgbGF2b21lciBlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRhZWgod29oc25cdGkgc2VlcmYgbm9odHlQIG9zICx3b24gZWRvbiB0c3JpZiBkbG8gZWh0IG90IHNyZWZlciBnbmlodG9uICMgICAgICAgICB0eGVuLmRhZWggPSBkYWVoICAgIG5cKWV1bGF2LmRhZWgodG5pcnAgICAgblw6ZXNsZW5cKSJcRU5PTiJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cKWEoZGxpdWIgPSBkYWVoblxuXG5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycCAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICBuXF1bID0gc2V1bGF2ICAgIG5cc2V1bGF2IGVodCB0bmlycCBkbmEgc2tuaWwgZWh0IHdvbGxvZiAjICAgICAgICAgICAgICA6KWVkb24od29ocyBmZWRuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vIGVkb24gZW5vIGRhZWggZWh0IGV2b00iOiJ0IntbOiJ0c2lsIns="},793:{x:"Declare and populate a singly linked list of integers.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["The list initially contains no nodes","0","EMPTY"],["The head is also the last node",`1
5`,"5"],["Several nodes",`3
2 -1 2`,"2 -1 2"],["One positive entry",`1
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
-1000000`,"-1000000","one"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["Text where a number should be",`3
2 -1 abc`,0,"bad"],["Almost a number",`3
2 12x 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,708⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNzAuOSwyNDcuMCwxNjcwLjBbOiJ5cCIsXTcxMDA2Miw3MTA2Miw3MTYyWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKXNyZWJtdW4odHNpbCgqKHRuaXJwblwpdihkbmVwcGEuc3JlYm11biAgICBuXDphIG5pIHYgcm9mblwpKHRzaUxkZWtuaUwgPSBzcmVibXVublxuXG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgICAgIG5cZXVsYXYuZWRvbiBkbGVpeSAgICAgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgICAgIG5cZGFlaC5mbGVzID0gZWRvbiAgICAgICAgblxzZXVsYXYgZWh0IGhndW9yaHQga2xhdyApLi4uKih0bmlycCBybyApKHRzaWwgLHBvb2wgcm9mIGEgc3RlbCAjICAgICAgOilmbGVzKF9fcmV0aV9fIGZlZCAgICBuXG5cZWRvbiA9IGxpYXQuZmxlcyAgICAgICAgblxlZG9uID0gdHhlbi5saWF0LmZsZXMgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoLmZsZXMgICAgICAgICAgICBuXDplbm9OIHNpIGRhZWguZmxlcyBmaSAgICAgICAgblwpZXVsYXYoZWRvTiA9IGVkb24gICAgICAgIG5cOilldWxhdiAsZmxlcyhkbmVwcGEgZmVkICAgIG5cblxlbm9OID0gbGlhdC5mbGVzICAgICAgICBuXGVub04gPSBkYWVoLmZsZXMgICAgICAgIG5cOilmbGVzKF9fdGluaV9fIGZlZCAgICBuXGVweXQgeW5hIGZvIHNldWxhdiByb2Ygc2tyb3cgIyAgICAgICAgICAgIDp0c2lMZGVrbmlMIHNzYWxjblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgZWxvaHcgZWh0IHJvZiBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},794:{x:"Declare and populate a singly linked list of decimals.",in:"A decimal array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
`,real:1e-6,t:[["The list initially contains no nodes","0","EMPTY"],["The head is also the last node",`1
1.5`,"1.5"],["Positive and negative values occur together",`3
-1.5 0 2.2`,"-1.5 0 2.2"],["One positive entry",`1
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
-10000`,"-10000","one"],["Everything on one line","3 -1.5 0 2.2","-1.5 0 2.2","layout"],["One value on each line",`3
-1.5
0
2.2`,"-1.5 0 2.2","layout"],["Text where a number should be",`3
-1.5 0 x`,0,"bad"],["Almost a number",`3
-1.5 2,5 2.2`,0,"bad"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,709⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNDkuNiw5OTQuMCwxNDYwLjBbOiJ5cCIsXTcxMDAzMSw3MTAzMSw3MTMxWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKXNyZWJtdW4odHNpbCgqKHRuaXJwblwpdihkbmVwcGEuc3JlYm11biAgICBuXDphIG5pIHYgcm9mblwpKHRzaUxkZWtuaUwgPSBzcmVibXVublxuXG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgICAgIG5cZXVsYXYuZWRvbiBkbGVpeSAgICAgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgICAgIG5cZGFlaC5mbGVzID0gZWRvbiAgICAgICAgblxzZXVsYXYgZWh0IGhndW9yaHQga2xhdyApLi4uKih0bmlycCBybyApKHRzaWwgLHBvb2wgcm9mIGEgc3RlbCAjICAgICAgOilmbGVzKF9fcmV0aV9fIGZlZCAgICBuXG5cZWRvbiA9IGxpYXQuZmxlcyAgICAgICAgblxlZG9uID0gdHhlbi5saWF0LmZsZXMgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoLmZsZXMgICAgICAgICAgICBuXDplbm9OIHNpIGRhZWguZmxlcyBmaSAgICAgICAgblwpZXVsYXYoZWRvTiA9IGVkb24gICAgICAgIG5cOilldWxhdiAsZmxlcyhkbmVwcGEgZmVkICAgIG5cblxlbm9OID0gbGlhdC5mbGVzICAgICAgICBuXGVub04gPSBkYWVoLmZsZXMgICAgICAgIG5cOilmbGVzKF9fdGluaV9fIGZlZCAgICBuXGVweXQgeW5hIGZvIHNldWxhdiByb2Ygc2tyb3cgIyAgICAgICAgICAgIDp0c2lMZGVrbmlMIHNzYWxjblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBlbG9odyBlaHQgcm9mIHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},795:{x:"Build a singly linked list of plane points.",in:"Line 1 gives n. Each of the next n lines has one value. Decimal coordinates x, y.",out:"Print each node on its own line in input order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]
`,real:1e-6,t:[["The list initially contains no nodes","0","EMPTY"],["All coordinates are zero",`1
0 0`,"0 0"],["Mixed coordinates",`2
1.5 0
-2 -1`,`1.5 0
-2 -1`],["One pair",`1
1 2`,"1 2"],["Negative first",`1
-1 3`,"-1 3"],["Proportional pairs",`2
1 2
2 4`,`1 2
2 4`],["Zero then negative",`2
0 1
-2 3`,`0 1
-2 3`],["Shared first field",`3
1 3
1 2
1 1`,`1 3
1 2
1 1`],["Decreasing second field",`3
1 1
1 2
1 3`,`1 1
1 2
1 3`],["Three pairs",`3
1 2
2 3
1 3`,`1 2
2 3
1 3`],["Three leading zeros",`3
0 1
0 2
0 3`,`0 1
0 2
0 3`],["Negative second field",`3
1 -2
2 3
3 5`,`1 -2
2 3
3 5`],["Four entries",`4
2 4
3 5
5 8
6 9`,`2 4
3 5
5 8
6 9`],["Negative values",`2
-1.5 -2
-0.25 -1000`,`-1.5 -2
-0.25 -1000`,"neg"],["Largest and smallest values",`2
1000 -1000
-1000 1000`,`1000 -1000
-1000 1000`,"max"],["Values very close to zero",`2
0.01 -0.01
0 0.01`,`0.01 -0.01
0 0.01`,"min"],["Everything on one line","2 1.5 0 -2 -1",`1.5 0
-2 -1`,"layout"],["One value on each line",`2
1.5
0
-2
-1`,`1.5 0
-2 -1`,"layout"],["Text where a number should be",`2
1.5 0
-2 two`,0,"bad"],["Almost a number",`2
1.5 4..5
-2 -1`,0,"bad"]],big:{tpl:`{n}
⟦d,{2n},-1000,1000,780,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNS4zMSwzMC4xLDYwMS4wWzoieXAiLF00MTAwMDEsNDEwMDEsNDEwMVs6InNwZXRzIiwiLnNlZG9uIG4gc2Rsb2ggdHNpbCBlaFQgLmVjbm8gZWRvbiBoY2FlIHN0aXNpdiBza25pbCBlaHQgZ25pd29sbG9GIC5ud29uayBzeWF3bGEgc2kgZWRvbiB0c2FsIGVodCBlc3VhY2ViICxldWxhdiBoY2FlIHJvZiBwZXRzIGVubyBzZWthdCB0c2lsIGVodCBnbmlkbGl1QiI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblx0eGVuLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24qKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHduXGRhZWggPSBlZG9ublwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cdHJhcCB5cmFuaWdhbWkgZWh0IGRuYSBsYWVyIGVodCA6cmlhcCBhIHNpIGV1bGF2IGhjYWUgIyAgICAgICAgICApc3JpYXAoZGxpdWIgPSBkYWVoblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblxdKW4oZWduYXIgbmkgaSByb2YgKSldMiArIGkgKiAyW2F0YWQodGFvbGYgLCldMSArIGkgKiAyW2F0YWQodGFvbGYoWyA9IHNyaWFwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiB5cmV2ZSBuaSByaWFwIEEiOiJ0IntbOiJ0c2lsIns="},796:{x:"Store student records in a singly linked list.",in:"Count n followed by n separate records containing name, integer marks for math and literature. The fourth field is the supplied mean.",out:"Print one record per line in order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. Name up to 30 characters, both marks in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["The list initially contains no nodes","0","EMPTY"],["The class has one student",`1
An;0;0;0`,"An;0;0;0"],["Two student records in input order",`2
Le Mai;8;9;8.5
Hoa;10;10;10`,`Le Mai;8;9;8.5
Hoa;10;10;10`],["Mean 0.5",`1
Bo;1;0;0.5`,"Bo;1;0;0.5"],["Mean 1.5",`2
Cy;2;1;1.5
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5`,`Cy;2;1;1.5
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5`],["Mean 2.5",`1
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5`,"DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5"],["Mean 3.5",`2
E;4;3;3.5
Fin;5;4;4.5`,`E;4;3;3.5
Fin;5;4;4.5`],["Mean 4.5",`1
Fin;5;4;4.5`,"Fin;5;4;4.5"],["Mean 5.5",`2
G;6;5;5.5
Ho;7;6;6.5`,`G;6;5;5.5
Ho;7;6;6.5`],["Mean 6.5",`1
Ho;7;6;6.5`,"Ho;7;6;6.5"],["Mean 7.5",`2
Ina;8;7;7.5
J;9;8;8.5`,`Ina;8;7;7.5
J;9;8;8.5`],["A longer list with the longest names",`30
Le Mai;8;9;8.5
Hoa;10;10;10
Student 1;1;3;2
Student 2;2;6;4
Student 3;3;9;6
Student 4;4;1;2.5
Student 5;5;4;4.5
Student 6;6;7;6.5
Student 7;7;10;8.5
Student 8;8;2;5
Student 9;9;5;7
Student 10;10;8;9
Student 11;0;0;0
Student 12;1;3;2
Student 13;2;6;4
Student 14;3;9;6
Student 15;4;1;2.5
Student 16;5;4;4.5
Student 17;6;7;6.5
Student 18;7;10;8.5
Student 19;8;2;5
Student 20;9;5;7
Student 21;10;8;9
Student 22;0;0;0
Student 23;1;3;2
Student 24;2;6;4
Student 25;3;9;6
Student 26;4;1;2.5
Student 27;5;4;4.5
Nguyen Thi Minh Khai Ha Noi VN;10;9;9.5`,`Le Mai;8;9;8.5
Hoa;10;10;10
Student 1;1;3;2
Student 2;2;6;4
Student 3;3;9;6
Student 4;4;1;2.5
Student 5;5;4;4.5
Student 6;6;7;6.5
Student 7;7;10;8.5
Student 8;8;2;5
Student 9;9;5;7
Student 10;10;8;9
Student 11;0;0;0
Student 12;1;3;2
Student 13;2;6;4
Student 14;3;9;6
Student 15;4;1;2.5
Student 16;5;4;4.5
Student 17;6;7;6.5
Student 18;7;10;8.5
Student 19;8;2;5
Student 20;9;5;7
Student 21;10;8;9
Student 22;0;0;0
Student 23;1;3;2
Student 24;2;6;4
Student 25;3;9;6
Student 26;4;1;2.5
Student 27;5;4;4.5
Nguyen Thi Minh Khai Ha Noi VN;10;9;9.5`,"max"],["One field on each line",`2
Le Mai
8
9
8.5
Hoa
10
10
10`,`Le Mai;8;9;8.5
Hoa;10;10;10`,"layout"],["Everything on one line","2;Le Mai;8;9;8.5;Hoa;10;10;10",`Le Mai;8;9;8.5
Hoa;10;10;10`,"layout"],["Spaces around the fields and blank lines",`
2

Le Mai ; 8 ; 9 ; 8.5

Hoa ; 10 ; 10 ; 10
`,`Le Mai;8;9;8.5
Hoa;10;10;10`,"layout"],["Text where a number should be",`2
Le Mai;8;9;8.5
Le Mai;eight;9;8.5`,0,"bad"],["Almost a number",`2
Le Mai;8;9;8..5
Hoa;10;10;10`,0,"bad"],["Text where the count should be",`two
Le Mai;8;9;8.5
Hoa;10;10;10`,0,"bad"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTM0LjBbOiJ5cCIsXTM1OVs6InNwZXRzIiwiLnJldGNhcmFoYyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IG1laHQgZ25pdG5pcnAgZG5hIHNkcm9jZXIgbiBlaHQgZ25pa25pbCAsdGkgZ25pdHRpbHBTIC50dXBuaSBlaHQgZm8gaHRnbmVsIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXHR4ZW4uZGFlaCA9IGRhZWggICAgblwpZXVsYXYuZGFlaCh0bmlycCAgICBuXDplbm9OIHRvbiBzaSBkYWVoIGVsaWh3blwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cZWRvbiA9IGxpYXQgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICBuXDplc2xlICAgIG5cZWRvbiA9IGRhZWggICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICBuXCkpKW5hZW0odGFvbGYgLCllcnV0YXJldGlsKHRuaSAsKWh0YW0odG5pICxlbWFuKHRuZWR1dFMoZWRvTiA9IGVkb24gICAgblxdaSAqIDQgKyA1OmkgKiA0ICsgMVtzZGxlaWYgPSBuYWVtICxlcnV0YXJldGlsICxodGFtICxlbWFuICAgIG5cdG5lZHV0cyBlbm8gb3QgZ25vbGViIHNkbGVpZiA0IHR4ZW4gZWh0ICMgICAgICAgICAgIDopbihlZ25hciBuaSBpIHJvZm5cZW5vTiA9IGxpYXQgPSBkYWVoblwpXTBbc2RsZWlmKHRuaSA9IG5uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cIlx9KW5hZW0uZmxlcyh3b2hzezt9ZXJ1dGFyZXRpbC5mbGVzezt9aHRhbS5mbGVzezt9ZW1hbi5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cdGFvbGYgOm5hZW0gICAgblx0bmkgOmVydXRhcmV0aWwgICAgblx0bmkgOmh0YW0gICAgblxydHMgOmVtYW4gICAgblw6dG5lZHV0UyBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVkb24geXJldmUgbmkgZHJvY2VyIEEiOiJ0IntbOiJ0c2lsIns="},797:{x:"Store applicant records in a singly linked list.",in:"Count n followed by n separate records containing ID, name, decimal math, physics and chemistry marks. The sixth field is the supplied total.",out:"Print one record per line in order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. ID up to 5 characters, name up to 30, each mark in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["The list initially contains no nodes","0","EMPTY"],["One applicant",`1
A;An;0;0;0;0`,"A;An;0;0;0;0"],["Two applicants",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,`T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`],["Total 10",`1
R1;Mai Anh;1;0;9;10`,"R1;Mai Anh;1;0;9;10"],["Total 11",`2
R2;Giang;2;1;8;11
R3;An;3;2;7;12`,`R2;Giang;2;1;8;11
R3;An;3;2;7;12`],["Total 12",`1
R3;An;3;2;7;12`,"R3;An;3;2;7;12"],["Total 13",`2
R4;Mai Anh;4;3;6;13
R5;Giang;5;4;5;14`,`R4;Mai Anh;4;3;6;13
R5;Giang;5;4;5;14`],["Total 14",`1
R5;Giang;5;4;5;14`,"R5;Giang;5;4;5;14"],["Total 15",`2
R6;An;6;5;4;15
R7;Mai Anh;7;6;3;16`,`R6;An;6;5;4;15
R7;Mai Anh;7;6;3;16`],["Total 16",`1
R7;Mai Anh;7;6;3;16`,"R7;Mai Anh;7;6;3;16"],["Total 17",`2
R8;Giang;8;7;2;17
R9;An;9;8;1;18`,`R8;Giang;8;7;2;17
R9;An;9;8;1;18`],["A longer list with the longest names",`30
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30
P1;Person 1;1;3;1.25;5.25
P2;Person 2;2;6;2.25;10.25
P3;Person 3;3;9;3.25;15.25
P4;Person 4;4;1;4.25;9.25
P5;Person 5;5;4;5.25;14.25
P6;Person 6;6;7;6.25;19.25
P7;Person 7;7;10;7.25;24.25
P8;Person 8;8;2;8.25;18.25
P9;Person 9;9;5;9.25;23.25
P10;Person 10;10;8;0.25;18.25
P11;Person 11;0;0;1.25;1.25
P12;Person 12;1;3;2.25;6.25
P13;Person 13;2;6;3.25;11.25
P14;Person 14;3;9;4.25;16.25
P15;Person 15;4;1;5.25;10.25
P16;Person 16;5;4;6.25;15.25
P17;Person 17;6;7;7.25;20.25
P18;Person 18;7;10;8.25;25.25
P19;Person 19;8;2;9.25;19.25
P20;Person 20;9;5;0.25;14.25
P21;Person 21;10;8;1.25;19.25
P22;Person 22;0;0;2.25;2.25
P23;Person 23;1;3;3.25;7.25
P24;Person 24;2;6;4.25;12.25
P25;Person 25;3;9;5.25;17.25
P26;Person 26;4;1;6.25;11.25
P27;Person 27;5;4;7.25;16.25
ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;10;10;10;30`,`T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30
P1;Person 1;1;3;1.25;5.25
P2;Person 2;2;6;2.25;10.25
P3;Person 3;3;9;3.25;15.25
P4;Person 4;4;1;4.25;9.25
P5;Person 5;5;4;5.25;14.25
P6;Person 6;6;7;6.25;19.25
P7;Person 7;7;10;7.25;24.25
P8;Person 8;8;2;8.25;18.25
P9;Person 9;9;5;9.25;23.25
P10;Person 10;10;8;0.25;18.25
P11;Person 11;0;0;1.25;1.25
P12;Person 12;1;3;2.25;6.25
P13;Person 13;2;6;3.25;11.25
P14;Person 14;3;9;4.25;16.25
P15;Person 15;4;1;5.25;10.25
P16;Person 16;5;4;6.25;15.25
P17;Person 17;6;7;7.25;20.25
P18;Person 18;7;10;8.25;25.25
P19;Person 19;8;2;9.25;19.25
P20;Person 20;9;5;0.25;14.25
P21;Person 21;10;8;1.25;19.25
P22;Person 22;0;0;2.25;2.25
P23;Person 23;1;3;3.25;7.25
P24;Person 24;2;6;4.25;12.25
P25;Person 25;3;9;5.25;17.25
P26;Person 26;4;1;6.25;11.25
P27;Person 27;5;4;7.25;16.25
ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;10;10;10;30`,"max"],["One field on each line",`2
T1
Mai Anh
7.5
8
9
24.5
X1234
Giang
10
10
10
30`,`T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,"layout"],["Everything on one line","2;T1;Mai Anh;7.5;8;9;24.5;X1234;Giang;10;10;10;30",`T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,"layout"],["Spaces around the fields and blank lines",`
2

T1 ; Mai Anh ; 7.5 ; 8 ; 9 ; 24.5

X1234 ; Giang ; 10 ; 10 ; 10 ; 30
`,`T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,"layout"],["Text where a number should be",`2
T1;Mai Anh;7.5;8;9;24.5
T1;Mai Anh;good;8;9;24.5`,0,"bad"],["Almost a number",`2
T1;Mai Anh;7.5;8;9,5;24.5
X1234;Giang;10;10;10;30`,0,"bad"],["Text where the count should be",`two
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,0,"bad"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTY3My4wWzoieXAiLF0zNzIxWzoic3BldHMiLCIucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgbWVodCBnbml0bmlycCBkbmEgc2Ryb2NlciBuIGVodCBnbmlrbmlsICx0aSBnbml0dGlscFMgLnR1cG5pIGVodCBmbyBodGduZWwgZWh0IHNpIEwiOiJ5aHciLCIpTChPIjoiZWNhcHMiLCIpTChPIjoiZW1pdCIsIm5cdHhlbi5kYWVoID0gZGFlaCAgICBuXClldWxhdi5kYWVoKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGRhZWggZWxpaHduXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblxlZG9uID0gbGlhdCAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgIG5cOmVzbGUgICAgblxlZG9uID0gZGFlaCAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgIG5cKSkpbGF0b3QodGFvbGYgLCl5cnRzaW1laGModGFvbGYgLClzY2lzeWhwKHRhb2xmICwpaHRhbSh0YW9sZiAsZW1hbiAsZWRvYyh0bmFjaWxwcEEoZWRvTiA9IGVkb24gICAgblxdaSAqIDYgKyA3OmkgKiA2ICsgMVtzZGxlaWYgPSBsYXRvdCAseXJ0c2ltZWhjICxzY2lzeWhwICxodGFtICxlbWFuICxlZG9jICAgIG5cdG5hY2lscHBhIGVubyBvdCBnbm9sZWIgc2RsZWlmIDYgdHhlbiBlaHQgIyAgICAgICAgICAgOiluKGVnbmFyIG5pIGkgcm9mblxlbm9OID0gbGlhdCA9IGRhZWhuXCldMFtzZGxlaWYodG5pID0gbm5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwiXH0pbGF0b3QuZmxlcyh3b2hzezt9KXlydHNpbWVoYy5mbGVzKHdvaHN7O30pc2Npc3locC5mbGVzKHdvaHN7O30paHRhbS5mbGVzKHdvaHN7O31lbWFuLmZsZXN7O31lZG9jLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx0YW9sZiA6bGF0b3QgICAgblx0YW9sZiA6eXJ0c2ltZWhjICAgIG5cdGFvbGYgOnNjaXN5aHAgICAgblx0YW9sZiA6aHRhbSAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDp0bmFjaWxwcEEgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIHlyZXZlIG5pIGRyb2NlciBBIjoidCJ7WzoidHNpbCJ7"},798:{x:"Store room records in a singly linked list.",in:"Count n followed by n separate records containing room ID, name, decimal rate, integer bed count, occupancy flag.",out:"Print one record per line in order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. ID up to 5 characters, name up to 30. Rate in [0, 10⁹], 1 to 100 beds, flag 0 for free or 1 for occupied.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["The list initially contains no nodes","0","EMPTY"],["One room",`1
R;A;0;1;0`,"R;A;0;1;0"],["Two rooms",`2
A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,`A12;Twin;25.5;2;1
R1234;Hall;400;100;0`],["Beds 1",`1
R1;Twin;25.5;1;1`,"R1;Twin;25.5;1;1"],["Beds 2",`2
R2;Hall;400;2;0
R3;A;0;3;1`,`R2;Hall;400;2;0
R3;A;0;3;1`],["Beds 3",`1
R3;A;0;3;1`,"R3;A;0;3;1"],["Beds 4",`2
R4;Twin;25.5;4;0
R5;Hall;400;5;1`,`R4;Twin;25.5;4;0
R5;Hall;400;5;1`],["Beds 5",`1
R5;Hall;400;5;1`,"R5;Hall;400;5;1"],["Beds 6",`2
R6;A;0;6;0
R7;Twin;25.5;7;1`,`R6;A;0;6;0
R7;Twin;25.5;7;1`],["Beds 7",`1
R7;Twin;25.5;7;1`,"R7;Twin;25.5;7;1"],["Beds 8",`2
R8;Hall;400;8;0
R9;A;0;9;1`,`R8;Hall;400;8;0
R9;A;0;9;1`],["A longer list with the longest names",`30
A12;Twin;25.5;2;1
R1234;Hall;400;100;0
R1;Room 1;37.5;1;1
R2;Room 2;74.5;2;0
R3;Room 3;111.5;3;1
R4;Room 4;148.5;4;0
R5;Room 5;185.5;5;1
R6;Room 6;222.5;6;0
R7;Room 7;259.5;7;1
R8;Room 8;296.5;8;0
R9;Room 9;333.5;9;1
R10;Room 10;370.5;10;0
R11;Room 11;407.5;11;1
R12;Room 12;444.5;12;0
R13;Room 13;481.5;13;1
R14;Room 14;518.5;14;0
R15;Room 15;555.5;15;1
R16;Room 16;592.5;16;0
R17;Room 17;629.5;17;1
R18;Room 18;666.5;18;0
R19;Room 19;703.5;19;1
R20;Room 20;740.5;20;0
R21;Room 21;777.5;21;1
R22;Room 22;814.5;22;0
R23;Room 23;851.5;23;1
R24;Room 24;888.5;24;0
R25;Room 25;925.5;25;1
R26;Room 26;962.5;26;0
R27;Room 27;999.5;27;1
ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;1000000000;100;1`,`A12;Twin;25.5;2;1
R1234;Hall;400;100;0
R1;Room 1;37.5;1;1
R2;Room 2;74.5;2;0
R3;Room 3;111.5;3;1
R4;Room 4;148.5;4;0
R5;Room 5;185.5;5;1
R6;Room 6;222.5;6;0
R7;Room 7;259.5;7;1
R8;Room 8;296.5;8;0
R9;Room 9;333.5;9;1
R10;Room 10;370.5;10;0
R11;Room 11;407.5;11;1
R12;Room 12;444.5;12;0
R13;Room 13;481.5;13;1
R14;Room 14;518.5;14;0
R15;Room 15;555.5;15;1
R16;Room 16;592.5;16;0
R17;Room 17;629.5;17;1
R18;Room 18;666.5;18;0
R19;Room 19;703.5;19;1
R20;Room 20;740.5;20;0
R21;Room 21;777.5;21;1
R22;Room 22;814.5;22;0
R23;Room 23;851.5;23;1
R24;Room 24;888.5;24;0
R25;Room 25;925.5;25;1
R26;Room 26;962.5;26;0
R27;Room 27;999.5;27;1
ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;1000000000;100;1`,"max"],["One field on each line",`2
A12
Twin
25.5
2
1
R1234
Hall
400
100
0`,`A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,"layout"],["Everything on one line","2;A12;Twin;25.5;2;1;R1234;Hall;400;100;0",`A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,"layout"],["Spaces around the fields and blank lines",`
2

A12 ; Twin ; 25.5 ; 2 ; 1

R1234 ; Hall ; 400 ; 100 ; 0
`,`A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,"layout"],["Text where a number should be",`2
A12;Twin;25.5;2;1
A12;Twin;25.5;two;1`,0,"bad"],["Almost a number",`2
A12;Twin;25.5;2;0x1
R1234;Hall;400;100;0`,0,"bad"],["Text where the count should be",`two
A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,0,"bad"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTMzLjBbOiJ5cCIsXTg2MDFbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZHJvY2VyIG4gZWh0IGduaWtuaWwgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0Iiwiblx0eGVuLmRhZWggPSBkYWVoICAgIG5cKWV1bGF2LmRhZWgodG5pcnAgICAgblw6ZW5vTiB0b24gc2kgZGFlaCBlbGlod25cKSJcWVRQTUUiXCh0bmlycCAgICBuXDplbm9OIHNpIGRhZWggZmluXGVkb24gPSBsaWF0ICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgblw6ZXNsZSAgICBuXGVkb24gPSBkYWVoICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgblwpKSlkZWlwdWNjbyh0bmkgLClzZGViKHRuaSAsKWV0YXIodGFvbGYgLGVtYW4gLGVkb2MobW9vUihlZG9OID0gZWRvbiAgICBuXF1pICogNSArIDY6aSAqIDUgKyAxW3NkbGVpZiA9IGRlaXB1Y2NvICxzZGViICxldGFyICxlbWFuICxlZG9jICAgIG5cbW9vciBlbm8gb3QgZ25vbGViIHNkbGVpZiA1IHR4ZW4gZWh0ICMgICAgICAgICAgIDopbihlZ25hciBuaSBpIHJvZm5cZW5vTiA9IGxpYXQgPSBkYWVoblwpXTBbc2RsZWlmKHRuaSA9IG5uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cIlx9ZGVpcHVjY28uZmxlc3s7fXNkZWIuZmxlc3s7fSlldGFyLmZsZXMod29oc3s7fWVtYW4uZmxlc3s7fWVkb2MuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRuaSA6ZGVpcHVjY28gICAgblx0bmkgOnNkZWIgICAgblx0YW9sZiA6ZXRhciAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDptb29SIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiB5cmV2ZSBuaSBkcm9jZXIgQSI6InQie1s6InRzaWwiew=="},799:{x:"Create a single complex node with no successor.",in:"Decimals a, b for a + bi.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
`,real:1e-6,t:[["Zero","0 0",`0 0
NULL`],["Imaginary","0 -2",`0 -2
NULL`],["Mixed parts","1.5 3",`1.5 3
NULL`],["Positive pair","1 1",`1 1
NULL`],["Negative first","-1 1",`-1 1
NULL`],["Both negative","-1 -1",`-1 -1
NULL`],["Negative second","1 -1",`1 -1
NULL`],["Vertical axis","0 4",`0 4
NULL`],["Horizontal axis","5 0",`5 0
NULL`],["Hundredths","0.01 -0.01",`0.01 -0.01
NULL`],["Boundary coordinates","-1000 1000",`-1000 1000
NULL`,"neg"],["Decimal pair","3.5 2.75",`3.5 2.75
NULL`],["Negative values","-7.5 -3",`-7.5 -3
NULL`,"neg"],["Largest allowed values","1000 1000",`1000 1000
NULL`,"max"],["Smallest allowed values","-1000 -1000",`-1000 -1000
NULL`,"min"],["Largest and smallest values in turn","1000 -1000",`1000 -1000
NULL`,"max"],["Values very close to zero","0.01 0.01",`0.01 0.01
NULL`,"min"],["One value on each line",`0
0`,`0 0
NULL`,"layout"],["Extra spaces and blank lines",`
0   0
`,`0 0
NULL`,"layout"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 1.2.3",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjgwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLnNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgZWthdCB0aSBnbml0bmlycCBkbmEgZWRvbiBlbm8gZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24qKHRuaXJwblx0cmFwIHlyYW5pZ2FtaSBlaHQgZG5hIGxhZXIgZWh0IDpyaWFwIGEgIyAgICAgICAgICApKWIgLGEoKGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0gYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},800:{x:"Create a single integer node with no successor.",in:"One integer n.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"−10⁹ ≤ n ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
`,t:[["Zero input","0",`0
NULL`],["Negative integer","-1",`-1
NULL`],["Positive integer","1000000000",`1000000000
NULL`,"max"],["Negative integer","-1000000000",`-1000000000
NULL`,"min"],["Negative integer","-100",`-100
NULL`],["Positive integer","1",`1
NULL`],["Positive integer","2",`2
NULL`],["Positive integer","10",`10
NULL`],["Positive integer","21",`21
NULL`],["Positive integer","22",`22
NULL`],["Positive integer","1000",`1000
NULL`],["Negative number","-333333334",`-333333334
NULL`,"neg"],["Spaces around the number and blank lines after it",`   0   

`,`0
NULL`,"layout"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"]],big:{plain:1,i:"1000000000"},s:"fV0iMDAwMDAwMDAwMSIsIjAwMDAwMDAwMSIsIjAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDEsMDAwMDAwMDAxLDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV0zNDAwLjAsMjQwMC4wLDQ3MDAuMFs6InlwIixdMDEsMDEsMDFbOiJzcGV0cyIsIi5zbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGVrYXQgdGkgZ25pdG5pcnAgZG5hIGVkb24gZW5vIGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpbihlZG9OID0gZWRvbm5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="},801:{x:"Create a single decimal node with no successor.",in:"One decimal x.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"−10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x = float(data[0])
`,real:1e-6,t:[["Zero input","0",`0
NULL`],["Negative decimal","-1.25",`-1.25
NULL`],["Positive integer","1000000",`1000000
NULL`,"max"],["Negative integer","-1000000",`-1000000
NULL`,"min"],["Positive integer","1",`1
NULL`],["Negative integer","-1",`-1
NULL`],["Negative decimal","-0.01",`-0.01
NULL`],["Positive decimal","0.01",`0.01
NULL`,"min"],["Positive decimal","2.5",`2.5
NULL`],["Positive integer","100",`100
NULL`],["Positive decimal","0.5",`0.5
NULL`],["Negative values","-7.5",`-7.5
NULL`,"neg"],["Spaces around the number and blank lines after it",`   0   

`,`0
NULL`,"layout"],["Text where a number should be","two",0,"bad"],["Almost a number","4..5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzQwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLnNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgZWthdCB0aSBnbml0bmlycCBkbmEgZWRvbiBlbm8gZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24odG5pcnBuXCl4KGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCldMFthdGFkKHRhb2xmID0geG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},802:{x:"Create a single point node with no successor.",in:"Decimal coordinates x, y.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All coordinates are zero","0 0",`0 0
NULL`],["On an axis","-2 0",`-2 0
NULL`],["Fractional coordinate","1.5 -3",`1.5 -3
NULL`],["Positive pair","1 1",`1 1
NULL`],["Negative first","-1 1",`-1 1
NULL`],["Both negative","-1 -1",`-1 -1
NULL`],["Negative second","1 -1",`1 -1
NULL`],["Vertical axis","0 4",`0 4
NULL`],["Horizontal axis","5 0",`5 0
NULL`],["Hundredths","0.01 -0.01",`0.01 -0.01
NULL`],["Boundary coordinates","-1000 1000",`-1000 1000
NULL`,"neg"],["Decimal pair","3.5 2.75",`3.5 2.75
NULL`],["Negative values","-7.5 -3",`-7.5 -3
NULL`,"neg"],["Largest allowed values","1000 1000",`1000 1000
NULL`,"max"],["Smallest allowed values","-1000 -1000",`-1000 -1000
NULL`,"min"],["Largest and smallest values in turn","1000 -1000",`1000 -1000
NULL`,"max"],["Values very close to zero","0.01 0.01",`0.01 0.01
NULL`,"min"],["One value on each line",`0
0`,`0 0
NULL`,"layout"],["Extra spaces and blank lines",`
0   0
`,`0 0
NULL`,"layout"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --1.5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzQwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLnNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgZWthdCB0aSBnbml0bmlycCBkbmEgZWRvbiBlbm8gZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24qKHRuaXJwblwpKXkgLHgoKGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},803:{x:"Store one student record in a node without a successor.",in:"One record containing name, integer marks for math and literature. The fourth field is the supplied mean.",out:"Print the stored record and then `NULL` on a new line.",lim:"Name up to 30 characters, both marks in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["All zero","An;0;0;0",`An;0;0;0
NULL`],["Half mark","Le Mai;8;9;8.5",`Le Mai;8;9;8.5
NULL`],["All marks are at the upper limit","Hoa;10;10;10",`Hoa;10;10;10
NULL`],["Mean 0.5","Bo;1;0;0.5",`Bo;1;0;0.5
NULL`],["Mean 1.5","Cy;2;1;1.5",`Cy;2;1;1.5
NULL`],["Mean 2.5","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5",`DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5
NULL`],["Mean 3.5","E;4;3;3.5",`E;4;3;3.5
NULL`],["Mean 4.5","Fin;5;4;4.5",`Fin;5;4;4.5
NULL`],["Mean 5.5","G;6;5;5.5",`G;6;5;5.5
NULL`],["Mean 6.5","Ho;7;6;6.5",`Ho;7;6;6.5
NULL`],["Mean 7.5","Ina;8;7;7.5",`Ina;8;7;7.5
NULL`],["Mean 8.5","J;9;8;8.5",`J;9;8;8.5
NULL`],["The longest name","Nguyen Thi Minh Khai Ha Noi VN;10;9;9.5",`Nguyen Thi Minh Khai Ha Noi VN;10;9;9.5
NULL`,"max"],["One field on each line",`Le Mai
8
9
8.5`,`Le Mai;8;9;8.5
NULL`,"layout"],["Spaces around the fields and blank lines",`
Le Mai ; 8 ; 9 ; 8.5
`,`Le Mai;8;9;8.5
NULL`,"layout"],["Text where a number should be","Le Mai;eight;9;8.5",0,"bad"],["Almost a number","Le Mai;8;9;8..5",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTgxMi4wWzoieXAiLF00NjNbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpKSluYWVtKHRhb2xmICwpZXJ1dGFyZXRpbCh0bmkgLClodGFtKHRuaSAsZW1hbih0bmVkdXRTKGVkb04gPSBlZG9ublxzZGxlaWYgPSBuYWVtICxlcnV0YXJldGlsICxodGFtICxlbWFublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCJcfSluYWVtLmZsZXMod29oc3s7fWVydXRhcmV0aWwuZmxlc3s7fWh0YW0uZmxlc3s7fWVtYW4uZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRhb2xmIDpuYWVtICAgIG5cdG5pIDplcnV0YXJldGlsICAgIG5cdG5pIDpodGFtICAgIG5ccnRzIDplbWFuICAgIG5cOnRuZWR1dFMgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIGVubyBla2FNIjoidCJ7WzoidHNpbCJ7"},804:{x:"Store one applicant record in a node without a successor.",in:"One record containing ID, name, decimal math, physics and chemistry marks. The sixth field is the supplied total.",out:"Print the stored record and then `NULL` on a new line.",lim:"ID up to 5 characters, name up to 30, each mark in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["All zero","A;An;0;0;0;0",`A;An;0;0;0;0
NULL`],["Decimal mark","T1;Mai Anh;7.5;8;9;24.5",`T1;Mai Anh;7.5;8;9;24.5
NULL`],["All marks are at the upper limit","X1234;Giang;10;10;10;30",`X1234;Giang;10;10;10;30
NULL`],["Total 10","R1;Mai Anh;1;0;9;10",`R1;Mai Anh;1;0;9;10
NULL`],["Total 11","R2;Giang;2;1;8;11",`R2;Giang;2;1;8;11
NULL`],["Total 12","R3;An;3;2;7;12",`R3;An;3;2;7;12
NULL`],["Total 13","R4;Mai Anh;4;3;6;13",`R4;Mai Anh;4;3;6;13
NULL`],["Total 14","R5;Giang;5;4;5;14",`R5;Giang;5;4;5;14
NULL`],["Total 15","R6;An;6;5;4;15",`R6;An;6;5;4;15
NULL`],["Total 16","R7;Mai Anh;7;6;3;16",`R7;Mai Anh;7;6;3;16
NULL`],["Total 17","R8;Giang;8;7;2;17",`R8;Giang;8;7;2;17
NULL`],["Total 18","R9;An;9;8;1;18",`R9;An;9;8;1;18
NULL`],["The longest name","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;10;10;10;30",`ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;10;10;10;30
NULL`,"max"],["One field on each line",`T1
Mai Anh
7.5
8
9
24.5`,`T1;Mai Anh;7.5;8;9;24.5
NULL`,"layout"],["Spaces around the fields and blank lines",`
T1 ; Mai Anh ; 7.5 ; 8 ; 9 ; 24.5
`,`T1;Mai Anh;7.5;8;9;24.5
NULL`,"layout"],["Text where a number should be","T1;Mai Anh;good;8;9;24.5",0,"bad"],["Almost a number","T1;Mai Anh;7.5;8;9,5;24.5",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTc0Mi4wWzoieXAiLF0xODRbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpKSlsYXRvdCh0YW9sZiAsKXlydHNpbWVoYyh0YW9sZiAsKXNjaXN5aHAodGFvbGYgLClodGFtKHRhb2xmICxlbWFuICxlZG9jKHRuYWNpbHBwQShlZG9OID0gZWRvbm5cc2RsZWlmID0gbGF0b3QgLHlydHNpbWVoYyAsc2Npc3locCAsaHRhbSAsZW1hbiAsZWRvY25cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwiXH0pbGF0b3QuZmxlcyh3b2hzezt9KXlydHNpbWVoYy5mbGVzKHdvaHN7O30pc2Npc3locC5mbGVzKHdvaHN7O30paHRhbS5mbGVzKHdvaHN7O31lbWFuLmZsZXN7O31lZG9jLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx0YW9sZiA6bGF0b3QgICAgblx0YW9sZiA6eXJ0c2ltZWhjICAgIG5cdGFvbGYgOnNjaXN5aHAgICAgblx0YW9sZiA6aHRhbSAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDp0bmFjaWxwcEEgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIGVubyBla2FNIjoidCJ7WzoidHNpbCJ7"},805:{x:"Store one room record in a node without a successor.",in:"One record containing room ID, name, decimal rate, integer bed count, occupancy flag.",out:"Print the stored record and then `NULL` on a new line.",lim:"ID up to 5 characters, name up to 30. Rate in [0, 10⁹], 1 to 100 beds, flag 0 for free or 1 for occupied.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["Free room","R;A;0;1;0",`R;A;0;1;0
NULL`],["Occupied","A12;Twin;25.5;2;1",`A12;Twin;25.5;2;1
NULL`],["Maximum beds","R1234;Hall;400;100;0",`R1234;Hall;400;100;0
NULL`],["Beds 1","R1;Twin;25.5;1;1",`R1;Twin;25.5;1;1
NULL`],["Beds 2","R2;Hall;400;2;0",`R2;Hall;400;2;0
NULL`],["Beds 3","R3;A;0;3;1",`R3;A;0;3;1
NULL`],["Beds 4","R4;Twin;25.5;4;0",`R4;Twin;25.5;4;0
NULL`],["Beds 5","R5;Hall;400;5;1",`R5;Hall;400;5;1
NULL`],["Beds 6","R6;A;0;6;0",`R6;A;0;6;0
NULL`],["Beds 7","R7;Twin;25.5;7;1",`R7;Twin;25.5;7;1
NULL`],["Beds 8","R8;Hall;400;8;0",`R8;Hall;400;8;0
NULL`],["Beds 9","R9;A;0;9;1",`R9;A;0;9;1
NULL`],["The longest name","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;1000000000;100;1",`ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;1000000000;100;1
NULL`,"max"],["One field on each line",`A12
Twin
25.5
2
1`,`A12;Twin;25.5;2;1
NULL`,"layout"],["Spaces around the fields and blank lines",`
A12 ; Twin ; 25.5 ; 2 ; 1
`,`A12;Twin;25.5;2;1
NULL`,"layout"],["Text where a number should be","A12;Twin;25.5;two;1",0,"bad"],["Almost a number","A12;Twin;25.5;2;0x1",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTI0Mi4wWzoieXAiLF0xMjRbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpKSlkZWlwdWNjbyh0bmkgLClzZGViKHRuaSAsKWV0YXIodGFvbGYgLGVtYW4gLGVkb2MobW9vUihlZG9OID0gZWRvbm5cc2RsZWlmID0gZGVpcHVjY28gLHNkZWIgLGV0YXIgLGVtYW4gLGVkb2NuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cIlx9ZGVpcHVjY28uZmxlc3s7fXNkZWIuZmxlc3s7fSlldGFyLmZsZXMod29oc3s7fWVtYW4uZmxlc3s7fWVkb2MuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRuaSA6ZGVpcHVjY28gICAgblx0bmkgOnNkZWIgICAgblx0YW9sZiA6ZXRhciAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDptb29SIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="},806:{x:"Create a single circle node with no successor.",in:"Decimals x, y, r for center and radius.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["Unit circle","0 0 1",`0 0 1
NULL`],["The center is away from the origin","-1 3 2",`-1 3 2
NULL`],["Small radius","1.5 -2 0.5",`1.5 -2 0.5
NULL`],["Radius 0.01","0 0 0.01",`0 0 0.01
NULL`],["Radius 1","1 1 1",`1 1 1
NULL`],["Radius 2","-1 1 2",`-1 1 2
NULL`],["Radius 3","-1 -1 3",`-1 -1 3
NULL`],["Radius 4","1 -1 4",`1 -1 4
NULL`],["Radius 1000","0 4 1000",`0 4 1000
NULL`],["Radius 0.5","5 0 0.5",`5 0 0.5
NULL`],["Radius 3.25","0.01 -0.01 3.25",`0.01 -0.01 3.25
NULL`],["Radius 5","-1000 1000 5",`-1000 1000 5
NULL`],["Radius 10","3.5 2.75 10",`3.5 2.75 10
NULL`],["Negative values","-7.5 -3 3",`-7.5 -3 3
NULL`,"neg"],["Largest allowed values","1000 1000 1000",`1000 1000 1000
NULL`,"max"],["Smallest allowed values","-1000 -1000 0.01",`-1000 -1000 0.01
NULL`,"min"],["Largest and smallest values in turn","1000 -1000 1000",`1000 -1000 1000
NULL`,"max"],["Smallest and largest values in turn","-1000 1000 0.01",`-1000 1000 0.01
NULL`,"neg"],["Values very close to zero","0.01 0.01 0.01",`0.01 0.01 0.01
NULL`,"min"],["One value on each line",`0
0
1`,`0 0 1
NULL`,"layout"],["Extra spaces and blank lines",`
0   0   1
`,`0 0 1
NULL`,"layout"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 2,5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDgwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLnNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgZWthdCB0aSBnbml0bmlycCBkbmEgZWRvbiBlbm8gZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24qKHRuaXJwblxzdWlkYXIgZWh0IGRuYSByZXRuZWMgZWh0ICMgICAgICAgKSlyICx5ICx4KChlZG9OID0gZWRvbm5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIGVubyBla2FNIjoidCJ7WzoidHNpbCJ7"}};
