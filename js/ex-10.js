EX_BODY[10]={702:{x:"Use recursion to find the sum of the first n positive integers.",in:"One integer n.",out:"Print the sum as an exact integer.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><mi>n</mi></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>6</mn></mrow></math>',t:[["The sum has only the term at k = 1","1","1","min"],["Two terms with indices 1 and 2","2","3"],["The last index is 10 (even)","10","55"],["The last index is 3 (odd)","3","6"],["The last index is 4 (even)","4","10"],["The last index is 5 (odd)","5","15"],["The last index is 7 (odd)","7","28"],["The last index is 12 (even)","12","78"],["The total has 3 decimal digits","20","210"],["The total has 3 decimal digits","31","496"],["The total has 4 decimal digits","50","1275"],["Largest allowed index","400","80200","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV05NTIwLjAsODcwMC4wLDg0MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5ub2l0aWRkYSBlbm8gaHRpdyAsbXJldCBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblxrICsgKTEgLSBrKGxhdG90IG5ydXRlciAgICBuXGRkYSBvdCB0ZmVsIGduaWh0b24gIyAgICAgICAgICAgICAwIG5ydXRlciAgICAgICAgblw6MCA9PSBrIGZpICAgIG5cayByZWJtdW4gb3QgcHUgc21yZXQgZWh0IGZvIG11cyBlaHQgIyAgICAgICAgICAgICAgICA6KWsobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwNCA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIG5vaXRjbnVmIGVodCBvdCBwZXRzIGVubyBldmFlTCI6InQie1s6InRzaWwiew=="},703:{x:"Compute n! recursively, including 0! = 1.",in:"One integer n.",out:"Print one integer.",lim:"0 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 400:
    raise ValueError("n is out of range")
`,t:[["Zero","0","1","zero"],["One","1","1"],["Large result","20","2432902008176640000"],["2! has 1 decimal digit","2","2"],["3! has 1 decimal digit","3","6"],["4! has 2 decimal digits","4","24"],["The last factor is 5","5","120"],["7! has 4 decimal digits","7","5040"],["10! has 7 decimal digits","10","3628800"],["12! has 9 decimal digits","12","479001600"],["31! has 34 decimal digits","31","8222838654177922817725562880000000"],["50! has 65 decimal digits","50","30414093201713378043612608166064768844377641568960512000000000000"],["400! has 869 decimal digits","400","64034522846623895262347970319503005850702583026002959458684445942802397169186831436278478647463264676294350575035856810848298162883517435228961988646802997937341654150838162426461942352307046244325015114448670890662773914918117331955996440709549671345290477020322434911210797593280795101545372667251627877890009349763765710326350331533965349868386831339352024373788157786791506311858702618270169819740062983025308591298346162272304558339520759611505302236086810433297255194852674432232438669948422404232599805551610635942376961399231917134063858996537970147827206606320217379472010321356624613809077942304597360699567595836096158715129913822286578579549361617654480453222007825818400848436415591229454275384803558374518022675900061399560145595206127211192918105032491008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","max"],["Spaces around the number and blank lines after it",`   0   

`,"1","layout"],["The same numbers, written in unusual ways","-0","1","odd"],["Text where a number should be","?",0,"bad"],["Almost a number","5a",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV02NTUwLjAsMzQxMC4wLDc2MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5zdGlnaWQgOTY4IHNhaCB0bHVzZXIgZWh0IDAwNCA9IG4gcm9GIC4wIG90IG53b2QgbiBtb3JmIHJlYm11biBoY2FlIHJvZiBub2l0YWNpbHBpdGx1bSBlbm8gZG5hIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpbihsYWlyb3RjYWYodG5pcnBuXG5cblwpMSAtIG4obGFpcm90Y2FmICogbiBucnV0ZXIgICAgblwxIHNpICEwICMgICAgICAgICAgICAgMSBucnV0ZXIgICAgICAgIG5cOjAgPT0gbiBmaSAgICBuXDopbihsYWlyb3RjYWYgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwNCA9PCBuID08IDAgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIG5vaXRjbnVmIGVodCBvdCBwZXRzIGVubyBldmFlTCI6InQie1s6InRzaWwiew=="},704:{x:"Use recursion to sum even entries.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 400, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only odd values occur",`1
3`,"0"],["Only even values occur",`3
-2 0 4`,"2"],["Mixed parity",`5
9 8 7 6 4`,"18"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-12"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"2"],["Decreasing",`4
9 8 7 6`,"14"],["A value repeats after a gap",`5
2 -3 2 0 5`,"4"],["Both value limits occur",`2
-1000000 1000000`,"0"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"40"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-12","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"0","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"4000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-3000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"8","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-8","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","5 9 8 7 6 4","18","layout"],["One value on each line",`5
9
8
7
6
4`,"18","layout"],["The same numbers, written in unusual ways",`+5
009 +08 +7 006 +04`,"18","odd"],["Text where a number should be",`5
9 8 7 6 five`,0,"bad"],["Almost a number",`5
9 8 2.0 6 4`,0,"bad"],["A number just below the limits",`5
-1000001 8 7 6 4`,0,"out"],["A number just above the limits",`5
9 8 7 6 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,617⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
9 8 7 6`,0,"miss"],["A number with 31 digits",`5
9 8 7 6 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
9 8 7 6 4`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,617⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNTg2MC4wLDEwMzAuMCw1NjEwLjBbOiJ5cCIsXTAxMDIsMDEwMSwwMTVbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5zZWlydG5lIG4gZWh0IGZvIGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpMChsYXRvdCh0bmlycG5cblxuXCkwIGVzbGUgMCA9PSAyICUgXWlbYSBmaSBdaVthKCArICkxICsgaShsYXRvdCBucnV0ZXIgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0IHRhIGtvb2wgIyAgICAgICAgICAgICAgICA6KWkobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDQgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IG5laHQgLHlydG5lIHRzcmlGIjoidCJ7WzoidHNpbCJ7"},705:{x:"Use recursion to count positive entries.",in:"One decimal array A.",out:"Print the count.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"0"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"2"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"4","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"3","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"2","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"3","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"2","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"3","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 abc`,0,"bad"],["Almost a number",`5
2.5 0 1.2.3 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,618⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,618⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNTAxLjAsODg0MC4wLDg1MjAuMFs6InlwIixdMDEwMiwwMTAxLDAxNVs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkwKHRudW9jKHRuaXJwblxuXG5cKTAgZXNsZSAwID4gXWlbYSBmaSAxKCArICkxICsgaSh0bnVvYyBucnV0ZXIgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0IHRhIGtvb2wgIyAgICAgICAgICAgICAgICA6KWkodG51b2MgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDA0ID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IG5laHQgLHlydG5lIHRzcmlGIjoidCJ7WzoidHNpbCJ7"},706:{x:"Use recursion to find the real cube root of x.",in:"One decimal x.",out:"Print the value.",lim:"−10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x = float(data[0])
if not -10**6 <= x <= 10**6:
    raise ValueError("x is out of range")
`,m:'<math display="block"><mrow><mi>y</mi><mo>=</mo><mroot><mi>x</mi><mn>3</mn></mroot></mrow></math>',real:1e-6,t:[["Negative","-8","-2"],["Zero","0","0"],["Fraction","0.12","0.493242"],["Minimum","-1000000","-100","min"],["Negative cube","-27","-3"],["The input is −1","-1","-1"],["Just below zero","-0.01","-0.215443"],["Just above zero","0.01","0.215443","min"],["Unit","1","1"],["At five","5","1.709976"],["Above five","5.01","1.711115"],["Positive cube","8","2"],["Maximum","1000000","100","max"],["Negative values","-7.5","-1.957434","neg"],["Spaces around the number and blank lines after it",`   0   

`,"0","layout"],["The same numbers, written in unusual ways",".0","0","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","2,5",0,"bad"],["Just below the smallest allowed value","-1000000.01",0,"out"],["Just above the largest allowed value","1000000.01",0,"out"],["No input at all","",0,"miss"],["A number too large for a float","1e400",0,"over"],["nan, which stands for “not a number”","nan",0,"over"]],s:"fTM6InRzZXQiLDE6ImZlciIsXX1dMjUwMC4wWzoieXAiLF0yOVs6InNwZXRzIiwiLnNsbGFjIDgyIHNkZWVuIHRpILaB4jAxID0geCByb0YgLmVtaXQgeXJldmUgc2VsYnVvZCBzdGlnaWQgdGhnaXIgZm8gcmVibXVuIGVodCAsdGkgb3QgZXNvbGMgO3NzZXVnIGVodCBmbyBkcmlodCBhIHlhd2Egc2VrYXQgcGV0cyBoY2FlICx0b29yIGVodCBtb3JmIHJhRiAueCBmbyBlemlzIGVodCBzaSBWIjoieWh3IiwiKVYgZ29sKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5ceCBmbyBuZ2lzIGVodCBzYWggdG9vciBlYnVjIGVodCAjICAgICllemlzIGVzbGUgMCA8IHggZmkgZXppcy0odG5pcnAgICAgblwpKSl4KHNiYSAsMSh4YW0odG9vciA9IGV6aXMgICAgblw6ZXNsZW5cKTAodG5pcnAgICAgblw6MCA9PSB4IGZpblxuXG5cKXJldHRlYih0b29yIG5ydXRlciAgICBuXHJldHRlYiBucnV0ZXIgICAgICAgIG5cOnkgKiAwMS1lMSA8ICl5IC0gcmV0dGViKHNiYSBmaSAgICBuXDMgLyApKXkgKiB5KCAvICl4KHNiYSArIHkgKiAyKCA9IHJldHRlYiAgICBuXGduaWduYWhjIHNwb3RzIHRpIGxpdG51IHkgc3NldWcgZWh0IGV2b3JwbWkgIyAgICAgICAgICAgICAgICAgOil5KHRvb3IgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID08IHggPTwgNioqMDEtIHRvbiBmaW5cKV0wW2F0YWQodGFvbGYgPSB4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZG9odGVtIHMnbm90d2VOIjoidCJ7LH1dMzgwMC4wWzoieXAiLF0wMTJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIDA1IG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAuc2xsYWMgMDUgcmV0ZmEguYHiu4HiMDEgbmFodCByZXRyb2hzIHNpILaB4jAxIGh0Z25lbCBmbyBsYXZyZXRuaSBuYSBvcyAsbGF2cmV0bmkgZWh0IHNldmxhaCBsbGFjIGhjYUUgLnggZm8gZXppcyBlaHQgc2kgViI6InlodyIsIilWIGdvbChPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXHggZm8gbmdpcyBlaHQgc2FoIHRvb3IgZWJ1YyBlaHQgIyAgICApZXppcyBlc2xlIDAgPCB4IGZpIGV6aXMtKHRuaXJwblwpKSl4KHNiYSAsMSh4YW0gLDAodG9vciA9IGV6aXNuXG5cblwpZWxkZGltICx3b2wodG9vciBucnV0ZXIgICAgblwpaGdpaCAsZWxkZGltKHRvb3IgbnJ1dGVyICAgICAgICBuXDopeChzYmEgPCAzICoqIGVsZGRpbSBmaSAgICBuXGVsZGRpbSBucnV0ZXIgICAgICAgIG5cOjktZTEgPCB3b2wgLSBoZ2loIGZpICAgIG5cMiAvICloZ2loICsgd29sKCA9IGVsZGRpbSAgICBuXGhnaWggZG5hIHdvbCBuZWV3dGViIHNpIHRvb3IgZWJ1YyBlaHQgIyAgICAgICAgIDopaGdpaCAsd29sKHRvb3IgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID08IHggPTwgNioqMDEtIHRvbiBmaW5cKV0wW2F0YWQodGFvbGYgPSB4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibmlhZ2EgZG5hIG5pYWdhIGxhdnJldG5pIGVodCBldmxhSCI6InQie1s6InRzaWwiew=="},707:{x:"Use recursion to find the Fibonacci number Fₙ.",in:"One integer n.",out:"Print one integer.",lim:"0 ≤ n ≤ 300.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 300:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>F</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn><mo>,</mo><mspace width="1em"></mspace><msub><mi>F</mi><mn>1</mn></msub><mo>=</mo><mn>1</mn><mo>,</mo><mspace width="1em"></mspace><msub><mi>F</mi><mi>n</mi></msub><mo>=</mo><msub><mi>F</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>F</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub><mspace width="1em"></mspace><mrow><mo stretchy="false">(</mo><mrow><mi>n</mi><mo>≥</mo><mn>2</mn></mrow><mo stretchy="false">)</mo></mrow></mrow></math>',t:[["Index zero","0","0","zero"],["Index one","1","1"],["Later term","30","832040"],["Index 2","2","1"],["Index 3","3","2"],["Index 4","4","3"],["Index 5","5","5"],["Index 6","6","8"],["Index 7","7","13"],["Index 8","8","21"],["Index 9","9","34"],["Index 10","10","55"],["Largest allowed index","300","222232244629420445529739893461909967206666939096499764990979600","max"],["Spaces around the number and blank lines after it",`   0   

`,"0","layout"],["The same numbers, written in unusual ways","-0","0","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","301",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"300"},s:"fV0iMDAzIiwiMDUxIiwiNTciWzoicG5pIixdMDAzLDA1MSw1N1s6Im4iLDI6ImZlciIsXX1dNDIwMC4wLDIyMDAuMCw4MTAwLjBbOiJ5cCIsXTM1LDg0LDM0Wzoic3BldHMiLCIuMDAzID0gbiByb2YgaGd1b25lIGVyYSB0c3JpZiBlaHQgcmV0ZmEgc2xsYWMgOSBvcyAseGVkbmkgZWh0IHNldmxhaCBsbGFjIGhjYUUiOiJ5aHciLCIpbiBnb2woTyI6ImVjYXBzIiwiKW4gZ29sKE8iOiJlbWl0IiwiblwpXTBbKW4oYmlmKHRuaXJwblxuXG5cKWQgKyBjICxkKCBlc2xlIDAgPT0gMiAlIGsgZmkgKWQgLGMoIG5ydXRlciAgICBuXCkxICsgaDIoRiAjICAgICAgICBiICogYiArIGEgKiBhID0gZCAgICBuXCloMihGICMgICAgICApYSAtIGIgKiAyKCAqIGEgPSBjICAgIG5ceGVkbmkgZWh0IGZsYWggcm9mICkxICsgaChGIGRuYSApaChGICMgICAgICAgKTIgLy8gayhiaWYgPSBiICxhICAgIG5cMSAsMCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXCkxICsgayhGIGRuYSApayhGIHNucnV0ZXIgIyAgICAgICAgICAgICAgICAgIDopayhiaWYgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMyA9PCBuID08IDAgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieGVkbmkgZWh0IGVsYnVvRCI6InQieyx9XTg3NDAuMCwyMjAuMCw1MjEwLjBbOiJ5cCIsXTQwNTEsNDU3LDk3M1s6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNyZWJtdW4gMSArIG4gc2Rsb2ggaGNpaHcgLHlyYW5vaXRjaWQgZWh0IG5pIHB1IGRla29vbCBuZWh0IGRuYSBlY25vIHR1byBkZWtyb3cgc2kgcmVibXVuIGhjYUUiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSluKGJpZih0bmlycG5cblxuXF1rW253b25rIG5ydXRlciAgICBuXCkyIC0gayhiaWYgKyApMSAtIGsoYmlmID0gXWtbbndvbmsgICAgICAgIG5cOm53b25rIG5pIHRvbiBrIGZpICAgIG5cOilrKGJpZiBmZWRuXG5cblx9MSA6MSAsMCA6MHsgPSBud29ua25cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAzID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0dW8gZGVrcm93IHlkYWVybGEgc2F3IHRhaHcgcmVibWVtZVIiOiJ0InssfV03MzIwLjAsNTkwMC4wLDM1MDAuMFs6InlwIixdODA5LDg1NCwzMzJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC4wMDMgPSBuIHJvZiBzbGxhYyCywraB4jAxIHJldm8gOm5pYWdhIGRuYSBuaWFnYSBrcm93IGVtYXMgZWh0IHRhZXBlciBkbHVvdyB5bGV0YXJhcGVzICkyIJKI4iBrKGJpZiBkbmEgKTEgkojiIGsoYmlmIGduaWxsYUMgLm4gb3QgcHUgcmVibXVuIGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldMFspbihiaWYodG5pcnBuXG5cblxiICsgYSAsYiBucnV0ZXIgICAgblwpMSAtIGsoYmlmID0gYiAsYSAgICBuXDEgLDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblwpMSArIGsoRiBkbmEgKWsoRiA6c3J1b2JoZ2llbiBvd3Qgc25ydXRlciAjICAgICAgICAgICAgICAgICAgOilrKGJpZiBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAzID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJnbm9sYSBzcnVvYmhnaWVuIG93dCB5cnJhQyI6InQie1s6InRzaWwiew=="},708:{x:"Build a doubly linked list and traverse it in both directions.",in:"An integer array, possibly empty.",out:"Print the forward and backward traversals on separate lines. Use `EMPTY` per empty line.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
`,t:[["Empty","0",`EMPTY
EMPTY`],["Only one entry is present",`1
1`,`1
1`],["Several nodes",`3
4 0 -1`,`4 0 -1
-1 0 4`],["One negative entry",`1
-1`,`-1
-1`],["Two zero values",`2
0 0`,`0 0
0 0`],["Negative, zero and positive entries",`3
1 -1 0`,`1 -1 0
0 -1 1`],["All entries are negative and even",`3
-4 -2 -6`,`-4 -2 -6
-6 -2 -4`],["All entries are copies of the same odd number",`3
5 5 5`,`5 5 5
5 5 5`],["Increasing from zero",`4
0 1 2 3`,`0 1 2 3
3 2 1 0`],["Decreasing",`4
9 8 7 6`,`9 8 7 6
6 7 8 9`],["A value repeats after a gap",`5
2 -3 2 0 5`,`2 -3 2 0 5
5 0 2 -3 2`],["Both value limits occur",`2
-1000000 1000000`,`-1000000 1000000
1000000 -1000000`],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,`1 2 4 6 28
28 6 4 2 1`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-7 -3 -12 -1 -3
-3 -1 -12 -3 -7`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,`5 -5 0 -2 2 -5
-5 2 -2 0 -5 5`,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,`1000000 1000000 1000000 1000000
1000000 1000000 1000000 1000000`,"max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,`-1000000 -1000000 -1000000
-1000000 -1000000 -1000000`,"min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`1000000 -1000000 1000000 -1000000 1000000
1000000 -1000000 1000000 -1000000 1000000`,"max"],["A single value",`1
-1000000`,`-1000000
-1000000`,"one"],["One negative value among positive ones",`4
4 9 -2 6`,`4 9 -2 6
6 -2 9 4`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-4 -9 2 -6
-6 2 -9 -4`,"neg"],["Only zeros",`4
0 0 0 0`,`0 0 0 0
0 0 0 0`,"zero"],["Zeros and negative values",`4
0 -3 0 -4`,`0 -3 0 -4
-4 0 -3 0`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0 3 0 5
5 0 3 0`,"zero"],["A single zero",`1
0`,`0
0`,"zero"],["Everything on one line","3 4 0 -1",`4 0 -1
-1 0 4`,"layout"],["One value on each line",`3
4
0
-1`,`4 0 -1
-1 0 4`,"layout"],["The same numbers, written in unusual ways",`+3
004 -0 -01`,`4 0 -1
-1 0 4`,"odd"],["Text where a number should be",`3
4 0 hello`,0,"bad"],["Almost a number",`3
4 --4 -1`,0,"bad"],["A number just below the limits",`3
-1000001 0 -1`,0,"out"],["A number just above the limits",`3
4 0 1000001`,0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,621⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
4 0`,0,"miss"],["A number with 31 digits",`3
4 0 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 0 -1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,621⟧`,n:1e4},s:"fV0wMDAwMSwwMDAxLDAwMVs6Im4iLDA6ImZlciIsXX1dMTQuNyw1NS4wLDE1NjAuMFs6InlwIixdNzEwMDgxLDcxMDgxLDcxODFbOiJzcGV0cyIsIi5zZWRvbiBuIHNkbG9oIHRzaWwgZWhUIC5lY25vIGVkb24geXJldmUgc3Rpc2l2IGtsYXcgaGNhZSBkbmEgLHNwZXRzIGZvIHJlYm11biBkZXhpZiBhIHNla2F0IGRuZSBlaHQgdGEgZWRvbiBhIGduaWRkQSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRyYXdrY2FiKCoodG5pcnBuXCkpXSJcWVRQTUUiXFsgcm8gZHJhd3JvZigqKHRuaXJwblx2ZXJwLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLmRyYXdrY2FiICAgIG5cOmVub04gdG9uIHNpIGVkb24gZWxpaHduXGxpYXQgPSBlZG9ublxdWyA9IGRyYXdrY2Fiblx0eGVuLmVkb24gPSBlZG9uICAgIG5cKWV1bGF2LmVkb24oZG5lcHBhLmRyYXdyb2YgICAgblw6ZW5vTiB0b24gc2kgZWRvbiBlbGlod25cZGFlaCA9IGVkb25uXF1bID0gZHJhd3JvZm5cblxlZG9uID0gbGlhdCAgICBuXGxpYXQgPSB2ZXJwLmVkb24gICAgICAgIG5cZW5vIHdlbiBlaHQgZG5hIGVkb24gdHNhbCBkbG8gZWh0IGtuaWwgIyAgICAgZWRvbiA9IHR4ZW4ubGlhdCAgICAgICAgblw6ZXNsZSAgICBuXGVkb24gdHNyaWYgZWh0ICMgICAgICAgICAgZWRvbiA9IGRhZWggICAgICAgIG5cOmVub04gc2kgbGlhdCBmaSAgICBuXCl2KGVkb04gPSBlZG9uICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSBsaWF0ID0gZGFlaG5cblxuXGVub04gPSB0eGVuLmZsZXMgICAgICAgIG5cZW5vTiA9IHZlcnAuZmxlcyAgICAgICAgblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSggZG5hIGEgZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDAoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRjZXJpZCBodG9iIG5pIGVkb24geXJldmUga25pTCI6InQie1s6InRzaWwiew=="},709:{x:"Build the binary tree described in preorder. Print its inorder traversal.",in:"One line of space-separated integer node values. A dot represents an empty subtree.",out:"Print the inorder values, or `EMPTY`.",lim:"A complete encoding of one tree with 0 to 400 nodes. Each node value v satisfies −10⁶ ≤ v ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
values = [int(w) for w in data if w != "."]
if len(values) > 400 or len(data) != 2 * len(values) + 1:    # one more dot than values
    raise ValueError("this is not one complete tree")
if values and (min(values) < -10**6 or max(values) > 10**6):
    raise ValueError("a value is out of range")
words = iter(data)           # next(words) gives the next word
`,t:[["Empty",".","EMPTY"],["Leaf","5 . .","5"],["Asymmetric","4 2 . 3 . . 7 . .","2 3 4 7"],["Zero leaf","0 . .","0","one"],["Negative leaf","-5 . .","-5"],["Left child","1 2 . . .","2 1"],["Right child","1 . 2 . .","1 2"],["Two children","2 1 . . 3 . .","1 2 3"],["Equal values","1 1 . . 1 . .","1 1 1"],["Right chain","0 . -1 . 2 . .","0 -1 2"],["Left chain","4 2 1 . . . .","1 2 4"],["Inner left branch","8 3 . 5 . . 10 . .","3 5 8 10"],["Inner right branch","6 2 . . 9 7 . . .","2 6 7 9"],["Only negative values","-5 -8 . . -2 . .","-8 -5 -2","neg"],["Negative values, zero and positive values","0 -5 . . 5 . .","-5 0 5","neg"],["Only zeros","0 0 . . 0 . .","0 0 0","zero"],["A chain of 400 nodes to the left","400 399 398 397 396 395 394 393 392 391 390 389 388 387 386 385 384 383 382 381 380 379 378 377 376 375 374 373 372 371 370 369 368 367 366 365 364 363 362 361 360 359 358 357 356 355 354 353 352 351 350 349 348 347 346 345 344 343 342 341 340 339 338 337 336 335 334 333 332 331 330 329 328 327 326 325 324 323 322 321 320 319 318 317 316 315 314 313 312 311 310 309 308 307 306 305 304 303 302 301 300 299 298 297 296 295 294 293 292 291 290 289 288 287 286 285 284 283 282 281 280 279 278 277 276 275 274 273 272 271 270 269 268 267 266 265 264 263 262 261 260 259 258 257 256 255 254 253 252 251 250 249 248 247 246 245 244 243 242 241 240 239 238 237 236 235 234 233 232 231 230 229 228 227 226 225 224 223 222 221 220 219 218 217 216 215 214 213 212 211 210 209 208 207 206 205 204 203 202 201 200 199 198 197 196 195 194 193 192 191 190 189 188 187 186 185 184 183 182 181 180 179 178 177 176 175 174 173 172 171 170 169 168 167 166 165 164 163 162 161 160 159 158 157 156 155 154 153 152 151 150 149 148 147 146 145 144 143 142 141 140 139 138 137 136 135 134 133 132 131 130 129 128 127 126 125 124 123 122 121 120 119 118 117 116 115 114 113 112 111 110 109 108 107 106 105 104 103 102 101 100 99 98 97 96 95 94 93 92 91 90 89 88 87 86 85 84 83 82 81 80 79 78 77 76 75 74 73 72 71 70 69 68 67 66 65 64 63 62 61 60 59 58 57 56 55 54 53 52 51 50 49 48 47 46 45 44 43 42 41 40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .","1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140 141 142 143 144 145 146 147 148 149 150 151 152 153 154 155 156 157 158 159 160 161 162 163 164 165 166 167 168 169 170 171 172 173 174 175 176 177 178 179 180 181 182 183 184 185 186 187 188 189 190 191 192 193 194 195 196 197 198 199 200 201 202 203 204 205 206 207 208 209 210 211 212 213 214 215 216 217 218 219 220 221 222 223 224 225 226 227 228 229 230 231 232 233 234 235 236 237 238 239 240 241 242 243 244 245 246 247 248 249 250 251 252 253 254 255 256 257 258 259 260 261 262 263 264 265 266 267 268 269 270 271 272 273 274 275 276 277 278 279 280 281 282 283 284 285 286 287 288 289 290 291 292 293 294 295 296 297 298 299 300 301 302 303 304 305 306 307 308 309 310 311 312 313 314 315 316 317 318 319 320 321 322 323 324 325 326 327 328 329 330 331 332 333 334 335 336 337 338 339 340 341 342 343 344 345 346 347 348 349 350 351 352 353 354 355 356 357 358 359 360 361 362 363 364 365 366 367 368 369 370 371 372 373 374 375 376 377 378 379 380 381 382 383 384 385 386 387 388 389 390 391 392 393 394 395 396 397 398 399 400","max"],["Largest and smallest values","0 -1000000 . . 1000000 . .","-1000000 0 1000000","max"],["One value on each line",`4
2
.
3
.
.
7
.
.`,"2 3 4 7","layout"],["Extra spaces and blank lines",`
4   2   .   3   .   .   7   .   .
`,"2 3 4 7","layout"],["The same numbers, written in unusual ways","+5 003 . . -01 . .","3 5 -1","odd"],["Text where a number should be","4 2 . 3 . . ? . .",0,"bad"],["Almost a number","4 2 . 5a . . 7 . .",0,"bad"],["A value just below the limits","-1000001 . .",0,"out"],["A value just above the limits","1 . 1000001 . .",0,"out"],["One node more than the limits allow","⟦r,401,1 . ⟧.",0,"out"],["More words after the end of the tree","1 . . 2 . .",0,"out"],["No input at all","",0,"miss"],["The last subtree is missing","5 3 . . 8 .",0,"miss"],["A number with 31 digits","1 1000000000000000000000000000000 . . .",0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTMzMi4wWzoieXAiLF04MTg4Wzoic3BldHMiLCIubmlhaGMgZ25vbCBlbm8gc2kgZWVydCBlaHQgbmVodyBzbmVwcGFoIHRhaFQgLmVtaXQgZW1hcyBlaHQgdGEgMSArIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5lY25vIHN0b2QgMSArIG4gZWh0IGZvIGhjYWUgZG5hIGVjbm8gZWRvbiBoY2FlIHRpc2l2IHNub2l0Y251ZiBodG9CIC5zZWRvbiBmbyByZWJtdW4gZWh0IHNpIG4iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzZXVsYXYoKih0bmlycG5cKSkoZGxpdWIocmVkcm9uaW5cXVsgPSBzZXVsYXZuXG5cblwpdGhnaXIuZWRvbihyZWRyb25pICAgICAgICBuXClldWxhdi5lZG9uKGRuZXBwYS5zZXVsYXYgICAgICAgIG5cKXRmZWwuZWRvbihyZWRyb25pICAgICAgICBuXDplbm9OIHRvbiBzaSBlZG9uIGZpICAgIG5cdHJhcCB0aGdpciBlaHQgLHRvb3IgZWh0ICx0cmFwIHRmZWwgZWh0ICMgICAgICAgICAgIDopZWRvbihyZWRyb25pIGZlZG5cblxuXGVkb24gbnJ1dGVyICAgIG5cKShkbGl1YiA9IHRoZ2lyLmVkb24gICAgblwpKGRsaXViID0gdGZlbC5lZG9uICAgIG5cKSlkcm93KHRuaShlZG9OID0gZWRvbiAgICBuXGVub04gbnJ1dGVyICAgICAgICBuXDoiXC4iXCA9PSBkcm93IGZpICAgIG5cKXNkcm93KHR4ZW4gPSBkcm93ICAgIG5cc3RyYXAgdGhnaXIgZG5hIHRmZWwgc3RpIG5laHQgLHRvb3Igc3RpIDplZXJ0YnVzIGVubyBkYWVyICMgICAgICAgICAgICAgICAgIDopKGRsaXViIGZlZG5cblxuXGVub04gPSB0aGdpci5mbGVzICAgICAgICBuXGVub04gPSB0ZmVsLmZsZXMgICAgICAgIG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVkb04gc3NhbGNuXG5cblxkcm93IHR4ZW4gZWh0IHNldmlnIClzZHJvdyh0eGVuICMgICAgICAgICAgIClhdGFkKHJldGkgPSBzZHJvd25cKSJcZWduYXIgZm8gdHVvIHNpIGV1bGF2IGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA+IClzZXVsYXYoeGFtIHJvIDYqKjAxLSA8IClzZXVsYXYobmltKCBkbmEgc2V1bGF2IGZpblwpIlxlZXJ0IGV0ZWxwbW9jIGVubyB0b24gc2kgc2lodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblxzZXVsYXYgbmFodCB0b2QgZXJvbSBlbm8gIyAgICA6MSArIClzZXVsYXYobmVsICogMiA9ISApYXRhZChuZWwgcm8gMDA0ID4gKXNldWxhdihuZWwgZmluXF0iXC4iXCA9ISB3IGZpIGF0YWQgbmkgdyByb2YgKXcodG5pWyA9IHNldWxhdm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNydWNlciBodGl3IHRpIGhndW9yaHQga2xhdyBkbmEgdGkgZGxpdUIiOiJ0IntbOiJ0c2lsIns="},710:{x:"Use recursion to find the sum of powers of x divided by the corresponding factorials.",in:"Two integers x, n.",out:"Print the value.",lim:"1 ≤ n ≤ 60, −5 ≤ x ≤ 5.",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-5 <= x <= 5 and 1 <= n <= 60):
    raise ValueError("x or n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><mfrac><msup><mi>x</mi><mn>2</mn></msup><mrow><mn>2</mn><mo lspace="0" rspace="0">!</mo></mrow></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>3</mn></msup><mrow><mn>3</mn><mo lspace="0" rspace="0">!</mo></mrow></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><msup><mi>x</mi><mi>n</mi></msup><mrow><mi>n</mi><mo lspace="0" rspace="0">!</mo></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>2</mn></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>3</mn></msup><mn>6</mn></mfrac></mrow></math>',real:1e-6,t:[["Only the term at k = 1 is in the sum","2 1","2"],["All powers have positive exponents and base zero","0 3","0"],["Negative base with even last index 4","-2 4","-0.666667"],["All powers have positive exponents and base zero","0 2","0"],["Only the term at k = 1 is in the sum","1 1","1"],["Base 1 with 4 terms in the sum","1 4","1.708333"],["Two terms with indices 1 and 2","2 2","4"],["Base 3 with 3 terms in the sum","3 3","12"],["Two terms with indices 1 and 2","5 2","17.5"],["Base 2 with 5 terms in the sum","2 5","6.266667"],["Base 3 with 6 terms in the sum","3 6","18.4125"],["Largest index with x = 1","1 60","1.718282"],["Negative base with odd last index 3","-1 3","-0.666667"],["Negative base with even last index 4","-1 4","-0.625"],["Negative base with odd last index 3","-5 3","-13.333333","neg"],["Negative base with even last index 2","-2 2","0"],["Largest index with x = 5","5 60","147.413159","max"],["Largest index with x = −5","-5 60","-0.993262","neg"],["Smallest allowed values","-5 1","-5","min"],["Largest and smallest values in turn","5 1","5","max"],["One value on each line",`2
1`,"2","layout"],["Extra spaces and blank lines",`
2   1
`,"2","layout"],["The same numbers, written in unusual ways","+2 001","2","odd"],["Text where a number should be","2 five",0,"bad"],["Almost a number","2 2.0",0,"bad"],["x is just below its limits","-6 1",0,"out"],["x is just above its limits","6 1",0,"out"],["n is just below its limits","2 0",0,"out"],["n is just above its limits","2 61",0,"out"],["n is negative","2 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"5 60"},s:"fV0iMDYgNSIsIjAzIDUiLCI1MSA1Ils6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV03NjAwLjAsMzQwMC4wLDkyMDAuMFs6InlwIixdODQyLDgyMSw4Nls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLmduaW5uaWdlYiBlaHQgbW9yZiBzdHJhdHMgbGFpcm90Y2FmIHJvIHJld29wIG9uIG9zICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgZXJvZmViIGVubyBlaHQgbW9yZiBzZW1vYyBtcmV0IHlyZXZFIC5tcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldMFspbihsYXRvdCh0bmlycG5cblxuXG1yZXQgLG1yZXQgKyBzIG5ydXRlciAgICBuXHdvbGViIGsgcm90Y2FmIGVyb20gZW5vICxldm9iYSB4IHJvdGNhZiBlcm9tIGVubyAjICAgICAgICAgICAgIGsgLyB4ID0qIG1yZXQgICAgblwpMSAtIGsobGF0b3QgPSBtcmV0ICxzICAgIG5cMSAsMCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXG1yZXQgdGFodCBkbmEgLGsgbXJldCBvdCBwdSBtdXMgZWh0IHNucnV0ZXIgIyAgICAgICAgICAgICAgICA6KWsobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4gcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTA2ID08IG4gPTwgMSBkbmEgNSA9PCB4ID08IDUtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IG4gLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtcmV0IHRzYWwgZWh0IGRuYSBtdXMgZWh0IG5ydXRlUiI6InQie1s6InRzaWwiew=="},711:{x:"Insert fractions into a binary search tree in input order. Ignore equal values and count the leaves recursively.",in:"Count n on line 1, followed by n pairs p, q for p/q, one pair per line.",out:"Print the count.",lim:"0 ≤ n ≤ 400. −10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 400:
    raise ValueError("n is out of range")
pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
if not all(-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0 for p, q in pairs):
    raise ValueError("a fraction is out of range")
`,t:[["Empty","0","0"],["Equivalent",`2
1 2
2 4`,"1"],["Two leaves",`3
1 2
0 1
3 4`,"2"],["One pair",`1
1 2`,"1"],["Negative first",`1
-1 3`,"1"],["Zero then negative",`2
0 1
-2 3`,"1"],["Shared first field",`3
1 3
1 2
1 1`,"1"],["Decreasing second field",`3
1 1
1 2
1 3`,"1"],["Different denominators",`3
1 2
2 3
1 3`,"2"],["Three leading zeros",`3
0 1
0 2
0 3`,"1"],["Negative second field",`3
1 -2
2 3
3 5`,"1"],["Four entries",`4
2 4
3 5
5 8
6 9`,"1"],["The same negative value written in two ways",`3
-1 2
1 -2
-3 4`,"1","neg"],["Negative, zero and positive fractions",`3
0 1
-1 2
1 2`,"2","neg"],["A negative value comes again after a larger one",`3
-1 2
1 3
1 -2`,"1","neg"],["Zero written in three ways",`3
0 1
0 -5
0 7`,"1","zero"],["Largest and smallest values",`4
1000000 1
-1000000 1
1 1000000
-1 1000000`,"1","max"],["400 fractions in sorted order",`400
1 7
2 7
3 7
4 7
5 7
6 7
7 7
8 7
9 7
10 7
11 7
12 7
13 7
14 7
15 7
16 7
17 7
18 7
19 7
20 7
21 7
22 7
23 7
24 7
25 7
26 7
27 7
28 7
29 7
30 7
31 7
32 7
33 7
34 7
35 7
36 7
37 7
38 7
39 7
40 7
41 7
42 7
43 7
44 7
45 7
46 7
47 7
48 7
49 7
50 7
51 7
52 7
53 7
54 7
55 7
56 7
57 7
58 7
59 7
60 7
61 7
62 7
63 7
64 7
65 7
66 7
67 7
68 7
69 7
70 7
71 7
72 7
73 7
74 7
75 7
76 7
77 7
78 7
79 7
80 7
81 7
82 7
83 7
84 7
85 7
86 7
87 7
88 7
89 7
90 7
91 7
92 7
93 7
94 7
95 7
96 7
97 7
98 7
99 7
100 7
101 7
102 7
103 7
104 7
105 7
106 7
107 7
108 7
109 7
110 7
111 7
112 7
113 7
114 7
115 7
116 7
117 7
118 7
119 7
120 7
121 7
122 7
123 7
124 7
125 7
126 7
127 7
128 7
129 7
130 7
131 7
132 7
133 7
134 7
135 7
136 7
137 7
138 7
139 7
140 7
141 7
142 7
143 7
144 7
145 7
146 7
147 7
148 7
149 7
150 7
151 7
152 7
153 7
154 7
155 7
156 7
157 7
158 7
159 7
160 7
161 7
162 7
163 7
164 7
165 7
166 7
167 7
168 7
169 7
170 7
171 7
172 7
173 7
174 7
175 7
176 7
177 7
178 7
179 7
180 7
181 7
182 7
183 7
184 7
185 7
186 7
187 7
188 7
189 7
190 7
191 7
192 7
193 7
194 7
195 7
196 7
197 7
198 7
199 7
200 7
201 7
202 7
203 7
204 7
205 7
206 7
207 7
208 7
209 7
210 7
211 7
212 7
213 7
214 7
215 7
216 7
217 7
218 7
219 7
220 7
221 7
222 7
223 7
224 7
225 7
226 7
227 7
228 7
229 7
230 7
231 7
232 7
233 7
234 7
235 7
236 7
237 7
238 7
239 7
240 7
241 7
242 7
243 7
244 7
245 7
246 7
247 7
248 7
249 7
250 7
251 7
252 7
253 7
254 7
255 7
256 7
257 7
258 7
259 7
260 7
261 7
262 7
263 7
264 7
265 7
266 7
267 7
268 7
269 7
270 7
271 7
272 7
273 7
274 7
275 7
276 7
277 7
278 7
279 7
280 7
281 7
282 7
283 7
284 7
285 7
286 7
287 7
288 7
289 7
290 7
291 7
292 7
293 7
294 7
295 7
296 7
297 7
298 7
299 7
300 7
301 7
302 7
303 7
304 7
305 7
306 7
307 7
308 7
309 7
310 7
311 7
312 7
313 7
314 7
315 7
316 7
317 7
318 7
319 7
320 7
321 7
322 7
323 7
324 7
325 7
326 7
327 7
328 7
329 7
330 7
331 7
332 7
333 7
334 7
335 7
336 7
337 7
338 7
339 7
340 7
341 7
342 7
343 7
344 7
345 7
346 7
347 7
348 7
349 7
350 7
351 7
352 7
353 7
354 7
355 7
356 7
357 7
358 7
359 7
360 7
361 7
362 7
363 7
364 7
365 7
366 7
367 7
368 7
369 7
370 7
371 7
372 7
373 7
374 7
375 7
376 7
377 7
378 7
379 7
380 7
381 7
382 7
383 7
384 7
385 7
386 7
387 7
388 7
389 7
390 7
391 7
392 7
393 7
394 7
395 7
396 7
397 7
398 7
399 7
400 7`,"1","max"],["Fractions very close together",`3
333333 1000000
1 3
333334 1000000`,"1","other"],["Everything on one line","3 1 2 0 1 3 4","2","layout"],["One value on each line",`3
1
2
0
1
3
4`,"2","layout"],["The same numbers, written in unusual ways",`+2
-01 002
+3 +04`,"1","odd"],["Text where a number should be",`3
1 2
0 1
3 abc`,0,"bad"],["Almost a number",`3
1 2
12x 1
3 4`,0,"bad"],["A negative count","-1",0,"out"],["The denominator is 0",`2
1 2
3 0`,0,"out"],["A number just below the limits",`1
-1000001 3`,0,"out"],["A number just above the limits",`1
1 1000001`,0,"out"],["One fraction more than the limits allow",`401
⟦r,401,1 2
⟧`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`2
1 2
3`,0,"miss"],["The last line is missing",`3
1 2
-3 4`,0,"miss"],["A number with 31 digits",`1
1000000000000000000000000000000 7`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTMuMTFbOiJ5cCIsXTExNjU4NFs6InNwZXRzIiwiLnNlZG9uIG4gdHNvbSB0YSBzZGxvaCBlZXJ0IGVoVCAuMDA0ID0gbiByb2Ygc25vc2lyYXBtb2MgMDA4LDk3IHRzb20gdGEgc2VrYW0gdGFoVCAucmVkcm8gZGV0cm9zIG5pIGVtb2MgeWVodCBmaSBuIG90IHB1IHR1YiAscmVkcm8gbW9kbmFyIG5pIHNub2l0Y2FyZiAwMDQgcm9mIDAyIHR1b2JhIDpzbGV2ZWwgaCB0c29tIHRhIG53b2Qgc2VvZyBub2l0Y2FyZiBoY2FFIC5lZXJ0IGVodCBmbyB0aGdpZWggZWh0IHNpIGgiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpaCC3wiBuKE8iOiJlbWl0IiwiblwpKXRvb3Ioc2V2YWVsKHRuaXJwblwpcSAscCAsdG9vcih0cmVzbmkgPSB0b29yICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblxldml0aXNvcCByb3Rhbmltb25lZCBlaHQgZWthbSAjICAgICAgICAgICAgICAgIDowIDwgcSBmaSAgICBuXDpzcmlhcCBuaSBxICxwIHJvZm5cZW5vTiA9IHRvb3JuXG5cblwpdGhnaXIuZWRvbihzZXZhZWwgKyApdGZlbC5lZG9uKHNldmFlbCBucnV0ZXIgICAgblwxIG5ydXRlciAgICAgICAgblw6ZW5vTiBzaSB0aGdpci5lZG9uIGRuYSBlbm9OIHNpIHRmZWwuZWRvbiBmaSAgICBuXDAgbnJ1dGVyICAgICAgICBuXDplbm9OIHNpIGVkb24gZmkgICAgblw6KWVkb24oc2V2YWVsIGZlZG5cblxuXGV1bGF2IGxhdXFlIG5hIHJvZiBzbmVwcGFoIGduaWh0b24gIyAgICAgICAgICAgICAgZWRvbiBucnV0ZXIgICAgblwpcSAscCAsdGhnaXIuZWRvbih0cmVzbmkgPSB0aGdpci5lZG9uICAgICAgICBuXDowID4gcmVkcm8gZmlsZSAgICBuXClxICxwICx0ZmVsLmVkb24odHJlc25pID0gdGZlbC5lZG9uICAgICAgICBuXDowIDwgcmVkcm8gZmkgICAgblxub2l0Y2FyZiByZWxsYW1zIGEgcm9mIGV2aXRhZ2VuIHNpIHNpaHQgb3MgLGV2aXRpc29wIGVyYSBzcm90YW5pbW9uZWQgaHRvYiAjICAgIHEgKiBwLmVkb24gLSBxLmVkb24gKiBwID0gcmVkcm8gICAgblwpcSAscChlZG9OIG5ydXRlciAgICAgICAgblw6ZW5vTiBzaSBlZG9uIGZpICAgIG5cZWVydGJ1cyBlaHQgbnJ1dGVyIGRuYSBlZXJ0YnVzIHNpaHQgb3RuaSBxL3AgdHVwICMgICAgICA6KXEgLHAgLGVkb24odHJlc25pIGZlZG5cblxuXGVub04gPSB0aGdpci5mbGVzICAgICAgICBuXGVub04gPSB0ZmVsLmZsZXMgICAgICAgIG5ccSA9IHEuZmxlcyAgICAgICAgblxwID0gcC5mbGVzICAgICAgICBuXDopcSAscCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWRvTiBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBub2l0Y2FyZiBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc3JpYXAgbmkgcSAscCByb2YgMCA9ISBxIGRuYSA2KiowMSA9PCBxID08IDYqKjAxLSBkbmEgNioqMDEgPTwgcCA9PCA2KiowMS0obGxhIHRvbiBmaW5cXSluKGVnbmFyIG5pIGkgcm9mICkpXTIgKyBpICogMlthdGFkKHRuaSAsKV0xICsgaSAqIDJbYXRhZCh0bmkoWyA9IHNyaWFwblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDA0ID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJnbml5bHBpdGx1bS1zc29yYyB5YiBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},712:{x:"Find Xₙ and Yₙ for the two sequences, starting at X₀ = 1 and Y₀ = 0.",in:"One integer n.",out:"Print Xₙ and Yₙ.",lim:"0 ≤ n ≤ 300.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 300:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>X</mi><mi>k</mi></msub><mo>=</mo><msub><mi>X</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>Y</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>,</mo><mspace width="2em"></mspace><msub><mi>Y</mi><mi>k</mi></msub><mo>=</mo><mn>3</mn><msub><mi>X</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>+</mo><mn>2</mn><msub><mi>Y</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub><mspace width="1em"></mspace><mrow><mo stretchy="false">(</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow><mo stretchy="false">)</mo></mrow></mrow></math>',t:[["Initial pair","0","1 0","zero"],["First step","1","1 3"],["Later pair","5","142 327"],["Index 2","2","4 9"],["Index 3","3","13 30"],["Index 4","4","43 99"],["Index 6","6","469 1080"],["Index 7","7","1549 3567"],["Index 8","8","5116 11781"],["Index 9","9","16897 38910"],["Index 10","10","55807 128511"],["Largest allowed index","300","166578783824106933653809647581036664368074521556974771102352947490631302895917709100610612562036870004505209546701025607868843335311023205960372900885459001 383593565153177918090425188633888448417121268362655203760885605403398595226474599446378909683420514353747602663681994516070004324944605334235170028246246000","max"],["Spaces around the number and blank lines after it",`   0   

`,"1 0","layout"],["The same numbers, written in unusual ways","-0","1 0","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","301",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"300"},s:"fV0iMDAzIiwiMDUxIiwiNTciWzoicG5pIixdMDAzLDA1MSw1N1s6Im4iLDA6ImZlciIsXX1dNDQ0MC4wLDY3MTAuMCwzOTAwLjBbOiJ5cCIsXTAxOSwwNjQsNTMyWzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAubGV2ZWwgeXJldmUgdGEgc2xsYWMgZWh0IGVsYnVvZCBkbHVvdyBzbm9pdGNudWYgZXRhcmFwZXMgbmkgWSBkbmEgWCB0dW8gZ25pa3JvVyAueGVkbmkgaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSluKHJpYXAqKHRuaXJwblxuXG5ceSAqIDIgKyB4ICogMyAseSArIHggbnJ1dGVyICAgIG5cKTEgLSBrKHJpYXAgPSB5ICx4ICAgIG5cMCAsMSBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXClrKFkgZG5hIClrKFggc25ydXRlciAjICAgICAgICAgICAgICAgICA6KWsocmlhcCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAzID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyZWh0ZWdvdCBzcmVibXVuIGh0b2IgdHVvIGtyb1ciOiJ0IntbOiJ0c2lsIns="},713:{x:"Find Xₙ for the sequence starting at X₀ = 1.",in:"One integer n.",out:"Print one integer.",lim:"0 ≤ n ≤ 200.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 200:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>X</mi><mi>k</mi></msub><mo>=</mo><msup><mi>k</mi><mn>2</mn></msup><msub><mi>X</mi><mn>0</mn></msub><mo>+</mo><msup><mrow><mo stretchy="false">(</mo><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow><mo stretchy="false">)</mo></mrow><mn>2</mn></msup><msub><mi>X</mi><mn>1</mn></msub><mo>+</mo><msup><mrow><mo stretchy="false">(</mo><mrow><mi>k</mi><mo>−</mo><mn>2</mn></mrow><mo stretchy="false">)</mo></mrow><mn>2</mn></msup><msub><mi>X</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msup><mn>1</mn><mn>2</mn></msup><msub><mi>X</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msub><mspace width="1em"></mspace><mrow><mo stretchy="false">(</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow><mo stretchy="false">)</mo></mrow></mrow></math>',t:[["Initial term","0","1","zero"],["First step","1","1"],["Later term","4","63"],["Index 2","2","5"],["Index 3","3","18"],["Index 5","5","221"],["Index 6","6","776"],["Index 7","7","2725"],["Index 8","8","9569"],["Index 9","9","33602"],["Index 10","10","117995"],["Largest allowed index","200","5206899400382174928379250155985664375455412719298890905213695916195223094244961413578080218792939741266286049","max"],["Spaces around the number and blank lines after it",`   0   

`,"1","layout"],["The same numbers, written in unusual ways","-0","1","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","201",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"200"},s:"fV0iMDAyIiwiMDAxIiwiMDUiWzoicG5pIixdMDAyLDAwMSwwNVs6Im4iLDE6ImZlciIsXX1dNDAzMC4wLDM1MTAuMCw0NzAwLjBbOiJ5cCIsXTgwMjEsODA2LDgwM1s6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnhlZG5pIGhjYWUgcm9mIGxsYWMgZW5PIC50aSB3b2xsb2Ygb3QgaGd1b25lIGVyYSBzbXVzIGVlcmh0IG9zICwxICsgKWkgkojiIDEgkojiIGsoMiB5YiBzd29yZyCywilpIJKI4iBrKCAsZW5vIHliIHN3b3JnIGsgbmVoVyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpXTBbKW4oeCh0bmlycG5cblxuXDJzICwxcyAsMHMgLDJzIG5ydXRlciAgICBuXDBzID0rIDFzICAgIG5cMHMgKyAxcyAqIDIgPSsgMnMgICAgblxuaSBzbmlvaiAxIC0gayA9IGkgZG5hICxpIHlyZXZlIHJvZiByZWdyYWwgZW5vIHNpIClpIC0gayggd29uICMgICAgICAgICAgICAgICB0c2FsID0rIDBzICAgIG5cKTEgLSBrKHggPSAycyAsMXMgLDBzICx0c2FsICAgIG5cMCAsMCAsMCAsMSBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXClpKFggssIpaSAtIGsoIGRuYSApaShYIClpIC0gayggLClpKFggZm8gOmsgPCBpIGxsYSByZXZvIHNtdXMgZWVyaHQgZG5hIClrKFggc25ydXRlciAjICAgICAgICAgICAgICAgICAgICA6KWsoeCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAyID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbXVzIGduaW5udXIgZWVyaHQgZXRhZHBVIjoidCJ7LH1dMTQuMyw3LjAsNTcxLjBbOiJ5cCIsXTkwNjA4LDkwMzAyLDk1MTVbOiJzcGV0cyIsIi5zcmVibXVuIDEgKyBuIHNkbG9oIHlyYW5vaXRjaWQgZWhUIC5zZW1pdCC/geIyIHR1b2JhIGZsZXN0aSBsbGFjIGRsdW93IHggLHlyYW5vaXRjaWQgZWh0IHR1b2h0aVcgLjAwMiA9IG4gcm9mIDAwMSwwMiA6c25vaXRhY2lscGl0bHVtIDIvKTEgKyBuKG4gZWthdCByZWh0ZWdvdCBtZWh0IGZvIGxsYSBvcyAsc21yZXQgayBzZGRhIClrKFgiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKW4oeCh0bmlycG5cblxuXF1rW253b25rIG5ydXRlciAgICBuXCkpayhlZ25hciBuaSBpIHJvZiApaSh4ICogMiAqKiApaSAtIGsoKG11cyA9IF1rW253b25rICAgICAgICBuXDpud29uayBuaSB0b24gayBmaSAgICBuXDopayh4IGZlZG5cblxuXH0xIDoweyA9IG53b25rblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDIgPTwgbiA9PCAwIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInR1byBkZWtyb3cgeWRhZXJsYSBzYXcgdGFodyByZWJtZW1lUiI6InQie1s6InRzaWwiew=="},714:{x:"Move all n disks from peg 1 to peg 3 using peg 2. Move one top disk at a time and never place a larger disk above a smaller one.",in:"One integer n.",out:"Print a shortest move list, one source and destination peg per line.",lim:"1 ≤ n ≤ 15.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 15:
    raise ValueError("n is out of range")
`,t:[["One disk moves directly to its destination","1","1 3","min"],["The smaller disk must finish on top","2",`1 2
1 3
2 3`],["All three disks finish on peg 3","3",`1 3
1 2
3 2
1 3
2 1
2 3
1 3`],["4 disks with 15 moves in a shortest list","4",`1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3`],["5 disks with 31 moves in a shortest list","5",`1 3
1 2
3 2
1 3
2 1
2 3
1 3
1 2
3 2
3 1
2 1
3 2
1 3
1 2
3 2
1 3
2 1
2 3
1 3
2 1
3 2
3 1
2 1
2 3
1 3
1 2
3 2
1 3
2 1
2 3
1 3`],["6 disks with 63 moves in a shortest list","6",`1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3`],["7 disks with 127 moves in a shortest list","7",`1 3
1 2
3 2
1 3
2 1
2 3
1 3
1 2
3 2
3 1
2 1
3 2
1 3
1 2
3 2
1 3
2 1
2 3
1 3
2 1
3 2
3 1
2 1
2 3
1 3
1 2
3 2
1 3
2 1
2 3
1 3
1 2
3 2
3 1
2 1
3 2
1 3
1 2
3 2
3 1
2 1
2 3
1 3
2 1
3 2
3 1
2 1
3 2
1 3
1 2
3 2
1 3
2 1
2 3
1 3
1 2
3 2
3 1
2 1
3 2
1 3
1 2
3 2
1 3
2 1
2 3
1 3
2 1
3 2
3 1
2 1
2 3
1 3
1 2
3 2
1 3
2 1
2 3
1 3
2 1
3 2
3 1
2 1
3 2
1 3
1 2
3 2
3 1
2 1
2 3
1 3
2 1
3 2
3 1
2 1
2 3
1 3
1 2
3 2
1 3
2 1
2 3
1 3
1 2
3 2
3 1
2 1
3 2
1 3
1 2
3 2
1 3
2 1
2 3
1 3
2 1
3 2
3 1
2 1
2 3
1 3
1 2
3 2
1 3
2 1
2 3
1 3`],["8 disks with 255 moves in a shortest list","8",`1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
3 1
2 3
2 1
3 1
3 2
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3
2 1
3 1
3 2
1 2
3 1
2 3
2 1
3 1
2 3
1 2
1 3
2 3
1 2
3 1
3 2
1 2
1 3
2 3
2 1
3 1
2 3
1 2
1 3
2 3`],["9 disks with 511 moves in a shortest list","9",null],["10 disks with 1023 moves in a shortest list","10",null],["Largest allowed value","15",null,"max"],["Spaces around the number and blank lines after it",`   1   

`,"1 3","layout"],["The same numbers, written in unusual ways","+1","1 3","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","16",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"15"},s:"fV0iNTEiLCI4IiwiNCJbOiJwbmkiLF01MSw4LDRbOiJuIiwwOiJmZXIiLF19XTguMjEsMTY3MC4wLDg1MDAuMFs6InlwIixdMjQ4MzYxLDI4MjEsMjhbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC41MSA9IG4gcm9mIHNldm9tIDc2NywyMyA6eWF3IHJldHJvaHMgb24gc2kgZXJlaHQgZG5hICxzZXZvbSAxIJKI4iC/geIyIHNla2F0IHNrc2lkIG4gZ25pdm9NIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKb+B4jIoTyI6ImVtaXQiLCJuXCkyICwzICwxICxuKGV2b21uXG5cblwpdHJhdHMgLGRuZSAsZXJhcHMgLDEgLSBrKGV2b20gICAgICAgIG5cd29uIGV2b20gbmFjIGsga3NpZCAjICAgICAgICAgICAgKWRuZSAsdHJhdHModG5pcnAgICAgICAgIG5cKWRuZSAsZXJhcHMgLHRyYXRzICwxIC0gayhldm9tICAgICAgICBuXDowID4gayBmaSAgICBuXGRuZSBvdCB0cmF0cyBtb3JmIHNrc2lkIHRzZWxsYW1zIGsgZWh0IGV2b20gIyAgICAgIDopZXJhcHMgLGRuZSAsdHJhdHMgLGsoZXZvbSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NTEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlhdyBlaHQgZm8gdHVvIHNrc2lkIHJlbGxhbXMgZWh0IGV2b00iOiJ0IntbOiJ0c2lsIns="},715:{x:"List every permutation of the supplied values. If only n is given, the values are 1 through n.",in:"Line 1 gives n. An optional second line gives n distinct integers.",out:"Print one permutation per line in lexicographic order.",lim:"1 ≤ n ≤ 8. Optional entries are integers between −100 and 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 8:
    raise ValueError("n is out of range")
values = list(map(int, data[1:n + 1])) or list(range(1, n + 1))
if len(set(values)) != n or min(values) < -100 or max(values) > 100:
    raise ValueError("a value is missing, repeated or out of range")
`,t:[["One item · 1 distinct permutation","1","1"],["Two items · 2 distinct permutations","2",`1 2
2 1`],["Three items · 6 distinct permutations","3",`1 2 3
1 3 2
2 1 3
2 3 1
3 1 2
3 2 1`],["Four values · 24 distinct permutations","4",`1 2 3 4
1 2 4 3
1 3 2 4
1 3 4 2
1 4 2 3
1 4 3 2
2 1 3 4
2 1 4 3
2 3 1 4
2 3 4 1
2 4 1 3
2 4 3 1
3 1 2 4
3 1 4 2
3 2 1 4
3 2 4 1
3 4 1 2
3 4 2 1
4 1 2 3
4 1 3 2
4 2 1 3
4 2 3 1
4 3 1 2
4 3 2 1`],["Five values · 120 distinct permutations","5",`1 2 3 4 5
1 2 3 5 4
1 2 4 3 5
1 2 4 5 3
1 2 5 3 4
1 2 5 4 3
1 3 2 4 5
1 3 2 5 4
1 3 4 2 5
1 3 4 5 2
1 3 5 2 4
1 3 5 4 2
1 4 2 3 5
1 4 2 5 3
1 4 3 2 5
1 4 3 5 2
1 4 5 2 3
1 4 5 3 2
1 5 2 3 4
1 5 2 4 3
1 5 3 2 4
1 5 3 4 2
1 5 4 2 3
1 5 4 3 2
2 1 3 4 5
2 1 3 5 4
2 1 4 3 5
2 1 4 5 3
2 1 5 3 4
2 1 5 4 3
2 3 1 4 5
2 3 1 5 4
2 3 4 1 5
2 3 4 5 1
2 3 5 1 4
2 3 5 4 1
2 4 1 3 5
2 4 1 5 3
2 4 3 1 5
2 4 3 5 1
2 4 5 1 3
2 4 5 3 1
2 5 1 3 4
2 5 1 4 3
2 5 3 1 4
2 5 3 4 1
2 5 4 1 3
2 5 4 3 1
3 1 2 4 5
3 1 2 5 4
3 1 4 2 5
3 1 4 5 2
3 1 5 2 4
3 1 5 4 2
3 2 1 4 5
3 2 1 5 4
3 2 4 1 5
3 2 4 5 1
3 2 5 1 4
3 2 5 4 1
3 4 1 2 5
3 4 1 5 2
3 4 2 1 5
3 4 2 5 1
3 4 5 1 2
3 4 5 2 1
3 5 1 2 4
3 5 1 4 2
3 5 2 1 4
3 5 2 4 1
3 5 4 1 2
3 5 4 2 1
4 1 2 3 5
4 1 2 5 3
4 1 3 2 5
4 1 3 5 2
4 1 5 2 3
4 1 5 3 2
4 2 1 3 5
4 2 1 5 3
4 2 3 1 5
4 2 3 5 1
4 2 5 1 3
4 2 5 3 1
4 3 1 2 5
4 3 1 5 2
4 3 2 1 5
4 3 2 5 1
4 3 5 1 2
4 3 5 2 1
4 5 1 2 3
4 5 1 3 2
4 5 2 1 3
4 5 2 3 1
4 5 3 1 2
4 5 3 2 1
5 1 2 3 4
5 1 2 4 3
5 1 3 2 4
5 1 3 4 2
5 1 4 2 3
5 1 4 3 2
5 2 1 3 4
5 2 1 4 3
5 2 3 1 4
5 2 3 4 1
5 2 4 1 3
5 2 4 3 1
5 3 1 2 4
5 3 1 4 2
5 3 2 1 4
5 3 2 4 1
5 3 4 1 2
5 3 4 2 1
5 4 1 2 3
5 4 1 3 2
5 4 2 1 3
5 4 2 3 1
5 4 3 1 2
5 4 3 2 1`],["Negative singleton · 1 distinct permutation",`1
-1`,"-1"],["Includes zero · 2 distinct permutations",`2
0 1`,`0 1
1 0`],["Negative and positive · 2 distinct permutations",`2
3 -3`,`-3 3
3 -3`],["Unordered input · 6 distinct permutations",`3
3 2 1`,`1 2 3
1 3 2
2 1 3
2 3 1
3 1 2
3 2 1`],["Symmetric triple · 6 distinct permutations",`3
-2 0 2`,`-2 0 2
-2 2 0
0 -2 2
0 2 -2
2 -2 0
2 0 -2`],["Zero-based triple · 6 distinct permutations",`3
0 1 2`,`0 1 2
0 2 1
1 0 2
1 2 0
2 0 1
2 1 0`],["Only negative values",`3
-7 -100 -3`,`-100 -7 -3
-100 -3 -7
-7 -100 -3
-7 -3 -100
-3 -100 -7
-3 -7 -100`,"neg"],["Negative values, zero and positive values",`4
5 -5 0 -1`,`-5 -1 0 5
-5 -1 5 0
-5 0 -1 5
-5 0 5 -1
-5 5 -1 0
-5 5 0 -1
-1 -5 0 5
-1 -5 5 0
-1 0 -5 5
-1 0 5 -5
-1 5 -5 0
-1 5 0 -5
0 -5 -1 5
0 -5 5 -1
0 -1 -5 5
0 -1 5 -5
0 5 -5 -1
0 5 -1 -5
5 -5 -1 0
5 -5 0 -1
5 -1 -5 0
5 -1 0 -5
5 0 -5 -1
5 0 -1 -5`,"neg"],["A single zero",`1
0`,"0","zero"],["Largest and smallest values",`2
100 -100`,`-100 100
100 -100`,"max"],["A single value",`1
-100`,"-100","one"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways",`+3
007 +1 -02`,`-2 1 7
-2 7 1
1 -2 7
1 7 -2
7 -2 1
7 1 -2`,"odd"],["Text where a number should be","?",0,"bad"],["Almost a number","5a",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["Just above the largest allowed value","9",0,"out"],["A negative count","-3",0,"out"],["Two equal numbers",`3
1 2 1`,0,"out"],["A number just below the limits",`2
-101 5`,0,"out"],["A number just above the limits",`2
5 101`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2`,0,"miss"],["A number with 31 digits",`2
1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits","1000000000000000000000000000000",0,"over"]],s:"fTQ6InRzZXQiLDE6ImZlciIsXX1dMzg2MC4wWzoieXAiLF04ODlbOiJzcGV0cyIsIi5lbWl0IGEgdGEgZW5vICxuIGh0Z25lbCBmbyBzZWxwdXQgIW4gc2VrYW0gdEkiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpIW4gt8IgbihPIjoiZW1pdCIsIm5cKXAqKHRuaXJwICAgIG5ccmVkcm8gY2locGFyZ29jaXhlbCBuaSB0dW8gZW1vYyBzZXVsYXYgZGV0cm9zICMgICAgOikpc2V1bGF2KGRldHJvcyhzbm9pdGF0dW1yZXAgbmkgcCByb2ZuXG5cKSJcZWduYXIgZm8gdHVvIHJvIGRldGFlcGVyICxnbmlzc2ltIHNpIGV1bGF2IGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMSA+IClzZXVsYXYoeGFtIHJvIDAwMS0gPCApc2V1bGF2KG5pbSBybyBuID0hICkpc2V1bGF2KHRlcyhuZWwgZmluXCkpMSArIG4gLDEoZWduYXIodHNpbCBybyApKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNldWxhdm5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjggPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzbm9pdGF0dW1yZXAgdHJvcG1pIHNsb290cmV0aSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInRpIG9kIHNsb290cmV0aSB0ZUwiOiJ0InssfV04MzEuMFs6InlwIixdNzMzNls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNldWxhdiBuIHRhIHNrb29sIGVjaW9oYyBoY2FlIGRuYSAsc2VjaW9oYyBuIGhndW9yaHQgZGVoY2FlciBzaSBlbm8gaGNhRSAuOCA9IG4gcm9mIDAyMywwNCAsc25vaXRhdHVtcmVwICFuIGVyYSBlcmVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIikhbiC3wiCywm4oTyI6ImVtaXQiLCJuXCkoZXR1bXJlcG5cblxuXGVubyB0eGVuIGVodCB5cnQgZG5hIGtjYWIgdGkgZWthdCAjICAgICApKHBvcC5uZXNvaGMgICAgICAgICAgICBuXCkoZXR1bXJlcCAgICAgICAgICAgIG5cKXYoZG5lcHBhLm5lc29oYyAgICAgICAgICAgIG5cOm5lc29oYyBuaSB0b24gdiBmaSAgICAgICAgblw6c2V1bGF2IG5pIHYgcm9mICAgIG5cbnJ1dGVyICAgICAgICBuXCluZXNvaGMqKHRuaXJwICAgICAgICBuXDpuID09ICluZXNvaGMobmVsIGZpICAgIG5cOikoZXR1bXJlcCBmZWRuXG5cblxdWyA9IG5lc29oY25ccmVkcm8gY2locGFyZ29jaXhlbCBzZXZpZyB0c3JpZiB0c2VsbGFtcyAjICAgICAgICAgICAgICAgICkodHJvcy5zZXVsYXZuXG5cKSJcZWduYXIgZm8gdHVvIHJvIGRldGFlcGVyICxnbmlzc2ltIHNpIGV1bGF2IGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMSA+IClzZXVsYXYoeGFtIHJvIDAwMS0gPCApc2V1bGF2KG5pbSBybyBuID0hICkpc2V1bGF2KHRlcyhuZWwgZmluXCkpMSArIG4gLDEoZWduYXIodHNpbCBybyApKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNldWxhdm5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjggPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRvIGVodCByZXRmYSBldWxhdiBlbm8gZXNvb2hDIjoidCJ7WzoidHNpbCJ7"},716:{x:"Place eight mutually nonattacking queens on an 8 × 8 board. One queen must occupy row r, column c.",in:"One line gives column c and optionally row r. If r is omitted, use row 1.",out:"Print the lexicographically smallest list of column numbers in row order, or `NONE`.",lim:"Both coordinates are integers with 1 ≤ c, r ≤ 8.",rd:`import sys

data = sys.stdin.read().split()
c = int(data[0])
r = int(data[1]) if len(data) > 1 else 1
if not (1 <= c <= 8 and 1 <= r <= 8):
    raise ValueError("c or r is out of range")
`,t:[["The queen in row 1 must be in column 1","1","1 5 8 6 3 7 2 4"],["The queen in row 1 must be in column 4","4","4 1 5 8 2 7 3 6"],["The queen in row 1 must be in column 8","8","8 2 4 1 7 5 3 6"],["The queen in row 1 must be in column 2","2","2 4 6 8 3 1 7 5"],["The queen in row 1 must be in column 3","3","3 1 7 5 8 2 4 6"],["The queen in row 1 must be in column 5","5","5 1 4 6 8 2 7 3"],["The queen in row 1 must be in column 6","6","6 1 5 2 8 3 7 4"],["The queen in row 1 must be in column 7","7","7 1 3 8 6 4 2 5"],["The queen in row 8 must be in column 1","1 8","3 5 2 8 6 4 7 1"],["The queen in row 8 must be in column 8","8 8","4 7 5 2 6 1 3 8"],["The queen in row 4 must be in column 4","4 4","2 5 7 4 1 8 6 3"],["The queen in row 5 must be in column 5","5 5","3 6 2 7 5 1 8 4"],["The last row","4 8","1 5 8 6 3 7 2 4","other"],["The other corners","1 1","1 5 8 6 3 7 2 4","other"],["A row in the middle","6 3","2 4 6 8 3 1 7 5","other"],["Spaces around the number and blank lines after it",`   1   

`,"1 5 8 6 3 7 2 4","layout"],["The same numbers, written in unusual ways","+3 004","1 6 8 3 7 4 2 5","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["c is just below its limits","0",0,"out"],["c is just above its limits","9",0,"out"],["c is negative","-3",0,"out"],["r is just below its limits","3 0",0,"out"],["r is negative","3 -2",0,"out"],["r is just above its limits","3 9",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","3 1000000000000000000000000000000",0,"over"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNTQuNFs6InlwIixdMzE3MTZbOiJzcGV0cyIsIi50c3JpZiB0c2lsIHRzZWxsYW1zIGVodCBzZG5pZiB0aGdpciBvdCB0ZmVsIG1vcmYgc25tdWxvYyBlaHQgZ25peXJUIC5uZXZpZyBlcmEgbm11bG9jIGRuYSB3b3IgcmV2ZXRhaHcgLGRlY2FscCBlcmEgc25lZXVxIDYzOSB0c29tIHRhIDpyZXdlZiByYWYgc2V2YWVsIHlscmFlIGtjYWIgZ25pcHBldFMgLmRyYW9iIGVodCBsbGlmIG90IHN5YXcgMDIzLDA0ID0gITggdHNvbSB0YSBlcmEgZXJlaHQgb3MgLG5tdWxvYyB3ZW4gYSBzZXN1IHdvciBoY2FFIjoieWh3IiwiKTgoTyI6ImVjYXBzIiwiKSE4KE8iOiJlbWl0IiwiblwpXSJcRU5PTiJcWyBlc2xlICkxKGVjYWxwIGZpIHNuZWV1cSoodG5pcnBuXG5cblxlc2xhRiBucnV0ZXIgICAgblxrY2FiIG5lZXVxIGVodCBla2F0IDpkbmUgZGFlZCBhICMgICAgICkocG9wLnNuZWV1cSAgICAgICAgICAgIG5cZXVyVCBucnV0ZXIgICAgICAgICAgICAgICAgblw6KTEgKyB3b3IoZWNhbHAgZmkgICAgICAgICAgICBuXClsb2MoZG5lcHBhLnNuZWV1cSAgICAgICAgICAgIG5cOilsb2MgLHdvcihlZmFzIGZpICAgICAgICBuXG5ldmlnIHNpIHdvciBlbm8gIyAgICAgOik5ICwxKGVnbmFyIGVzbGUgciA9PSB3b3IgZmkgXWNbIG5pIGxvYyByb2YgICAgblxldXJUIG5ydXRlciAgICAgICAgblw6OCA+IHdvciBmaSAgICBuXHdvbGViIHN3b3IgZWh0IGxsYSBkbmEgd29yIHNpaHQgbGxpZiAjICAgICAgICAgICAgICA6KXdvcihlY2FscCBmZWRuXG5cblwpKTEgLHNuZWV1cShldGFyZW11bmUgbmkgayAsaSByb2YgaSAtIHdvciA9ISApayAtIGxvYyhzYmEgZG5hIGsgPSEgbG9jKGxsYSBucnV0ZXIgICAgblxsYW5vZ2FpZCBhIG5vIHJvIG5tdWxvYyBlbWFzIGVodCBuaSBldm9iYSBuZWV1cSBvbiAjICAgICAgICAgIDopbG9jICx3b3IoZWZhcyBmZWRuXG5cblxyYWYgb3Mgd29yIGhjYWUgbmkgbmVldXEgZWh0IGZvIG5tdWxvYyBlaHQgIyAgICAgICAgICAgICAgICAgIF1bID0gc25lZXVxblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIGMiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik4ID08IHIgPTwgMSBkbmEgOCA9PCBjID08IDEoIHRvbiBmaW5cMSBlc2xlIDEgPiApYXRhZChuZWwgZmkgKV0xW2F0YWQodG5pID0gcm5cKV0wW2F0YWQodG5pID0gY25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjdXRzIG5laHcga2NhYiBwZXRzIGRuYSB3b3IgeWIgd29yIG9HIjoidCJ7WzoidHNpbCJ7"},717:{x:"Visit every cell of an 8 × 8 board once by legal knight moves, starting at (r, c). A move changes one coordinate by 1 and the other by 2 in absolute value.",in:"Integers r, c.",out:"Print any valid tour as eight rows of visit numbers from 1 to 64. Each example shows one possible output.",lim:"1 ≤ r, c ≤ 8.",rd:`import sys

data = sys.stdin.read().split()
r, c = map(int, data[:2])
if not (1 <= r <= 8 and 1 <= c <= 8):
    raise ValueError("r or c is out of range")
`,ck:"tour",t:[["Corner start · move 1 is at (1, 1)","1 1",`1 16 31 40 3 18 21 56
30 39 2 17 42 55 4 19
15 32 41 46 53 20 57 22
38 29 48 43 58 45 54 5
33 14 37 52 47 60 23 62
28 49 34 59 44 63 6 9
13 36 51 26 11 8 61 24
50 27 12 35 64 25 10 7`,"min"],["Edge start · move 1 is at (1, 4)","1 4",`34 19 16 1 32 49 14 63
17 2 33 50 15 62 31 48
20 35 18 43 54 47 64 13
3 40 51 46 61 42 53 30
36 21 44 41 52 55 12 59
7 4 39 56 45 60 29 26
22 37 6 9 24 27 58 11
5 8 23 38 57 10 25 28`],["Center start · move 1 is at (4, 4)","4 4",`3 40 5 22 19 26 29 24
6 21 2 41 30 23 18 27
47 4 39 20 59 28 25 32
38 7 48 1 42 31 58 17
11 46 37 60 49 62 33 56
8 51 10 43 36 57 16 63
45 12 53 50 61 14 55 34
52 9 44 13 54 35 64 15`],["Upper right start · move 1 is at (1, 8)","1 8",`50 21 18 3 40 31 16 1
19 4 49 42 17 2 39 30
22 51 20 57 46 41 32 15
5 48 45 52 43 58 29 38
54 23 56 47 62 37 14 33
9 6 53 44 59 34 63 28
24 55 8 11 26 61 36 13
7 10 25 60 35 12 27 64`],["Lower left start · move 1 is at (8, 1)","8 1",`38 19 40 5 36 9 46 7
41 4 37 20 55 6 35 10
18 39 54 43 58 45 8 47
3 42 21 56 53 62 11 34
22 17 52 59 44 57 48 61
27 2 25 30 63 60 33 12
16 23 28 51 14 31 64 49
1 26 15 24 29 50 13 32`],["Lower right start · move 1 is at (8, 8)","8 8",`7 46 9 36 5 40 19 38
10 35 6 55 20 37 4 41
47 8 45 58 43 54 39 18
34 11 62 53 56 21 42 3
61 48 57 44 59 52 17 22
12 33 60 63 30 25 2 27
49 64 31 14 51 28 23 16
32 13 50 29 24 15 26 1`,"max"],["Left edge start · move 1 is at (4, 1)","4 1",`20 17 34 3 22 7 40 5
33 2 21 18 39 4 23 8
16 19 38 35 24 47 6 41
1 32 25 46 37 42 9 48
26 15 36 59 52 45 56 43
31 60 29 64 55 58 49 10
14 27 62 53 12 51 44 57
61 30 13 28 63 54 11 50`],["Right edge start · move 1 is at (4, 8)","4 8",`5 40 7 22 3 34 17 20
8 23 4 39 18 21 2 33
41 6 47 24 35 38 19 16
46 9 42 37 48 25 32 1
43 50 45 56 59 36 15 26
10 53 58 49 64 29 60 31
51 44 55 12 57 62 27 14
54 11 52 63 28 13 30 61`],["Lower edge start · move 1 is at (8, 4)","8 4",`5 42 23 36 7 52 25 34
22 37 6 57 24 35 8 53
43 4 41 38 51 58 33 26
40 21 56 45 60 27 54 9
3 44 39 50 55 32 59 28
20 49 18 31 46 61 10 13
17 2 47 62 15 12 29 64
48 19 16 1 30 63 14 11`],["Other center start · move 1 is at (5, 5)","5 5",`9 6 11 40 23 4 21 42
12 39 8 5 44 41 24 3
7 10 45 48 51 22 43 20
38 13 52 57 46 49 2 25
53 58 47 50 1 60 19 32
14 37 62 59 56 31 26 29
63 54 35 16 61 28 33 18
36 15 64 55 34 17 30 27`],["Interior start · move 1 is at (3, 3)","3 3",`23 2 19 34 41 38 17 36
20 33 22 51 18 35 44 39
3 24 1 42 59 40 37 16
32 21 50 29 52 43 58 45
25 4 31 60 49 62 15 56
10 7 28 53 30 57 46 63
5 26 9 12 61 48 55 14
8 11 6 27 54 13 64 47`],["One value on each line",`1
1`,`1 4 57 20 41 6 43 22
34 19 2 5 58 21 40 7
3 56 35 60 37 42 23 44
18 33 48 53 46 59 8 39
49 14 55 36 61 38 45 24
32 17 52 47 54 27 62 9
13 50 15 30 11 64 25 28
16 31 12 51 26 29 10 63`,"layout"],["Extra spaces and blank lines",`
1   1
`,`1 4 57 20 41 6 43 22
34 19 2 5 58 21 40 7
3 56 35 60 37 42 23 44
18 33 48 53 46 59 8 39
49 14 55 36 61 38 45 24
32 17 52 47 54 27 62 9
13 50 15 30 11 64 25 28
16 31 12 51 26 29 10 63`,"layout"],["The same numbers, written in unusual ways","+1 001",`1 4 57 20 41 6 43 22
34 19 2 5 58 21 40 7
3 56 35 60 37 42 23 44
18 33 48 53 46 59 8 39
49 14 55 36 61 38 45 24
32 17 52 47 54 27 62 9
13 50 15 30 11 64 25 28
16 31 12 51 26 29 10 63`,"odd"],["Text where a number should be","1 abc",0,"bad"],["Almost a number","1 12x",0,"bad"],["r is just below its limits","0 1",0,"out"],["c is just above its limits","1 9",0,"out"],["r is negative","-3 1",0,"out"],["c is 0","1 0",0,"out"],["c is negative","1 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1",0,"miss"],["A number with 31 digits","1 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIuMFs6InlwIixdOTk5Mls6InNwZXRzIiwiLjQ2IHJldGZhIHlsdHNvbSBkbmEgLHJld2VmIHJvIHN0aXNpdiAwMTEgcmV0ZmEgc2Voc2luaWYgdGkgbGxlYyBnbml0cmF0cyB5cmV2ZSBtb3JmIDpoZ3VvbmUgc2kgdGFodCBkbmEgLHRzcmlmIHNsbGVjIGRyYWggZWh0IHN0aXNpdiBlbHVyIGVoVCAuc3BldHMgNDYgZm8gaGNhZSB0YSBzZXZvbSA4IG90IHB1IHlydCBkbHVvYyBoY3JhZXMgZWh0ICxlbHVyIGEgdHVvaHRpVyI6InlodyIsIik0NihPIjoiZWNhcHMiLCJ0c3JvdyB0YSAptIHitoHiOChPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6ZHJhb2Igbmkgd29yIHJvZm5cKTEgLDEgLSBjICwxIC0gcih0aXNpdm5cblxuXGVzbGFGIG5ydXRlciAgICBuXGtjYWIgcmVibXVuIGVodCBla2F0IDpkbmUgZGFlZCBhICMgICAgICAgICAgMCA9IF1qW11pW2RyYW9iICAgIG5cZXVyVCBucnV0ZXIgICAgICAgICAgICBuXDopMSArIHBldHMgLHkgLHgodGlzaXYgZmkgICAgICAgIG5cOikpKWxsZWMqKGVlcmYobmVsIDpsbGVjIGFkYm1hbD15ZWsgLClqICxpKGVlcmYoZGV0cm9zIG5pIHkgLHggcm9mICAgIG5cLm5vIG9nIG90IHN5YXcgdHNld2VmIGVodCBzYWggdGFodCBsbGVjIGVodCB5cnQgdHNyaWYgOmVsdXIgcydmZnJvZHNucmFXICMgICAgblxldXJUIG5ydXRlciAgICAgICAgblw6NDYgPT0gcGV0cyBmaSAgICBuXHBldHMgPSBdaltdaVtkcmFvYiAgICBuXHJ1b3QgZWh0IGhzaW5pZiBvdCB5cnQgbmVodCAsZXJlaCByZWJtdW4gZWh0IGV0aXJ3ICMgICAgICAgOilwZXRzICxqICxpKHRpc2l2IGZlZG5cblxuXF0wID09IF15ICsgaltdeCArIGlbZHJhb2IgZG5hIDggPCB5ICsgaiA9PCAwIGRuYSA4IDwgeCArIGkgPTwgMCBmaSBzZXZvbSBuaSB5ICx4IHJvZiApeSArIGogLHggKyBpKFsgbnJ1dGVyICAgIG5ceWF3YSBldm9tIGVubyBzbGxlYyB5dHBtZSBlaHQgIyAgICAgICAgICAgICAgOilqICxpKGVlcmYgZmVkblxuXG5cXSk4KGVnbmFyIG5pIF8gcm9mIDggKiBdMFtbID0gZHJhb2JuXF0pMiAsMS0oICwpMSAsMi0oICwpMS0gLDItKCAsKTItICwxLSggLCkyLSAsMSggLCkxLSAsMiggLCkxICwyKCAsKTIgLDEoWyA9IHNldm9tblxuXCkiXGVnbmFyIGZvIHR1byBzaSBjIHJvIHIiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik4ID08IGMgPTwgMSBkbmEgOCA9PCByID08IDEoIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gYyAscm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImduaWtjYXJ0a2NhYiBodGl3IGVsdXIgcydmZnJvZHNucmFXIjoidCJ7WzoidHNpbCJ7"},718:{x:"Use recursion to print the array in input order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 400, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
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
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3 ","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 0 -2 2 -5 ","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 ","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000 ","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000 ","max"],["A single value",`1
-1000000`,"-1000000 ","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6 ","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6 ","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0 ","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4 ","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5 ","zero"],["Everything on one line","5 5 0 -2 5 1","5 0 -2 5 1 ","layout"],["One value on each line",`5
5
0
-2
5
1`,"5 0 -2 5 1 ","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"5 0 -2 5 1 ","odd"],["Text where a number should be",`5
5 0 -2 5 x`,0,"bad"],["Almost a number",`5
5 0 3.5 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,631⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,631⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNDIxLjAsNDg1MC4wLDIxMzAuMFs6InlwIixdOTA0Miw5MDIxLDkwNls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKTAod29oc25cblxuXHJldGZhIHNlbW9jIHRzZXIgZWh0ICMgICAgICAgICAgKTEgKyBpKHdvaHMgICAgICAgIG5cKSJcICJcPWRuZSAsXWlbYSh0bmlycCAgICAgICAgblw6biA8IGkgZmkgICAgblw6KWkod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGxhYyBuZWh0ICx0bmlyUCI6InQie1s6InRzaWwiew=="},719:{x:"Use recursion to print the array in reverse.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 400, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"-3 -1 -3"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"1 5 -2 0 5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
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
-7 -3 -12 -1 -3`,"-3 -1 -12 -3 -7 ","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 2 -2 0 -5 5 ","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 ","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000 ","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000 ","max"],["A single value",`1
-1000000`,"-1000000 ","one"],["One negative value among positive ones",`4
4 9 -2 6`,"6 -2 9 4 ","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 2 -9 -4 ","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0 ","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 0 -3 0 ","zero"],["Zeros and positive values",`4
0 3 0 5`,"5 0 3 0 ","zero"],["Everything on one line","5 5 0 -2 5 1","1 5 -2 0 5 ","layout"],["One value on each line",`5
5
0
-2
5
1`,"1 5 -2 0 5 ","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"1 5 -2 0 5 ","odd"],["Text where a number should be",`5
5 0 -2 5 two`,0,"bad"],["Almost a number",`5
5 0 1O 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,632⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,632⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dMTIxLjAsOTY1MC4wLDYwMzAuMFs6InlwIixdOTA0Miw5MDIxLDkwNls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKTAod29oc25cblxuXCkiXCAiXD1kbmUgLF1pW2EodG5pcnAgICAgICAgIG5cdHNyaWYgc2Vtb2MgdHNlciBlaHQgIyAgICAgICAgICApMSArIGkod29ocyAgICAgICAgblw6biA8IGkgZmkgICAgblw6KWkod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidG5pcnAgbmVodCAsbGxhQyI6InQie1s6InRzaWwiew=="},720:{x:"Use recursion to count positive entries.",in:"One decimal array A.",out:"Print the count.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"0"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"0"],["All entries are copies of the same odd number",`3
5 5 5`,"3"],["Increasing from zero",`4
0 1 2 3`,"3"],["Decreasing",`4
9 8 7 6`,"4"],["A value repeats after a gap",`5
2 -3 2 0 5`,"3"],["Both value limits occur",`2
-10000 10000`,"1"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"2"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"0","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"4","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"0","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"3","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"2","min"],["A single value",`1
-10000`,"0","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"3","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"1","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"2","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","3","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"3","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"3","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 hello`,0,"bad"],["Almost a number",`5
2.5 0 --1.5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,633⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,633⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dODAxLjAsNzk0MC4wLDM2MjAuMFs6InlwIixdMDEwMiwwMTAxLDAxNVs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkwKHRudW9jKHRuaXJwblxuXG5cKTAgZXNsZSAwID4gXWlbYSBmaSAxKCArICkxICsgaSh0bnVvYyBucnV0ZXIgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0IHRhIGtvb2wgIyAgICAgICAgICAgICAgICA6KWkodG51b2MgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDA0ID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IG5laHQgLHlydG5lIHRzcmlGIjoidCJ7WzoidHNpbCJ7"},721:{x:"Count distinct values recursively.",in:"One integer array A.",out:"Print the count.",lim:"1 ≤ n ≤ 400, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["One value",`1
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
5 1 1 5 ?`,0,"bad"],["Almost a number",`5
5 1 5a 5 2`,0,"bad"],["A number just below the limits",`5
-1000001 1 1 5 2`,0,"out"],["A number just above the limits",`5
5 1 1 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,634⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 1 1 5`,0,"miss"],["A number with 31 digits",`5
5 1 1 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 1 1 5 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,634⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dMzk3MC4wLDE1MzAuMCwyMC4wWzoieXAiLF0wMTgyLDAxNDEsMDE3Wzoic3BldHMiLCIuZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBuaSBwdS1rb29sIEEgLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkpKHRlcyAsMCh0Y25pdHNpZCh0bmlycG5cblxuXCluZWVzICwxICsgaSh0Y25pdHNpZCArIDEgbnJ1dGVyICAgIG5cKV1pW2EoZGRhLm5lZXMgICAgblwpbmVlcyAsMSArIGkodGNuaXRzaWQgbnJ1dGVyICAgICAgICBuXDpuZWVzIG5pIF1pW2EgZmkgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIGVtb2Mgc2V1bGF2IHdlbiB5bmFtIHdvaCAjICAgICAgIDopbmVlcyAsaSh0Y25pdHNpZCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibmVlcyBzZXVsYXYgZWh0IGZvIHRlcyBhIHlycmFDIjoidCJ7WzoidHNpbCJ7"},722:{x:"Use recursion to sum all entries.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"-6"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"4"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-12"],["All entries are copies of the same odd number",`3
5 5 5`,"15"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"30"],["A value repeats after a gap",`5
2 -3 2 0 5`,"6"],["Both value limits occur",`2
-10000 10000`,"0"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"-2.75"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"-26.75","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"-5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"40000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"-30000","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0","min"],["A single value",`1
-10000`,"-10000","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"18","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"-18","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"-8","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"9","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","4","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"4","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"4","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 ten`,0,"bad"],["Almost a number",`5
2.5 0 0.5. 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,635⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,635⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dMjg5MC4wLDE1NDAuMCw5MzIwLjBbOiJ5cCIsXTAxMDIsMDEwMSwwMTVbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5zZWlydG5lIG4gZWh0IGZvIGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpMChsYXRvdCh0bmlycG5cblxuXCkxICsgaShsYXRvdCArIF1pW2EgbnJ1dGVyICAgIG5cMCBucnV0ZXIgICAgICAgIG5cOm4gPT0gaSBmaSAgICBuXG5vIGkgeGVkbmkgbW9yZiBzZWlydG5lIGVodCB0YSBrb29sICMgICAgICAgICAgICAgICAgOilpKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2VyIGVodCBuZWh0ICx5cnRuZSB0c3JpRiI6InQie1s6InRzaWwiew=="},723:{x:"Use recursion to sum positive entries.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"0"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"6"],["One positive entry",`1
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
0 3.5 0 5.5`,"9","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","6","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"6","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"6","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 abc`,0,"bad"],["Almost a number",`5
2.5 0 1.2.3 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,636⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,636⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNDExLjAsNDM1MC4wLDU5MjAuMFs6InlwIixdMDEwMiwwMTAxLDAxNVs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkwKGxhdG90KHRuaXJwblxuXG5cKTEgKyBpKGxhdG90ICsgKTAgZXNsZSAwID4gXWlbYSBmaSBdaVthKCBucnV0ZXIgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0IHRhIGtvb2wgIyAgICAgICAgICAgICAgICA6KWkobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDA0ID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IG5laHQgLHlydG5lIHRzcmlGIjoidCJ7WzoidHNpbCJ7"},724:{x:"Use recursion to multiply entries greater than their predecessor.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Only one entry is present",`1
1`,"1"],["Constant",`2
1 1`,"1"],["Positive and negative values occur together",`4
-3 -2 1.5 3`,"-9"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"-2"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"6"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"10"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"0","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"100000000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"61.75","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"19.25","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","4 -3 -2 1.5 3","-9","layout"],["One value on each line",`4
-3
-2
1.5
3`,"-9","layout"],["The same numbers, written in unusual ways",`+4
-3. -2. +1.5 3.`,"-9","odd"],["Text where a number should be",`4
-3 -2 1.5 x`,0,"bad"],["Almost a number",`4
-3 2,5 1.5 3`,0,"bad"],["A number just below the limits",`4
-10000.01 -2 1.5 3`,0,"out"],["A number just above the limits",`4
-3 -2 1.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,637⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-3 -2 1.5`,0,"miss"],["A number too large for a float",`4
-3 -2 1.5 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-3 -2 1.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-3 -2 1.5 3`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-3,3,722⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNzAxLjAsNzA1MC4wLDM3MjAuMFs6InlwIixdNzA0Miw3MDIxLDcwNls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cdGkgZXJvZmViIGduaWh0b24gc2FoIHlydG5lIHRzcmlmIGVodCAjICAgICAgICAgICAgKSkxKHRjdWRvcnAodG5pcnBuXG5cblwpMSArIGkodGN1ZG9ycCBucnV0ZXIgICAgblwpMSArIGkodGN1ZG9ycCAqIF1pW2EgbnJ1dGVyICAgICAgICBuXDpdMSAtIGlbYSA+IF1pW2EgZmkgICAgblwxIHNpIHRjdWRvcnAgeXRwbWUgbmEgIyAgICAgICAgICAgICAxIG5ydXRlciAgICAgICAgblw6biA9PiBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0ICMgICAgICAgICAgICAgIDopaSh0Y3Vkb3JwIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2VyIGVodCBuZWh0ICx5cnRuZSB0c3JpRiI6InQie1s6InRzaWwiew=="},725:{x:"Use recursion to test whether all entries are negative.",in:"One decimal array A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-1.5 -3 -1.5`,"1"],["Positive and negative values occur together",`5
2.5 0 -2 2.5 1`,"0"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"0"],["Negative, zero and positive entries",`3
1 -1 0`,"0"],["All entries are negative and even",`3
-4 -2 -6`,"1"],["All entries are copies of the same odd number",`3
5 5 5`,"0"],["Increasing from zero",`4
0 1 2 3`,"0"],["Decreasing",`4
9 8 7 6`,"0"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0"],["Both value limits occur",`2
-10000 10000`,"0"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"1","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"0","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"0","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"0","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"0","neg"],["Only zeros",`4
0 0 0 0`,"0","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"0","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"0","zero"],["Everything on one line","5 2.5 0 -2 2.5 1","0","layout"],["One value on each line",`5
2.5
0
-2
2.5
1`,"0","layout"],["The same numbers, written in unusual ways",`+5
+2.50 0. -2.0 2.50 +1.`,"0","odd"],["Text where a number should be",`5
2.5 0 -2 2.5 two`,0,"bad"],["Almost a number",`5
2.5 0 4..5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,638⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,638⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dMTc2MC4wLDI0MzAuMCwxODEwLjBbOiJ5cCIsXTQxMjEsNDE2LDQxM1s6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKTAgZXNsZSApMChldml0YWdlbiBmaSAxKHRuaXJwblxuXG5cZXNsYUYgdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSAjICAgICkxICsgaShldml0YWdlbiBkbmEgMCA8IF1pW2EgbnJ1dGVyICAgIG5cZXVyVCBucnV0ZXIgICAgICAgIG5cOm4gPT0gaSBmaSAgICBuXG5vIGkgeGVkbmkgbW9yZiBzZWlydG5lIGVodCB0YSBrb29sICMgICAgICAgICAgICAgOilpKGV2aXRhZ2VuIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDAwNCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2VyIGVodCBuZWh0ICx5cnRuZSB0c3JpRiI6InQie1s6InRzaWwiew=="},726:{x:"Use recursion to find the largest value.",in:"One decimal array A.",out:"Print the value.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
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
2.5 0 -2 2.5 hello`,0,"bad"],["Almost a number",`5
2.5 0 --1.5 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,639⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,639⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dODAxLjAsOTc0MC4wLDg1MjAuMFs6InlwIixdMDEwMiwwMTAxLDAxNVs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkwKHRzZWdyYWwodG5pcnBuXG5cblwpKTEgKyBpKHRzZWdyYWwgLF1pW2EoeGFtIG5ydXRlciAgICBuXF0xLVthIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0IHRhIGtvb2wgIyAgICAgICAgICAgICAgOilpKHRzZWdyYWwgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgMDA0ID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IG5laHQgLHlydG5lIHRzcmlGIjoidCJ7WzoidHNpbCJ7"},727:{x:"Find the first maximum position recursively.",in:"One decimal array A.",out:"Print its position.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["One value",`1
0`,"1","zero"],["Tied maximum",`3
-2 -1 -1`,"2"],["Final maximum",`3
1 2 3`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["Two zero values",`2
0 0`,"1"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"2"],["All entries are copies of the same odd number",`3
5 5 5`,"1"],["Increasing from zero",`4
0 1 2 3`,"4"],["Decreasing",`4
9 8 7 6`,"1"],["A value repeats after a gap",`5
2 -3 2 0 5`,"5"],["Both value limits occur",`2
-10000 10000`,"2"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"3"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"4","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"1","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"1","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"1","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"4","min"],["A single value",`1
-10000`,"1","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"2","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"3","neg"],["Only zeros",`4
0 0 0 0`,"1","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"1","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"4","zero"],["Everything on one line","3 1 2 3","3","layout"],["One value on each line",`3
1
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
+1. 2. +3.0`,"3","odd"],["Text where a number should be",`3
1 2 ?`,0,"bad"],["Almost a number",`3
1 3.5a 3`,0,"bad"],["A number just below the limits",`3
-10000.01 2 3`,0,"out"],["A number just above the limits",`3
1 2 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,640⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2`,0,"miss"],["A number too large for a float",`3
1 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
1 2 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,640⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dODAxLjAsOTc0MC4wLDk1MjAuMFs6InlwIixdNzA0Miw3MDIxLDcwNls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cMSB0YSB0cmF0cyBzbm9pdGlzb3AgIyAgICAgICAgKTEgKyApMCh0c2VncmFsKHRuaXJwblxuXG5cZW5vIHJlaWxyYWUgZWh0ICxzZXVsYXYgbGF1cWUgcm9mICMgICAgaiBlc2xlIF1qW2EgPT4gXWlbYSBmaSBpIG5ydXRlciAgICBuXCkxICsgaSh0c2VncmFsID0gaiAgICBuXGkgbnJ1dGVyICAgICAgICBuXDoxIC0gbiA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHlydG5lIHRzZWdyYWwgdHNyaWYgZWh0IGZvIHhlZG5pIGVodCAjICAgICAgICAgICAgICA6KWkodHNlZ3JhbCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDQgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNlciBlaHQgbmVodCAseXJ0bmUgdHNyaUYiOiJ0IntbOiJ0c2lsIns="},728:{x:"Sort the entries in ascending order recursively.",in:"One decimal array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 400, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["Zero",`1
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
2.5 0 -2 2.5 ten`,0,"bad"],["Almost a number",`5
2.5 0 0.5. 2.5 1`,0,"bad"],["A number just below the limits",`5
-10000.01 0 -2 2.5 1`,0,"out"],["A number just above the limits",`5
2.5 0 -2 2.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,641⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
2.5 0 -2 2.5`,0,"miss"],["A number too large for a float",`5
2.5 0 -2 2.5 1e400`,0,"over"],["nan, which stands for “not a number”",`5
2.5 0 -2 2.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2.5 0 -2 2.5 1`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,641⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dOTkuMyw5NDguMCw1Mi4wWzoieXAiLF01MDYzNjEsNTA4MTQsNTA5MDFbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC4wMDQgPSBuIHJvZiAwMDIsMDggOmxsYSBuaSAyLykxICsgbihuICxzcGV0cyBrIHNla2F0IHNlaXJ0bmUgayB0c3JpZiBlaHQgZm8gdHNlZ3JhbCBlaHQgZ25pZG5pRiI6InlodyIsIiluKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKW4odHJvc25cblxuXHRzZXIgZWh0IHRyb3MgbmVodCAjICAgICAgICAgICAgKTEgLSBkbmUodHJvcyAgICBuXGRuZSBlaHQgb3Qgc2VvZyB0c2VncmFsIGVodCAjICAgICAgICBda1thICxdMSAtIGRuZVthID0gXTEgLSBkbmVbYSAsXWtbYSAgICBuXCldaVthIDppIGFkYm1hbD15ZWsgLClkbmUoZWduYXIoeGFtID0gayAgICBuXG5ydXRlciAgICAgICAgblw6MiA8IGRuZSBmaSAgICBuXGRuZSB4ZWRuaSBlcm9mZWIgc2VpcnRuZSBlaHQgdHJvcyAjICAgICAgICAgICAgICAgOilkbmUodHJvcyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDQgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBub2l0Y2VsZVMiOiJ0InssfV00MzUuMCw3NTIuMCwyMjEuMFs6InlwIixdODAxNDEsMTc0NiwwMzkyWzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSB0aWF3IHNsbGFjIG4ggoLiZ29sIHlsbk8gLnNlY2FscCBuMiBvdCBwdSBla2F0IHlhdyBlaHQgbm8gc2V2bGFoIGVoVCAuMDA0ID0gbiByb2Ygc3BldHMgMDA1LDMgdHVvYmEgOmxldmVsIGhjYWUgbm8gc3BldHMgbiBzZWthdCBnbmlncmVtIGRuYSAsc2VtaXQgbiCCguJnb2wgdHVvYmEgZGV2bGFoIHNpIHRzaWwgZWhUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gZ29sIG4oTyI6ImVtaXQiLCJuXCkpYSh0cm9zKih0bmlycG5cblxuXF06alt0aGdpciArIF06aVt0ZmVsICsgZGVncmVtIG5ydXRlciAgICBuXDEgPSsgaiAgICAgICAgICAgIG5cKV1qW3RoZ2lyKGRuZXBwYS5kZWdyZW0gICAgICAgICAgICBuXDplc2xlICAgICAgICBuXDEgPSsgaSAgICAgICAgICAgIG5cKV1pW3RmZWwoZG5lcHBhLmRlZ3JlbSAgICAgICAgICAgIG5cOl1qW3RoZ2lyID08IF1pW3RmZWwgZmkgICAgICAgIG5cc2V2bGFoIG93dCBlaHQgZm8geXJ0bmUgdHNyaWYgcmVsbGFtcyBlaHQgZWthdCAjICAgIDopdGhnaXIobmVsIDwgaiBkbmEgKXRmZWwobmVsIDwgaSBlbGlodyAgICBuXDAgPSBqID0gaSAgICBuXF1bID0gZGVncmVtICAgIG5cKV06ZmxhaFthKHRyb3MgLCldZmxhaDpbYSh0cm9zID0gdGhnaXIgLHRmZWwgICAgblwyIC8vIClhKG5lbCA9IGZsYWggICAgblxhIG5ydXRlciAgICAgICAgblx0cm9zIG90IGduaWh0b24gIyAgICAgICAgICAgOjIgPCApYShuZWwgZmkgICAgblw6KWEodHJvcyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilhIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDQgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBlZ3JlTSI6InQie1s6InRzaWwiew=="},729:{x:"Sort only even entries in their original slots in ascending order recursively.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 400, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Only one entry is present",`1
1`,"1"],["Repeated entries",`4
3 3 2 2`,"3 3 2 2"],["Positive and negative values occur together",`6
5 -4 3 0 -2 1`,"5 -4 3 -2 0 1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 6 7 8"],["A value repeats after a gap",`5
2 -3 2 0 5`,"0 -3 2 2 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 -2 0 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000 1000000 1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"-2 9 4 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 -9 -4 2","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","6 5 -4 3 0 -2 1","5 -4 3 -2 0 1","layout"],["One value on each line",`6
5
-4
3
0
-2
1`,"5 -4 3 -2 0 1","layout"],["The same numbers, written in unusual ways",`+6
005 -04 +3 -0 -02 +1`,"5 -4 3 -2 0 1","odd"],["Text where a number should be",`6
5 -4 3 0 -2 abc`,0,"bad"],["Almost a number",`6
5 -4 12x 0 -2 1`,0,"bad"],["A number just below the limits",`6
-1000001 -4 3 0 -2 1`,0,"out"],["A number just above the limits",`6
5 -4 3 0 -2 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,642⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
5 -4 3 0 -2`,0,"miss"],["A number with 31 digits",`6
5 -4 3 0 -2 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 -4 3 0 -2 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,642⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNzkuNCwxODcuMCwyMi4wWzoieXAiLF05MzQxNjEsNzg3MTQsMTE1MTFbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIDEgKyBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAuMDA0ID0gbiByb2YgMDAyLDA4ICxzbGxhYyAyLykxICsgbihuIHRzb20gdGEgOnRzaWwgZWh0IGZvIHRzZXIgZWh0IGhndW9yaHQgc2tvb2wgdGkgeXJ0bmUgbmV2ZSBoY2FlIHJvRiI6InlodyIsIiluKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXClhKih0bmlycG5cKTAodHJvc25cblxuXCkxICsgaSh0cm9zICAgICAgICBuXF1pW2EgLF1rW2EgPSBda1thICxdaVthICAgICAgICAgICAgblwpaSh0c2VsbGFtcyA9IGsgICAgICAgICAgICBuXDowID09IDIgJSBdaVthIGZpICAgICAgICBuXDpuIDwgaSBmaSAgICBuXHJlZHJvIG5pIG5vIGkgeGVkbmkgbW9yZiBzZWlydG5lIG5ldmUgZWh0IHR1cCAjICAgICAgICAgICAgICAgICA6KWkodHJvcyBmZWRuXG5cblxpIG5ydXRlciAgICBuXGogbnJ1dGVyICAgICAgICBuXDopXWlbYSA8IF1qW2EgZG5hIGVub04gdG9uIHNpIGooIHJvIDAgPSEgMiAlIF1pW2EgZmkgICAgblwpMSArIGkodHNlbGxhbXMgPSBqICAgIG5cZW5vTiBucnV0ZXIgICAgICAgIG5cOm4gPT0gaSBmaSAgICBuXGVub04gcm8gLG5vIGkgeGVkbmkgbW9yZiB5cnRuZSBuZXZlIHRzZWxsYW1zIGVodCBmbyB4ZWRuaSBlaHQgIyAgICAgICAgICAgICA6KWkodHNlbGxhbXMgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDQgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlaXJ0bmUgbmV2ZSBlaHQgZm8gdHJvcyBub2l0Y2VsZVMiOiJ0IntbOiJ0c2lsIns="},730:{x:"Use recursion to find the sum of the first n positive integers.",in:"One integer n.",out:"Print the sum as an exact integer.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><mi>n</mi></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>6</mn></mrow></math>',t:[["The sum has only the term at k = 1","1","1","min"],["Two terms with indices 1 and 2","2","3"],["The last index is 10 (even)","10","55"],["The last index is 3 (odd)","3","6"],["The last index is 4 (even)","4","10"],["The last index is 5 (odd)","5","15"],["The last index is 7 (odd)","7","28"],["The last index is 12 (even)","12","78"],["The total has 3 decimal digits","20","210"],["The total has 3 decimal digits","31","496"],["The total has 4 decimal digits","50","1275"],["Largest allowed index","400","80200","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV00NTIwLjAsODAwLjAsODQwMC4wWzoieXAiLF04MDgsODA0LDgwMls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLm5vaXRpZGRhIGVubyBodGl3ICxtcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpbihsYXRvdCh0bmlycG5cblxuXGsgKyApMSAtIGsobGF0b3QgbnJ1dGVyICAgIG5cZGRhIG90IHRmZWwgZ25paHRvbiAjICAgICAgICAgICAgIDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxrIHJlYm11biBvdCBwdSBzbXJldCBlaHQgZm8gbXVzIGVodCAjICAgICAgICAgICAgICAgIDopayhsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDA0ID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgbm9pdGNudWYgZWh0IG90IHBldHMgZW5vIGV2YWVMIjoidCJ7WzoidHNpbCJ7"},731:{x:"Use recursion to find the sum of the first n squares.",in:"One integer n.",out:"Print the sum as an exact integer.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><msup><mn>1</mn><mn>2</mn></msup><mo>+</mo><msup><mn>2</mn><mn>2</mn></msup><mo>+</mo><msup><mn>3</mn><mn>2</mn></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msup><mi>n</mi><mn>2</mn></msup></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>4</mn><mo>+</mo><mn>9</mn><mo>=</mo><mn>14</mn></mrow></math>',t:[["The sum has only the term at k = 1","1","1","min"],["Two terms with indices 1 and 2","2","5"],["The last index is 10 (even)","10","385"],["The last index is 3 (odd)","3","14"],["The last index is 4 (even)","4","30"],["The last index is 5 (odd)","5","55"],["The last index is 7 (odd)","7","140"],["The last index is 12 (even)","12","650"],["The total has 4 decimal digits","20","2870"],["The total has 5 decimal digits","31","10416"],["The total has 5 decimal digits","50","42925"],["Largest allowed index","400","21413400","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV0xOTIwLjAsNDkwMC4wLDc1MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5ub2l0aWRkYSBlbm8gaHRpdyAsbXJldCBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblxrICogayArICkxIC0gayhsYXRvdCBucnV0ZXIgICAgblxkZGEgb3QgdGZlbCBnbmlodG9uICMgICAgICAgICAgICAgMCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXGsgcmVibXVuIG90IHB1IHNtcmV0IGVodCBmbyBtdXMgZWh0ICMgICAgICAgICAgICAgICAgOilrKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDQgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBub2l0Y251ZiBlaHQgb3QgcGV0cyBlbm8gZXZhZUwiOiJ0IntbOiJ0c2lsIns="},732:{x:"Use recursion to find the sum of the first n reciprocals.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mn>1</mn><mi>n</mi></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>≈</mo><mn>1.833333</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 1","1","1","min"],["Two terms with indices 1 and 2","2","1.5"],["Fractional sum with 10 terms","10","2.928968"],["Fractional sum with 3 terms","3","1.833333"],["Fractional sum with 4 terms","4","2.083333"],["Fractional sum with 5 terms","5","2.283333"],["Fractional sum with 7 terms","7","2.592857"],["Fractional sum with 12 terms","12","3.103211"],["Fractional sum with 20 terms","20","3.59774"],["Fractional sum with 31 terms","31","4.027245"],["Fractional sum with 50 terms","50","4.499205"],["Largest allowed index","400","6.56993","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV0yODIwLjAsMTAuMCw5NTAwLjBbOiJ5cCIsXTgwOCw4MDQsODAyWzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAubm9pdGlkZGEgZW5vIGh0aXcgLG1yZXQgaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSluKGxhdG90KHRuaXJwblxuXG5cayAvIDEgKyApMSAtIGsobGF0b3QgbnJ1dGVyICAgIG5cZGRhIG90IHRmZWwgZ25paHRvbiAjICAgICAgICAgICAgIDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxrIHJlYm11biBvdCBwdSBzbXJldCBlaHQgZm8gbXVzIGVodCAjICAgICAgICAgICAgICAgIDopayhsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDA0ID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgbm9pdGNudWYgZWh0IG90IHBldHMgZW5vIGV2YWVMIjoidCJ7WzoidHNpbCJ7"},733:{x:"Use recursion to find the sum of the reciprocals of the first n positive even numbers.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>4</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>6</mn></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>n</mi></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>4</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>6</mn></mfrac><mo>≈</mo><mn>0.916667</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 1","1","0.5","min"],["Two terms with indices 1 and 2","2","0.75"],["Fractional sum with 10 terms","10","1.464484"],["Fractional sum with 3 terms","3","0.916667"],["Fractional sum with 4 terms","4","1.041667"],["Fractional sum with 5 terms","5","1.141667"],["Fractional sum with 7 terms","7","1.296429"],["Fractional sum with 12 terms","12","1.551605"],["Fractional sum with 20 terms","20","1.79887"],["Fractional sum with 31 terms","31","2.013623"],["Fractional sum with 50 terms","50","2.249603"],["Largest allowed index","400","3.284965","max"],["Spaces around the number and blank lines after it",`   1   

`,"0.5","layout"],["The same numbers, written in unusual ways","+1","0.5","odd"],["Text where a number should be","?",0,"bad"],["Almost a number","5a",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV0zMTMwLjAsMzExMC4wLDQ2MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5ub2l0aWRkYSBlbm8gaHRpdyAsbXJldCBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblwpayAqIDIoIC8gMSArICkxIC0gayhsYXRvdCBucnV0ZXIgICAgblxkZGEgb3QgdGZlbCBnbmlodG9uICMgICAgICAgICAgICAgMCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXGsgcmVibXVuIG90IHB1IHNtcmV0IGVodCBmbyBtdXMgZWh0ICMgICAgICAgICAgICAgICAgOilrKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDQgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBub2l0Y251ZiBlaHQgb3QgcGV0cyBlbm8gZXZhZUwiOiJ0IntbOiJ0c2lsIns="},734:{x:"Use recursion to find the sum of the reciprocals of the first n + 1 positive odd numbers.",in:"One integer n.",out:"Print the value.",lim:"0 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>5</mn></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>5</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>7</mn></mfrac><mo>≈</mo><mn>1.67619</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 0","0","1","zero"],["Two terms with indices 0 and 1","1","1.333333"],["Fractional sum with 11 terms","10","2.180875"],["Indices 0 through 2 give 3 terms","2","1.533333"],["Fractional sum with 4 terms","3","1.67619"],["Fractional sum with 5 terms","4","1.787302"],["Fractional sum with 6 terms","5","1.878211"],["Fractional sum with 8 terms","7","2.0218"],["Fractional sum with 13 terms","12","2.264353"],["Fractional sum with 21 terms","20","2.504063"],["Fractional sum with 32 terms","31","2.714643"],["Fractional sum with 51 terms","50","2.947676"],["Largest allowed index","400","3.978736","max"],["Spaces around the number and blank lines after it",`   0   

`,"1","layout"],["The same numbers, written in unusual ways","-0","1","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV00NDMwLjAsNzIxMC4wLDk2MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5ub2l0aWRkYSBlbm8gaHRpdyAsbXJldCBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblwpMSArIGsgKiAyKCAvIDEgKyApMSAtIGsobGF0b3QgbnJ1dGVyICAgIG5cMCA9IGsgcm9mIG1yZXQgZWh0ICMgICAgICAgICAgICAgMSBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXGsgcmVibXVuIG90IHB1IHNtcmV0IGVodCBmbyBtdXMgZWh0ICMgICAgICAgICAgICAgICAgOilrKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDQgPTwgbiA9PCAwIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBub2l0Y251ZiBlaHQgb3QgcGV0cyBlbm8gZXZhZUwiOiJ0IntbOiJ0c2lsIns="},735:{x:"Use recursion to find the sum of the reciprocals of consecutive products.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>·</mo><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>·</mo><mn>3</mn></mrow></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mn>1</mn><mrow><mi>n</mi><mrow><mo stretchy="false">(</mo><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow><mo stretchy="false">)</mo></mrow></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>6</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>12</mn></mfrac><mo>=</mo><mn>0.75</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 1","1","0.5","min"],["Two terms with indices 1 and 2","2","0.666667"],["Fractional sum with 10 terms","10","0.909091"],["Fractional sum with 3 terms","3","0.75"],["Fractional sum with 4 terms","4","0.8"],["Fractional sum with 5 terms","5","0.833333"],["Fractional sum with 7 terms","7","0.875"],["Fractional sum with 12 terms","12","0.923077"],["Fractional sum with 20 terms","20","0.952381"],["Fractional sum with 31 terms","31","0.96875"],["Fractional sum with 50 terms","50","0.980392"],["Largest allowed index","400","0.997506","max"],["Spaces around the number and blank lines after it",`   1   

`,"0.5","layout"],["The same numbers, written in unusual ways","+1","0.5","odd"],["Text where a number should be","abc",0,"bad"],["Almost a number","12x",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV01MzAuMCw3MjEwLjAsMzcwMC4wWzoieXAiLF04MDgsODA0LDgwMls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLm5vaXRpZGRhIGVubyBodGl3ICxtcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpbihsYXRvdCh0bmlycG5cblxuXCkpMSArIGsoICogayggLyAxICsgKTEgLSBrKGxhdG90IG5ydXRlciAgICBuXGRkYSBvdCB0ZmVsIGduaWh0b24gIyAgICAgICAgICAgICAwIG5ydXRlciAgICAgICAgblw6MCA9PSBrIGZpICAgIG5cayByZWJtdW4gb3QgcHUgc21yZXQgZWh0IGZvIG11cyBlaHQgIyAgICAgICAgICAgICAgICA6KWsobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwNCA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIG5vaXRjbnVmIGVodCBvdCBwZXRzIGVubyBldmFlTCI6InQie1s6InRzaWwiew=="},736:{x:"Use recursion to find the sum of the ratios of consecutive integers.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>2</mn><mn>3</mn></mfrac><mo>+</mo><mfrac><mn>3</mn><mn>4</mn></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mi>n</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>2</mn><mn>3</mn></mfrac><mo>+</mo><mfrac><mn>3</mn><mn>4</mn></mfrac><mo>≈</mo><mn>1.916667</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 1","1","0.5","min"],["Two terms with indices 1 and 2","2","1.166667"],["Fractional sum with 10 terms","10","7.980123"],["Fractional sum with 3 terms","3","1.916667"],["Fractional sum with 4 terms","4","2.716667"],["Fractional sum with 5 terms","5","3.55"],["Fractional sum with 7 terms","7","5.282143"],["Fractional sum with 12 terms","12","9.819866"],["Fractional sum with 20 terms","20","17.354641"],["Fractional sum with 31 terms","31","27.941505"],["Fractional sum with 50 terms","50","46.481187"],["Largest allowed index","400","394.427577","max"],["Spaces around the number and blank lines after it",`   1   

`,"0.5","layout"],["The same numbers, written in unusual ways","+1","0.5","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV02MDMwLjAsOTAxMC4wLDQ2MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5ub2l0aWRkYSBlbm8gaHRpdyAsbXJldCBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblwpMSArIGsoIC8gayArICkxIC0gayhsYXRvdCBucnV0ZXIgICAgblxkZGEgb3QgdGZlbCBnbmlodG9uICMgICAgICAgICAgICAgMCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXGsgcmVibXVuIG90IHB1IHNtcmV0IGVodCBmbyBtdXMgZWh0ICMgICAgICAgICAgICAgICAgOilrKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDQgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBub2l0Y251ZiBlaHQgb3QgcGV0cyBlbm8gZXZhZUwiOiJ0IntbOiJ0c2lsIns="},737:{x:"Use recursion to find the sum of the first n + 1 odd-to-even ratios.",in:"One integer n.",out:"Print the value.",lim:"0 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>3</mn><mn>4</mn></mfrac><mo>+</mo><mfrac><mn>5</mn><mn>6</mn></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mrow><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn></mrow><mrow><mn>2</mn><mi>n</mi><mo>+</mo><mn>2</mn></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>+</mo><mfrac><mn>3</mn><mn>4</mn></mfrac><mo>+</mo><mfrac><mn>5</mn><mn>6</mn></mfrac><mo>+</mo><mfrac><mn>7</mn><mn>8</mn></mfrac><mo>≈</mo><mn>2.958333</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 0","0","0.5","zero"],["Two terms with indices 0 and 1","1","1.25"],["Fractional sum with 11 terms","10","9.490061"],["Indices 0 through 2 give 3 terms","2","2.083333"],["Fractional sum with 4 terms","3","2.958333"],["Fractional sum with 5 terms","4","3.858333"],["Fractional sum with 6 terms","5","4.775"],["Fractional sum with 8 terms","7","6.641071"],["Fractional sum with 13 terms","12","11.409933"],["Fractional sum with 21 terms","20","19.177321"],["Fractional sum with 32 terms","31","29.970752"],["Fractional sum with 51 terms","50","48.740593"],["Largest allowed index","400","397.713788","max"],["Spaces around the number and blank lines after it",`   0   

`,"0.5","layout"],["The same numbers, written in unusual ways","-0","0.5","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV05MTQwLjAsMjUxMC4wLDk3MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5ub2l0aWRkYSBlbm8gaHRpdyAsbXJldCBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblwpMiArIGsgKiAyKCAvICkxICsgayAqIDIoICsgKTEgLSBrKGxhdG90IG5ydXRlciAgICBuXDAgPSBrIHJvZiBtcmV0IGVodCAjICAgICAgICAgMiAvIDEgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxrIHJlYm11biBvdCBwdSBzbXJldCBlaHQgZm8gbXVzIGVodCAjICAgICAgICAgICAgICAgIDopayhsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDA0ID08IG4gPTwgMCB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgbm9pdGNudWYgZWh0IG90IHBldHMgZW5vIGV2YWVMIjoidCJ7WzoidHNpbCJ7"},738:{x:"Compute n! recursively.",in:"One integer n.",out:"Print one integer.",lim:"0 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 400:
    raise ValueError("n is out of range")
`,t:[["Empty product","0","1","zero"],["One factor","1","1"],["Large result","21","51090942171709440000"],["2! has 1 decimal digit","2","2"],["3! has 1 decimal digit","3","6"],["4! has 2 decimal digits","4","24"],["The last factor is 5","5","120"],["7! has 4 decimal digits","7","5040"],["10! has 7 decimal digits","10","3628800"],["12! has 9 decimal digits","12","479001600"],["20! has 19 decimal digits","20","2432902008176640000"],["31! has 34 decimal digits","31","8222838654177922817725562880000000"],["50! has 65 decimal digits","50","30414093201713378043612608166064768844377641568960512000000000000"],["400! has 869 decimal digits","400","64034522846623895262347970319503005850702583026002959458684445942802397169186831436278478647463264676294350575035856810848298162883517435228961988646802997937341654150838162426461942352307046244325015114448670890662773914918117331955996440709549671345290477020322434911210797593280795101545372667251627877890009349763765710326350331533965349868386831339352024373788157786791506311858702618270169819740062983025308591298346162272304558339520759611505302236086810433297255194852674432232438669948422404232599805551610635942376961399231917134063858996537970147827206606320217379472010321356624613809077942304597360699567595836096158715129913822286578579549361617654480453222007825818400848436415591229454275384803558374518022675900061399560145595206127211192918105032491008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","max"],["Spaces around the number and blank lines after it",`   0   

`,"1","layout"],["The same numbers, written in unusual ways","-0","1","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV00MjUwLjAsNjQxMC4wLDY2MDAuMFs6InlwIixdODA4LDgwNCw4MDJbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5zdGlnaWQgOTY4IHNhaCB0bHVzZXIgZWh0IDAwNCA9IG4gcm9GIC4wIG90IG53b2QgbiBtb3JmIHJlYm11biBoY2FlIHJvZiBub2l0YWNpbHBpdGx1bSBlbm8gZG5hIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpbihsYWlyb3RjYWYodG5pcnBuXG5cblwpMSAtIG4obGFpcm90Y2FmICogbiBucnV0ZXIgICAgblwxIHNpICEwICMgICAgICAgICAgICAgMSBucnV0ZXIgICAgICAgIG5cOjAgPT0gbiBmaSAgICBuXDopbihsYWlyb3RjYWYgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwNCA9PCBuID08IDAgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIG5vaXRjbnVmIGVodCBvdCBwZXRzIGVubyBldmFlTCI6InQie1s6InRzaWwiew=="},739:{x:"Evaluate xⁿ recursively.",in:"Two integers x, n.",out:"Print one integer.",lim:"−100 ≤ x ≤ 100, 0 ≤ n ≤ 500, (x, n) ≠ (0, 0).",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-100 <= x <= 100 and 0 <= n <= 500):
    raise ValueError("x or n is out of range")
if x == n == 0:
    raise ValueError("0 to the power of 0 is not allowed")
`,t:[["The exponent is zero","-5 0","1"],["The base is zero","0 7","0"],["Odd exponent","-3 5","-243"],["Zero raised to positive powers","0 2","0"],["Unit base and index","1 1","1"],["Even index with unit base","1 4","1"],["Two as base and index","2 2","4"],["Odd index","3 3","27"],["Minimum index","2 0","1"],["Larger base","5 2","25"],["The last index is 5","2 5","32"],["Six as endpoint","3 6","729"],["Largest allowed index","1 500","1"],["Negative unit, odd index","-1 3","-1"],["Negative unit, even index","-1 4","1"],["Negative endpoint","-5 3","-125"],["Negative base, even index","-2 2","4"],["Minimum base, odd power","-100 3","-1000000"],["Minimum base, even power","-100 2","10000"],["Maximum base, zero power","100 0","1","max"],["Negative unit at high odd power","-1 499","-1"],["Negative values","-7 3","-343","neg"],["Largest allowed values","100 500","10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","max"],["Smallest allowed values","-100 0","1","min"],["Smallest and largest values in turn","-100 500","10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","neg"],["One value on each line",`0
7`,"0","layout"],["Extra spaces and blank lines",`
0   7
`,"0","layout"],["The same numbers, written in unusual ways","-0 007","0","odd"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"],["x is just below its limits","-101 7",0,"out"],["x is just above its limits","101 7",0,"out"],["n is just below its limits","0 -1",0,"out"],["n is just above its limits","0 501",0,"out"],["x and n are both 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"100 500"},s:"fV0iMDA1IDAwMSIsIjA1MiAwMDEiLCI1MjEgMDAxIls6InBuaSIsXTAwNSwwNTIsNTIxWzoibiIsMToiZmVyIixdfV05NTEwLjAsNTUwMC4wLDkyMDAuMFs6InlwIixdNjMsMzMsMDNbOiJzcGV0cyIsIi5oY2FlIHNub2l0YWNpbHBpdGx1bSBvd3QgdHNvbSB0YSBodGl3ICwwMDUgPSBuIHJvZiBoZ3VvbmUgZXJhIHNsbGFjIDAxIG9zICx0bmVub3B4ZSBlaHQgc2V2bGFoIGxsYWMgaGNhRSI6InlodyIsIiluIGdvbChPIjoiZWNhcHMiLCIpbiBnb2woTyI6ImVtaXQiLCJuXCkpbihyZXdvcCh0bmlycG5cblxuXHggKiBmbGFoICogZmxhaCBlc2xlIDAgPT0gMiAlIGsgZmkgZmxhaCAqIGZsYWggbnJ1dGVyICAgIG5cKTIgLy8gayhyZXdvcCA9IGZsYWggICAgblwxIG5ydXRlciAgICAgICAgblw6MCA9PSBrIGZpICAgIG5cOilrKHJld29wIGZlZG5cblxuXCkiXGRld29sbGEgdG9uIHNpIDAgZm8gcmV3b3AgZWh0IG90IDAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gbiA9PSB4IGZpblwpIlxlZ25hciBmbyB0dW8gc2kgbiBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDA1ID08IG4gPTwgMCBkbmEgMDAxID08IHggPTwgMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSBuICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidG5lbm9weGUgZWh0IGV2bGFIIjoidCJ7LH1dNDY3MC4wLDg0MjAuMCw5OTAwLjBbOiJ5cCIsXTkwMDEsOTA1LDk1Mls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnN0aWdpZCAxMDAsMSBzYWggdGx1c2VyIGVodCAwMDUgPSBuIGRuYSAwMDEgPSB4IHJvRiAuMDA1IHRzb20gdGEgLHJvdGNhZiBoY2FlIHJvZiBub2l0YWNpbHBpdGx1bSBlbm8gZG5hIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpbihyZXdvcCh0bmlycG5cblxuXCkxIC0gayhyZXdvcCAqIHggbnJ1dGVyICAgIG5cMSBzaSB0Y3Vkb3JwIHl0cG1lIG5hICMgICAgICAgICAgICAgMSBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXDopayhyZXdvcCBmZWRuXG5cblwpIlxkZXdvbGxhIHRvbiBzaSAwIGZvIHJld29wIGVodCBvdCAwIlwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IG4gPT0geCBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIG4gcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwNSA9PCBuID08IDAgZG5hIDAwMSA9PCB4ID08IDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gbiAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVtaXQgYSB0YSByb3RjYWYgZW5PIjoidCJ7WzoidHNpbCJ7"},740:{x:"Use recursion to find the sum of the first n positive factorials.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 60.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 60:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mo lspace="0" rspace="0">!</mo><mo>+</mo><mn>2</mn><mo lspace="0" rspace="0">!</mo><mo>+</mo><mn>3</mn><mo lspace="0" rspace="0">!</mo><mo>+</mo><mi>⋯</mi><mo>+</mo><mi>n</mi><mo lspace="0" rspace="0">!</mo></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>6</mn><mo>=</mo><mn>9</mn></mrow></math>',t:[["The sum has only the term at k = 1","1","1","min"],["Two terms with indices 1 and 2","2","3"],["The last term is 20!","20","2561327494111820313"],["The last term is 3!","3","9"],["The last term is 4!","4","33"],["The last term is 5!","5","153"],["The last term is 7!","7","5913"],["The last term is 10!","10","4037913"],["The last term is 12!","12","522956313"],["The last term is 31!","31","8497249472648064951935266660940313"],["The last term is 50!","50","31035053229546199656252032972759319953190362094566672920420940313"],["Largest allowed index","60","8462062043468059715276872005310364902965828848477685901450258075155728920420940313","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","61",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"60"},s:"fV0iMDYiLCIwMyIsIjUxIls6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV0zNjAwLjAsNTMwMC4wLDEyMDAuMFs6InlwIixdODQyLDgyMSw4Nls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLmduaW5uaWdlYiBlaHQgbW9yZiBzdHJhdHMgbGFpcm90Y2FmIHJvIHJld29wIG9uIG9zICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgZXJvZmViIGVubyBlaHQgbW9yZiBzZW1vYyBtcmV0IHlyZXZFIC5tcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldMFspbihsYXRvdCh0bmlycG5cblxuXG1yZXQgLG1yZXQgKyBzIG5ydXRlciAgICBuXCEpMSAtIGsoIHNlbWl0IGsgc2kgIWsgIyAgICAgICAgICAgICAgICAgayA9KiBtcmV0ICAgIG5cKTEgLSBrKGxhdG90ID0gbXJldCAscyAgICBuXDEgLDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxtcmV0IHRhaHQgZG5hICxrIG1yZXQgb3QgcHUgbXVzIGVodCBzbnJ1dGVyICMgICAgICAgICAgICAgICAgOilrKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowNiA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibXJldCB0c2FsIGVodCBkbmEgbXVzIGVodCBucnV0ZVIiOiJ0IntbOiJ0c2lsIns="},741:{x:"Use recursion to find the sum of powers from x to xⁿ.",in:"Two integers x, n.",out:"Print the value.",lim:"1 ≤ n ≤ 60, −5 ≤ x ≤ 5.",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-5 <= x <= 5 and 1 <= n <= 60):
    raise ValueError("x or n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msup><mi>x</mi><mi>n</mi></msup></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math>',t:[["Only the term at k = 1 is in the sum","2 1","2"],["All powers have positive exponents and base zero","0 3","0"],["Negative base with even last index 4","-2 4","10"],["All powers have positive exponents and base zero","0 2","0"],["Only the term at k = 1 is in the sum","1 1","1"],["Base 1 with 4 terms in the sum","1 4","4"],["Two terms with indices 1 and 2","2 2","6"],["Base 3 with 3 terms in the sum","3 3","39"],["Two terms with indices 1 and 2","5 2","30"],["Base 2 with 5 terms in the sum","2 5","62"],["Base 3 with 6 terms in the sum","3 6","1092"],["Largest index with x = 1","1 60","60"],["Negative base with odd last index 3","-1 3","-1"],["Negative base with even last index 4","-1 4","0"],["Negative base with odd last index 3","-5 3","-105","neg"],["Negative base with even last index 2","-2 2","2"],["Largest index with x = 5","5 60","1084202172485504434007452800869941711425780","max"],["Largest index with x = −5","-5 60","722801448323669622671635200579961140950520","neg"],["Smallest allowed values","-5 1","-5","min"],["Largest and smallest values in turn","5 1","5","max"],["One value on each line",`2
1`,"2","layout"],["Extra spaces and blank lines",`
2   1
`,"2","layout"],["The same numbers, written in unusual ways","+2 001","2","odd"],["Text where a number should be","2 abc",0,"bad"],["Almost a number","2 12x",0,"bad"],["x is just below its limits","-6 1",0,"out"],["x is just above its limits","6 1",0,"out"],["n is just below its limits","2 0",0,"out"],["n is just above its limits","2 61",0,"out"],["n is negative","2 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"5 60"},s:"fV0iMDYgNSIsIjAzIDUiLCI1MSA1Ils6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV05NjAwLjAsNDAwLjAsNTIwMC4wWzoieXAiLF04NDIsODIxLDg2Wzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAuZ25pbm5pZ2ViIGVodCBtb3JmIHN0cmF0cyBsYWlyb3RjYWYgcm8gcmV3b3Agb24gb3MgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyBlcm9mZWIgZW5vIGVodCBtb3JmIHNlbW9jIG1yZXQgeXJldkUgLm1yZXQgaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV0wWyluKGxhdG90KHRuaXJwblxuXG5cbXJldCAsbXJldCArIHMgbnJ1dGVyICAgIG5ceCA9KiBtcmV0ICAgIG5cKTEgLSBrKGxhdG90ID0gbXJldCAscyAgICBuXDEgLDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxtcmV0IHRhaHQgZG5hICxrIG1yZXQgb3QgcHUgbXVzIGVodCBzbnJ1dGVyICMgICAgICAgICAgICAgICAgOilrKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwNiA9PCBuID08IDEgZG5hIDUgPTwgeCA9PCA1LSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSBuICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibXJldCB0c2FsIGVodCBkbmEgbXVzIGVodCBucnV0ZVIiOiJ0IntbOiJ0c2lsIns="},742:{x:"Use recursion to find the sum of the first n positive even powers of x.",in:"Two integers x, n.",out:"Print the value.",lim:"1 ≤ n ≤ 60, −5 ≤ x ≤ 5.",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-5 <= x <= 5 and 1 <= n <= 60):
    raise ValueError("x or n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>x</mi><mn>4</mn></msup><mo>+</mo><msup><mi>x</mi><mn>6</mn></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msup><mi>x</mi><mrow><mn>2</mn><mi>n</mi></mrow></msup></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>x</mi><mn>4</mn></msup><mo>+</mo><msup><mi>x</mi><mn>6</mn></msup></mrow></math>',t:[["Only the term at k = 1 is in the sum","2 1","4"],["All powers have positive exponents and base zero","0 3","0"],["Negative base with even last index 4","-2 4","340"],["All powers have positive exponents and base zero","0 2","0"],["Only the term at k = 1 is in the sum","1 1","1"],["Base 1 with 4 terms in the sum","1 4","4"],["Two terms with indices 1 and 2","2 2","20"],["Base 3 with 3 terms in the sum","3 3","819"],["Two terms with indices 1 and 2","5 2","650"],["Base 2 with 5 terms in the sum","2 5","1364"],["Base 3 with 6 terms in the sum","3 6","597870"],["Largest index with x = 1","1 60","60"],["Negative base with odd last index 3","-1 3","3"],["Negative base with even last index 4","-1 4","4"],["Negative base with odd last index 3","-5 3","16275","neg"],["Negative base with even last index 2","-2 2","20"],["Largest index with x = 5","5 60","783662900548191671979157691481497118545777037848058347672501137518944839636484781900","max"],["Largest index with x = −5","-5 60","783662900548191671979157691481497118545777037848058347672501137518944839636484781900","neg"],["Smallest allowed values","-5 1","25","min"],["Largest and smallest values in turn","5 1","25","max"],["One value on each line",`2
1`,"4","layout"],["Extra spaces and blank lines",`
2   1
`,"4","layout"],["The same numbers, written in unusual ways","+2 001","4","odd"],["Text where a number should be","2 x",0,"bad"],["Almost a number","2 3.5",0,"bad"],["x is just below its limits","-6 1",0,"out"],["x is just above its limits","6 1",0,"out"],["n is just below its limits","2 0",0,"out"],["n is just above its limits","2 61",0,"out"],["n is negative","2 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"5 60"},s:"fV0iMDYgNSIsIjAzIDUiLCI1MSA1Ils6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV04MDAuMCw2NDAwLjAsODIwMC4wWzoieXAiLF04NDIsODIxLDg2Wzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAuZ25pbm5pZ2ViIGVodCBtb3JmIHN0cmF0cyBsYWlyb3RjYWYgcm8gcmV3b3Agb24gb3MgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyBlcm9mZWIgZW5vIGVodCBtb3JmIHNlbW9jIG1yZXQgeXJldkUgLm1yZXQgaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKV0wWyluKGxhdG90KHRuaXJwblxuXG5cbXJldCAsbXJldCArIHMgbnJ1dGVyICAgIG5ceCAqIHggPSogbXJldCAgICBuXCkxIC0gayhsYXRvdCA9IG1yZXQgLHMgICAgblwxICwwIG5ydXRlciAgICAgICAgblw6MCA9PSBrIGZpICAgIG5cbXJldCB0YWh0IGRuYSAsayBtcmV0IG90IHB1IG11cyBlaHQgc25ydXRlciAjICAgICAgICAgICAgICAgIDopayhsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDYgPTwgbiA9PCAxIGRuYSA1ID08IHggPTwgNS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gbiAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm1yZXQgdHNhbCBlaHQgZG5hIG11cyBlaHQgbnJ1dGVSIjoidCJ7WzoidHNpbCJ7"},743:{x:"Use recursion to find the sum of the first n + 1 odd powers of x.",in:"Two integers x, n.",out:"Print the value.",lim:"0 ≤ n ≤ 60, −5 ≤ x ≤ 5.",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-5 <= x <= 5 and 0 <= n <= 60):
    raise ValueError("x or n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><msup><mi>x</mi><mn>5</mn></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msup><mi>x</mi><mrow><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msup></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><msup><mi>x</mi><mn>5</mn></msup><mo>+</mo><msup><mi>x</mi><mn>7</mn></msup></mrow></math>',t:[["Only the term at k = 0 is in the sum","2 0","2"],["All powers have positive exponents and base zero","0 3","0"],["Negative base with even last index 4","-2 4","-682"],["All powers have positive exponents and base zero","0 2","0"],["Two terms with indices 0 and 1","1 1","2"],["Base 1 with 5 terms in the sum","1 4","5"],["Base 2 with 3 terms in the sum","2 2","42"],["Base 3 with 4 terms in the sum","3 3","2460"],["Base 5 with 3 terms in the sum","5 2","3255"],["Base 2 with 6 terms in the sum","2 5","2730"],["Base 3 with 7 terms in the sum","3 6","1793613"],["Largest index with x = 1","1 60","61"],["Negative base with odd last index 3","-1 3","-4"],["Negative base with even last index 4","-1 4","-5"],["Negative base with odd last index 3","-5 3","-81380","neg"],["Negative base with even last index 2","-2 2","-42"],["Largest index with x = 5","5 60","3918314502740958359895788457407485592728885189240291738362505687594724198182423909505","max"],["Largest index with x = −5","-5 60","-3918314502740958359895788457407485592728885189240291738362505687594724198182423909505","neg"],["Smallest allowed values","-5 0","-5","min"],["Largest and smallest values in turn","5 0","5","max"],["x = 0, n = 0","0 0","0","zero"],["One value on each line",`2
0`,"2","layout"],["Extra spaces and blank lines",`
2   0
`,"2","layout"],["The same numbers, written in unusual ways","+2 +0","2","odd"],["Text where a number should be","2 two",0,"bad"],["Almost a number","2 1O",0,"bad"],["x is just below its limits","-6 0",0,"out"],["x is just above its limits","6 0",0,"out"],["n is just below its limits","2 -1",0,"out"],["n is just above its limits","2 61",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"5 60"},s:"fV0iMDYgNSIsIjAzIDUiLCI1MSA1Ils6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV0xODAwLjAsNjQwMC4wLDkyMDAuMFs6InlwIixdODQyLDgyMSw4Nls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLmduaW5uaWdlYiBlaHQgbW9yZiBzdHJhdHMgbGFpcm90Y2FmIHJvIHJld29wIG9uIG9zICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgZXJvZmViIGVubyBlaHQgbW9yZiBzZW1vYyBtcmV0IHlyZXZFIC5tcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldMFspbihsYXRvdCh0bmlycG5cblxuXG1yZXQgLG1yZXQgKyBzIG5ydXRlciAgICBuXHggKiB4ID0qIG1yZXQgICAgblwpMSAtIGsobGF0b3QgPSBtcmV0ICxzICAgIG5ceCAseCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXG1yZXQgdGFodCBkbmEgLGsgbXJldCBvdCBwdSBtdXMgZWh0IHNucnV0ZXIgIyAgICAgICAgICAgICAgICA6KWsobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4gcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTA2ID08IG4gPTwgMCBkbmEgNSA9PCB4ID08IDUtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IG4gLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtcmV0IHRzYWwgZWh0IGRuYSBtdXMgZWh0IG5ydXRlUiI6InQie1s6InRzaWwiew=="},744:{x:"Use recursion to find the sum of the reciprocals of the first n triangular numbers.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 400.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 400:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn></mrow></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><mi>n</mi></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>+</mo><mfrac><mn>1</mn><mn>6</mn></mfrac><mo>=</mo><mn>1.5</mn></mrow></math>',real:1e-6,t:[["The sum has only the term at k = 1","1","1","min"],["Two terms with indices 1 and 2","2","1.333333"],["Fractional sum with 10 terms","10","1.818182"],["Fractional sum with 3 terms","3","1.5"],["Fractional sum with 4 terms","4","1.6"],["Fractional sum with 5 terms","5","1.666667"],["Fractional sum with 7 terms","7","1.75"],["Fractional sum with 12 terms","12","1.846154"],["Fractional sum with 20 terms","20","1.904762"],["Fractional sum with 31 terms","31","1.9375"],["Fractional sum with 50 terms","50","1.960784"],["Largest allowed index","400","1.995012","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","401",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"400"},s:"fV0iMDA0IiwiMDAyIiwiMDAxIls6InBuaSIsXTAwNCwwMDIsMDAxWzoibiIsMDoiZmVyIixdfV01MzAuMCw3MjEwLjAsMTcwMC4wWzoieXAiLF04MDgsODA0LDgwMls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLm5vaXRpZGRhIGVubyBodGl3ICxtcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpbihsYXRvdCh0bmlycG5cblxuXDIvKTEgKyBrKGsgc2kgayArIKaA4iArIDIgKyAxICMgICAgKSkxICsgayggKiBrKCAvIDIgKyApMSAtIGsobGF0b3QgbnJ1dGVyICAgIG5cZGRhIG90IHRmZWwgZ25paHRvbiAjICAgICAgICAgICAgIDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxrIHJlYm11biBvdCBwdSBzbXJldCBlaHQgZm8gbXVzIGVodCAjICAgICAgICAgICAgICAgIDopayhsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDA0ID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgbm9pdGNudWYgZWh0IG90IHBldHMgZW5vIGV2YWVMIjoidCJ7WzoidHNpbCJ7"},745:{x:"Use recursion to find the sum of powers of x divided by the corresponding factorials.",in:"Two integers x, n.",out:"Print the value.",lim:"1 ≤ n ≤ 60, −5 ≤ x ≤ 5.",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-5 <= x <= 5 and 1 <= n <= 60):
    raise ValueError("x or n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><mfrac><msup><mi>x</mi><mn>2</mn></msup><mrow><mn>2</mn><mo lspace="0" rspace="0">!</mo></mrow></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>3</mn></msup><mrow><mn>3</mn><mo lspace="0" rspace="0">!</mo></mrow></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><msup><mi>x</mi><mi>n</mi></msup><mrow><mi>n</mi><mo lspace="0" rspace="0">!</mo></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mi>x</mi><mo>+</mo><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>2</mn></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>3</mn></msup><mn>6</mn></mfrac></mrow></math>',real:1e-6,t:[["Only the term at k = 1 is in the sum","2 1","2"],["All powers have positive exponents and base zero","0 3","0"],["Negative base with even last index 4","-2 4","-0.666667"],["All powers have positive exponents and base zero","0 2","0"],["Only the term at k = 1 is in the sum","1 1","1"],["Base 1 with 4 terms in the sum","1 4","1.708333"],["Two terms with indices 1 and 2","2 2","4"],["Base 3 with 3 terms in the sum","3 3","12"],["Two terms with indices 1 and 2","5 2","17.5"],["Base 2 with 5 terms in the sum","2 5","6.266667"],["Base 3 with 6 terms in the sum","3 6","18.4125"],["Largest index with x = 1","1 60","1.718282"],["Negative base with odd last index 3","-1 3","-0.666667"],["Negative base with even last index 4","-1 4","-0.625"],["Negative base with odd last index 3","-5 3","-13.333333","neg"],["Negative base with even last index 2","-2 2","0"],["Largest index with x = 5","5 60","147.413159","max"],["Largest index with x = −5","-5 60","-0.993262","neg"],["Smallest allowed values","-5 1","-5","min"],["Largest and smallest values in turn","5 1","5","max"],["One value on each line",`2
1`,"2","layout"],["Extra spaces and blank lines",`
2   1
`,"2","layout"],["The same numbers, written in unusual ways","+2 001","2","odd"],["Text where a number should be","2 ?",0,"bad"],["Almost a number","2 5a",0,"bad"],["x is just below its limits","-6 1",0,"out"],["x is just above its limits","6 1",0,"out"],["n is just below its limits","2 0",0,"out"],["n is just above its limits","2 61",0,"out"],["n is negative","2 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"5 60"},s:"fV0iMDYgNSIsIjAzIDUiLCI1MSA1Ils6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV03NjAwLjAsMjQwMC4wLDkyMDAuMFs6InlwIixdODQyLDgyMSw4Nls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLmduaW5uaWdlYiBlaHQgbW9yZiBzdHJhdHMgbGFpcm90Y2FmIHJvIHJld29wIG9uIG9zICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgZXJvZmViIGVubyBlaHQgbW9yZiBzZW1vYyBtcmV0IHlyZXZFIC5tcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldMFspbihsYXRvdCh0bmlycG5cblxuXG1yZXQgLG1yZXQgKyBzIG5ydXRlciAgICBuXHdvbGViIGsgcm90Y2FmIGVyb20gZW5vICxldm9iYSB4IHJvdGNhZiBlcm9tIGVubyAjICAgICAgICAgICAgIGsgLyB4ID0qIG1yZXQgICAgblwpMSAtIGsobGF0b3QgPSBtcmV0ICxzICAgIG5cMSAsMCBucnV0ZXIgICAgICAgIG5cOjAgPT0gayBmaSAgICBuXG1yZXQgdGFodCBkbmEgLGsgbXJldCBvdCBwdSBtdXMgZWh0IHNucnV0ZXIgIyAgICAgICAgICAgICAgICA6KWsobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4gcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTA2ID08IG4gPTwgMSBkbmEgNSA9PCB4ID08IDUtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IG4gLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtcmV0IHRzYWwgZWh0IGRuYSBtdXMgZWh0IG5ydXRlUiI6InQie1s6InRzaWwiew=="},746:{x:"Use recursion to find the sum of even powers through degree 2n, including the constant term.",in:"Two integers x, n.",out:"Print the value.",lim:"0 ≤ n ≤ 60, −5 ≤ x ≤ 5.",rd:`import sys

data = sys.stdin.read().split()
x, n = map(int, data[:2])
if not (-5 <= x <= 5 and 0 <= n <= 60):
    raise ValueError("x or n is out of range")
`,m:'<math display="block"><mrow><msub><mi>S</mi><mi>n</mi></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><msup><mi>x</mi><mn>2</mn></msup><mrow><mn>2</mn><mo lspace="0" rspace="0">!</mo></mrow></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>4</mn></msup><mrow><mn>4</mn><mo lspace="0" rspace="0">!</mo></mrow></mfrac><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><msup><mi>x</mi><mrow><mn>2</mn><mi>n</mi></mrow></msup><mrow><mrow><mo stretchy="false">(</mo><mrow><mn>2</mn><mi>n</mi></mrow><mo stretchy="false">)</mo></mrow><mo lspace="0" rspace="0">!</mo></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>S</mi><mn>3</mn></msub><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>2</mn></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>4</mn></msup><mn>24</mn></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn>6</mn></msup><mn>720</mn></mfrac></mrow></math>',real:1e-6,t:[["Only the term at k = 0 is in the sum","2 0","1"],["Zero base with a nonzero constant term","0 3","1"],["Negative base with even last index 4","-2 4","3.761905"],["Zero base with a nonzero constant term","0 2","1"],["Two terms with indices 0 and 1","1 1","1.5"],["Base 1 with 5 terms in the sum","1 4","1.54308"],["Base 2 with 3 terms in the sum","2 2","3.666667"],["Base 3 with 4 terms in the sum","3 3","9.8875"],["Base 5 with 3 terms in the sum","5 2","39.541667"],["Base 2 with 6 terms in the sum","2 5","3.762187"],["Base 3 with 7 terms in the sum","3 6","10.067605"],["Largest index with x = 1","1 60","1.543081"],["Negative base with odd last index 3","-1 3","1.543056"],["Negative base with even last index 4","-1 4","1.54308"],["Negative base with odd last index 3","-5 3","61.243056","neg"],["Negative base with even last index 2","-2 2","3.666667"],["Largest index with x = 5","5 60","74.209949","max"],["Largest index with x = −5","-5 60","74.209949","neg"],["Smallest allowed values","-5 0","1","min"],["Largest and smallest values in turn","5 0","1","max"],["x = 0, n = 0","0 0","1","zero"],["One value on each line",`2
0`,"1","layout"],["Extra spaces and blank lines",`
2   0
`,"1","layout"],["The same numbers, written in unusual ways","+2 +0","1","odd"],["Text where a number should be","2 five",0,"bad"],["Almost a number","2 2.0",0,"bad"],["x is just below its limits","-6 0",0,"out"],["x is just above its limits","6 0",0,"out"],["n is just below its limits","2 -1",0,"out"],["n is just above its limits","2 61",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"5 60"},s:"fV0iMDYgNSIsIjAzIDUiLCI1MSA1Ils6InBuaSIsXTA2LDAzLDUxWzoibiIsMDoiZmVyIixdfV0xOTAwLjAsMzUwMC4wLDQzMDAuMFs6InlwIixdODQyLDgyMSw4Nls6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLmduaW5uaWdlYiBlaHQgbW9yZiBzdHJhdHMgbGFpcm90Y2FmIHJvIHJld29wIG9uIG9zICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgZXJvZmViIGVubyBlaHQgbW9yZiBzZW1vYyBtcmV0IHlyZXZFIC5tcmV0IGhjYWUgcm9mIGxsYWMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCldMFspbihsYXRvdCh0bmlycG5cblxuXG1yZXQgLG1yZXQgKyBzIG5ydXRlciAgICBuXCkpayAqIDIoICogKTEgLSBrICogMigoIC8geCAqIHggPSogbXJldCAgICBuXCkxIC0gayhsYXRvdCA9IG1yZXQgLHMgICAgblwxICwxIG5ydXRlciAgICAgICAgblw6MCA9PSBrIGZpICAgIG5cbXJldCB0YWh0IGRuYSAsayBtcmV0IG90IHB1IG11cyBlaHQgc25ydXRlciAjICAgICAgICAgICAgICAgIDopayhsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDYgPTwgbiA9PCAwIGRuYSA1ID08IHggPTwgNS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gbiAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm1yZXQgdHNhbCBlaHQgZG5hIG11cyBlaHQgbnJ1dGVSIjoidCJ7WzoidHNpbCJ7"},747:{x:"Find the largest odd divisor of n recursively.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**6:
    raise ValueError("n is out of range")
`,t:[["One has just one positive divisor","1","1","min"],["No odd divisor other than 1","64","1"],["Even composite","100","25"],["2 is the smallest prime","2","1"],["Odd prime","3","3"],["First nontrivial square","4","1"],["Small perfect number","6","3"],["Several factor pairs","12","3"],["No odd divisor other than 1","16","1"],["Odd square","25","25"],["Power of three","27","27"],["Even perfect number","28","7"],["Prime above 30","31","31"],["Square with several factors","36","9"],["Prime squared","49","49"],["An odd prime raised to a power","81","81"],["Largest permitted input, a square","1000000","15625","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","abc",0,"bad"],["Almost a number","12x",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"524288"},s:"fV0iODgyNDI1IiwiNjM1NTYiLCIyOTE4Ils6InBuaSIsXTAwMDAwMDEsMDAwMDAxLDAwMDAxWzoibiIsMDoiZmVyIixdfV05MTAwLjAsNjEwMC4wLDkxMDAuMFs6InlwIixdNjQsMDQsNDNbOiJzcGV0cyIsIi62geIwMSA9IG4gcm9mIHRzcmlmIGVodCByZXRmYSBzbGxhYyA5MSB0c29tIHRhIG9zICxuIHNldmxhaCBsbGFjIGhjYUUiOiJ5aHciLCIpbiBnb2woTyI6ImVjYXBzIiwiKW4gZ29sKE8iOiJlbWl0IiwiblwpKW4odHJhcF9kZG8odG5pcnBuXG5cblxzcm9zaXZpZCBkZG8gZWh0IGVnbmFoYyB0b24gc2VvZCBnbml2bGFoICMgICkyIC8vIG4odHJhcF9kZG8gbnJ1dGVyICAgIG5cbiBucnV0ZXIgICAgICAgIG5cOjAgPSEgMiAlIG4gZmkgICAgblw6KW4odHJhcF9kZG8gZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuZXZlIHNpIHRpIGVsaWh3IGV2bGFIIjoidCJ7WzoidHNpbCJ7"},748:{x:"Recursively evaluate the expression with n square roots, each with a term of 2.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 100:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><msqrt><mrow><mn>2</mn><mo>+</mo><msqrt><mrow><mn>2</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><msqrt><mn>2</mn></msqrt></mrow></msqrt></mrow></msqrt></mrow></math>',sm:'<math display="block"><mrow><msub><mi>R</mi><mn>3</mn></msub><mo>=</mo><msqrt><mrow><mn>2</mn><mo>+</mo><msqrt><mrow><mn>2</mn><mo>+</mo><msqrt><mn>2</mn></msqrt></mrow></msqrt></mrow></msqrt><mo>≈</mo><mn>1.961571</mn></mrow></math>',real:1e-6,t:[["Only one level is present","1","1.414214","min"],["One expression is nested inside a second","2","1.847759"],["More than two nested levels","6","1.999398"],["3 nested levels","3","1.961571"],["4 nested levels","4","1.990369"],["5 nested levels","5","1.997591"],["7 nested levels","7","1.999849"],["8 nested levels","8","1.999962"],["9 nested levels","9","1.999991"],["10 nested levels","10","1.999998"],["11 nested levels","11","1.999999"],["12 nested levels","12","2"],["Maximum depth","100","2","max"],["Spaces around the number and blank lines after it",`   1   

`,"1.414214","layout"],["The same numbers, written in unusual ways","+1","1.414214","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","101",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"100"},s:"fV0iMDAxIiwiMDUiLCI1MiJbOiJwbmkiLF0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU4MDAuMCw2NDAwLjAsMjMwMC4wWzoieXAiLF05MDIsOTAxLDk1Wzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAubGV2ZWwgaGNhZSByb2YgdG9vciBlcmF1cXMgZW5vIGRuYSBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4odG9vcih0bmlycG5cblxuXCkpMSAtIGsodG9vciArIDIodHJxcy5odGFtIG5ydXRlciAgICBuXDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxyZWh0byBlaHQgZWRpc25pIGVubyAsc3Rvb3IgayAjICAgICAgICAgICAgICAgICA6KWsodG9vciBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwiZWRpc25pIGVodCBvdCBlZGlzdHVvIGVodCBtb3JGIjoidCJ7WzoidHNpbCJ7"},749:{x:"Recursively evaluate the expression with n square roots, from n on the outside to 1 on the inside.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 100:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><msqrt><mrow><mi>n</mi><mo>+</mo><msqrt><mrow><mi>n</mi><mo>−</mo><mn>1</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><msqrt><mn>1</mn></msqrt></mrow></msqrt></mrow></msqrt></mrow></math>',sm:'<math display="block"><mrow><msub><mi>R</mi><mn>3</mn></msub><mo>=</mo><msqrt><mrow><mn>3</mn><mo>+</mo><msqrt><mrow><mn>2</mn><mo>+</mo><msqrt><mn>1</mn></msqrt></mrow></msqrt></mrow></msqrt><mo>≈</mo><mn>2.175328</mn></mrow></math>',real:1e-6,t:[["Only one level is present","1","1","min"],["One expression is nested inside a second","2","1.732051"],["More than two nested levels","6","2.955652"],["3 nested levels","3","2.175328"],["4 nested levels","4","2.485021"],["5 nested levels","5","2.735877"],["7 nested levels","7","3.155258"],["8 nested levels","8","3.339949"],["9 nested levels","9","3.512826"],["10 nested levels","10","3.67598"],["11 nested levels","11","3.830924"],["12 nested levels","12","3.978809"],["Maximum depth","100","10.509991","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","101",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"100"},s:"fV0iMDAxIiwiMDUiLCI1MiJbOiJwbmkiLF0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc4MDAuMCw4NDAwLjAsMTMwMC4wWzoieXAiLF05MDIsOTAxLDk1Wzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAubGV2ZWwgaGNhZSByb2YgdG9vciBlcmF1cXMgZW5vIGRuYSBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4odG9vcih0bmlycG5cblxuXCkpMSAtIGsodG9vciArIGsodHJxcy5odGFtIG5ydXRlciAgICBuXDAgbnJ1dGVyICAgICAgICBuXDowID09IGsgZmkgICAgblxlZGlzbmkgZWh0IG5vIDEgb3QgZWRpc3R1byBlaHQgbm8gayBtb3JmICMgICAgICAgICAgICAgICAgIDopayh0b29yIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJlZGlzbmkgZWh0IG90IGVkaXN0dW8gZWh0IG1vckYiOiJ0IntbOiJ0c2lsIns="},750:{x:"Recursively evaluate the expression with n square roots, from 1 on the outside to n on the inside.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 100:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><msqrt><mrow><mn>1</mn><mo>+</mo><msqrt><mrow><mn>2</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><msqrt><mi>n</mi></msqrt></mrow></msqrt></mrow></msqrt></mrow></math>',sm:'<math display="block"><mrow><msub><mi>R</mi><mn>3</mn></msub><mo>=</mo><msqrt><mrow><mn>1</mn><mo>+</mo><msqrt><mrow><mn>2</mn><mo>+</mo><msqrt><mn>3</mn></msqrt></mrow></msqrt></mrow></msqrt><mo>≈</mo><mn>1.712265</mn></mrow></math>',real:1e-6,t:[["Only one level is present","1","1","min"],["One expression is nested inside a second","2","1.553774"],["More than two nested levels","6","1.757641"],["3 nested levels","3","1.712265"],["4 nested levels","4","1.748763"],["5 nested levels","5","1.756238"],["7 nested levels","7","1.757886"],["8 nested levels","8","1.757926"],["9 nested levels","9","1.757932"],["10 nested levels","10","1.757933"],["11 nested levels","11","1.757933"],["12 nested levels","12","1.757933"],["Maximum depth","100","1.757933","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","101",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"100"},s:"fV0iMDAxIiwiMDUiLCI1MiJbOiJwbmkiLF0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI5MDAuMCw5NDAwLjAsMjMwMC4wWzoieXAiLF05MDIsOTAxLDk1Wzoic3BldHMiLCIuZW1pdCBlbWFzIGVodCB0YSBuIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAubGV2ZWwgaGNhZSByb2YgdG9vciBlcmF1cXMgZW5vIGRuYSBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKTEodG9vcih0bmlycG5cblxuXCkpMSArIGsodG9vciArIGsodHJxcy5odGFtIG5ydXRlciAgICBuXDAgbnJ1dGVyICAgICAgICBuXDpuID4gayBmaSAgICBuXGVkaXNuaSBlaHQgbm8gbiBvdCBlZGlzdHVvIGVodCBubyBrIG1vcmYgIyAgICAgICAgICAgICAgICAgOilrKHRvb3IgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMSA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImVkaXNuaSBlaHQgb3QgZWRpc3R1byBlaHQgbW9yRiI6InQie1s6InRzaWwiew=="},751:{x:"Recursively evaluate the expression with n fraction bars and an innermost denominator of 1 + 1.",in:"One integer n.",out:"Print the value.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 100:
    raise ValueError("n is out of range")
`,m:'<math display="block"><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mi>⋯</mi><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mn>1</mn></mrow></mfrac></mrow></mfrac></mrow></mfrac></mrow></math>',sm:'<math display="block"><mrow><msub><mi>R</mi><mn>3</mn></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><mn>1</mn></mrow></mfrac></mrow></mfrac></mrow></mfrac><mo>=</mo><mn>0.6</mn></mrow></math>',real:1e-6,t:[["Only one level is present","1","0.5","min"],["One expression is nested inside a second","2","0.666667"],["More than two nested levels","6","0.619048"],["3 nested levels","3","0.6"],["4 nested levels","4","0.625"],["5 nested levels","5","0.615385"],["7 nested levels","7","0.617647"],["8 nested levels","8","0.618182"],["9 nested levels","9","0.617978"],["10 nested levels","10","0.618056"],["11 nested levels","11","0.618026"],["12 nested levels","12","0.618037"],["Maximum depth","100","0.618034","max"],["Spaces around the number and blank lines after it",`   1   

`,"0.5","layout"],["The same numbers, written in unusual ways","+1","0.5","odd"],["Text where a number should be","?",0,"bad"],["Almost a number","5a",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","101",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"100"},s:"fV0iMDAxIiwiMDUiLCI1MiJbOiJwbmkiLF0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk2MDAuMCw0MDAuMCw2MjAwLjBbOiJ5cCIsXTgwMiw4MDEsODVbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIG4gb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC5yYWIgbm9pdGNhcmYgaGNhZSByb2Ygbm9pc2l2aWQgZW5vIGRuYSBsbGFjIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKW4obm9pdGNhcmYodG5pcnBuXG5cblwpKTEgLSBrKG5vaXRjYXJmICsgMSggLyAxIG5ydXRlciAgICBuXDEgKyAxIHNpIHJvdGFuaW1vbmVkIHRzb21yZW5uaSBlaHQgIyAgICAgICAgICAgICAxIG5ydXRlciAgICAgICAgblw6MCA9PSBrIGZpICAgIG5cc3JhYiBub2l0Y2FyZiBrICMgICAgICAgICAgICAgOilrKG5vaXRjYXJmIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVkaXNuaSBlaHQgb3QgZWRpc3R1byBlaHQgbW9yRiI6InQie1s6InRzaWwiew=="},752:{x:"Count the digits of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","7","1"],["A 1 is followed by zeros","1000","4"],["Internal zeros","90909","5"],["Smallest positive digit","1","1","min"],["Single even digit","2","1"],["Trailing zero","10","2"],["Equal adjacent digits","11","2"],["Zero inside","101","3"],["Ends with zero","120","3"],["Strictly increasing","1234","4"],["Strictly decreasing","4321","4"],["Only odd digits","1357","4"],["Only even digits","8642","4"],["Repeated extremes","9090","4"],["Even-length palindrome","1001","4"],["All digits equal","99999","5"],["Maximum value","1000000000000000000","19","max"],["Spaces around the number and blank lines after it",`   7   

`,"1","layout"],["The same numbers, written in unusual ways","+7","1","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV0yMDAuMCw4MTAwLjAsODEwMC4wWzoieXAiLF00NCwyNCwwNFs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgZCBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnRpZ2lkIGhjYWUgcm9mIGxsYWMgZW5PIC45MSB0c29tIHRhICxzdGlnaWQgZm8gcmVibXVuIGVodCBzaSBkIjoieWh3IiwiKWQoTyI6ImVjYXBzIiwiKWQoTyI6ImVtaXQiLCJuXCkpbih0bnVvYyh0bmlycG5cblxuXHRpZ2lkIHRzYWwgZWh0IHNwb3JkIDAxIC8vIG4gIyAgICAgICAxICsgKTAxIC8vIG4odG51b2MgbnJ1dGVyICAgIG5cMSBucnV0ZXIgICAgICAgIG5cOjAxIDwgbiBmaSAgICBuXDopbih0bnVvYyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6ODEqKjAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVodG8gZWh0IG5laHQgLHRpZ2lkIHRzYUwiOiJ0IntbOiJ0c2lsIns="},753:{x:"Add the digits of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","7","7"],["A 1 is followed by zeros","1000","1"],["Repeated nines","99999","45"],["Smallest positive digit","1","1","min"],["Single even digit","2","2"],["Trailing zero","10","1"],["Equal adjacent digits","11","2"],["Zero inside","101","2"],["Ends with zero","120","3"],["Strictly increasing","1234","10"],["Strictly decreasing","4321","10"],["Only odd digits","1357","16"],["Only even digits","8642","20"],["Repeated extremes","9090","18"],["Even-length palindrome","1001","2"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   7   

`,"7","layout"],["The same numbers, written in unusual ways","+7","7","odd"],["Text where a number should be","abc",0,"bad"],["Almost a number","12x",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV0yMjAwLjAsMTIwMC4wLDIwMC4wWzoieXAiLF00NCwyNCwwNFs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgZCBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnRpZ2lkIGhjYWUgcm9mIGxsYWMgZW5PIC45MSB0c29tIHRhICxzdGlnaWQgZm8gcmVibXVuIGVodCBzaSBkIjoieWh3IiwiKWQoTyI6ImVjYXBzIiwiKWQoTyI6ImVtaXQiLCJuXCkpbihsYXRvdCh0bmlycG5cblxuXHRpZ2lkIHRzYWwgZWh0IHNpIDAxICUgbiAjICAwMSAlIG4gKyApMDEgLy8gbihsYXRvdCBucnV0ZXIgICAgblxuIG5ydXRlciAgICAgICAgblw6MDEgPCBuIGZpICAgIG5cOiluKGxhdG90IGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDo4MSoqMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgbmVodCAsdGlnaWQgdHNhTCI6InQie1s6InRzaWwiew=="},754:{x:"Multiply the digits of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","7","7"],["Zero factor","1023","0"],["Repeated nines","999","729"],["Smallest positive digit","1","1","min"],["Single even digit","2","2"],["Trailing zero","10","0"],["Equal adjacent digits","11","1"],["Zero inside","101","0"],["Ends with zero","120","0"],["Strictly increasing","1234","24"],["Strictly decreasing","4321","24"],["Only odd digits","1357","105"],["Only even digits","8642","384"],["Repeated extremes","9090","0"],["Even-length palindrome","1001","0"],["All digits equal","99999","59049"],["Maximum value","1000000000000000000","0","max"],["Spaces around the number and blank lines after it",`   7   

`,"7","layout"],["The same numbers, written in unusual ways","+7","7","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV00MjAwLjAsMTIwMC4wLDEyMDAuMFs6InlwIixdNDQsMjQsMDRbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpKW4odGN1ZG9ycCh0bmlycG5cblxuXHRpZ2lkIHRzYWwgZWh0IHNpIDAxICUgbiAjICAgICkwMSAlIG4oICogKTAxIC8vIG4odGN1ZG9ycCBucnV0ZXIgICAgblxuIG5ydXRlciAgICAgICAgblw6MDEgPCBuIGZpICAgIG5cOiluKHRjdWRvcnAgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjgxKiowMSA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBuZWh0ICx0aWdpZCB0c2FMIjoidCJ7WzoidHNpbCJ7"},755:{x:"Count the odd digits of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["Only even values occur","8","0"],["Only odd values occur","135","3"],["Mixed digits","10457","3"],["Smallest positive digit","1","1","min"],["Single even digit","2","0"],["Trailing zero","10","1"],["Equal adjacent digits","11","2"],["Zero inside","101","2"],["Ends with zero","120","1"],["Strictly increasing","1234","2"],["Strictly decreasing","4321","2"],["Only odd digits","1357","4"],["Only even digits","8642","0"],["Repeated extremes","9090","2"],["Even-length palindrome","1001","2"],["All digits equal","99999","5"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   8   

`,"0","layout"],["The same numbers, written in unusual ways","+8","0","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV0zMjAwLjAsNjMwMC4wLDIwMC4wWzoieXAiLF00NCwyNCwwNFs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgZCBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnRpZ2lkIGhjYWUgcm9mIGxsYWMgZW5PIC45MSB0c29tIHRhICxzdGlnaWQgZm8gcmVibXVuIGVodCBzaSBkIjoieWh3IiwiKWQoTyI6ImVjYXBzIiwiKWQoTyI6ImVtaXQiLCJuXCkpbihkZG8odG5pcnBuXG5cblxzaSB0aWdpZCB0c2FsIHN0aSBuZWh3IGRkbyBzaSBuICMgICAgIDIgJSBuICsgKTAxIC8vIG4oZGRvIG5ydXRlciAgICBuXGVubyBuZXZlIG5hIHJvZiAwICx0aWdpZCBkZG8gbmEgcm9mIDEgIyAgICAgICAgICAgICAyICUgbiBucnV0ZXIgICAgICAgIG5cOjAxIDwgbiBmaSAgICBuXDopbihkZG8gZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjgxKiowMSA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBuZWh0ICx0aWdpZCB0c2FMIjoidCJ7WzoidHNpbCJ7"},756:{x:"Sum the even digits of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["Only odd values occur","7","0"],["Includes zero","402","6"],["All even","248","14"],["Smallest positive digit","1","0","min"],["Single even digit","2","2"],["Trailing zero","10","0"],["Equal adjacent digits","11","0"],["Zero inside","101","0"],["Ends with zero","120","2"],["Strictly increasing","1234","6"],["Strictly decreasing","4321","6"],["Only odd digits","1357","0"],["Only even digits","8642","20"],["Repeated extremes","9090","0"],["Even-length palindrome","1001","0"],["All digits equal","99999","0"],["Maximum value","1000000000000000000","0","max"],["Spaces around the number and blank lines after it",`   7   

`,"0","layout"],["The same numbers, written in unusual ways","+7","0","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV0yMzAwLjAsODIwMC4wLDkyMDAuMFs6InlwIixdMDgsNjcsMjdbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpKW4obGF0b3QodG5pcnBuXG5cblx0aWdpZCB0c2FsIGVodCBzaSAwMSAlIG4gIyAgICApMDEgJSBuKGxhdG90ICsgKTAxIC8vIG4obGF0b3QgbnJ1dGVyICAgIG5cMCBlc2xlIDAgPT0gMiAlIG4gZmkgbiBucnV0ZXIgICAgICAgIG5cOjAxIDwgbiBmaSAgICBuXDopbihsYXRvdCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6ODEqKjAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVodG8gZWh0IG5laHQgLHRpZ2lkIHRzYUwiOiJ0IntbOiJ0c2lsIns="},757:{x:"Multiply the odd digits of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["No odd digits","248","1"],["Includes zero","507","35"],["All odd","139","27"],["Smallest positive digit","1","1","min"],["Single even digit","2","1"],["Trailing zero","10","1"],["Equal adjacent digits","11","1"],["Zero inside","101","1"],["Ends with zero","120","1"],["Strictly increasing","1234","3"],["Strictly decreasing","4321","3"],["Only odd digits","1357","105"],["Only even digits","8642","1"],["Repeated extremes","9090","81"],["Even-length palindrome","1001","1"],["All digits equal","99999","59049"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","?",0,"bad"],["Almost a number","5a",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV0xMzAwLjAsODIwMC4wLDgyMDAuMFs6InlwIixdMDgsNjcsMjdbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpKW4odGN1ZG9ycCh0bmlycG5cblxuXHRpZ2lkIHRzYWwgZWh0IHNpIDAxICUgbiAjICAgICkwMSAlIG4odGN1ZG9ycCAqICkwMSAvLyBuKHRjdWRvcnAgbnJ1dGVyICAgIG5cMSBzaSB0Y3Vkb3JwIHl0cG1lIG5hICMgICAgICAgMSBlc2xlIDAgPSEgMiAlIG4gZmkgbiBucnV0ZXIgICAgICAgIG5cOjAxIDwgbiBmaSAgICBuXDopbih0Y3Vkb3JwIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDo4MSoqMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgbmVodCAsdGlnaWQgdHNhTCI6InQie1s6InRzaWwiew=="},758:{x:"Find the first digit of n. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","8","8"],["A 1 is followed by zeros","1000","1"],["Internal zero","902","9"],["Smallest positive digit","1","1","min"],["Single even digit","2","2"],["Trailing zero","10","1"],["Equal adjacent digits","11","1"],["Zero inside","101","1"],["Ends with zero","120","1"],["Strictly increasing","1234","1"],["Strictly decreasing","4321","4"],["Only odd digits","1357","1"],["Only even digits","8642","8"],["Repeated extremes","9090","9"],["Even-length palindrome","1001","1"],["All digits equal","99999","9"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   8   

`,"8","layout"],["The same numbers, written in unusual ways","+8","8","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV05MTAwLjAsODEwMC4wLDgxMDAuMFs6InlwIixdNDQsMjQsMDRbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpKW4odHNyaWYodG5pcnBuXG5cblx0aWdpZCB0c2FsIGVodCBwb3JkICMgICAgICAgICAgICkwMSAvLyBuKHRzcmlmIG5ydXRlciAgICBuXG4gbnJ1dGVyICAgICAgICBuXDowMSA8IG4gZmkgICAgblw6KW4odHNyaWYgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjgxKiowMSA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBuZWh0ICx0aWdpZCB0c2FMIjoidCJ7WzoidHNpbCJ7"},759:{x:"Reverse the digits and discard leading zeros in the result. Use recursion.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","7","7"],["The input ends in more than one zero","1200","21"],["The digits read the same in both directions","10501","10501"],["Smallest positive digit","1","1","min"],["Single even digit","2","2"],["Trailing zero","10","1"],["Equal adjacent digits","11","11"],["Zero inside","101","101"],["Ends with zero","120","21"],["Strictly increasing","1234","4321"],["Strictly decreasing","4321","1234"],["Only odd digits","1357","7531"],["Only even digits","8642","2468"],["Repeated extremes","9090","909"],["Even-length palindrome","1001","1001"],["All digits equal","99999","99999"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   7   

`,"7","layout"],["The same numbers, written in unusual ways","+7","7","odd"],["Text where a number should be","abc",0,"bad"],["Almost a number","12x",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV01MjAwLjAsNDIwMC4wLDgzMDAuMFs6InlwIixdNjQsNDQsMjRbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblxzZXZsZXNtZWh0IHliIHJhZXBwYXNpZCBuIGZvIGRuZSBlaHQgdGEgc29yZXogIyAgICAgICAgICkpMCAsbihlc3JldmVyKHRuaXJwblxuXG5cKTAxICUgbiArIDAxICogdGx1c2VyICwwMSAvLyBuKGVzcmV2ZXIgbnJ1dGVyICAgIG5cdGx1c2VyIG5ydXRlciAgICAgICAgblw6MCA9PSBuIGZpICAgIG5cdGx1c2VyIGZvIGRuZSBlaHQgb3QgbiBmbyB0aWdpZCB0c2FsIGVodCBldm9tICMgICAgICA6KXRsdXNlciAsbihlc3JldmVyIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDo4MSoqMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVtaXQgYSB0YSB0aWdpZCBlbm8gZXZvTSI6InQie1s6InRzaWwiew=="},760:{x:"Find the largest digit of n.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","7","7"],["First digit largest","910","9"],["The maximum occurs more than once","2299","9"],["Smallest positive digit","1","1","min"],["Single even digit","2","2"],["Trailing zero","10","1"],["Equal adjacent digits","11","1"],["Zero inside","101","1"],["Ends with zero","120","2"],["Strictly increasing","1234","4"],["Strictly decreasing","4321","4"],["Only odd digits","1357","7"],["Only even digits","8642","8"],["Repeated extremes","9090","9"],["Even-length palindrome","1001","1"],["All digits equal","99999","9"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   7   

`,"7","layout"],["The same numbers, written in unusual ways","+7","7","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV03MjAwLjAsNTIwMC4wLDQyMDAuMFs6InlwIixdNDQsMjQsMDRbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpKW4odHNlZ3JhbCh0bmlycG5cblxuXHRpZ2lkIHRzYWwgZWh0IHNpIDAxICUgbiAjICAgICkwMSAlIG4gLCkwMSAvLyBuKHRzZWdyYWwoeGFtIG5ydXRlciAgICBuXG4gbnJ1dGVyICAgICAgICBuXDowMSA8IG4gZmkgICAgblw6KW4odHNlZ3JhbCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6ODEqKjAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVodG8gZWh0IG5laHQgLHRpZ2lkIHRzYUwiOiJ0IntbOiJ0c2lsIns="},761:{x:"Find the largest digit of n.",in:"One integer n.",out:"Print one integer.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","1","1","min"],["The maximum occurs more than once","2881","8"],["Maximum at end","1209","9"],["Single even digit","2","2"],["Trailing zero","10","1"],["Equal adjacent digits","11","1"],["Zero inside","101","1"],["Ends with zero","120","2"],["Strictly increasing","1234","4"],["Strictly decreasing","4321","4"],["Only odd digits","1357","7"],["Only even digits","8642","8"],["Repeated extremes","9090","9"],["Even-length palindrome","1001","1"],["All digits equal","99999","9"],["Maximum value","1000000000000000000","1","max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","two",0,"bad"],["Almost a number","1O",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV03MjAwLjAsNDIwMC4wLDQyMDAuMFs6InlwIixdNDQsMjQsMDRbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpKW4odHNlZ3JhbCh0bmlycG5cblxuXHRpZ2lkIHRzYWwgZWh0IHNpIDAxICUgbiAjICAgICkwMSAlIG4gLCkwMSAvLyBuKHRzZWdyYWwoeGFtIG5ydXRlciAgICBuXG4gbnJ1dGVyICAgICAgICBuXDowMSA8IG4gZmkgICAgblw6KW4odHNlZ3JhbCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6ODEqKjAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVodG8gZWh0IG5laHQgLHRpZ2lkIHRzYUwiOiJ0IntbOiJ0c2lsIns="},762:{x:"Are all digits odd?",in:"One integer n.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["The input contains one digit","7","1"],["Includes zero","107","0"],["All odd","1379","1"],["Smallest positive digit","1","1","min"],["Single even digit","2","0"],["Trailing zero","10","0"],["Equal adjacent digits","11","1"],["Zero inside","101","0"],["Ends with zero","120","0"],["Strictly increasing","1234","0"],["Strictly decreasing","4321","0"],["Only odd digits","1357","1"],["Only even digits","8642","0"],["Repeated extremes","9090","0"],["Even-length palindrome","1001","0"],["All digits equal","99999","1"],["Maximum value","1000000000000000000","0","max"],["Spaces around the number and blank lines after it",`   7   

`,"1","layout"],["The same numbers, written in unusual ways","+7","1","odd"],["Text where a number should be","hello",0,"bad"],["Almost a number","--4",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV05MDAwLjAsOTAwMC4wLDkwMDAuMFs6InlwIixdOCw4LDhbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpMCBlc2xlICluKGRkb19sbGEgZmkgMSh0bmlycG5cblxuXHRpZ2lkIG5ldmUgdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSAjICAgICkwMSAvLyBuKGRkb19sbGEgZG5hIDAgPSEgMiAlIG4gbnJ1dGVyICAgIG5cMCA9ISAyICUgbiBucnV0ZXIgICAgICAgIG5cOjAxIDwgbiBmaSAgICBuXDopbihkZG9fbGxhIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDo4MSoqMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgbmVodCAsdGlnaWQgdHNhTCI6InQie1s6InRzaWwiew=="},763:{x:"Are all digits odd?",in:"One integer n.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["Even digit","2","0"],["All odd","13579","1"],["Mixed","123","0"],["Smallest positive digit","1","1","min"],["Trailing zero","10","0"],["Equal adjacent digits","11","1"],["Zero inside","101","0"],["Ends with zero","120","0"],["Strictly increasing","1234","0"],["Strictly decreasing","4321","0"],["Only odd digits","1357","1"],["Only even digits","8642","0"],["Repeated extremes","9090","0"],["Even-length palindrome","1001","0"],["All digits equal","99999","1"],["Maximum value","1000000000000000000","0","max"],["Spaces around the number and blank lines after it",`   2   

`,"0","layout"],["The same numbers, written in unusual ways","+2","0","odd"],["Text where a number should be","?",0,"bad"],["Almost a number","5a",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV05MDAwLjAsOTAwMC4wLDEwMC4wWzoieXAiLF04LDgsOFs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgZCBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnRpZ2lkIGhjYWUgcm9mIGxsYWMgZW5PIC45MSB0c29tIHRhICxzdGlnaWQgZm8gcmVibXVuIGVodCBzaSBkIjoieWh3IiwiKWQoTyI6ImVjYXBzIiwiKWQoTyI6ImVtaXQiLCJuXCkwIGVzbGUgKW4oZGRvX2xsYSBmaSAxKHRuaXJwblxuXG5cdGlnaWQgbmV2ZSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hICMgICAgKTAxIC8vIG4oZGRvX2xsYSBkbmEgMCA9ISAyICUgbiBucnV0ZXIgICAgblwwID0hIDIgJSBuIG5ydXRlciAgICAgICAgblw6MDEgPCBuIGZpICAgIG5cOiluKGRkb19sbGEgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjgxKiowMSA9PCBuID08IDEgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlaHRvIGVodCBuZWh0ICx0aWdpZCB0c2FMIjoidCJ7WzoidHNpbCJ7"},764:{x:"Are all digits odd?",in:"One integer n.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 10¹⁸.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 10**18:
    raise ValueError("n is out of range")
`,t:[["Single digit","9","1"],["Zero in middle","101","0"],["Repeated odd","333","1"],["Smallest positive digit","1","1","min"],["Single even digit","2","0"],["Trailing zero","10","0"],["Equal adjacent digits","11","1"],["Ends with zero","120","0"],["Strictly increasing","1234","0"],["Strictly decreasing","4321","0"],["Only odd digits","1357","1"],["Only even digits","8642","0"],["Repeated extremes","9090","0"],["Even-length palindrome","1001","0"],["All digits equal","99999","1"],["Maximum value","1000000000000000000","0","max"],["Spaces around the number and blank lines after it",`   9   

`,"1","layout"],["The same numbers, written in unusual ways","+9","1","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","1000000000000000001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"1000000000000000000"},s:"fV0iMDAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAwMSIsIjAwMDAwMDAwMDAwMDAwMDAxIls6InBuaSIsXTAwMDAwMDAwMDAwMDAwMDAwMDEsMDAwMDAwMDAwMDAwMDAwMDAxLDAwMDAwMDAwMDAwMDAwMDAxWzoibiIsMDoiZmVyIixdfV05MDAwLjAsOTAwMC4wLDUxMDAuMFs6InlwIixdOCw4LDhbOiJzcGV0cyIsIi5lbWl0IGVtYXMgZWh0IHRhIGQgb3QgcHUgOmtjYXRzIGxsYWMgZWh0IG5vIGVjYXBzIHB1IGVrYXQgcmV3c25hIG5hIHJvZiB0aWF3IHRhaHQgc2xsYWMgZWhUIC50aWdpZCBoY2FlIHJvZiBsbGFjIGVuTyAuOTEgdHNvbSB0YSAsc3RpZ2lkIGZvIHJlYm11biBlaHQgc2kgZCI6InlodyIsIilkKE8iOiJlY2FwcyIsIilkKE8iOiJlbWl0IiwiblwpMCBlc2xlICluKGRkb19sbGEgZmkgMSh0bmlycG5cblxuXHRpZ2lkIG5ldmUgdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSAjICAgICkwMSAvLyBuKGRkb19sbGEgZG5hIDAgPSEgMiAlIG4gbnJ1dGVyICAgIG5cMCA9ISAyICUgbiBucnV0ZXIgICAgICAgIG5cOjAxIDwgbiBmaSAgICBuXDopbihkZG9fbGxhIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDo4MSoqMDEgPTwgbiA9PCAxIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWh0byBlaHQgbmVodCAsdGlnaWQgdHNhTCI6InQie1s6InRzaWwiew=="},765:{x:"Use recursion to sum an integer array.",in:"One integer array A.",out:"Print the value.",lim:"1 ≤ n ≤ 400, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 400 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Zero",`1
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
5 0 -2 5 abc`,0,"bad"],["Almost a number",`5
5 0 12x 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`401
⟦i,401,0,9,678⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,678⟧`,n:400},s:"fV0wMDQsMDAyLDAwMVs6Im4iLDA6ImZlciIsXX1dNzc1MC4wLDUyMC4wLDgzMTAuMFs6InlwIixdMDEwMiwwMTAxLDAxNVs6InNwZXRzIiwiLmVtaXQgZW1hcyBlaHQgdGEgbiBvdCBwdSA6a2NhdHMgbGxhYyBlaHQgbm8gZWNhcHMgcHUgZWthdCByZXdzbmEgbmEgcm9mIHRpYXcgdGFodCBzbGxhYyBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgbGxhYyBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSkwKGxhdG90KHRuaXJwblxuXG5cKTEgKyBpKGxhdG90ICsgXWlbYSBucnV0ZXIgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBpIGZpICAgIG5cbm8gaSB4ZWRuaSBtb3JmIHNlaXJ0bmUgZWh0IHRhIGtvb2wgIyAgICAgICAgICAgICAgICA6KWkobGF0b3QgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSAwMDQgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzZXIgZWh0IG5laHQgLHlydG5lIHRzcmlGIjoidCJ7WzoidHNpbCJ7"},766:{x:"Compute the sum of an integer matrix recursively.",in:"One integer matrix A.",out:"Print one integer.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One cell",`1 1
0`,"0","zero"],["Single row",`1 3
3 1 -2`,"2"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,"4"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["A single column is present",`3 1
1
2
3`,"6"],["One descending row",`1 4
4 3 2 1`,"10"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2 2
6 28
496 0`,"530"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"41"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"45"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-31","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"60000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-60000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"10","one"],["A single column",`4 1
2
-7
1
-8`,"-12","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"4","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"3","zero"],["Everything on one line","2 3 2 -3 2 0 4 -1","4","layout"],["One value on each line",`2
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
0 4 x`,0,"bad"],["Almost a number",`2 3
2 -3 3.5
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,679,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,679⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,679,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMuMSwyOTIuMCw3NjcwLjBbOiJ5cCIsXTIxNTA1LDI2NzIxLDI2MjNbOiJzcGV0cyIsIi5zd29sbGEgbm9odHlQIG5haHQgZXJvbSAsZW1pdCBlbWFzIGVodCB0YSAwMDAsMDEgZGVlbiBkbHVvdyBzbGxhYyBmbyBuaWFoYyBlbm8gbmkgc2xsZWMgZWh0IGxsYSBoZ3Vvcmh0IGduaW9HIC5lbWl0IGVtYXMgZWh0IHRhIG4gKyBtIG90IHB1IDprY2F0cyBsbGFjIGVodCBubyBlY2FwcyBwdSBla2F0IHJld3NuYSBuYSByb2YgdGlhdyB0YWh0IHNsbGFjIGVoVCAud29yIGhjYWUgcm9mIGVubyBkbmEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHJvZiBsbGFjIGVuTyI6InlodyIsIiluICsgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKTAobGF0b3QodG5pcnBuXG5cblwpMSArIGkobGF0b3QgKyApMCAsXWlbYShtdXNfd29yIG5ydXRlciAgICBuXDAgbnJ1dGVyICAgICAgICBuXDptID09IGkgZmkgICAgblxubyBpIHhlZG5pIG1vcmYgc3dvciBlaHQgIyAgICAgICAgICAgICAgICA6KWkobGF0b3QgZmVkblxuXG5cKTEgKyBqICx3b3IobXVzX3dvciArIF1qW3dvciBucnV0ZXIgICAgblwwIG5ydXRlciAgICAgICAgblw6biA9PSBqIGZpICAgIG5cbm8gaiB4ZWRuaSBtb3JmIHdvciBhIGZvIHNlaXJ0bmUgZWh0ICMgICAgICAgICA6KWogLHdvcihtdXNfd29yIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgbmkgc2VpcnRuZSBkbmEgLHN3b1IiOiJ0IntbOiJ0c2lsIns="}};
