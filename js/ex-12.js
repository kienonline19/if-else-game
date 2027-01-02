EX_BODY[12]={778:{x:"Define a generic list type and store integer values.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,"2 -1 2","odd"],["Text where a number should be",`3
2 -1 two`,0,"bad"],["Almost a number",`3
2 1O 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,692⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,692⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMS4wMSw0MDcuMCwxNTgwLjBbOiJ5cCIsXTkxMDAyMyw5MTAyMyw5MTIzWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKXNyZWJtdW4odHNpbCgqKHRuaXJwblwpdihkbmVwcGEuc3JlYm11biAgICBuXDphIG5pIHYgcm9mblwpKHRzaUxkZWtuaUwgPSBzcmVibXVublxuXG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgICAgIG5cZXVsYXYuZWRvbiBkbGVpeSAgICAgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgICAgIG5cZGFlaC5mbGVzID0gZWRvbiAgICAgICAgblxzZXVsYXYgZWh0IGhndW9yaHQga2xhdyApLi4uKih0bmlycCBybyApKHRzaWwgLHBvb2wgcm9mIGEgc3RlbCAjICAgICAgOilmbGVzKF9fcmV0aV9fIGZlZCAgICBuXG5cZWRvbiA9IGxpYXQuZmxlcyAgICAgICAgblxlZG9uID0gdHhlbi5saWF0LmZsZXMgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoLmZsZXMgICAgICAgICAgICBuXDplbm9OIHNpIGRhZWguZmxlcyBmaSAgICAgICAgblwpZXVsYXYoZWRvTiA9IGVkb24gICAgICAgIG5cOilldWxhdiAsZmxlcyhkbmVwcGEgZmVkICAgIG5cblxlbm9OID0gbGlhdC5mbGVzICAgICAgICBuXGVub04gPSBkYWVoLmZsZXMgICAgICAgIG5cOilmbGVzKF9fdGluaV9fIGZlZCAgICBuXGVweXQgeW5hIGZvIHNldWxhdiByb2Ygc2tyb3cgIyAgICAgICAgICAgIDp0c2lMZGVrbmlMIHNzYWxjblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDAoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBlbG9odyBlaHQgcm9mIHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},779:{x:"Build a singly linked list of fractions.",in:"Line 1 gives n. Each of the next n lines has one value. Integers p, q representing p/q.",out:"Print each node on its own line in input order, or `EMPTY`. Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"The count n is between 0 and 10⁴ inclusive. −10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 10**4:
    raise ValueError("n is out of range")
pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
if not all(-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0 for p, q in pairs):
    raise ValueError("a fraction is out of range")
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
-3 4`,"neg"],["Zeros between negative and positive values",`5
3 5
0 5
3 -5
0 -5
-3 5`,`3 5
0 1
-3 5
0 1
-3 5`,"zero"],["Largest and smallest values",`2
1000000 -1000000
-1000000 999999`,`-1 1
-1000000 999999`,"max"],["A single zero",`1
0 -1000000`,"0 1","one"],["Everything on one line","2 2 -4 3 5",`-1 2
3 5`,"layout"],["One value on each line",`2
2
-4
3
5`,`-1 2
3 5`,"layout"],["The same numbers, written in unusual ways",`+2
-01 002
+3 +04`,`-1 2
3 4`,"odd"],["Text where a number should be",`2
2 -4
3 hello`,0,"bad"],["Almost a number",`2
2 --4
3 5`,0,"bad"],["A negative count","-1",0,"out"],["The denominator is 0",`2
1 2
3 0`,0,"out"],["A number just below the limits",`1
-1000001 3`,0,"out"],["A number just above the limits",`1
1 1000001`,0,"out"],["One fraction more than the limits allow",`10001
⟦r,10001,1 2
⟧`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`2
1 2
3`,0,"miss"],["The last line is missing",`3
1 2
-3 4`,0,"miss"],["A number with 31 digits",`1
1000000000000000000000000000000 7`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{2n},1,1000000,779,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dNy4yMSw3NDkuMCwzNzkwLjBbOiJ5cCIsXTgxMDA4MSw4MTA4MSw4MTgxWzoic3BldHMiLCIuZWNubyBzZWRvbiBuIGVodCBmbyBoY2FlIHRpc2l2IHNrbmlsIGVodCBnbml3b2xsb2YgZG5hIHRzaWwgZWh0IGduaWRsaXVCIC5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgaGNhZSBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgLnJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVYgZ29sIG4oTyI6ImVtaXQiLCJuXHR4ZW4uZWRvbiA9IGVkb24gICAgblwpZXVsYXYuZWRvbioodG5pcnAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cZGFlaCA9IGVkb25uXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblwpXXNyaWFwIG5pIHEgLHAgcm9mIClxICxwKGVjdWRlclsoZGxpdWIgPSBkYWVoblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbm9pdGNhcmYgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNyaWFwIG5pIHEgLHAgcm9mIDAgPSEgcSBkbmEgNioqMDEgPTwgcSA9PCA2KiowMS0gZG5hIDYqKjAxID08IHAgPTwgNioqMDEtKGxsYSB0b24gZmluXF0pbihlZ25hciBuaSBpIHJvZiApKV0yICsgaSAqIDJbYXRhZCh0bmkgLCldMSArIGkgKiAyW2F0YWQodG5pKFsgPSBzcmlhcG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiB5cmV2ZSBuaSBlbHB1dCBBIjoidCJ7WzoidHNpbCJ7"},780:{x:"Build a singly linked list of complex numbers.",in:"Line 1 gives n. Each of the next n lines has one value. Decimals a, b for a + bi.",out:"Print each node on its own line in input order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 10**4:
    raise ValueError("n is out of range")
pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]
if not all(-1000 <= v <= 1000 for pair in pairs for v in pair):
    raise ValueError("a number is out of range")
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
-0.25 -1000`,"neg"],["Every pair of signs",`9
1.5 2
1.5 0
1.5 -2
0 2
0 0
0 -2
-1.5 2
-1.5 0
-1.5 -2`,`1.5 2
1.5 0
1.5 -2
0 2
0 0
0 -2
-1.5 2
-1.5 0
-1.5 -2`,"zero"],["Largest and smallest values",`2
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
1 -2.5`,"layout"],["The same numbers, written in unusual ways",`+2
-1.50 002
+.5 1e2`,`-1.5 2
0.5 100`,"odd"],["Text where a number should be",`2
0 0
1 ?`,0,"bad"],["Almost a number",`2
0 3.5a
1 -2.5`,0,"bad"],["A negative count","-1",0,"out"],["A number just below the limits",`1
-1000.01 3`,0,"out"],["A number just above the limits",`1
1 1000.01`,0,"out"],["One number more than the limits allow",`10001
⟦r,10001,1 2
⟧`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`2
1 2
3`,0,"miss"],["A number too large for a float",`1
1e400 7`,0,"over"],["nan, which stands for “not a number”",`1
1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2`,0,"over"]],big:{tpl:`{n}
⟦d,{2n},-1000,1000,780,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMy44MSw0Mi4xLDcyMS4wWzoieXAiLF02MTAwNzEsNjEwNzEsNjE3MVs6InNwZXRzIiwiLnNlZG9uIG4gc2Rsb2ggdHNpbCBlaFQgLmVjbm8gZWRvbiBoY2FlIHN0aXNpdiBza25pbCBlaHQgZ25pd29sbG9GIC5ud29uayBzeWF3bGEgc2kgZWRvbiB0c2FsIGVodCBlc3VhY2ViICxldWxhdiBoY2FlIHJvZiBwZXRzIGVubyBzZWthdCB0c2lsIGVodCBnbmlkbGl1QiI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblx0eGVuLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24qKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHduXGRhZWggPSBlZG9ublwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cdHJhcCB5cmFuaWdhbWkgZWh0IGRuYSBsYWVyIGVodCA6cmlhcCBhIHNpIGV1bGF2IGhjYWUgIyAgICAgICAgICApc3JpYXAoZGxpdWIgPSBkYWVoblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilyaWFwIG5pIHYgcm9mIHNyaWFwIG5pIHJpYXAgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblxdKW4oZWduYXIgbmkgaSByb2YgKSldMiArIGkgKiAyW2F0YWQodGFvbGYgLCldMSArIGkgKiAyW2F0YWQodGFvbGYoWyA9IHNyaWFwblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPTwgbiA9PCAwIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24geXJldmUgbmkgcmlhcCBBIjoidCJ7WzoidHNpbCJ7"},781:{x:"Create a fresh empty list. Apply the given number of front insertions in order.",in:"An integer array, possibly empty.",out:"Print the initial size on line 1, then the final list or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"one"],["One negative value among positive ones",`4
4 9 -2 6`,`0
6 -2 9 4`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`0
-6 2 -9 -4`,"neg"],["Only zeros",`4
0 0 0 0`,`0
0 0 0 0`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0
-4 0 -3 0`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0
5 0 3 0`,"zero"],["A single zero",`1
0`,`0
0`,"zero"],["Everything on one line","3 2 -1 2",`0
2 -1 2`,"layout"],["One value on each line",`3
2
-1
2`,`0
2 -1 2`,"layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,`0
2 -1 2`,"odd"],["Text where a number should be",`3
2 -1 five`,0,"bad"],["Almost a number",`3
2 2.0 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,695⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,695⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMy4wMSwxMzcuMCwzNTcwLjBbOiJ5cCIsXTcxMDA2Miw3MTA2Miw3MTYyWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAucmVkcm8gZXRpc29wcG8gZWh0IG5pIHR1byBlbW9jIHNldWxhdiBlaFQgLnNpIHRzaWwgZWh0IGdub2wgcmV2ZXdvaCAsc3BldHMgZm8gcmVibXVuIGRleGlmIGEgc2VrYXQgdG5vcmYgZWh0IHRhIG5vaXRyZXNuaSBoY2FFIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClkYWVoKHdvaHNuXDEgPSsgZXppcyAgICBuXGVkb24gPSBkYWVoICAgIG5cd29uIGRub2NlcyBzZW1vYyBlZG9uIHRzcmlmIGRsbyBlaHQgIyAgICAgICAgIGRhZWggPSB0eGVuLmVkb24gICAgblwpdihlZG9OID0gZWRvbiAgICBuXDphIG5pIHYgcm9mblwpZXppcyh0bmlycG5cMCA9IGV6aXNuXHNlZG9uIG9uIHNhaCB0c2lsIGhzZXJmIGEgIyAgICAgICAgICAgICAgICAgIGVub04gPSBkYWVoblxuXG5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycCAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICBuXF1bID0gc2V1bGF2ICAgIG5cc2V1bGF2IGVodCB0bmlycCBkbmEgc2tuaWwgZWh0IHdvbGxvZiAjICAgICAgICAgICAgICA6KWVkb24od29ocyBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltKCBkbmEgYSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMCggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c3JpZiBlZG9uIHdlbiB5cmV2ZSB0dVAiOiJ0IntbOiJ0c2lsIns="},782:{x:"Create a single generic node with no successor.",in:"A text value on one line.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"1 to 50 printable characters.",rd:`import sys

text = sys.stdin.read()
value = text.strip("\\n")
if not (1 <= len(value) <= 50 and value.isprintable()):
    raise ValueError("this is not one line of text")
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
NULL`,"layout"],["A tab, which is no printable character","Red	fox",0,"out"],["Two lines",`Red
fox`,0,"out"],["One character more than the limits allow","⟦r,7,Red fox⟧Ox",0,"out"],["No input at all","",0,"miss"],["Only blank lines",`

`,0,"miss"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzQwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLnRpIG90IGVjbmVyZWZlciBhIHNwZWVrIGVkb24gZWhUIC5zcmV0Y2FyYWhjIDA1IHRzb20gdGEgLHR4ZXQgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpZXVsYXYoZWRvTiA9IGVkb25uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSJcdHhldCBmbyBlbmlsIGVubyB0b24gc2kgc2lodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkoZWxiYXRuaXJwc2kuZXVsYXYgZG5hIDA1ID08IClldWxhdihuZWwgPTwgMSggdG9uIGZpblwpIlxuXFwiXChwaXJ0cy50eGV0ID0gZXVsYXZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="},783:{x:"Create a single fraction node with no successor.",in:"Integers p, q representing p/q.",out:"Print its stored fields in reduced form. Print the reduced numerator and positive denominator, using 0 1 for zero. On the next line print `NULL`.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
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
NULL`,"layout"],["The same numbers, written in unusual ways","-0 005",`0 1
NULL`,"odd"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 3.5",0,"bad"],["p is just below its limits","-1000001 5",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 -1000000000000000000000000000000",0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dMTkwMC4wWzoieXAiLF05MVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIC5yZWJtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKWV1bGF2LnR4ZW4uZWRvbiBlc2xlIGVub04gc2kgdHhlbi5lZG9uIGZpICJcTExVTiJcKHRuaXJwblwuZW5vTiBzaSB0eGVuICxyb3NzZWNjdXMgb24gaHRpVyAjblwpZXVsYXYuZWRvbioodG5pcnBuXCkpcSAscChlY3VkZXIoZWRvTiA9IGVkb25uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cZyAvLyBxICxnIC8vIHAgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5ccm90YW5pbW9uZWQgZXZpdGlzb3AgYSBodGl3ICxzbXJldCB0c2V3b2wgIyAgICAgICAgICAgIDopcSAscChlY3VkZXIgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHEgcm8gcCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAgPSEgcSBkbmEgNioqMDEgPTwgcSA9PCA2KiowMS0gZG5hIDYqKjAxID08IHAgPTwgNioqMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="},L01:{x:"Insert x at the front of the list.",in:"An integer array, possibly empty. The last line gives integer x.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
if not (0 <= n <= 10**5 and -10**6 <= x <= 10**6):
    raise ValueError("n or x is out of range")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
-2`,"-2 4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
-9`,"-9 -4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0
0`,"0 0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
0`,"0 0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5
0`,"0 0 3 0 5","zero"],["A single zero",`1
0
0`,"0 0","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"0 -5 5 0 -2 2 0 -6","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"-3 -5 5 0 -2 2 0 -6","neg"],["Everything on one line","2 2 -3 0","0 2 -3","layout"],["One value on each line",`2
2
-3
0`,"0 2 -3","layout"],["The same numbers, written in unusual ways",`+2
002 -03
+0`,"0 2 -3","odd"],["Text where a number should be",`2
2 -3
two`,0,"bad"],["Almost a number",`2
2 1O
0`,0,"bad"],["A number just below the limits",`2
-1000001 -3
0`,0,"out"],["A number just above the limits",`2
2 -3
1000001`,0,"out"],["A negative count",`-1
0`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,698⟧
0`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
2
0`,0,"miss"],["The last number is missing",`2
2 -3
`,0,"miss"],["A number with 31 digits",`2
2 -3
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -3
0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,698⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODIuOSwxNDYuMCwzMzYwLjBbOiJ5cCIsXTcyMDA2Miw3MjA2Miw3MjYyWzoic3BldHMiLCIuc2Vkb24gMSArIG4gc2Rsb2ggdHNpbCBlaFQgLmVjbm8gZWRvbiBoY2FlIHRpc2l2IHRpIGduaXRuaXJwIGRuYSB0c2lsIGVodCBnbmlkbGl1QiAuc3BldHMgZm8gcmVibXVuIGRleGlmIGEgc2VrYXQgZmxlc3RpIG5vaXRyZXNuaSBlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRhZWgod29oc25cZWRvbiA9IGRhZWhuXHdvbiBkbm9jZXMgc2Vtb2MgZWRvbiB0c3JpZiBkbG8gZWh0ICMgICAgICAgICAgICAgZGFlaCA9IHR4ZW4uZWRvbm5cKXgoZWRvTiA9IGVkb25uXClhKGRsaXViID0gZGFlaG5cblxuXCkpXSJcWVRQTUUiXFsgcm8gc2V1bGF2KCoodG5pcnAgICAgblx0eGVuLmVkb24gPSBlZG9uICAgICAgICBuXClldWxhdi5lZG9uKGRuZXBwYS5zZXVsYXYgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgblxdWyA9IHNldWxhdiAgICBuXHNldWxhdiBlaHQgdG5pcnAgZG5hIHNrbmlsIGVodCB3b2xsb2YgIyAgICAgICAgICAgICAgOillZG9uKHdvaHMgZmVkblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0oIGRuYSBhIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPTwgeCA9PCA2KiowMS0gZG5hIDUqKjAxID08IG4gPTwgMCggdG9uIGZpblwpXTEgKyBuW2F0YWQodG5pID0geG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZGFlaCBkbG8gZWh0IG90IGVkb24gd2VuIGVodCBrbmlMIjoidCJ7WzoidHNpbCJ7"},784:{x:"Traverse the nodes from head to tail.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,"2 -1 2","odd"],["Text where a number should be",`3
2 -1 hello`,0,"bad"],["Almost a number",`3
2 --4 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,699⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,699⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNDkuOSw5NTYuMCwxMjcwLjBbOiJ5cCIsXTYxMDA2Miw2MTA2Miw2MTYyWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc2V1bGF2KCoodG5pcnBuXHR4ZW4uZWRvbiA9IGVkb24gICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgIG5cZW5vIHR4ZW4gb24gc2FoIGVkb24gdHNhbCBlaHQgIyAgICAgIDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3blwpYShkbGl1YiA9IGVkb25uXF1bID0gc2V1bGF2blxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0oIGRuYSBhIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAwKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNrbmlsIGVodCB3b2xsb0YiOiJ0IntbOiJ0c2lsIns="},785:{x:"Print a singly linked list of fractions.",in:"Line 1 gives n. Each of the next n lines has one value. Integers p, q representing p/q.",out:"Print each node on its own line in input order, or `EMPTY`. Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"The count n is between 0 and 10⁴ inclusive. −10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 10**4:
    raise ValueError("n is out of range")
pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
if not all(-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0 for p, q in pairs):
    raise ValueError("a fraction is out of range")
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
-3 4`,"neg"],["Zeros between negative and positive values",`5
3 5
0 5
3 -5
0 -5
-3 5`,`3 5
0 1
-3 5
0 1
-3 5`,"zero"],["Largest and smallest values",`2
1000000 -1000000
-1000000 999999`,`-1 1
-1000000 999999`,"max"],["A single zero",`1
0 -1000000`,"0 1","one"],["Everything on one line","2 2 4 1 -2",`1 2
-1 2`,"layout"],["One value on each line",`2
2
4
1
-2`,`1 2
-1 2`,"layout"],["The same numbers, written in unusual ways",`+2
-01 002
+3 +04`,`-1 2
3 4`,"odd"],["Text where a number should be",`2
2 4
1 ?`,0,"bad"],["Almost a number",`2
2 5a
1 -2`,0,"bad"],["A negative count","-1",0,"out"],["The denominator is 0",`2
1 2
3 0`,0,"out"],["A number just below the limits",`1
-1000001 3`,0,"out"],["A number just above the limits",`1
1 1000001`,0,"out"],["One fraction more than the limits allow",`10001
⟦r,10001,1 2
⟧`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`2
1 2
3`,0,"miss"],["The last line is missing",`3
1 2
-3 4`,0,"miss"],["A number with 31 digits",`1
1000000000000000000000000000000 7`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{2n},1,1000000,779,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dOC4zMSw1MC4xLDU5MC4wWzoieXAiLF04MTAwODEsODEwODEsODE4MVs6InNwZXRzIiwiLmVjbm8gc2Vkb24gbiBlaHQgZm8gaGNhZSB0aXNpdiBza25pbCBlaHQgZ25pd29sbG9mIGRuYSB0c2lsIGVodCBnbmlkbGl1QiAuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGhjYWUgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIC5yb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiluKE8iOiJlY2FwcyIsIilWIGdvbCBuKE8iOiJlbWl0Iiwiblx0eGVuLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24qKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHduXGRhZWggPSBlZG9ublwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cKV1zcmlhcCBuaSBxICxwIHJvZiApcSAscChlY3VkZXJbKGRsaXViID0gZGFlaG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cZyAvLyBxICxnIC8vIHAgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5ccm90YW5pbW9uZWQgZXZpdGlzb3AgYSBodGl3ICxzbXJldCB0c2V3b2wgIyAgICAgICAgICAgIDopcSAscChlY3VkZXIgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG5vaXRjYXJmIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzcmlhcCBuaSBxICxwIHJvZiAwID0hIHEgZG5hIDYqKjAxID08IHEgPTwgNioqMDEtIGRuYSA2KiowMSA9PCBwID08IDYqKjAxLShsbGEgdG9uIGZpblxdKW4oZWduYXIgbmkgaSByb2YgKSldMiArIGkgKiAyW2F0YWQodG5pICwpXTEgKyBpICogMlthdGFkKHRuaShbID0gc3JpYXBuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA9PCBuID08IDAgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVkb24geXJldmUgbmkgZWxwdXQgQSI6InQie1s6InRzaWwiew=="},786:{x:"Read integer values into a generic linked list.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,"2 -1 2","odd"],["Text where a number should be",`3
2 -1 five`,0,"bad"],["Almost a number",`3
2 2.0 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,701⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,701⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dOC4wMSw3NzcuMCw0NDgwLjBbOiJ5cCIsXTEyMDAyMywxMjAyMywxMjIzWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKSlhdGFkKGRhZXIudHNpTGRla25pTCh0c2lsKCoodG5pcnBuXG5cblx0eGVuLmVkb24gPSBlZG9uICAgICAgICAgICAgblxldWxhdi5lZG9uIGRsZWl5ICAgICAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICAgICAgblxkYWVoLmZsZXMgPSBlZG9uICAgICAgICBuXHNldWxhdiBlaHQgaGd1b3JodCBrbGF3ICkuLi4qKHRuaXJwIHJvICkodHNpbCAscG9vbCByb2YgYSBzdGVsICMgICAgICA6KWZsZXMoX19yZXRpX18gZmVkICAgIG5cblxzcmVibXVuIG5ydXRlciAgICAgICAgblwpdihkbmVwcGEuc3JlYm11biAgICAgICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICAgICAgblwpKHNsYyA9IHNyZWJtdW4gICAgICAgIG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgICAgIG5cOik2KiowMSA+IClzZXVsYXYoeGFtIHJvIDYqKjAxLSA8IClzZXVsYXYobmltKCBkbmEgc2V1bGF2IGZpICAgICAgICBuXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgICAgICBuXDopbiA9PSApc2V1bGF2KG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAwKCB0b24gZmkgICAgICAgIG5cKSldMSArIG46MVtzZHJvdyAsdG5pKHBhbSh0c2lsID0gc2V1bGF2ICAgICAgICBuXCldMFtzZHJvdyh0bmkgPSBuICAgICAgICBuXHNldWxhdiBmbyByZWJtdW4gZWh0IHNpIGRyb3cgdHNyaWYgZWh0ICMgICAgOilzZHJvdyAsc2xjKGRhZXIgZmVkICAgIG5cZG9odGVtc3NhbGNAICAgIG5cblxlZG9uID0gbGlhdC5mbGVzICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQuZmxlcyAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWguZmxlcyAgICAgICAgICAgIG5cOmVub04gc2kgZGFlaC5mbGVzIGZpICAgICAgICBuXClldWxhdihlZG9OID0gZWRvbiAgICAgICAgblw6KWV1bGF2ICxmbGVzKGRuZXBwYSBmZWQgICAgblxuXGVub04gPSBsaWF0LmZsZXMgICAgICAgIG5cZW5vTiA9IGRhZWguZmxlcyAgICAgICAgblw6KWZsZXMoX190aW5pX18gZmVkICAgIG5cZXB5dCB5bmEgZm8gc2V1bGF2IHJvZiBza3JvdyAjICAgICAgICAgICAgOnRzaUxkZWtuaUwgc3NhbGNuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBzZGFlciB0YWh0IHRzaWwgQSI6InQie1s6InRzaWwiew=="},787:{x:"Build a linked list, display it and add its values.",in:"An integer array, possibly empty.",out:"Print the list or `EMPTY` on line 1, then the sum on line 2.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"one"],["One negative value among positive ones",`4
4 9 -2 6`,`4 9 -2 6
17`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-4 -9 2 -6
-17`,"neg"],["Only zeros",`4
0 0 0 0`,`0 0 0 0
0`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0 -3 0 -4
-7`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0 3 0 5
8`,"zero"],["A single zero",`1
0`,`0
0`,"zero"],["Everything on one line","3 2 -1 2",`2 -1 2
3`,"layout"],["One value on each line",`3
2
-1
2`,`2 -1 2
3`,"layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,`2 -1 2
3`,"odd"],["Text where a number should be",`3
2 -1 abc`,0,"bad"],["Almost a number",`3
2 12x 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,702⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,702⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMS4xMSwxNTcuMCw5NjcwLjBbOiJ5cCIsXTIyMDAwMywyMjAwMywyMjAzWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdHhlbi5lZG9uID0gZWRvbiAgICBuXGV1bGF2LmVkb24gPSsgbGF0b3QgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cZGFlaCA9IGVkb25uXDAgPSBsYXRvdG5cKWRhZWgod29oc25cKWEoZGxpdWIgPSBkYWVoblxuXG5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycCAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICBuXF1bID0gc2V1bGF2ICAgIG5cc2V1bGF2IGVodCB0bmlycCBkbmEgc2tuaWwgZWh0IHdvbGxvZiAjICAgICAgICAgICAgICA6KWVkb24od29ocyBmZWRuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDAoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNpd3Qgc2tuaWwgZWh0IHdvbGxvRiI6InQie1s6InRzaWwiew=="},788:{x:"Is the given linked list empty?",in:"An integer array, possibly empty.",out:"Print 1 for yes and 0 for no.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"0","one"],["One negative value among positive ones",`4
4 9 -2 6`,"0","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 -1 2","0","layout"],["One value on each line",`3
2
-1
2`,"0","layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,"0","odd"],["Text where a number should be",`3
2 -1 x`,0,"bad"],["Almost a number",`3
2 3.5 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,703⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,703⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNTMsMTEuMyw1OTEuMFs6InlwIixdMzEwMDAwMSwzMTAwMDEsMzEwMDFbOiJzcGV0cyIsIi5lY25vIHNldWxhdiBuIGVodCBmbyBoY2FlIHN0aXNpdiB0c2lsIGVodCBnbmlkbGl1QiAucGV0cyBlbm8gc2VrYXQgdHNldCBlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cZWRvbiB0c3JpZiBvbiBzYWggdHNpbCB5dHBtZSBuYSAjICAgKTAgZXNsZSBlbm9OIHNpIClhKGRsaXViIGZpIDEodG5pcnBuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDAoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZGFlaCBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},789:{x:"Insert x at the end of the list.",in:"An integer array, possibly empty. The last line gives integer x.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
x = int(data[n + 1])
if not (0 <= n <= 10**5 and -10**6 <= x <= 10**6):
    raise ValueError("n or x is out of range")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
-2`,"4 9 -2 6 -2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
-9`,"-4 -9 2 -6 -9","neg"],["Only zeros",`4
0 0 0 0
0`,"0 0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
0`,"0 -3 0 -4 0","zero"],["Zeros and positive values",`4
0 3 0 5
0`,"0 3 0 5 0","zero"],["A single zero",`1
0
0`,"0 0","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
0`,"-5 5 0 -2 2 0 -6 0","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
-3`,"-5 5 0 -2 2 0 -6 -3","neg"],["Everything on one line","2 2 -3 0","2 -3 0","layout"],["One value on each line",`2
2
-3
0`,"2 -3 0","layout"],["The same numbers, written in unusual ways",`+2
002 -03
+0`,"2 -3 0","odd"],["Text where a number should be",`2
2 -3
two`,0,"bad"],["Almost a number",`2
2 1O
0`,0,"bad"],["A number just below the limits",`2
-1000001 -3
0`,0,"out"],["A number just above the limits",`2
2 -3
1000001`,0,"out"],["A negative count",`-1
0`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,704⟧
0`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
2
0`,0,"miss"],["The last number is missing",`2
2 -3
`,0,"miss"],["A number with 31 digits",`2
2 -3
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -3
0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,704⟧
1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMy4wMSwyNjcuMCw2MDgwLjBbOiJ5cCIsXTEzMDAwMywxMzAwMywxMzAzWzoic3BldHMiLCIuZWNubyBlZG9uIGhjYWUgdGlzaXYgdGkgZ25pdG5pcnAgZG5hIHRpIGduaWRsaXVCIC5lZG9uIHRzYWwgc3RpIHN3b25rIHRzaWwgZWh0IGVzdWFjZWIgLHNwZXRzIGZvIHJlYm11biBkZXhpZiBhIHNla2F0IGZsZXN0aSBub2l0cmVzbmkgZWhUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClzcmVibXVuKih0bmlycG5cbGlhdCBzdGkgc3dvbmsgdHNpbCBlaHQgOmtsYXcgb24gIyAgICAgICAgICAgICl4KGRuZXBwYS5zcmVibXVublwpdihkbmVwcGEuc3JlYm11biAgICBuXDphIG5pIHYgcm9mblwpKHRzaUxkZWtuaUwgPSBzcmVibXVublxuXG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgICAgIG5cZXVsYXYuZWRvbiBkbGVpeSAgICAgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgICAgIG5cZGFlaC5mbGVzID0gZWRvbiAgICAgICAgblxzZXVsYXYgZWh0IGhndW9yaHQga2xhdyApLi4uKih0bmlycCBybyApKHRzaWwgLHBvb2wgcm9mIGEgc3RlbCAjICAgICAgOilmbGVzKF9fcmV0aV9fIGZlZCAgICBuXG5cZWRvbiA9IGxpYXQuZmxlcyAgICAgICAgblxlZG9uID0gdHhlbi5saWF0LmZsZXMgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoLmZsZXMgICAgICAgICAgICBuXDplbm9OIHNpIGRhZWguZmxlcyBmaSAgICAgICAgblwpZXVsYXYoZWRvTiA9IGVkb24gICAgICAgIG5cOilldWxhdiAsZmxlcyhkbmVwcGEgZmVkICAgIG5cblxlbm9OID0gbGlhdC5mbGVzICAgICAgICBuXGVub04gPSBkYWVoLmZsZXMgICAgICAgIG5cOilmbGVzKF9fdGluaV9fIGZlZCAgICBuXGVweXQgeW5hIGZvIHNldWxhdiByb2Ygc2tyb3cgIyAgICAgICAgICAgIDp0c2lMZGVrbmlMIHNzYWxjblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB4IHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA9PCB4ID08IDYqKjAxLSBkbmEgNSoqMDEgPTwgbiA9PCAwKCB0b24gZmluXCldMSArIG5bYXRhZCh0bmkgPSB4blwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIHRzYWwgZWh0IHJlYm1lbWVSIjoidCJ7LH1dNjMuOSw2NTYuMCw4MTcwLjBbOiJ5cCIsXTcyMDA4Miw3MjA4Miw3MjgyWzoic3BldHMiLCIuc2Vkb24gMSArIG4gc2Rsb2ggdHNpbCBlaFQgLnRyZXNuaSBuYWMgdGkgZXJvZmViIHNlZG9uIG4gbGxhIHN0aXNpdiBrbGF3IGVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZGFlaCh3b2hzblwpeChlZG9OID0gdHhlbi5lZG9uICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblw6ZW5vTiB0b24gc2kgdHhlbi5lZG9uIGVsaWh3ICAgIG5cZGFlaCA9IGVkb24gICAgblw6ZXNsZW5cKXgoZWRvTiA9IGRhZWggICAgblxlbm8geWxubyBlaHQgc2kgZWRvbiB3ZW4gZWh0ICMgICAgICAgICAgICAgOmVub04gc2kgZGFlaCBmaW5cKWEoZGxpdWIgPSBkYWVoblxuXG5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycCAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICBuXF1bID0gc2V1bGF2ICAgIG5cc2V1bGF2IGVodCB0bmlycCBkbmEgc2tuaWwgZWh0IHdvbGxvZiAjICAgICAgICAgICAgICA6KWVkb24od29ocyBmZWRuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB4IHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA9PCB4ID08IDYqKjAxLSBkbmEgNSoqMDEgPTwgbiA9PCAwKCB0b24gZmluXCldMSArIG5bYXRhZCh0bmkgPSB4blwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIHRzYWwgZWh0IG90IGtsYVciOiJ0IntbOiJ0c2lsIns="},790:{x:"Insert x after node k.",in:"One integer array A. The last line gives integers k, x.",out:"Print the linked values in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k, x = map(int, data[n + 1:n + 3])
if not (1 <= n <= 10**5 and 1 <= k <= n and -10**6 <= x <= 10**6):
    raise ValueError("n, k or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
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
1 -1000000`,"-1000000 -1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
3 -2`,"4 9 -2 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
3 -9`,"-4 -9 2 -9 -6","neg"],["Only zeros",`4
0 0 0 0
3 0`,"0 0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4
3 0`,"0 -3 0 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5
3 0`,"0 3 0 0 5","zero"],["A single zero",`1
0
1 0`,"0 0","zero"],["x is 0",`7
-5 5 0 -2 2 0 -6
4 0`,"-5 5 0 -2 0 2 0 -6","zero"],["x is negative",`7
-5 5 0 -2 2 0 -6
4 -3`,"-5 5 0 -2 -3 2 0 -6","neg"],["Everything on one line","3 1 2 2 2 -1","1 2 -1 2","layout"],["One value on each line",`3
1
2
2
2
-1`,"1 2 -1 2","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +2
002 -01`,"1 2 -1 2","odd"],["Text where a number should be",`3
1 2 2
2 hello`,0,"bad"],["Almost a number",`3
1 2 --4
2 -1`,0,"bad"],["A number just below the limits",`3
-1000001 2 2
2 -1`,0,"out"],["A number just above the limits",`3
1 2 2
2 1000001`,0,"out"],["k is just below its limits",`3
1 2 2
0 -1`,0,"out"],["k is just above its limits",`3
1 2 2
4 -1`,0,"out"],["k is negative",`3
1 2 2
-3 -1`,0,"out"],["No numbers: the count is 0",`0
2 -1`,0,"out"],["A negative count",`-1
2 -1`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,705⟧
2 -1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2
2 -1`,0,"miss"],["The last number is missing",`3
1 2 2
2`,0,"miss"],["A number with 31 digits",`3
1 2 2
2 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 2
2 -1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,705⟧
{h} 1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODguOSw2NDYuMCw5NzYwLjBbOiJ5cCIsXTcyMDA4Miw3MjA4Miw3MjgyWzoic3BldHMiLCIuc2Vkb24gMSArIG4gc2Rsb2ggdHNpbCBlaFQgLnJlYm11biBkZXhpZiBhIHNla2F0IGVkb24gd2VuIGVodCBnbmlrbmlsIGRuYSAsc3BldHMgMSCSiOIgbiB0c29tIHRhIHNla2F0IGsgZWRvbiBvdCBrbGF3IGVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZGFlaCh3b2hzblxlbm8gd2VuIGVodCBvdCBrIGVkb24ga25pbCBuZWh0ICMgICAgICAgICAgICAgIHdlbiA9IHR4ZW4uZWRvbm5cdHNpbCBlaHQgZm8gdHNlciBlaHQgb3QgZWRvbiB3ZW4gZWh0IGtuaWwgdHNyaWYgIyAgICAgICAgIHR4ZW4uZWRvbiA9IHR4ZW4ud2VublwpeChlZG9OID0gd2Vublx0eGVuLmVkb24gPSBlZG9uICAgIG5cayBlZG9uIG90IGtsYXcgIyAgICAgICA6KTEgLSBrKGVnbmFyIG5pIF8gcm9mblxkYWVoID0gZWRvbm5cKWEoZGxpdWIgPSBkYWVoblxuXG5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycCAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICBuXF1bID0gc2V1bGF2ICAgIG5cc2V1bGF2IGVodCB0bmlycCBkbmEgc2tuaWwgZWh0IHdvbGxvZiAjICAgICAgICAgICAgICA6KWVkb24od29ocyBmZWRuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBrICxuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPTwgeCA9PCA2KiowMS0gZG5hIG4gPTwgayA9PCAxIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0zICsgbjoxICsgblthdGFkICx0bmkocGFtID0geCAsa25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwia25pbCBuZWh0ICxrIGVkb24gb3Qga2xhVyI6InQie1s6InRzaWwiew=="},791:{x:"Insert x before node k.",in:"One integer array A. The last line gives integers k, x.",out:"Print the linked values in order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
k, x = map(int, data[n + 1:n + 3])
if not (1 <= n <= 10**5 and 1 <= k <= n and -10**6 <= x <= 10**6):
    raise ValueError("n, k or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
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
4 -3`,"-5 5 0 -3 -2 2 0 -6","neg"],["Everything on one line","3 1 2 2 2 -1","1 -1 2 2","layout"],["One value on each line",`3
1
2
2
2
-1`,"1 -1 2 2","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +2
002 -01`,"1 -1 2 2","odd"],["Text where a number should be",`3
1 2 2
2 ?`,0,"bad"],["Almost a number",`3
1 2 5a
2 -1`,0,"bad"],["A number just below the limits",`3
-1000001 2 2
2 -1`,0,"out"],["A number just above the limits",`3
1 2 2
2 1000001`,0,"out"],["k is just below its limits",`3
1 2 2
0 -1`,0,"out"],["k is just above its limits",`3
1 2 2
4 -1`,0,"out"],["k is negative",`3
1 2 2
-3 -1`,0,"out"],["No numbers: the count is 0",`0
2 -1`,0,"out"],["A negative count",`-1
2 -1`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,706⟧
2 -1`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2
2 -1`,0,"miss"],["The last number is missing",`3
1 2 2
2`,0,"miss"],["A number with 31 digits",`3
1 2 2
2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 2
2 -1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,706⟧
{h} 1`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTguOSw3NDYuMCwyODYwLjBbOiJ5cCIsXTYyMDA4Miw2MjA4Miw2MjgyWzoic3BldHMiLCIuc2Vkb24gMSArIG4gc2Rsb2ggdHNpbCBlaFQgLnJlYm11biBkZXhpZiBhIHNla2F0IGVkb24gd2VuIGVodCBnbmlrbmlsIGRuYSAsc3BldHMgMSCSiOIgbiB0c29tIHRhIHNla2F0IGsgZWRvbiBvdCBrbGF3IGVoVCAucmVpbHJhZSBlZG9uIGVubyBwb3RzIG90IHNhaCBrbGF3IGVodCBvcyAsZHJhd3JvZiBvZyB5bG5vIHNrbmlsIGVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZGFlaCh3b2hzblx3ZW4gPSB0eGVuLmVkb24gICAgblx0eGVuLmVkb24gPSB0eGVuLndlbiAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cayBlZG9uIGVyb2ZlYiBlZG9uIGVodCBvdCBrbGF3ICMgICA6KTIgLSBrKGVnbmFyIG5pIF8gcm9mICAgIG5cZGFlaCA9IGVkb24gICAgblw6ZXNsZW5cd2VuID0gZGFlaCAgICBuXGRhZWggPSB0eGVuLndlbiAgICBuXGVubyB0c3JpZiBlaHQgc2Vtb2NlYiBlZG9uIHdlbiBlaHQgIyAgICAgICAgICAgICAgICAgICA6MSA9PSBrIGZpblwpeChlZG9OID0gd2VublwpYShkbGl1YiA9IGRhZWhuXG5cblwpKV0iXFlUUE1FIlxbIHJvIHNldWxhdigqKHRuaXJwICAgIG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgblwpZXVsYXYuZWRvbihkbmVwcGEuc2V1bGF2ICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGVsaWh3ICAgIG5cXVsgPSBzZXVsYXYgICAgblxzZXVsYXYgZWh0IHRuaXJwIGRuYSBza25pbCBlaHQgd29sbG9mICMgICAgICAgICAgICAgIDopZWRvbih3b2hzIGZlZG5cblxuXGRhZWggbnJ1dGVyICAgIG5cdGkgZG5paGViIG9nIG5hYyBlbm8gdHhlbiBlaHQgdGFodCBvcyAsZWRvbiB0c2FsIGVodCByZWJtZW1lciAjICAgICAgICAgIGVkb24gPSBsaWF0ICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoICAgICAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgICAgICBuXCl2KGVkb04gPSBlZG9uICAgICAgICBuXDpzZXVsYXYgbmkgdiByb2YgICAgblxlbm9OID0gbGlhdCA9IGRhZWggICAgblxlZG9uIHRzcmlmIGVodCBucnV0ZXIgZG5hIHJlZHJvIG5pIHNldWxhdiBlaHQga25pbCAjICAgICAgICAgICA6KXNldWxhdihkbGl1YiBmZWRuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB4IHJvIGsgLG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA9PCB4ID08IDYqKjAxLSBkbmEgbiA9PCBrID08IDEgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpXTMgKyBuOjEgKyBuW2F0YWQgLHRuaShwYW0gPSB4ICxrblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlcm9mZWIgZWRvbiBlaHQgb3Qga2xhVyI6InQie1s6InRzaWwiew=="},792:{x:"Remove the first node if the list is nonempty.",in:"An integer array, possibly empty.",out:"Print the removed value or `NONE`, then the remaining list or `EMPTY` on a new line.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
EMPTY`,"one"],["One negative value among positive ones",`4
4 9 -2 6`,`4
9 -2 6`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-4
-9 2 -6`,"neg"],["Only zeros",`4
0 0 0 0`,`0
0 0 0`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0
-3 0 -4`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0
3 0 5`,"zero"],["A single zero",`1
0`,`0
EMPTY`,"zero"],["Everything on one line","3 2 -1 2",`2
-1 2`,"layout"],["One value on each line",`3
2
-1
2`,`2
-1 2`,"layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,`2
-1 2`,"odd"],["Text where a number should be",`3
2 -1 five`,0,"bad"],["Almost a number",`3
2 2.0 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,707⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,707⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dODEuOCwyMDYuMCw1MjYwLjBbOiJ5cCIsXTgxMDA2Miw4MTA2Miw4MTYyWzoic3BldHMiLCIuZWNubyBlZG9uIGhjYWUgdGlzaXYgdGkgZ25pdG5pcnAgZG5hIHRzaWwgZWh0IGduaWRsaXVCIC5wZXRzIGVubyBzZWthdCBmbGVzdGkgbGF2b21lciBlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWRhZWgod29oc25cdGkgc2VlcmYgbm9odHlQIG9zICx3b24gZWRvbiB0c3JpZiBkbG8gZWh0IG90IHNyZWZlciBnbmlodG9uICMgICAgICAgICB0eGVuLmRhZWggPSBkYWVoICAgIG5cKWV1bGF2LmRhZWgodG5pcnAgICAgblw6ZXNsZW5cKSJcRU5PTiJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cKWEoZGxpdWIgPSBkYWVoblxuXG5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycCAgICBuXHR4ZW4uZWRvbiA9IGVkb24gICAgICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLnNldWxhdiAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICBuXF1bID0gc2V1bGF2ICAgIG5cc2V1bGF2IGVodCB0bmlycCBkbmEgc2tuaWwgZWh0IHdvbGxvZiAjICAgICAgICAgICAgICA6KWVkb24od29ocyBmZWRuXG5cblxkYWVoIG5ydXRlciAgICBuXHRpIGRuaWhlYiBvZyBuYWMgZW5vIHR4ZW4gZWh0IHRhaHQgb3MgLGVkb24gdHNhbCBlaHQgcmVibWVtZXIgIyAgICAgICAgICBlZG9uID0gbGlhdCAgICAgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblxlZG9uID0gZGFlaCAgICAgICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICAgICAgblwpdihlZG9OID0gZWRvbiAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cZW5vTiA9IGxpYXQgPSBkYWVoICAgIG5cZWRvbiB0c3JpZiBlaHQgbnJ1dGVyIGRuYSByZWRybyBuaSBzZXVsYXYgZWh0IGtuaWwgIyAgICAgICAgICAgOilzZXVsYXYoZGxpdWIgZmVkblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDAoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm8gZWRvbiBlbm8gZGFlaCBlaHQgZXZvTSI6InQie1s6InRzaWwiew=="},793:{x:"Declare and populate a singly linked list of integers.",in:"An integer array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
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
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 -1 2","2 -1 2","layout"],["One value on each line",`3
2
-1
2`,"2 -1 2","layout"],["The same numbers, written in unusual ways",`+3
002 -01 +2`,"2 -1 2","odd"],["Text where a number should be",`3
2 -1 abc`,0,"bad"],["Almost a number",`3
2 12x 2`,0,"bad"],["A number just below the limits",`3
-1000001 -1 2`,0,"out"],["A number just above the limits",`3
2 -1 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,708⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,708⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNy4wMSw1OS4wLDQwODAuMFs6InlwIixdOTEwMDIzLDkxMDIzLDkxMjNbOiJzcGV0cyIsIi5zZWRvbiBuIHNkbG9oIHRzaWwgZWhUIC5lY25vIGVkb24gaGNhZSBzdGlzaXYgc2tuaWwgZWh0IGduaXdvbGxvRiAubndvbmsgc3lhd2xhIHNpIGVkb24gdHNhbCBlaHQgZXN1YWNlYiAsZXVsYXYgaGNhZSByb2YgcGV0cyBlbm8gc2VrYXQgdHNpbCBlaHQgZ25pZGxpdUIiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyApc3JlYm11bih0c2lsKCoodG5pcnBuXCl2KGRuZXBwYS5zcmVibXVuICAgIG5cOmEgbmkgdiByb2ZuXCkodHNpTGRla25pTCA9IHNyZWJtdW5uXG5cblx0eGVuLmVkb24gPSBlZG9uICAgICAgICAgICAgblxldWxhdi5lZG9uIGRsZWl5ICAgICAgICAgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlodyAgICAgICAgblxkYWVoLmZsZXMgPSBlZG9uICAgICAgICBuXHNldWxhdiBlaHQgaGd1b3JodCBrbGF3ICkuLi4qKHRuaXJwIHJvICkodHNpbCAscG9vbCByb2YgYSBzdGVsICMgICAgICA6KWZsZXMoX19yZXRpX18gZmVkICAgIG5cblxlZG9uID0gbGlhdC5mbGVzICAgICAgICBuXGVkb24gPSB0eGVuLmxpYXQuZmxlcyAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWguZmxlcyAgICAgICAgICAgIG5cOmVub04gc2kgZGFlaC5mbGVzIGZpICAgICAgICBuXClldWxhdihlZG9OID0gZWRvbiAgICAgICAgblw6KWV1bGF2ICxmbGVzKGRuZXBwYSBmZWQgICAgblxuXGVub04gPSBsaWF0LmZsZXMgICAgICAgIG5cZW5vTiA9IGRhZWguZmxlcyAgICAgICAgblw6KWZsZXMoX190aW5pX18gZmVkICAgIG5cZXB5dCB5bmEgZm8gc2V1bGF2IHJvZiBza3JvdyAjICAgICAgICAgICAgOnRzaUxkZWtuaUwgc3NhbGNuXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltKCBkbmEgYSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMCggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGVsb2h3IGVodCByb2Ygc3NhbGMgQSI6InQie1s6InRzaWwiew=="},794:{x:"Declare and populate a singly linked list of decimals.",in:"A decimal array, possibly empty.",out:"Print the linked values in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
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
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5 9.5 -2.5 6.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-4.5 -9.5 2.5 -6.5","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0 -3.5 0 -4.5","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0 3.5 0 5.5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 -1.5 0 2.2","-1.5 0 2.2","layout"],["One value on each line",`3
-1.5
0
2.2`,"-1.5 0 2.2","layout"],["The same numbers, written in unusual ways",`+3
-1.50 0. +2.2`,"-1.5 0 2.2","odd"],["Text where a number should be",`3
-1.5 0 x`,0,"bad"],["Almost a number",`3
-1.5 2,5 2.2`,0,"bad"],["A number just below the limits",`3
-10000.01 0 2.2`,0,"out"],["A number just above the limits",`3
-1.5 0 10000.01`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,709⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-1.5 0`,0,"miss"],["A number too large for a float",`3
-1.5 0 1e400`,0,"over"],["nan, which stands for “not a number”",`3
-1.5 0 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1.5 0 2.2`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,709⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMjcuNyw3ODUuMCw4MDcwLjBbOiJ5cCIsXTkxMDA2MSw5MTA2MSw5MTYxWzoic3BldHMiLCIuc2Vkb24gbiBzZGxvaCB0c2lsIGVoVCAuZWNubyBlZG9uIGhjYWUgc3Rpc2l2IHNrbmlsIGVodCBnbml3b2xsb0YgLm53b25rIHN5YXdsYSBzaSBlZG9uIHRzYWwgZWh0IGVzdWFjZWIgLGV1bGF2IGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHRzaWwgZWh0IGduaWRsaXVCIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gKXNyZWJtdW4odHNpbCgqKHRuaXJwblwpdihkbmVwcGEuc3JlYm11biAgICBuXDphIG5pIHYgcm9mblwpKHRzaUxkZWtuaUwgPSBzcmVibXVublxuXG5cdHhlbi5lZG9uID0gZWRvbiAgICAgICAgICAgIG5cZXVsYXYuZWRvbiBkbGVpeSAgICAgICAgICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHcgICAgICAgIG5cZGFlaC5mbGVzID0gZWRvbiAgICAgICAgblxzZXVsYXYgZWh0IGhndW9yaHQga2xhdyApLi4uKih0bmlycCBybyApKHRzaWwgLHBvb2wgcm9mIGEgc3RlbCAjICAgICAgOilmbGVzKF9fcmV0aV9fIGZlZCAgICBuXG5cZWRvbiA9IGxpYXQuZmxlcyAgICAgICAgblxlZG9uID0gdHhlbi5saWF0LmZsZXMgICAgICAgICAgICBuXDplc2xlICAgICAgICBuXGVkb24gPSBkYWVoLmZsZXMgICAgICAgICAgICBuXDplbm9OIHNpIGRhZWguZmxlcyBmaSAgICAgICAgblwpZXVsYXYoZWRvTiA9IGVkb24gICAgICAgIG5cOilldWxhdiAsZmxlcyhkbmVwcGEgZmVkICAgIG5cblxlbm9OID0gbGlhdC5mbGVzICAgICAgICBuXGVub04gPSBkYWVoLmZsZXMgICAgICAgIG5cOilmbGVzKF9fdGluaV9fIGZlZCAgICBuXGVweXQgeW5hIGZvIHNldWxhdiByb2Ygc2tyb3cgIyAgICAgICAgICAgIDp0c2lMZGVrbmlMIHNzYWxjblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMCggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgZWxvaHcgZWh0IHJvZiBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},795:{x:"Build a singly linked list of plane points.",in:"Line 1 gives n. Each of the next n lines has one value. Decimal coordinates x, y.",out:"Print each node on its own line in input order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 10**4:
    raise ValueError("n is out of range")
pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]
if not all(-1000 <= v <= 1000 for pair in pairs for v in pair):
    raise ValueError("a number is out of range")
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
-0.25 -1000`,"neg"],["Every pair of signs",`9
1.5 2
1.5 0
1.5 -2
0 2
0 0
0 -2
-1.5 2
-1.5 0
-1.5 -2`,`1.5 2
1.5 0
1.5 -2
0 2
0 0
0 -2
-1.5 2
-1.5 0
-1.5 -2`,"zero"],["Largest and smallest values",`2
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
-2 -1`,"layout"],["The same numbers, written in unusual ways",`+2
-1.50 002
+.5 1e2`,`-1.5 2
0.5 100`,"odd"],["Text where a number should be",`2
1.5 0
-2 two`,0,"bad"],["Almost a number",`2
1.5 4..5
-2 -1`,0,"bad"],["A negative count","-1",0,"out"],["A number just below the limits",`1
-1000.01 3`,0,"out"],["A number just above the limits",`1
1 1000.01`,0,"out"],["One point more than the limits allow",`10001
⟦r,10001,1 2
⟧`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`2
1 2
3`,0,"miss"],["A number too large for a float",`1
1e400 7`,0,"over"],["nan, which stands for “not a number”",`1
1 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2`,0,"over"]],big:{tpl:`{n}
⟦d,{2n},-1000,1000,780,2⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMS43MSw1NC4xLDEzMS4wWzoieXAiLF02MTAwNzEsNjEwNzEsNjE3MVs6InNwZXRzIiwiLnNlZG9uIG4gc2Rsb2ggdHNpbCBlaFQgLmVjbm8gZWRvbiBoY2FlIHN0aXNpdiBza25pbCBlaHQgZ25pd29sbG9GIC5ud29uayBzeWF3bGEgc2kgZWRvbiB0c2FsIGVodCBlc3VhY2ViICxldWxhdiBoY2FlIHJvZiBwZXRzIGVubyBzZWthdCB0c2lsIGVodCBnbmlkbGl1QiI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0Iiwiblx0eGVuLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24qKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHduXGRhZWggPSBlZG9ublwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cdHJhcCB5cmFuaWdhbWkgZWh0IGRuYSBsYWVyIGVodCA6cmlhcCBhIHNpIGV1bGF2IGhjYWUgIyAgICAgICAgICApc3JpYXAoZGxpdWIgPSBkYWVoblxuXG5cZGFlaCBucnV0ZXIgICAgblx0aSBkbmloZWIgb2cgbmFjIGVubyB0eGVuIGVodCB0YWh0IG9zICxlZG9uIHRzYWwgZWh0IHJlYm1lbWVyICMgICAgICAgICAgZWRvbiA9IGxpYXQgICAgICAgIG5cZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cZWRvbiA9IGRhZWggICAgICAgICAgICBuXDplbm9OIHNpIGxpYXQgZmkgICAgICAgIG5cKXYoZWRvTiA9IGVkb24gICAgICAgIG5cOnNldWxhdiBuaSB2IHJvZiAgICBuXGVub04gPSBsaWF0ID0gZGFlaCAgICBuXGVkb24gdHNyaWYgZWh0IG5ydXRlciBkbmEgcmVkcm8gbmkgc2V1bGF2IGVodCBrbmlsICMgICAgICAgICAgIDopc2V1bGF2KGRsaXViIGZlZG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilyaWFwIG5pIHYgcm9mIHNyaWFwIG5pIHJpYXAgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblxdKW4oZWduYXIgbmkgaSByb2YgKSldMiArIGkgKiAyW2F0YWQodGFvbGYgLCldMSArIGkgKiAyW2F0YWQodGFvbGYoWyA9IHNyaWFwblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPTwgbiA9PCAwIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24geXJldmUgbmkgcmlhcCBBIjoidCJ7WzoidHNpbCJ7"},796:{x:"Store student records in a singly linked list.",in:"Count n followed by n separate records containing name, integer marks for math and literature. The fourth field is the supplied mean.",out:"Print one record per line in order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. Name up to 30 characters, both marks in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
n = int(fields[0])
if not (0 <= n <= 10**4 and len(fields) == 1 + 4 * n):
    raise ValueError("the count is wrong")
rows = []
for i in range(n):           # the next 4 fields belong to one student
    name, math, literature, mean = fields[1 + 4 * i:5 + 4 * i]
    math, literature, mean = int(math), int(literature), float(mean)
    if len(name) > 30:
        raise ValueError("a text is too long")
    if not (0 <= math <= 10 and 0 <= literature <= 10 and 0 <= mean <= 10):
        raise ValueError("a number is out of range")
    if not abs(mean - (math + literature) / 2) < 1e-6:
        raise ValueError("the mean is wrong")
    rows.append((name, math, literature, mean))
`,real:1e-6,txt:1,t:[["The list initially contains no nodes","0","EMPTY"],["The class has one student",`1
An;0;0;0`,"An;0;0;0","zero"],["Two student records in input order",`2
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
Hoa;10;10;10`,"layout"],["The same numbers, written in unusual ways",`2
Le Mai;8;9;8.5
Hoa;+010;0010;+10.`,`Le Mai;8;9;8.5
Hoa;10;10;10`,"odd"],["Text where a number should be",`2
Le Mai;8;9;8.5
Le Mai;eight;9;8.5`,0,"bad"],["Almost a number",`2
Le Mai;8;9;8..5
Hoa;10;10;10`,0,"bad"],["Text where the count should be",`two
Le Mai;8;9;8.5
Hoa;10;10;10`,0,"bad"],["name has 31 characters",`2
Le Mai;8;9;8.5
Abcdefghi Abcdefghi Abcdefghi z;10;10;10`,0,"out"],["math is just below its limits",`2
Le Mai;8;9;8.5
Hoa;-1;10;10`,0,"out"],["literature is just above its limits",`2
Le Mai;8;9;8.5
Hoa;10;11;10`,0,"out"],["literature is negative",`2
Le Mai;8;9;8.5
Hoa;10;-3;10`,0,"out"],["mean is just above its limits",`2
Le Mai;8;9;8.5
Hoa;10;10;10.01`,0,"out"],["mean is negative",`2
Le Mai;8;9;8.5
Hoa;10;10;-3`,0,"out"],["A negative count","-1",0,"out"],["The count is one too large",`3
Le Mai;8;9;8.5
Hoa;10;10;10`,0,"out"],["The count is one too small",`1
Le Mai;8;9;8.5
Hoa;10;10;10`,0,"out"],["One record more than the limits allow",`10001
⟦r,10001,Le Mai;8;9;8.5
⟧`,0,"out"],["The supplied mean is wrong",`2
Le Mai;8;9;8.5
Le Mai;8;9;8`,0,"out"],["No input at all","",0,"miss"],["The last field is missing",`2
Le Mai;8;9;8.5
Hoa;10;10`,0,"miss"],["A number with 31 digits",`2
Le Mai;8;9;8.5
Hoa;10;1000000000000000000000000000000;10`,0,"over"],["A number too large for a float",`2
Le Mai;8;9;8.5
Hoa;10;10;1e400`,0,"over"],["nan, which stands for “not a number”",`2
Le Mai;8;9;8.5
Hoa;10;10;nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
Le Mai;8;9;8.5
Hoa;10;10;10`,0,"over"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTg0My4wWzoieXAiLF01NjIxWzoic3BldHMiLCIucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgbWVodCBnbml0bmlycCBkbmEgc2Ryb2NlciBuIGVodCBnbmlrbmlsICx0aSBnbml0dGlscFMgLnR1cG5pIGVodCBmbyBodGduZWwgZWh0IHNpIEwiOiJ5aHciLCIpTChPIjoiZWNhcHMiLCIpTChPIjoiZW1pdCIsIm5cdHhlbi5kYWVoID0gZGFlaCAgICBuXClldWxhdi5kYWVoKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGRhZWggZWxpaHduXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblxlZG9uID0gbGlhdCAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgIG5cOmVzbGUgICAgblxlZG9uID0gZGFlaCAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgIG5cKSl3b3IqKHRuZWR1dFMoZWRvTiA9IGVkb24gICAgblx0bmVkdXRzIGVubyBmbyBzZGxlaWYgZWh0IGh0aXcgZWxwdXQgYSAjICAgICAgICAgICAgIDpzd29yIG5pIHdvciByb2ZuXGVub04gPSBsaWF0ID0gZGFlaG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwiXH0pbmFlbS5mbGVzKHdvaHN7O31lcnV0YXJldGlsLmZsZXN7O31odGFtLmZsZXN7O31lbWFuLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx0YW9sZiA6bmFlbSAgICBuXHRuaSA6ZXJ1dGFyZXRpbCAgICBuXHRuaSA6aHRhbSAgICBuXHJ0cyA6ZW1hbiAgICBuXDp0bmVkdXRTIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblwpKW5hZW0gLGVydXRhcmV0aWwgLGh0YW0gLGVtYW4oKGRuZXBwYS5zd29yICAgIG5cKSJcZ25vcncgc2kgbmFlbSBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDo2LWUxIDwgKTIgLyApZXJ1dGFyZXRpbCArIGh0YW0oIC0gbmFlbShzYmEgdG9uIGZpICAgIG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6KTAxID08IG5hZW0gPTwgMCBkbmEgMDEgPTwgZXJ1dGFyZXRpbCA9PCAwIGRuYSAwMSA9PCBodGFtID08IDAoIHRvbiBmaSAgICBuXCkiXGdub2wgb290IHNpIHR4ZXQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOjAzID4gKWVtYW4obmVsIGZpICAgIG5cKW5hZW0odGFvbGYgLCllcnV0YXJldGlsKHRuaSAsKWh0YW0odG5pID0gbmFlbSAsZXJ1dGFyZXRpbCAsaHRhbSAgICBuXF1pICogNCArIDU6aSAqIDQgKyAxW3NkbGVpZiA9IG5hZW0gLGVydXRhcmV0aWwgLGh0YW0gLGVtYW4gICAgblx0bmVkdXRzIGVubyBvdCBnbm9sZWIgc2RsZWlmIDQgdHhlbiBlaHQgIyAgICAgICAgICAgOiluKGVnbmFyIG5pIGkgcm9mblxdWyA9IHN3b3JuXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiA0ICsgMSA9PSApc2RsZWlmKG5lbCBkbmEgNCoqMDEgPTwgbiA9PCAwKCB0b24gZmluXCldMFtzZGxlaWYodG5pID0gbm5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVkb24geXJldmUgbmkgZHJvY2VyIEEiOiJ0IntbOiJ0c2lsIns="},797:{x:"Store applicant records in a singly linked list.",in:"Count n followed by n separate records containing ID, name, decimal math, physics and chemistry marks. The sixth field is the supplied total.",out:"Print one record per line in order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. ID up to 5 characters, name up to 30, each mark in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
n = int(fields[0])
if not (0 <= n <= 10**4 and len(fields) == 1 + 6 * n):
    raise ValueError("the count is wrong")
rows = []
for i in range(n):           # the next 6 fields belong to one applicant
    code, name, math, physics, chemistry, total = fields[1 + 6 * i:7 + 6 * i]
    math, physics, chemistry, total = float(math), float(physics), float(chemistry), float(total)
    if not (len(code) <= 5 and len(name) <= 30):
        raise ValueError("a text is too long")
    if not (0 <= math <= 10 and 0 <= physics <= 10 and 0 <= chemistry <= 10 and 0 <= total <= 30):
        raise ValueError("a number is out of range")
    if not abs(total - (math + physics + chemistry)) < 1e-6:
        raise ValueError("the total is wrong")
    rows.append((code, name, math, physics, chemistry, total))
`,real:1e-6,txt:1,t:[["The list initially contains no nodes","0","EMPTY"],["One applicant",`1
A;An;0;0;0;0`,"A;An;0;0;0;0","zero"],["Two applicants",`2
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
X1234;Giang;10;10;10;30`,"layout"],["The same numbers, written in unusual ways",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;+10.;+10.;+10.;+30.`,`T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,"odd"],["Text where a number should be",`2
T1;Mai Anh;7.5;8;9;24.5
T1;Mai Anh;good;8;9;24.5`,0,"bad"],["Almost a number",`2
T1;Mai Anh;7.5;8;9,5;24.5
X1234;Giang;10;10;10;30`,0,"bad"],["Text where the count should be",`two
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,0,"bad"],["code has 6 characters",`2
T1;Mai Anh;7.5;8;9;24.5
Abcdez;Giang;10;10;10;30`,0,"out"],["name has 31 characters",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Abcdefghi Abcdefghi Abcdefghi z;10;10;10;30`,0,"out"],["math is just below its limits",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;-0.01;10;10;30`,0,"out"],["physics is just above its limits",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10.01;10;30`,0,"out"],["physics is negative",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;-3;10;30`,0,"out"],["chemistry is just above its limits",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10.01;30`,0,"out"],["chemistry is negative",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;-3;30`,0,"out"],["total is just above its limits",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30.01`,0,"out"],["total is negative",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;-3`,0,"out"],["A negative count","-1",0,"out"],["The count is one too large",`3
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,0,"out"],["The count is one too small",`1
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,0,"out"],["One record more than the limits allow",`10001
⟦r,10001,T1;Mai Anh;7.5;8;9;24.5
⟧`,0,"out"],["The supplied total is wrong",`2
T1;Mai Anh;7.5;8;9;24.5
T1;Mai Anh;7.5;8;9;24`,0,"out"],["No input at all","",0,"miss"],["The last field is missing",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10`,0,"miss"],["A number too large for a float",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;1e400`,0,"over"],["nan, which stands for “not a number”",`2
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
T1;Mai Anh;7.5;8;9;24.5
X1234;Giang;10;10;10;30`,0,"over"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTQuMFs6InlwIixdOTQ2MVs6InNwZXRzIiwiLnJldGNhcmFoYyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IG1laHQgZ25pdG5pcnAgZG5hIHNkcm9jZXIgbiBlaHQgZ25pa25pbCAsdGkgZ25pdHRpbHBTIC50dXBuaSBlaHQgZm8gaHRnbmVsIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXHR4ZW4uZGFlaCA9IGRhZWggICAgblwpZXVsYXYuZGFlaCh0bmlycCAgICBuXDplbm9OIHRvbiBzaSBkYWVoIGVsaWh3blwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmVub04gc2kgZGFlaCBmaW5cZWRvbiA9IGxpYXQgICAgblxlZG9uID0gdHhlbi5saWF0ICAgICAgICBuXDplc2xlICAgIG5cZWRvbiA9IGRhZWggICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICBuXCkpd29yKih0bmFjaWxwcEEoZWRvTiA9IGVkb24gICAgblx0bmFjaWxwcGEgZW5vIGZvIHNkbGVpZiBlaHQgaHRpdyBlbHB1dCBhICMgICAgICAgICAgICAgOnN3b3Igbmkgd29yIHJvZm5cZW5vTiA9IGxpYXQgPSBkYWVoblxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCJcfSlsYXRvdC5mbGVzKHdvaHN7O30peXJ0c2ltZWhjLmZsZXMod29oc3s7fSlzY2lzeWhwLmZsZXMod29oc3s7fSlodGFtLmZsZXMod29oc3s7fWVtYW4uZmxlc3s7fWVkb2MuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRhb2xmIDpsYXRvdCAgICBuXHRhb2xmIDp5cnRzaW1laGMgICAgblx0YW9sZiA6c2Npc3locCAgICBuXHRhb2xmIDpodGFtICAgIG5ccnRzIDplbWFuICAgIG5ccnRzIDplZG9jICAgIG5cOnRuYWNpbHBwQSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cKSlsYXRvdCAseXJ0c2ltZWhjICxzY2lzeWhwICxodGFtICxlbWFuICxlZG9jKChkbmVwcGEuc3dvciAgICBuXCkiXGdub3J3IHNpIGxhdG90IGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOjYtZTEgPCApKXlydHNpbWVoYyArIHNjaXN5aHAgKyBodGFtKCAtIGxhdG90KHNiYSB0b24gZmkgICAgblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopMDMgPTwgbGF0b3QgPTwgMCBkbmEgMDEgPTwgeXJ0c2ltZWhjID08IDAgZG5hIDAxID08IHNjaXN5aHAgPTwgMCBkbmEgMDEgPTwgaHRhbSA9PCAwKCB0b24gZmkgICAgblwpIlxnbm9sIG9vdCBzaSB0eGV0IGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopMDMgPTwgKWVtYW4obmVsIGRuYSA1ID08ICllZG9jKG5lbCggdG9uIGZpICAgIG5cKWxhdG90KHRhb2xmICwpeXJ0c2ltZWhjKHRhb2xmICwpc2Npc3locCh0YW9sZiAsKWh0YW0odGFvbGYgPSBsYXRvdCAseXJ0c2ltZWhjICxzY2lzeWhwICxodGFtICAgIG5cXWkgKiA2ICsgNzppICogNiArIDFbc2RsZWlmID0gbGF0b3QgLHlydHNpbWVoYyAsc2Npc3locCAsaHRhbSAsZW1hbiAsZWRvYyAgICBuXHRuYWNpbHBwYSBlbm8gb3QgZ25vbGViIHNkbGVpZiA2IHR4ZW4gZWh0ICMgICAgICAgICAgIDopbihlZ25hciBuaSBpIHJvZm5cXVsgPSBzd29yblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogNiArIDEgPT0gKXNkbGVpZihuZWwgZG5hIDQqKjAxID08IG4gPTwgMCggdG9uIGZpblwpXTBbc2RsZWlmKHRuaSA9IG5uXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIHlyZXZlIG5pIGRyb2NlciBBIjoidCJ7WzoidHNpbCJ7"},798:{x:"Store room records in a singly linked list.",in:"Count n followed by n separate records containing room ID, name, decimal rate, integer bed count, occupancy flag.",out:"Print one record per line in order, or `EMPTY`.",lim:"The count n is between 0 and 10⁴ inclusive. ID up to 5 characters, name up to 30. Rate in [0, 10⁹], 1 to 100 beds, flag 0 for free or 1 for occupied.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
n = int(fields[0])
if not (0 <= n <= 10**4 and len(fields) == 1 + 5 * n):
    raise ValueError("the count is wrong")
rows = []
for i in range(n):           # the next 5 fields belong to one room
    code, name, rate, beds, occupied = fields[1 + 5 * i:6 + 5 * i]
    rate, beds, occupied = float(rate), int(beds), int(occupied)
    if not (len(code) <= 5 and len(name) <= 30):
        raise ValueError("a text is too long")
    if not (0 <= rate <= 10**9 and 1 <= beds <= 100 and 0 <= occupied <= 1):
        raise ValueError("a number is out of range")
    rows.append((code, name, rate, beds, occupied))
`,real:1e-6,txt:1,t:[["The list initially contains no nodes","0","EMPTY"],["One room",`1
R;A;0;1;0`,"R;A;0;1;0","zero"],["Two rooms",`2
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
R1234;Hall;400;100;0`,"layout"],["The same numbers, written in unusual ways",`2
A12;Twin;25.5;2;1
R1234;Hall;+400.;00100;+00`,`A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,"odd"],["Text where a number should be",`2
A12;Twin;25.5;2;1
A12;Twin;25.5;two;1`,0,"bad"],["Almost a number",`2
A12;Twin;25.5;2;0x1
R1234;Hall;400;100;0`,0,"bad"],["Text where the count should be",`two
A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,0,"bad"],["code has 6 characters",`2
A12;Twin;25.5;2;1
Abcdez;Hall;400;100;0`,0,"out"],["name has 31 characters",`2
A12;Twin;25.5;2;1
R1234;Abcdefghi Abcdefghi Abcdefghi z;400;100;0`,0,"out"],["rate is just above its limits",`2
A12;Twin;25.5;2;1
R1234;Hall;1000000000.01;100;0`,0,"out"],["rate is negative",`2
A12;Twin;25.5;2;1
R1234;Hall;-3;100;0`,0,"out"],["beds is just below its limits",`2
A12;Twin;25.5;2;1
R1234;Hall;400;0;0`,0,"out"],["beds is negative",`2
A12;Twin;25.5;2;1
R1234;Hall;400;-3;0`,0,"out"],["occupied is just above its limits",`2
A12;Twin;25.5;2;1
R1234;Hall;400;100;2`,0,"out"],["occupied is negative",`2
A12;Twin;25.5;2;1
R1234;Hall;400;100;-3`,0,"out"],["A negative count","-1",0,"out"],["The count is one too large",`3
A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,0,"out"],["The count is one too small",`1
A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,0,"out"],["One record more than the limits allow",`10001
⟦r,10001,A12;Twin;25.5;2;1
⟧`,0,"out"],["No input at all","",0,"miss"],["The last field is missing",`2
A12;Twin;25.5;2;1
R1234;Hall;400;100`,0,"miss"],["A number with 31 digits",`2
A12;Twin;25.5;2;1
R1234;Hall;400;100;1000000000000000000000000000000`,0,"over"],["A number too large for a float",`2
A12;Twin;25.5;2;1
R1234;Hall;1e400;100;0`,0,"over"],["nan, which stands for “not a number”",`2
A12;Twin;25.5;2;1
R1234;Hall;nan;100;0`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
A12;Twin;25.5;2;1
R1234;Hall;400;100;0`,0,"over"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTQzMy4wWzoieXAiLF0yODMxWzoic3BldHMiLCIucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgbWVodCBnbml0bmlycCBkbmEgc2Ryb2NlciBuIGVodCBnbmlrbmlsICx0aSBnbml0dGlscFMgLnR1cG5pIGVodCBmbyBodGduZWwgZWh0IHNpIEwiOiJ5aHciLCIpTChPIjoiZWNhcHMiLCIpTChPIjoiZW1pdCIsIm5cdHhlbi5kYWVoID0gZGFlaCAgICBuXClldWxhdi5kYWVoKHRuaXJwICAgIG5cOmVub04gdG9uIHNpIGRhZWggZWxpaHduXCkiXFlUUE1FIlwodG5pcnAgICAgblw6ZW5vTiBzaSBkYWVoIGZpblxlZG9uID0gbGlhdCAgICBuXGVkb24gPSB0eGVuLmxpYXQgICAgICAgIG5cOmVzbGUgICAgblxlZG9uID0gZGFlaCAgICAgICAgblw6ZW5vTiBzaSBsaWF0IGZpICAgIG5cKSl3b3IqKG1vb1IoZWRvTiA9IGVkb24gICAgblxtb29yIGVubyBmbyBzZGxlaWYgZWh0IGh0aXcgZWxwdXQgYSAjICAgICAgICAgICAgIDpzd29yIG5pIHdvciByb2ZuXGVub04gPSBsaWF0ID0gZGFlaG5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwiXH1kZWlwdWNjby5mbGVzezt9c2RlYi5mbGVzezt9KWV0YXIuZmxlcyh3b2hzezt9ZW1hbi5mbGVzezt9ZWRvYy5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cdG5pIDpkZWlwdWNjbyAgICBuXHRuaSA6c2RlYiAgICBuXHRhb2xmIDpldGFyICAgIG5ccnRzIDplbWFuICAgIG5ccnRzIDplZG9jICAgIG5cOm1vb1Igc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCkpZGVpcHVjY28gLHNkZWIgLGV0YXIgLGVtYW4gLGVkb2MoKGRuZXBwYS5zd29yICAgIG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6KTEgPTwgZGVpcHVjY28gPTwgMCBkbmEgMDAxID08IHNkZWIgPTwgMSBkbmEgOSoqMDEgPTwgZXRhciA9PCAwKCB0b24gZmkgICAgblwpIlxnbm9sIG9vdCBzaSB0eGV0IGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopMDMgPTwgKWVtYW4obmVsIGRuYSA1ID08ICllZG9jKG5lbCggdG9uIGZpICAgIG5cKWRlaXB1Y2NvKHRuaSAsKXNkZWIodG5pICwpZXRhcih0YW9sZiA9IGRlaXB1Y2NvICxzZGViICxldGFyICAgIG5cXWkgKiA1ICsgNjppICogNSArIDFbc2RsZWlmID0gZGVpcHVjY28gLHNkZWIgLGV0YXIgLGVtYW4gLGVkb2MgICAgblxtb29yIGVubyBvdCBnbm9sZWIgc2RsZWlmIDUgdHhlbiBlaHQgIyAgICAgICAgICAgOiluKGVnbmFyIG5pIGkgcm9mblxdWyA9IHN3b3JuXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiA1ICsgMSA9PSApc2RsZWlmKG5lbCBkbmEgNCoqMDEgPTwgbiA9PCAwKCB0b24gZmluXCldMFtzZGxlaWYodG5pID0gbm5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVkb24geXJldmUgbmkgZHJvY2VyIEEiOiJ0IntbOiJ0c2lsIns="},799:{x:"Create a single complex node with no successor.",in:"Decimals a, b for a + bi.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
if not (-1000 <= a <= 1000 and -1000 <= b <= 1000):
    raise ValueError("a or b is out of range")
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
NULL`,"min"],["a < 0, b = 0","-2.5 0",`-2.5 0
NULL`,"zero"],["One value on each line",`0
0`,`0 0
NULL`,"layout"],["Extra spaces and blank lines",`
0   0
`,`0 0
NULL`,"layout"],["The same numbers, written in unusual ways",".0 +0.",`0 0
NULL`,"odd"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 1.2.3",0,"bad"],["a is just below its limits","-1000.01 0",0,"out"],["b is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTAwLjBbOiJ5cCIsXTMxWzoic3BldHMiLCIuc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBla2F0IHRpIGduaXRuaXJwIGRuYSBlZG9uIGVubyBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWV1bGF2LnR4ZW4uZWRvbiBlc2xlIGVub04gc2kgdHhlbi5lZG9uIGZpICJcTExVTiJcKHRuaXJwblwuZW5vTiBzaSB0eGVuICxyb3NzZWNjdXMgb24gaHRpVyAjblwpZXVsYXYuZWRvbioodG5pcnBuXHRyYXAgeXJhbmlnYW1pIGVodCBkbmEgbGFlciBlaHQgOnJpYXAgYSAjICAgICAgICAgICkpYiAsYSgoZWRvTiA9IGVkb25uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIGIgcm8gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgYiA9PCAwMDAxLSBkbmEgMDAwMSA9PCBhID08IDAwMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdGFvbGYocGFtID0gYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},800:{x:"Create a single integer node with no successor.",in:"One integer n.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"−10⁹ ≤ n ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not -10**9 <= n <= 10**9:
    raise ValueError("n is out of range")
`,t:[["Zero input","0",`0
NULL`,"zero"],["Negative integer","-1",`-1
NULL`,"neg"],["Positive integer","1000000000",`1000000000
NULL`,"max"],["Negative integer","-1000000000",`-1000000000
NULL`,"min"],["Negative integer","-100",`-100
NULL`],["Positive integer","1",`1
NULL`],["Positive integer","2",`2
NULL`],["Positive integer","10",`10
NULL`],["Positive integer","21",`21
NULL`],["Positive integer","22",`22
NULL`],["Positive integer","1000",`1000
NULL`],["Negative number","-333333334",`-333333334
NULL`,"neg"],["A negative number that ends in 0","-120",`-120
NULL`,"neg"],["Spaces around the number and blank lines after it",`   0   

`,`0
NULL`,"layout"],["The same numbers, written in unusual ways","-0",`0
NULL`,"odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","-1000000001",0,"out"],["Just above the largest allowed value","1000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","-1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000"},s:"fV0iMDAwMDAwMDAwMSIsIjAwMDAwMDAwMSIsIjAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDEsMDAwMDAwMDAxLDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV01NDAwLjAsNDQwMC4wLDQ0MDAuMFs6InlwIixdMTEsMTEsMTFbOiJzcGV0cyIsIi5zbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGVrYXQgdGkgZ25pdG5pcnAgZG5hIGVkb24gZW5vIGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpbihlZG9OID0gZWRvbm5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6OSoqMDEgPTwgbiA9PCA5KiowMS0gdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="},801:{x:"Create a single decimal node with no successor.",in:"One decimal x.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"−10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x = float(data[0])
if not -10**6 <= x <= 10**6:
    raise ValueError("x is out of range")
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
NULL`,"layout"],["The same numbers, written in unusual ways",".0",`0
NULL`,"odd"],["Text where a number should be","two",0,"bad"],["Almost a number","4..5",0,"bad"],["Just below the smallest allowed value","-1000000.01",0,"out"],["Just above the largest allowed value","1000000.01",0,"out"],["No input at all","",0,"miss"],["A number too large for a float","1e400",0,"over"],["nan, which stands for “not a number”","nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTQwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLnNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgZWthdCB0aSBnbml0bmlycCBkbmEgZWRvbiBlbm8gZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24odG5pcnBuXCl4KGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA9PCB4ID08IDYqKjAxLSB0b24gZmluXCldMFthdGFkKHRhb2xmID0geG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},802:{x:"Create a single point node with no successor.",in:"Decimal coordinates x, y.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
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
NULL`,"min"],["x = 0, y < 0","0 -4",`0 -4
NULL`,"zero"],["One value on each line",`0
0`,`0 0
NULL`,"layout"],["Extra spaces and blank lines",`
0   0
`,`0 0
NULL`,"layout"],["The same numbers, written in unusual ways",".0 +0.",`0 0
NULL`,"odd"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --1.5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTAwLjBbOiJ5cCIsXTMxWzoic3BldHMiLCIuc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBla2F0IHRpIGduaXRuaXJwIGRuYSBlZG9uIGVubyBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWV1bGF2LnR4ZW4uZWRvbiBlc2xlIGVub04gc2kgdHhlbi5lZG9uIGZpICJcTExVTiJcKHRuaXJwblwuZW5vTiBzaSB0eGVuICxyb3NzZWNjdXMgb24gaHRpVyAjblwpZXVsYXYuZWRvbioodG5pcnBuXCkpeSAseCgoZWRvTiA9IGVkb25uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHkgcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgeSA9PCAwMDAxLSBkbmEgMDAwMSA9PCB4ID08IDAwMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkb24gZW5vIGVrYU0iOiJ0IntbOiJ0c2lsIns="},803:{x:"Store one student record in a node without a successor.",in:"One record containing name, integer marks for math and literature. The fourth field is the supplied mean.",out:"Print the stored record and then `NULL` on a new line.",lim:"Name up to 30 characters, both marks in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
name, math, literature, mean = fields
math, literature, mean = int(math), int(literature), float(mean)
if len(name) > 30:
    raise ValueError("a text is too long")
if not (0 <= math <= 10 and 0 <= literature <= 10 and 0 <= mean <= 10):
    raise ValueError("a number is out of range")
if not abs(mean - (math + literature) / 2) < 1e-6:
    raise ValueError("the mean is wrong")
`,real:1e-6,txt:1,t:[["All zero","An;0;0;0",`An;0;0;0
NULL`,"zero"],["Half mark","Le Mai;8;9;8.5",`Le Mai;8;9;8.5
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
NULL`,"layout"],["The same numbers, written in unusual ways","Le Mai;+08;009;+8.50",`Le Mai;8;9;8.5
NULL`,"odd"],["Text where a number should be","Le Mai;eight;9;8.5",0,"bad"],["Almost a number","Le Mai;8;9;8..5",0,"bad"],["name has 31 characters","Abcdefghi Abcdefghi Abcdefghi z;8;9;8.5",0,"out"],["math is just below its limits","Le Mai;-1;9;8.5",0,"out"],["literature is just above its limits","Le Mai;8;11;8.5",0,"out"],["literature is negative","Le Mai;8;-3;8.5",0,"out"],["mean is just above its limits","Le Mai;8;9;10.01",0,"out"],["mean is negative","Le Mai;8;9;-3",0,"out"],["One field too many","Le Mai;8;9;8.5;7",0,"out"],["The supplied mean is wrong","Le Mai;8;9;8",0,"out"],["No input at all","",0,"miss"],["The last field is missing","Le Mai;8;9",0,"miss"],["A number with 31 digits","Le Mai;8;1000000000000000000000000000000;8.5",0,"over"],["A number too large for a float","Le Mai;8;9;1e400",0,"over"],["nan, which stands for “not a number”","Le Mai;8;9;nan",0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTIyLjBbOiJ5cCIsXTc3M1s6InNwZXRzIiwiLnJldGNhcmFoYyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IG1laHQgZ25pdG5pcnAgZG5hIHNkbGVpZiBlaHQgZ25pcm90cyAsdGkgZ25pdHRpbHBTIC50dXBuaSBlaHQgZm8gaHRnbmVsIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24odG5pcnBuXCkpbmFlbSAsZXJ1dGFyZXRpbCAsaHRhbSAsZW1hbih0bmVkdXRTKGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCJcfSluYWVtLmZsZXMod29oc3s7fWVydXRhcmV0aWwuZmxlc3s7fWh0YW0uZmxlc3s7fWVtYW4uZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRhb2xmIDpuYWVtICAgIG5cdG5pIDplcnV0YXJldGlsICAgIG5cdG5pIDpodGFtICAgIG5ccnRzIDplbWFuICAgIG5cOnRuZWR1dFMgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCkiXGdub3J3IHNpIG5hZW0gZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDo2LWUxIDwgKTIgLyApZXJ1dGFyZXRpbCArIGh0YW0oIC0gbmFlbShzYmEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMSA9PCBuYWVtID08IDAgZG5hIDAxID08IGVydXRhcmV0aWwgPTwgMCBkbmEgMDEgPTwgaHRhbSA9PCAwKCB0b24gZmluXCkiXGdub2wgb290IHNpIHR4ZXQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDMgPiApZW1hbihuZWwgZmluXCluYWVtKHRhb2xmICwpZXJ1dGFyZXRpbCh0bmkgLClodGFtKHRuaSA9IG5hZW0gLGVydXRhcmV0aWwgLGh0YW1uXHNkbGVpZiA9IG5hZW0gLGVydXRhcmV0aWwgLGh0YW0gLGVtYW5uXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIGVubyBla2FNIjoidCJ7WzoidHNpbCJ7"},804:{x:"Store one applicant record in a node without a successor.",in:"One record containing ID, name, decimal math, physics and chemistry marks. The sixth field is the supplied total.",out:"Print the stored record and then `NULL` on a new line.",lim:"ID up to 5 characters, name up to 30, each mark in [0, 10]. Supplied results are exact.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
code, name, math, physics, chemistry, total = fields
math, physics, chemistry, total = float(math), float(physics), float(chemistry), float(total)
if not (len(code) <= 5 and len(name) <= 30):
    raise ValueError("a text is too long")
if not (0 <= math <= 10 and 0 <= physics <= 10 and 0 <= chemistry <= 10 and 0 <= total <= 30):
    raise ValueError("a number is out of range")
if not abs(total - (math + physics + chemistry)) < 1e-6:
    raise ValueError("the total is wrong")
`,real:1e-6,txt:1,t:[["All zero","A;An;0;0;0;0",`A;An;0;0;0;0
NULL`,"zero"],["Decimal mark","T1;Mai Anh;7.5;8;9;24.5",`T1;Mai Anh;7.5;8;9;24.5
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
NULL`,"layout"],["The same numbers, written in unusual ways","T1;Mai Anh;+7.50;+8.;+9.;+24.50",`T1;Mai Anh;7.5;8;9;24.5
NULL`,"odd"],["Text where a number should be","T1;Mai Anh;good;8;9;24.5",0,"bad"],["Almost a number","T1;Mai Anh;7.5;8;9,5;24.5",0,"bad"],["code has 6 characters","Abcdez;Mai Anh;7.5;8;9;24.5",0,"out"],["name has 31 characters","T1;Abcdefghi Abcdefghi Abcdefghi z;7.5;8;9;24.5",0,"out"],["math is just below its limits","T1;Mai Anh;-0.01;8;9;24.5",0,"out"],["physics is just above its limits","T1;Mai Anh;7.5;10.01;9;24.5",0,"out"],["physics is negative","T1;Mai Anh;7.5;-3;9;24.5",0,"out"],["chemistry is just above its limits","T1;Mai Anh;7.5;8;10.01;24.5",0,"out"],["chemistry is negative","T1;Mai Anh;7.5;8;-3;24.5",0,"out"],["total is just above its limits","T1;Mai Anh;7.5;8;9;30.01",0,"out"],["total is negative","T1;Mai Anh;7.5;8;9;-3",0,"out"],["One field too many","T1;Mai Anh;7.5;8;9;24.5;7",0,"out"],["The supplied total is wrong","T1;Mai Anh;7.5;8;9;24",0,"out"],["No input at all","",0,"miss"],["The last field is missing","T1;Mai Anh;7.5;8;9",0,"miss"],["A number too large for a float","T1;Mai Anh;7.5;8;9;1e400",0,"over"],["nan, which stands for “not a number”","T1;Mai Anh;7.5;8;9;nan",0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTc3Mi4wWzoieXAiLF04OTRbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpKWxhdG90ICx5cnRzaW1laGMgLHNjaXN5aHAgLGh0YW0gLGVtYW4gLGVkb2ModG5hY2lscHBBKGVkb04gPSBlZG9ublxuXG5cdGV5IGVubyBzaWh0IHJldGZhIGVkb24gb24gIyAgICAgZW5vTiA9IHR4ZW4uZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCJcfSlsYXRvdC5mbGVzKHdvaHN7O30peXJ0c2ltZWhjLmZsZXMod29oc3s7fSlzY2lzeWhwLmZsZXMod29oc3s7fSlodGFtLmZsZXMod29oc3s7fWVtYW4uZmxlc3s7fWVkb2MuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRhb2xmIDpsYXRvdCAgICBuXHRhb2xmIDp5cnRzaW1laGMgICAgblx0YW9sZiA6c2Npc3locCAgICBuXHRhb2xmIDpodGFtICAgIG5ccnRzIDplbWFuICAgIG5ccnRzIDplZG9jICAgIG5cOnRuYWNpbHBwQSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cKSJcZ25vcncgc2kgbGF0b3QgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDo2LWUxIDwgKSl5cnRzaW1laGMgKyBzY2lzeWhwICsgaHRhbSggLSBsYXRvdChzYmEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMyA9PCBsYXRvdCA9PCAwIGRuYSAwMSA9PCB5cnRzaW1laGMgPTwgMCBkbmEgMDEgPTwgc2Npc3locCA9PCAwIGRuYSAwMSA9PCBodGFtID08IDAoIHRvbiBmaW5cKSJcZ25vbCBvb3Qgc2kgdHhldCBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDMgPTwgKWVtYW4obmVsIGRuYSA1ID08ICllZG9jKG5lbCggdG9uIGZpblwpbGF0b3QodGFvbGYgLCl5cnRzaW1laGModGFvbGYgLClzY2lzeWhwKHRhb2xmICwpaHRhbSh0YW9sZiA9IGxhdG90ICx5cnRzaW1laGMgLHNjaXN5aHAgLGh0YW1uXHNkbGVpZiA9IGxhdG90ICx5cnRzaW1laGMgLHNjaXN5aHAgLGh0YW0gLGVtYW4gLGVkb2NuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIGVubyBla2FNIjoidCJ7WzoidHNpbCJ7"},805:{x:"Store one room record in a node without a successor.",in:"One record containing room ID, name, decimal rate, integer bed count, occupancy flag.",out:"Print the stored record and then `NULL` on a new line.",lim:"ID up to 5 characters, name up to 30. Rate in [0, 10⁹], 1 to 100 beds, flag 0 for free or 1 for occupied.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
code, name, rate, beds, occupied = fields
rate, beds, occupied = float(rate), int(beds), int(occupied)
if not (len(code) <= 5 and len(name) <= 30):
    raise ValueError("a text is too long")
if not (0 <= rate <= 10**9 and 1 <= beds <= 100 and 0 <= occupied <= 1):
    raise ValueError("a number is out of range")
`,real:1e-6,txt:1,t:[["Free room","R;A;0;1;0",`R;A;0;1;0
NULL`,"zero"],["Occupied","A12;Twin;25.5;2;1",`A12;Twin;25.5;2;1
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
NULL`,"layout"],["The same numbers, written in unusual ways","A12;Twin;+25.50;002;+01",`A12;Twin;25.5;2;1
NULL`,"odd"],["Text where a number should be","A12;Twin;25.5;two;1",0,"bad"],["Almost a number","A12;Twin;25.5;2;0x1",0,"bad"],["code has 6 characters","Abcdez;Twin;25.5;2;1",0,"out"],["name has 31 characters","A12;Abcdefghi Abcdefghi Abcdefghi z;25.5;2;1",0,"out"],["rate is just above its limits","A12;Twin;1000000000.01;2;1",0,"out"],["rate is negative","A12;Twin;-3;2;1",0,"out"],["beds is just below its limits","A12;Twin;25.5;0;1",0,"out"],["beds is negative","A12;Twin;25.5;-3;1",0,"out"],["occupied is just above its limits","A12;Twin;25.5;2;2",0,"out"],["occupied is negative","A12;Twin;25.5;2;-3",0,"out"],["One field too many","A12;Twin;25.5;2;1;7",0,"out"],["No input at all","",0,"miss"],["The last field is missing","A12;Twin;25.5;2",0,"miss"],["A number with 31 digits","A12;Twin;25.5;2;1000000000000000000000000000000",0,"over"],["A number too large for a float","A12;Twin;1e400;2;1",0,"over"],["nan, which stands for “not a number”","A12;Twin;nan;2;1",0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTE1Mi4wWzoieXAiLF01MzRbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYudHhlbi5lZG9uIGVzbGUgZW5vTiBzaSB0eGVuLmVkb24gZmkgIlxMTFVOIlwodG5pcnBuXC5lbm9OIHNpIHR4ZW4gLHJvc3NlY2N1cyBvbiBodGlXICNuXClldWxhdi5lZG9uKHRuaXJwblwpKWRlaXB1Y2NvICxzZGViICxldGFyICxlbWFuICxlZG9jKG1vb1IoZWRvTiA9IGVkb25uXG5cblx0ZXkgZW5vIHNpaHQgcmV0ZmEgZWRvbiBvbiAjICAgICBlbm9OID0gdHhlbi5mbGVzICAgICAgICBuXGV1bGF2ID0gZXVsYXYuZmxlcyAgICAgICAgblw6KWV1bGF2ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplZG9OIHNzYWxjblxuXG5cIlx9ZGVpcHVjY28uZmxlc3s7fXNkZWIuZmxlc3s7fSlldGFyLmZsZXMod29oc3s7fWVtYW4uZmxlc3s7fWVkb2MuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRuaSA6ZGVpcHVjY28gICAgblx0bmkgOnNkZWIgICAgblx0YW9sZiA6ZXRhciAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDptb29SIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikxID08IGRlaXB1Y2NvID08IDAgZG5hIDAwMSA9PCBzZGViID08IDEgZG5hIDkqKjAxID08IGV0YXIgPTwgMCggdG9uIGZpblwpIlxnbm9sIG9vdCBzaSB0eGV0IGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMyA9PCApZW1hbihuZWwgZG5hIDUgPTwgKWVkb2MobmVsKCB0b24gZmluXClkZWlwdWNjbyh0bmkgLClzZGViKHRuaSAsKWV0YXIodGFvbGYgPSBkZWlwdWNjbyAsc2RlYiAsZXRhcm5cc2RsZWlmID0gZGVpcHVjY28gLHNkZWIgLGV0YXIgLGVtYW4gLGVkb2NuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlZG9uIGVubyBla2FNIjoidCJ7WzoidHNpbCJ7"},806:{x:"Create a single circle node with no successor.",in:"Decimals x, y, r for center and radius.",out:"Print its stored fields in input order. On the next line print `NULL`.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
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
NULL`,"min"],["x < 0, y = 0","-2.5 0 1.25",`-2.5 0 1.25
NULL`,"zero"],["x = 0, y < 0","0 -3 0.5",`0 -3 0.5
NULL`,"zero"],["One value on each line",`0
0
1`,`0 0 1
NULL`,"layout"],["Extra spaces and blank lines",`
0   0   1
`,`0 0 1
NULL`,"layout"],["The same numbers, written in unusual ways",".0 +0. 1.",`0 0 1
NULL`,"odd"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 2,5 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDUwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLnNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgZWthdCB0aSBnbml0bmlycCBkbmEgZWRvbiBlbm8gZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi50eGVuLmVkb24gZXNsZSBlbm9OIHNpIHR4ZW4uZWRvbiBmaSAiXExMVU4iXCh0bmlycG5cLmVub04gc2kgdHhlbiAscm9zc2VjY3VzIG9uIGh0aVcgI25cKWV1bGF2LmVkb24qKHRuaXJwblxzdWlkYXIgZWh0IGRuYSByZXRuZWMgZWh0ICMgICAgICAgKSlyICx5ICx4KChlZG9OID0gZWRvbm5cblxuXHRleSBlbm8gc2lodCByZXRmYSBlZG9uIG9uICMgICAgIGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgciBybyB5ICx4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCByIDwgMCBkbmEgMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0YW9sZihwYW0gPSByICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWRvbiBlbm8gZWthTSI6InQie1s6InRzaWwiew=="}};
