EX_BODY[9]={593:{x:"Define a record for a calendar date.",in:"A date in day, month, year order.",out:"Print the fields in input order.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["The earliest valid date","1 1 1","1 1 1","min"],["February 29 is a valid date in this year","29 2 2000","29 2 2000"],["Last representable date","31 12 9999","31 12 9999","max"],["Second date","2 1 1","2 1 1"],["A century year that is not divisible by 400","28 2 1900","28 2 1900"],["March after 28 days","1 3 1900","1 3 1900"],["March after 29 days","1 3 2000","1 3 2000"],["End of April","30 4 2024","30 4 2024"],["Start of May","1 5 2024","1 5 2024"],["Year end","31 12 2023","31 12 2023"],["New year","1 1 2024","1 1 2024"],["Before leap day","28 2 2024","28 2 2024"],["Penultimate date","30 12 9999","30 12 9999"],["A leap day","29 2 2024","29 2 2024","other"],["After a leap day that is left out","1 3 2100","1 3 2100","other"],["One value on each line",`1
1
1`,"1 1 1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"1 1 1","layout"],["Text where a number should be","1 1 ?",0,"bad"],["Almost a number","1 5a 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODEuMFs6InlwIixdMDkyWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkuZXRhZCAsbS5ldGFkICxkLmV0YWQodG5pcnBuXCl5ICxtICxkKGV0YUQgPSBldGFkblxuXG5cdG5pIDp5ICAgIG5cdG5pIDptICAgIG5cdG5pIDpkICAgIG5cOmV0YUQgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKV0zOlthdGFkICx0bmkocGFtID0geSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV02NDAwLjBbOiJ5cCIsXTAxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkuZXRhZCAsbS5ldGFkICxkLmV0YWQodG5pcnBuXCl5ICxtICxkKGV0YUQgPSBldGFkblxuXG5ceSA9IHkuZmxlcyAgICAgICAgblxtID0gbS5mbGVzICAgICAgICBuXGQgPSBkLmZsZXMgICAgICAgIG5cOil5ICxtICxkICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpldGFEIHNzYWxjblxuXG5cKV0zOlthdGFkICx0bmkocGFtID0geSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},594:{x:"Read a calendar date into a record.",in:"A date in day, month, year order.",out:"Print the fields in input order.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["The earliest valid date","1 1 1","1 1 1"],["February 29 is a valid date in this year","29 2 2000","29 2 2000"],["Last representable date","31 12 9999","31 12 9999"],["Second date","2 1 1","2 1 1"],["A century year that is not divisible by 400","28 2 1900","28 2 1900"],["March after 28 days","1 3 1900","1 3 1900"],["March after 29 days","1 3 2000","1 3 2000"],["End of April","30 4 2024","30 4 2024"],["Start of May","1 5 2024","1 5 2024"],["Year end","31 12 2023","31 12 2023"],["New year","1 1 2024","1 1 2024"],["Before leap day","28 2 2024","28 2 2024"],["Penultimate date","30 12 9999","30 12 9999"],["One value on each line",`1
1
1`,"1 1 1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"1 1 1","layout"],["Text where a number should be","1 1 five",0,"bad"],["Almost a number","1 2.0 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzUwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LmV0YWQgLG0uZXRhZCAsZC5ldGFkKHRuaXJwblwpYXRhZChkYWVyLmV0YUQgPSBldGFkblxuXG5cKSldMzpbc2Ryb3cgLHRuaShwYW0qKHNsYyBucnV0ZXIgICAgICAgIG5cdHVwbmkgZWh0IGZvIHNkcm93IGVodCBtb3JmIHRjZWpibyBlaHQgZWthbSAjICAgIDopc2Ryb3cgLHNsYyhkYWVyIGZlZCAgICBuXGRvaHRlbXNzYWxjQCAgICBuXG5ceSA9IHkuZmxlcyAgICAgICAgblxtID0gbS5mbGVzICAgICAgICBuXGQgPSBkLmZsZXMgICAgICAgIG5cOil5ICxtICxkICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpldGFEIHNzYWxjblxuXG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBzZGFlciB0YWh0IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},595:{x:"Write the date with leading zeros.",in:"A date in day, month, year order.",out:"Print DD/MM/YYYY.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["The earliest valid date","1 1 1","01/01/0001","min"],["February 29 is a valid date in this year","29 2 2000","29/02/2000"],["Last representable date","31 12 9999","31/12/9999","max"],["Second date","2 1 1","02/01/0001"],["A century year that is not divisible by 400","28 2 1900","28/02/1900"],["March after 28 days","1 3 1900","01/03/1900"],["March after 29 days","1 3 2000","01/03/2000"],["End of April","30 4 2024","30/04/2024"],["Start of May","1 5 2024","01/05/2024"],["Year end","31 12 2023","31/12/2023"],["New year","1 1 2024","01/01/2024"],["Before leap day","28 2 2024","28/02/2024"],["Penultimate date","30 12 9999","30/12/9999"],["A leap day","29 2 2024","29/02/2024","other"],["After a leap day that is left out","1 3 2100","01/03/2100","other"],["One value on each line",`1
1
1`,"01/01/0001","layout"],["Extra spaces and blank lines",`
1   1   1
`,"01/01/0001","layout"],["Text where a number should be","1 1 abc",0,"bad"],["Almost a number","1 12x 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuc2kgZXRhZCBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cdG5vcmYgbmkgc29yZXogaHRpdyAsc3RpZ2lkIG93dCB0c2FlbCB0YSA6ZDIwICMgICAgKSJcfWQ0MDp5ey99ZDIwOm17L31kMjA6ZHsiXGYodG5pcnBuXG5cKV0zOlthdGFkICx0bmkocGFtID0geSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNvcmV6IGh0aXcgbGxpRiI6InQie1s6InRzaWwiew=="},596:{x:"Is this a Gregorian leap year?",in:"Integer year y.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ y ≤ 9999.",rd:`import sys

data = sys.stdin.read().split()
y = int(data[0])
`,t:[["Ordinary","2023","0"],["A century year that is not divisible by 400","1900","0"],["The century year is divisible by 400","2000","1"],["First year","1","0","min"],["First leap year","4","1"],["First century","100","0"],["Fourth century","400","1"],["The century year is divisible by 400","1600","1"],["Century exception","1700","0"],["Century exception","1800","0"],["Next century","2100","0"],["The century year is divisible by 400","2400","1"],["Last year","9999","0","max"],["Spaces around the number and blank lines after it",`   1   

`,"0","layout"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODAwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuc2kgZXRhZCBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTAgZXNsZSApeShwYWVsIGZpIDEodG5pcnBuXG5cblwwID09IDAwNCAlIHkgcm8gMCA9ISAwMDEgJSB5IGRuYSAwID09IDQgJSB5IG5ydXRlciAgICBuXGh0MDA0IHlyZXZlIHRwZWN4ZSAsaHQwMDEgeXJldmUgdG9uIHR1YiAscmFleSBodDQgeXJldmUgIyAgICAgICAgICAgICAgICAgOil5KHBhZWwgZmVkblxuXG5cKV0wW2F0YWQodG5pID0geW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlbHVyIGVlcmh0IGVodCB0c2VUIjoidCJ7WzoidHNpbCJ7"},597:{x:"Find the day number within the year, counting January 1 as day 1.",in:"A date in day, month, year order.",out:"Print one integer.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["New Year","1 1 1","1","min"],["February 29 is a valid date in this year","29 2 2000","60"],["Leap year end","31 12 2024","366"],["Second date","2 1 1","2"],["A century year that is not divisible by 400","28 2 1900","59"],["March after 28 days","1 3 1900","60"],["March after 29 days","1 3 2000","61"],["End of April","30 4 2024","121"],["Start of May","1 5 2024","122"],["Year end","31 12 2023","365"],["New year","1 1 2024","1"],["Before leap day","28 2 2024","59"],["Penultimate date","30 12 9999","364"],["Final date","31 12 9999","365","max"],["A leap day","29 2 2024","60","other"],["After a leap day that is left out","1 3 2100","60","other"],["One value on each line",`1
1
1`,"1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"1","layout"],["Text where a number should be","1 1 two",0,"bad"],["Almost a number","1 1O 1",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF0yMjlbOiJzcGV0cyIsIi5tZWh0IG5lZXd0ZWIgc3lhZCBlaHQgc2V2aWcgc2V0YWQgb3d0IGduaXRjYXJ0YnVTIC45OTk5IG90IDEgc3JhZXkgZWh0IHJvZiAscmFkbmVsYWMgZW1hcyBlaHQgc3dvbmsgZWx1ZG9tIGVtaXRldGFkIHMnbm9odHlQIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkxICsgc3lhZC4pKTEgLDEgLHkoZXRhZCAtIClkICxtICx5KGV0YWQoKHRuaXJwblxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZXRhZCB0cm9wbWkgZW1pdGV0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJ5cmF1bmFKIDEgdGNhcnRidVMiOiJ0InssfV01MTAwLjBbOiJ5cCIsXTkxWzoic3BldHMiLCIuc2h0Z25lbCBodG5vbSAxMSB0c29tIHRhIHNkZGEgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWQgKyApXTEgLSBtOlspeShzeWFkKG11cyh0bmlycG5cblxuXF0xMyAsMDMgLDEzICwwMyAsMTMgLDEzICwwMyAsMTMgLDAzICwxMyAsKXkocGFlbCArIDgyICwxM1sgbnJ1dGVyICAgIG5cMSBzYSBzdG51b2MgZXVyVCA7c2h0bm9tIDIxIGVodCBmbyBzaHRnbmVsIGVodCAjICAgICAgICAgICAgICAgICA6KXkoc3lhZCBmZWRuXG5cblwwID09IDAwNCAlIHkgcm8gMCA9ISAwMDEgJSB5IGRuYSAwID09IDQgJSB5IG5ydXRlciAgICBuXGh0MDA0IHlyZXZlIHRwZWN4ZSAsaHQwMDEgeXJldmUgdG9uIHR1YiAscmFleSBodDQgeXJldmUgIyAgICAgICAgICAgICAgICAgOil5KHBhZWwgZmVkblxuXG5cKV0zOlthdGFkICx0bmkocGFtID0geSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVyb2ZlYiBzaHRub20gZWh0IHB1IGRkQSI6InQie1s6InRzaWwiew=="},598:{x:"Find the day number counting 1 January, year 1 as day 1.",in:"A date in day, month, year order.",out:"Print one integer.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["The earliest valid date","1 1 1","1","min"],["February 29 is a valid date in this year","29 2 2000","730179"],["Last representable date","31 12 9999","3652059","max"],["Second date","2 1 1","2"],["A century year that is not divisible by 400","28 2 1900","693654"],["March after 28 days","1 3 1900","693655"],["March after 29 days","1 3 2000","730180"],["End of April","30 4 2024","739006"],["Start of May","1 5 2024","739007"],["Year end","31 12 2023","738885"],["New year","1 1 2024","738886"],["Before leap day","28 2 2024","738944"],["Penultimate date","30 12 9999","3652058"],["A leap day","29 2 2024","738945","other"],["After a leap day that is left out","1 3 2100","766704","other"],["One value on each line",`1
1
1`,"1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"1","layout"],["Text where a number should be","1 1 hello",0,"bad"],["Almost a number","1 --4 1",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dMjEwMC4wWzoieXAiLF03NDhbOiJzcGV0cyIsIi5yZWJtdW4geWFkIHNpaHQgeWx0Y2F4ZSBzaSApKGxhbmlkcm9vdCAuOTk5OSBvdCAxIHNyYWV5IGVodCByb2YgLHJhZG5lbGFjIGVtYXMgZWh0IHN3b25rIGVsdWRvbSBlbWl0ZXRhZCBzJ25vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKShsYW5pZHJvb3QuKWQgLG0gLHkoZXRhZCh0bmlycG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB5ICxtICxkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGV0YWQgdHJvcG1pIGVtaXRldGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2QgZW1pdGV0YWQgdGVMIjoidCJ7LH1dNzEwMC4wWzoieXAiLF0yMls6InNwZXRzIiwiLnNyYWV5IGVodCByZXZvIHBvb2wgb24gc2RlZW4gdGkgb3MgLHNodGduZWwgaHRub20gMTEgdHNvbSB0YSBzZGRhIGRuYSBzbm9pc2l2aWQgZWVyaHQgaHRpdyBlcm9mZWIgc3JhZXkgcGFlbCBlaHQgc3RudW9jIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpeSAsbSAsZChyZWJtdW4odG5pcnBuXG5cblxkICsgKV0xIC0gbTpbKXkoc3lhZChtdXMgKyAwMDQgLy8gcCArIDAwMSAvLyBwIC0gNCAvLyBwICsgcCAqIDU2MyBucnV0ZXIgICAgblxubyBvcyBkbmEgLHlhZCBlcm9tIGVubyBzYWggbWVodCBmbyBodDQgeXJldmUgO2Vyb2ZlYiBzcmFleSBlbG9odyBlaHQgIyAgICAgICAgICAgICAgICAxIC0geSA9IHAgICAgblwxIHJhZXkgZm8geXJhdW5hSiAxIG1vcmYgc3lhZCBlaHQgdG51b2MgIyAgICAgICAgIDopeSAsbSAsZChyZWJtdW4gZmVkblxuXG5cXTEzICwwMyAsMTMgLDAzICwxMyAsMTMgLDAzICwxMyAsMDMgLDEzICwpeShwYWVsICsgODIgLDEzWyBucnV0ZXIgICAgblwxIHNhIHN0bnVvYyBldXJUIDtzaHRub20gMjEgZWh0IGZvIHNodGduZWwgZWh0ICMgICAgICAgICAgICAgICAgIDopeShzeWFkIGZlZG5cblxuXDAgPT0gMDA0ICUgeSBybyAwID0hIDAwMSAlIHkgZG5hIDAgPT0gNCAlIHkgbnJ1dGVyICAgIG5caHQwMDQgeXJldmUgdHBlY3hlICxodDAwMSB5cmV2ZSB0b24gdHViICxyYWV5IGh0NCB5cmV2ZSAjICAgICAgICAgICAgICAgICA6KXkocGFlbCBmZWRuXG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB5ICxtICxkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJvZmViIHN5YWQgZG5hIHNodG5vbSAsc3JhZXkgZWh0IHRudW9DIjoidCJ7WzoidHNpbCJ7"},599:{x:"Find day k of year y, counting from 1.",in:"Integers y, k.",out:"Print day, month and year.",lim:"Valid Gregorian dates, years 1 through 9999. 1 ≤ k ≤ 365 or 1 ≤ k ≤ 366 in a leap year.",rd:`import sys

data = sys.stdin.read().split()
y, k = map(int, data[:2])
`,t:[["The first day is January 1","2023 1","1 1 2023"],["Day 60 is February 29 in a leap year","2024 60","29 2 2024"],["The final day of a leap year","2000 366","31 12 2000"],["First day","1 1","1 1 1","min"],["First year end","1 365","31 12 1"],["First leap year end","4 366","31 12 4"],["Ordinary century","1900 60","1 3 1900"],["The century year is divisible by 400","2000 60","29 2 2000"],["Before leap day","2024 59","28 2 2024"],["After leap day","2024 61","1 3 2024"],["Ordinary year end","2023 365","31 12 2023"],["Leap year end","2024 366","31 12 2024"],["Final date","9999 365","31 12 9999","max"],["After a leap day that is left out","2100 60","1 3 2100","other"],["One value on each line",`1
1`,"1 1 1","layout"],["Extra spaces and blank lines",`
1   1
`,"1 1 1","layout"],["Text where a number should be","1 ?",0,"bad"],["Almost a number","1 5a",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNzIwMC4wWzoieXAiLF02NVs6InNwZXRzIiwiLnNodG5vbSAxMSB0c29tIHRhIGZmbyBzZWthdCB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeSAsbSAsayh0bmlycG5cMSA9KyBtICAgIG5caHRub20gc2lodCByZXRmYSBzaSB5YWQgZWh0ICMgICAgICAgICAgICAgIGh0Z25lbCA9LSBrICAgIG5ca2FlcmIgICAgICAgIG5cOmh0Z25lbCA9PCBrIGZpICAgIG5cOil5KHN5YWQgbmkgaHRnbmVsIHJvZm5cMSA9IG1uXG5cblxdMTMgLDAzICwxMyAsMDMgLDEzICwxMyAsMDMgLDEzICwwMyAsMTMgLCl5KHBhZWwgKyA4MiAsMTNbIG5ydXRlciAgICBuXDEgc2Egc3RudW9jIGV1clQgO3NodG5vbSAyMSBlaHQgZm8gc2h0Z25lbCBlaHQgIyAgICAgICAgICAgICAgICAgOil5KHN5YWQgZmVkblxuXG5cMCA9PSAwMDQgJSB5IHJvIDAgPSEgMDAxICUgeSBkbmEgMCA9PSA0ICUgeSBucnV0ZXIgICAgblxodDAwNCB5cmV2ZSB0cGVjeGUgLGh0MDAxIHlyZXZlIHRvbiB0dWIgLHJhZXkgaHQ0IHlyZXZlICMgICAgICAgICAgICAgICAgIDopeShwYWVsIGZlZG5cblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IGsgLHluXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzaHRub20gZWxvaHcgZmZvIGVrYVQiOiJ0IntbOiJ0c2lsIns="},600:{x:"Find the date with absolute day number n. Day 1 is 1 January, year 1.",in:"One integer n.",out:"Print day, month and year.",lim:"1 ≤ n ≤ 3652059.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
`,t:[["First date allowed","1","1 1 1","min"],["The first day of the second year","366","1 1 2"],["Last date allowed","3652059","31 12 9999","max"],["Next day","2","2 1 1"],["End of January","31","31 1 1"],["February start","32","1 2 1"],["February end","59","28 2 1"],["March start","60","1 3 1"],["Year end","365","31 12 1"],["End of fourth year","1461","31 12 4"],["Fifth year","1462","1 1 5"],["A leap day","738945","29 2 2024","other"],["After a leap day that is left out","766702","27 2 2100","other"],["Spaces around the number and blank lines after it",`   1   

`,"1 1 1","layout"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"]],big:{plain:1,i:"3603600"},s:"fV0iMDA2MzA2MyIsIjYxODQ2MyIsIjEyNTYzIls6InBuaSIsXTk1MDI1NjMsNjAyNTYzLDEyNTYzWzoibiIsMToiZmVyIixdfV0zMjAwLjAsMzEwMC4wLDMxMDAuMFs6InlwIixdMzY4LDM2OCwxNjhbOiJzcGV0cyIsIi5zcmFleSBlaHQgcmV2byBwb29sIG9uIHNkZWVuIHRpIG9zICxzcmFleSAxIGRuYSA0ICwwMDEgLDAwNCBmbyBza2NvbGIgZmZvIHNla2F0IHRzcmlmIHRJIC45OTk5IG90IDEgc3JhZXkgZWh0IHJvZiAscmFkbmVsYWMgZW1hcyBlaHQgc3dvbmsgZWx1ZG9tIGVtaXRldGFkIHMnbm9odHlQIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyYWV5LnggLGh0bm9tLnggLHlhZC54KHRuaXJwblwpbihsYW5pZHJvbW9yZi5ldGFkID0geG5cblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGV0YWQgdHJvcG1pIGVtaXRldGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2QgZW1pdGV0YWQgdGVMIjoidCJ7LH1dNDguMSwzNzEuMCw2MjIwLjBbOiJ5cCIsXTc5NDkzLDE2MDQsNzc0Wzoic3BldHMiLCIuZXJvbSAxMSB0c29tIHRhIGVrYXQgc2h0bm9tIGVodCA7ODk5LDkgdHNvbSB0YSAsaGNhZSByb2YgcGV0cyBlbm8gc2VrYXQgc3JhZXkgZWh0IGhndW9yaHQgZ25pb0cgLnJhZXkgZWh0IHNpIHkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpeShPIjoiZW1pdCIsIm5cKSluKGZvX2V0YWQqKHRuaXJwblxuXG5ceSAsbSAsbiBucnV0ZXIgICAgblwxID0rIG0gICAgICAgIG5cXTEgLSBtWyl5KHN5YWQgPS0gbiAgICAgICAgblw6XTEgLSBtWyl5KHN5YWQgPiBuIGVsaWh3ICAgIG5cMSA9IG0gICAgblwxID0rIHkgICAgICAgIG5cKXkocGFlbCArIDU2MyA9LSBuICAgICAgICBuXDopeShwYWVsICsgNTYzID4gbiBlbGlodyAgICBuXDEgPSB5ICAgIG5cZXRhZCA+LSByZWJtdW4geWFkIDpkbnVvciB5YXcgcmVodG8gZWh0ICMgICAgICAgICAgICAgIDopbihmb19ldGFkIGZlZG5cblxuXF0xMyAsMDMgLDEzICwwMyAsMTMgLDEzICwwMyAsMTMgLDAzICwxMyAsKXkocGFlbCArIDgyICwxM1sgbnJ1dGVyICAgIG5cMSBzYSBzdG51b2MgZXVyVCA7c2h0bm9tIDIxIGVodCBmbyBzaHRnbmVsIGVodCAjICAgICAgICAgICAgICAgICA6KXkoc3lhZCBmZWRuXG5cblwwID09IDAwNCAlIHkgcm8gMCA9ISAwMDEgJSB5IGRuYSAwID09IDQgJSB5IG5ydXRlciAgICBuXGh0MDA0IHlyZXZlIHRwZWN4ZSAsaHQwMDEgeXJldmUgdG9uIHR1YiAscmFleSBodDQgeXJldmUgIyAgICAgICAgICAgICAgICAgOil5KHBhZWwgZmVkblxuXG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNodG5vbSBlbG9odyBuZWh0ICxzcmFleSBlbG9odyBmZm8gZWthVCI6InQie1s6InRzaWwiew=="},601:{x:"Find the next calendar date.",in:"A date in day, month, year order.",out:"Print day, month and year.",lim:"Valid Gregorian dates, years 1 through 9999. The result must also be valid.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["February 29 is a valid date in this year","28 2 2024","29 2 2024"],["Century","28 2 1900","1 3 1900"],["The result crosses a year boundary","31 12 2025","1 1 2026"],["The earliest valid date","1 1 1","2 1 1","min"],["Second date","2 1 1","3 1 1"],["March after 28 days","1 3 1900","2 3 1900"],["The century year is divisible by 400","29 2 2000","1 3 2000"],["March after 29 days","1 3 2000","2 3 2000"],["End of April","30 4 2024","1 5 2024"],["Start of May","1 5 2024","2 5 2024"],["Year end","31 12 2023","1 1 2024"],["New year","1 1 2024","2 1 2024"],["Penultimate date","30 12 9999","31 12 9999"],["The last month change","30 11 9999","1 12 9999","max"],["Before a leap day that is left out","28 2 2100","1 3 2100","other"],["One value on each line",`1
1
1`,"2 1 1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"2 1 1","layout"],["Text where a number should be","1 1 abc",0,"bad"],["Almost a number","1 12x 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTMwMC4wWzoieXAiLF0xNDlbOiJzcGV0cyIsIiAuOTk5OSBvdCAxIHNyYWV5IGVodCByb2YgLHJhZG5lbGFjIGVtYXMgZWh0IHN3b25rIGVsdWRvbSBlbWl0ZXRhZCBzJ25vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcmFleS54ICxodG5vbS54ICx5YWQueCh0bmlycG5cKTE9c3lhZChhdGxlZGVtaXQgKyApZCAsbSAseShldGFkID0geG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB5ICxtICxkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGF0bGVkZW1pdCAsZXRhZCB0cm9wbWkgZW1pdGV0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJ5YWQgZW5vIGRkQSI6InQieyx9XTYxMDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5zaSBldGFkIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeSAsbSAsZCh0bmlycG5cMSArIHkgLDEgPSB5ICxtICAgICAgICBuXHJhZXkgZWh0IGZvIGRuZSBlaHQgdHNhcCAjICAgICAgICAgICAgICAgOjIxID4gbSBmaSAgICBuXDEgKyBtICwxID0gbSAsZCAgICBuXGh0bm9tIGVodCBmbyBkbmUgZWh0IHRzYXAgIyAgICAgICA6XTEgLSBtWyl5KHN5YWQgPiBkIGZpblwxID0rIGRuXG5cblxdMTMgLDAzICwxMyAsMDMgLDEzICwxMyAsMDMgLDEzICwwMyAsMTMgLCl5KHBhZWwgKyA4MiAsMTNbIG5ydXRlciAgICBuXDEgc2Egc3RudW9jIGV1clQgO3NodG5vbSAyMSBlaHQgZm8gc2h0Z25lbCBlaHQgIyAgICAgICAgICAgICAgICAgOil5KHN5YWQgZmVkblxuXG5cMCA9PSAwMDQgJSB5IHJvIDAgPSEgMDAxICUgeSBkbmEgMCA9PSA0ICUgeSBucnV0ZXIgICAgblxodDAwNCB5cmV2ZSB0cGVjeGUgLGh0MDAxIHlyZXZlIHRvbiB0dWIgLHJhZXkgaHQ0IHlyZXZlICMgICAgICAgICAgICAgICAgIDopeShwYWVsIGZlZG5cblxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWV5IHJvIGh0bm9tIHR4ZW4gZWh0IG90bmkgeXJyYUMiOiJ0IntbOiJ0c2lsIns="},602:{x:"Find the previous calendar date.",in:"A date in day, month, year order.",out:"Print day, month and year.",lim:"Valid Gregorian dates, years 1 through 9999. The result must also be valid.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["Leap year","1 3 2024","29 2 2024"],["Ordinary year","1 3 2023","28 2 2023"],["The result crosses a year boundary","1 1 2026","31 12 2025"],["Second date","2 1 1","1 1 1","min"],["A century year that is not divisible by 400","28 2 1900","27 2 1900"],["March after 28 days","1 3 1900","28 2 1900"],["The century year is divisible by 400","29 2 2000","28 2 2000"],["March after 29 days","1 3 2000","29 2 2000"],["End of April","30 4 2024","29 4 2024"],["Start of May","1 5 2024","30 4 2024"],["Year end","31 12 2023","30 12 2023"],["New year","1 1 2024","31 12 2023"],["Before leap day","28 2 2024","27 2 2024"],["Penultimate date","30 12 9999","29 12 9999"],["Final date","31 12 9999","30 12 9999","max"],["After a leap day that is left out","1 3 2100","28 2 2100","other"],["One value on each line",`2
1
1`,"1 1 1","layout"],["Extra spaces and blank lines",`
2   1   1
`,"1 1 1","layout"],["Text where a number should be","2 1 x",0,"bad"],["Almost a number","2 3.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTIwMC4wWzoieXAiLF01ODlbOiJzcGV0cyIsIiAuOTk5OSBvdCAxIHNyYWV5IGVodCByb2YgLHJhZG5lbGFjIGVtYXMgZWh0IHN3b25rIGVsdWRvbSBlbWl0ZXRhZCBzJ25vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcmFleS54ICxodG5vbS54ICx5YWQueCh0bmlycG5cKTE9c3lhZChhdGxlZGVtaXQgLSApZCAsbSAseShldGFkID0geG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB5ICxtICxkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGF0bGVkZW1pdCAsZXRhZCB0cm9wbWkgZW1pdGV0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJ5YWQgZW5vIHRjYXJ0YnVTIjoidCJ7LH1dOTIwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLnNpIGV0YWQgZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5ICxtICxkKHRuaXJwblxodG5vbSB0YWh0IGZvIHlhZCB0c2FsIGVodCAjICAgICAgIF0xIC0gbVspeShzeWFkID0gZCAgICBuXDEgLSB5ICwyMSA9IHkgLG0gICAgICAgIG5ccmFleSBlaHQgZm8gdHJhdHMgZWh0IGVyb2ZlYiAjICAgICAgICAgICAgICAgOjAgPT0gbSBmaSAgICBuXDEgPS0gbSAgICBuXGh0bm9tIGVodCBmbyB0cmF0cyBlaHQgZXJvZmViICMgICAgICAgICAgICAgICAgICAgOjAgPT0gZCBmaW5cMSA9LSBkblxuXG5cXTEzICwwMyAsMTMgLDAzICwxMyAsMTMgLDAzICwxMyAsMDMgLDEzICwpeShwYWVsICsgODIgLDEzWyBucnV0ZXIgICAgblwxIHNhIHN0bnVvYyBldXJUIDtzaHRub20gMjEgZWh0IGZvIHNodGduZWwgZWh0ICMgICAgICAgICAgICAgICAgIDopeShzeWFkIGZlZG5cblxuXDAgPT0gMDA0ICUgeSBybyAwID0hIDAwMSAlIHkgZG5hIDAgPT0gNCAlIHkgbnJ1dGVyICAgIG5caHQwMDQgeXJldmUgdHBlY3hlICxodDAwMSB5cmV2ZSB0b24gdHViICxyYWV5IGh0NCB5cmV2ZSAjICAgICAgICAgICAgICAgICA6KXkocGFlbCBmZWRuXG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB5ICxtICxkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJvZmViIHJhZXkgcm8gaHRub20gZWh0IG1vcmYgd29ycm9CIjoidCJ7WzoidHNpbCJ7"},603:{x:"Find the date k days after the input date.",in:"A date in day, month, year order. Line 2 gives integer k.",out:"Print day, month and year.",lim:"Valid Gregorian dates, years 1 through 9999. 0 ≤ k ≤ 3652058. The resulting year must also lie in range.",rd:`import sys

data = sys.stdin.read().split()
d, m, y, k = map(int, data[:4])
`,t:[["The day offset is zero",`1 1 2024
0`,"1 1 2024"],["The interval crosses a leap day",`28 2 2024
2`,"1 3 2024"],["New year",`31 12 2023
1`,"1 1 2024"],["No movement",`1 1 2000
0`,"1 1 2000"],["A century year that is not divisible by 400",`28 2 1900
1`,"1 3 1900"],["February 29 is a valid date in this year",`29 2 2024
1`,"1 3 2024"],["March boundary",`1 3 2024
2`,"3 3 2024"],["Month change",`30 4 2020
30`,"30 5 2020"],["Year boundary",`31 12 2020
31`,"31 1 2021"],["Ordinary year",`1 1 2023
365`,"1 1 2024"],["366 days",`31 12 2000
366`,"1 1 2002"],["Long interval",`15 6 1900
10000`,"1 11 1927"],["Full date range",`1 1 1
3652058`,"31 12 9999"],["One whole cycle of 400 years",`29 2 2000
146097`,"29 2 2400","max"],["Across a leap day that is left out",`1 2 2100
28`,"1 3 2100","other"],["Everything on one line","1 1 2024 0","1 1 2024","layout"],["One value on each line",`1
1
2024
0`,"1 1 2024","layout"],["Text where a number should be",`1 1 2024
two`,0,"bad"],["Almost a number",`1 1 1O
0`,0,"bad"]],s:"fTIxOiJ0c2V0IiwxOiJmZXIiLF19XTYzMDAuMFs6InlwIixdNzM5Wzoic3BldHMiLCIgLjk5OTkgb3QgMSBzcmFleSBlaHQgcm9mICxyYWRuZWxhYyBlbWFzIGVodCBzd29uayBlbHVkb20gZW1pdGV0YWQgcydub2h0eVAiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXJhZXkueCAsaHRub20ueCAseWFkLngodG5pcnBuXClrPXN5YWQoYXRsZWRlbWl0ICsgKWQgLG0gLHkoZXRhZCA9IHhuXG5cKV00OlthdGFkICx0bmkocGFtID0gayAseSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxhdGxlZGVtaXQgLGV0YWQgdHJvcG1pIGVtaXRldGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2QgZW1pdGV0YWQgdGVMIjoidCJ7LH1dODEuMls6InlwIixdODcwMDRbOiJzcGV0cyIsIi5zcGV0cyBub2lsbGltIDYuMyBla2F0IGRsdW9jIGVtaXQgYSB0YSB5YWQgZW5vIGduaXZvTSAuZXJvbSAxMSB0c29tIHRhIGVrYXQgc2h0bm9tIGVodCA7ODk5LDkgdHNvbSB0YSAsaGNhZSByb2YgcGV0cyBlbm8gc2VrYXQgc3JhZXkgZWh0IGhndW9yaHQgZ25pb0cgLnJld3NuYSBlaHQgZm8gcmFleSBlaHQgc2kgeSI6InlodyIsIikxKE8iOiJlY2FwcyIsIil5KE8iOiJlbWl0IiwiblwpKWsgKyApeSAsbSAsZChyZWJtdW4oZm9fZXRhZCoodG5pcnBuXG5cblx5ICxtICxuIG5ydXRlciAgICBuXDEgPSsgbSAgICAgICAgblxdMSAtIG1bKXkoc3lhZCA9LSBuICAgICAgICBuXDpdMSAtIG1bKXkoc3lhZCA+IG4gZWxpaHcgICAgblwxID0gbSAgICBuXDEgPSsgeSAgICAgICAgblwpeShwYWVsICsgNTYzID0tIG4gICAgICAgIG5cOil5KHBhZWwgKyA1NjMgPiBuIGVsaWh3ICAgIG5cMSA9IHkgICAgblxldGFkID4tIHJlYm11biB5YWQgOmRudW9yIHlhdyByZWh0byBlaHQgIyAgICAgICAgICAgICAgOiluKGZvX2V0YWQgZmVkblxuXG5cZCArICldMSAtIG06Wyl5KHN5YWQobXVzICsgMDA0IC8vIHAgKyAwMDEgLy8gcCAtIDQgLy8gcCArIHAgKiA1NjMgbnJ1dGVyICAgIG5cbm8gb3MgZG5hICx5YWQgZXJvbSBlbm8gc2FoIG1laHQgZm8gaHQ0IHlyZXZlIDtlcm9mZWIgc3JhZXkgZWxvaHcgZWh0ICMgICAgICAgICAgICAgICAgMSAtIHkgPSBwICAgIG5cMSByYWV5IGZvIHlyYXVuYUogMSBtb3JmIHN5YWQgZWh0IHRudW9jICMgICAgICAgICA6KXkgLG0gLGQocmVibXVuIGZlZG5cblxuXF0xMyAsMDMgLDEzICwwMyAsMTMgLDEzICwwMyAsMTMgLDAzICwxMyAsKXkocGFlbCArIDgyICwxM1sgbnJ1dGVyICAgIG5cMSBzYSBzdG51b2MgZXVyVCA7c2h0bm9tIDIxIGVodCBmbyBzaHRnbmVsIGVodCAjICAgICAgICAgICAgICAgICA6KXkoc3lhZCBmZWRuXG5cblwwID09IDAwNCAlIHkgcm8gMCA9ISAwMDEgJSB5IGRuYSAwID09IDQgJSB5IG5ydXRlciAgICBuXGh0MDA0IHlyZXZlIHRwZWN4ZSAsaHQwMDEgeXJldmUgdG9uIHR1YiAscmFleSBodDQgeXJldmUgIyAgICAgICAgICAgICAgICAgOil5KHBhZWwgZmVkblxuXG5cKV00OlthdGFkICx0bmkocGFtID0gayAseSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4geWFkIGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},604:{x:"Find the date k days before the input date.",in:"A date in day, month, year order. Line 2 gives integer k.",out:"Print day, month and year.",lim:"Valid Gregorian dates, years 1 through 9999. 0 ≤ k ≤ 3652058. The resulting year must also lie in range.",rd:`import sys

data = sys.stdin.read().split()
d, m, y, k = map(int, data[:4])
`,t:[["The day offset is zero",`1 1 2024
0`,"1 1 2024"],["The interval crosses a leap day",`1 3 2024
2`,"28 2 2024"],["Previous year",`1 1 2024
1`,"31 12 2023"],["No movement",`1 1 2000
0`,"1 1 2000"],["A century year that is not divisible by 400",`28 2 1900
1`,"27 2 1900"],["February 29 is a valid date in this year",`29 2 2024
1`,"28 2 2024"],["Month change",`30 4 2020
30`,"31 3 2020"],["Year boundary",`31 12 2020
31`,"30 11 2020"],["Ordinary year",`1 1 2023
365`,"1 1 2022"],["366 days",`31 12 2000
366`,"31 12 1999"],["Long interval",`15 6 1900
10000`,"27 1 1873"],["Full date range",`31 12 9999
3652058`,"1 1 1"],["One whole cycle of 400 years",`29 2 2400
146097`,"29 2 2000","max"],["Across a leap day that is left out",`1 3 2100
28`,"1 2 2100","other"],["Everything on one line","1 1 2024 0","1 1 2024","layout"],["One value on each line",`1
1
2024
0`,"1 1 2024","layout"],["Text where a number should be",`1 1 2024
hello`,0,"bad"],["Almost a number",`1 1 --4
0`,0,"bad"]],s:"fTMxOiJ0c2V0IiwxOiJmZXIiLF19XTEyMDAuMFs6InlwIixdMzg5Wzoic3BldHMiLCIgLjk5OTkgb3QgMSBzcmFleSBlaHQgcm9mICxyYWRuZWxhYyBlbWFzIGVodCBzd29uayBlbHVkb20gZW1pdGV0YWQgcydub2h0eVAiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXJhZXkueCAsaHRub20ueCAseWFkLngodG5pcnBuXClrPXN5YWQoYXRsZWRlbWl0IC0gKWQgLG0gLHkoZXRhZCA9IHhuXG5cKV00OlthdGFkICx0bmkocGFtID0gayAseSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxhdGxlZGVtaXQgLGV0YWQgdHJvcG1pIGVtaXRldGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2QgZW1pdGV0YWQgdGVMIjoidCJ7LH1dNjQzLjBbOiJ5cCIsXTQyNDhbOiJzcGV0cyIsIi5zcGV0cyBub2lsbGltIDYuMyBla2F0IGRsdW9jIGVtaXQgYSB0YSB5YWQgZW5vIGduaXZvTSAuZXJvbSAxMSB0c29tIHRhIGVrYXQgc2h0bm9tIGVodCA7ODk5LDkgdHNvbSB0YSAsaGNhZSByb2YgcGV0cyBlbm8gc2VrYXQgc3JhZXkgZWh0IGhndW9yaHQgZ25pb0cgLnJld3NuYSBlaHQgZm8gcmFleSBlaHQgc2kgeSI6InlodyIsIikxKE8iOiJlY2FwcyIsIil5KE8iOiJlbWl0IiwiblwpKWsgLSApeSAsbSAsZChyZWJtdW4oZm9fZXRhZCoodG5pcnBuXG5cblx5ICxtICxuIG5ydXRlciAgICBuXDEgPSsgbSAgICAgICAgblxdMSAtIG1bKXkoc3lhZCA9LSBuICAgICAgICBuXDpdMSAtIG1bKXkoc3lhZCA+IG4gZWxpaHcgICAgblwxID0gbSAgICBuXDEgPSsgeSAgICAgICAgblwpeShwYWVsICsgNTYzID0tIG4gICAgICAgIG5cOil5KHBhZWwgKyA1NjMgPiBuIGVsaWh3ICAgIG5cMSA9IHkgICAgblxldGFkID4tIHJlYm11biB5YWQgOmRudW9yIHlhdyByZWh0byBlaHQgIyAgICAgICAgICAgICAgOiluKGZvX2V0YWQgZmVkblxuXG5cZCArICldMSAtIG06Wyl5KHN5YWQobXVzICsgMDA0IC8vIHAgKyAwMDEgLy8gcCAtIDQgLy8gcCArIHAgKiA1NjMgbnJ1dGVyICAgIG5cbm8gb3MgZG5hICx5YWQgZXJvbSBlbm8gc2FoIG1laHQgZm8gaHQ0IHlyZXZlIDtlcm9mZWIgc3JhZXkgZWxvaHcgZWh0ICMgICAgICAgICAgICAgICAgMSAtIHkgPSBwICAgIG5cMSByYWV5IGZvIHlyYXVuYUogMSBtb3JmIHN5YWQgZWh0IHRudW9jICMgICAgICAgICA6KXkgLG0gLGQocmVibXVuIGZlZG5cblxuXF0xMyAsMDMgLDEzICwwMyAsMTMgLDEzICwwMyAsMTMgLDAzICwxMyAsKXkocGFlbCArIDgyICwxM1sgbnJ1dGVyICAgIG5cMSBzYSBzdG51b2MgZXVyVCA7c2h0bm9tIDIxIGVodCBmbyBzaHRnbmVsIGVodCAjICAgICAgICAgICAgICAgICA6KXkoc3lhZCBmZWRuXG5cblwwID09IDAwNCAlIHkgcm8gMCA9ISAwMDEgJSB5IGRuYSAwID09IDQgJSB5IG5ydXRlciAgICBuXGh0MDA0IHlyZXZlIHRwZWN4ZSAsaHQwMDEgeXJldmUgdG9uIHR1YiAscmFleSBodDQgeXJldmUgIyAgICAgICAgICAgICAgICAgOil5KHBhZWwgZmVkblxuXG5cKV00OlthdGFkICx0bmkocGFtID0gayAseSAsbSAsZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4geWFkIGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},605:{x:"Find the absolute number of days between the two dates.",in:"A date in day, month, year order. Repeat on line 2.",out:"Print one integer.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d1, m1, y1, d2, m2, y2 = map(int, data[:6])
`,t:[["Same date",`1 1 1
1 1 1`,"0"],["The interval crosses a leap day",`28 2 2024
1 3 2024`,"2"],["Reverse order",`1 1 2025
31 12 2024`,"1"],["The years are 1 and 9999",`1 1 1
30 12 9999`,"3652057"],["The years are 2000 and 2024",`29 2 2000
28 2 2024`,"8765"],["The years are 9999 and 2024",`31 12 9999
1 1 2024`,"2913173"],["The years are 1 and 2023",`2 1 1
31 12 2023`,"738883"],["The years are 1900 and 2024",`28 2 1900
1 5 2024`,"45353"],["The years are 1900 and 2024",`1 3 1900
30 4 2024`,"45351"],["The dates coincide",`1 3 2000
1 3 2000`,"0"],["The years are 2024 and 1900",`30 4 2024
1 3 1900`,"45351"],["The years are 2024 and 1900",`1 5 2024
28 2 1900`,"45353"],["The years are 2023 and 1",`31 12 2023
2 1 1`,"738883"],["The years are 2024 and 9999",`1 1 2024
31 12 9999`,"2913173"],["The years are 2024 and 2000",`28 2 2024
29 2 2000`,"8765"],["The years are 9999 and 1",`30 12 9999
1 1 1`,"3652057"],["The two dates farthest apart",`31 12 9999
1 1 1`,"3652058","max"],["The same day in two years",`29 2 2024
28 2 2025`,"365","other"],["Only the day differs",`2 1 2024
1 1 2024`,"1","other"],["Everything on one line","1 1 1 1 1 1","0","layout"],["One value on each line",`1
1
1
1
1
1`,"0","layout"],["Text where a number should be",`1 1 1
1 1 ?`,0,"bad"],["Almost a number",`1 1 1
5a 1 1`,0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNjEwMC4wWzoieXAiLF0yMjlbOiJzcGV0cyIsIiAuOTk5OSBvdCAxIHNyYWV5IGVodCByb2YgLHJhZG5lbGFjIGVtYXMgZWh0IHN3b25rIGVsdWRvbSBlbWl0ZXRhZCBzJ25vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKXN5YWQuKSkyZCAsMm0gLDJ5KGV0YWQgLSApMWQgLDFtICwxeShldGFkKChzYmEodG5pcnBuXG5cKV02OlthdGFkICx0bmkocGFtID0gMnkgLDJtICwyZCAsMXkgLDFtICwxZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxldGFkIHRyb3BtaSBlbWl0ZXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNldGFkIG93dCB0Y2FydGJ1UyI6InQieyx9XTQyMDAuMFs6InlwIixdNjJbOiJzcGV0cyIsIi5zcmFleSBlaHQgcmV2byBwb29sIG9uIHNkZWVuIHRpIG9zICxzaHRnbmVsIGh0bm9tIDExIHRzb20gdGEgc2RkYSBkbmEgc25vaXNpdmlkIGVlcmh0IGh0aXcgZXJvZmViIHNyYWV5IHBhZWwgZWh0IHN0bnVvYyB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKSkyeSAsMm0gLDJkKHJlYm11biAtICkxeSAsMW0gLDFkKHJlYm11bihzYmEodG5pcnBuXG5cblxkICsgKV0xIC0gbTpbKXkoc3lhZChtdXMgKyAwMDQgLy8gcCArIDAwMSAvLyBwIC0gNCAvLyBwICsgcCAqIDU2MyBucnV0ZXIgICAgblxubyBvcyBkbmEgLHlhZCBlcm9tIGVubyBzYWggbWVodCBmbyBodDQgeXJldmUgO2Vyb2ZlYiBzcmFleSBlbG9odyBlaHQgIyAgICAgICAgICAgICAgICAxIC0geSA9IHAgICAgblwxIHJhZXkgZm8geXJhdW5hSiAxIG1vcmYgc3lhZCBlaHQgdG51b2MgIyAgICAgICAgIDopeSAsbSAsZChyZWJtdW4gZmVkblxuXG5cXTEzICwwMyAsMTMgLDAzICwxMyAsMTMgLDAzICwxMyAsMDMgLDEzICwpeShwYWVsICsgODIgLDEzWyBucnV0ZXIgICAgblwxIHNhIHN0bnVvYyBldXJUIDtzaHRub20gMjEgZWh0IGZvIHNodGduZWwgZWh0ICMgICAgICAgICAgICAgICAgIDopeShzeWFkIGZlZG5cblxuXDAgPT0gMDA0ICUgeSBybyAwID0hIDAwMSAlIHkgZG5hIDAgPT0gNCAlIHkgbnJ1dGVyICAgIG5caHQwMDQgeXJldmUgdHBlY3hlICxodDAwMSB5cmV2ZSB0b24gdHViICxyYWV5IGh0NCB5cmV2ZSAjICAgICAgICAgICAgICAgICA6KXkocGFlbCBmZWRuXG5cblwpXTY6W2F0YWQgLHRuaShwYW0gPSAyeSAsMm0gLDJkICwxeSAsMW0gLDFkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlYm11biB5YWQgZWh0IHRjYXJ0YnVTIjoidCJ7WzoidHNpbCJ7"},606:{x:"Compare the first date with the second.",in:"A date in day, month, year order. Repeat on line 2.",out:"Print −1, 0 or 1 if the first is earlier, equal or later.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d1, m1, y1, d2, m2, y2 = map(int, data[:6])
`,t:[["Same date",`1 1 1
1 1 1`,"0"],["The interval crosses a leap day",`28 2 2024
1 3 2024`,"-1"],["Reverse order",`1 1 2025
31 12 2024`,"1"],["The years are 1 and 9999",`1 1 1
30 12 9999`,"-1"],["The years are 2000 and 2024",`29 2 2000
28 2 2024`,"-1"],["The years are 9999 and 2024",`31 12 9999
1 1 2024`,"1"],["The years are 1 and 2023",`2 1 1
31 12 2023`,"-1"],["The years are 1900 and 2024",`28 2 1900
1 5 2024`,"-1"],["The years are 1900 and 2024",`1 3 1900
30 4 2024`,"-1"],["The dates coincide",`1 3 2000
1 3 2000`,"0"],["The years are 2024 and 1900",`30 4 2024
1 3 1900`,"1"],["The years are 2024 and 1900",`1 5 2024
28 2 1900`,"1"],["The years are 2023 and 1",`31 12 2023
2 1 1`,"1"],["The years are 2024 and 9999",`1 1 2024
31 12 9999`,"-1"],["The years are 2024 and 2000",`28 2 2024
29 2 2000`,"1"],["The years are 9999 and 1",`30 12 9999
1 1 1`,"1"],["The two dates farthest apart",`31 12 9999
1 1 1`,"1","max"],["The same day in two years",`29 2 2024
28 2 2025`,"-1","other"],["Only the day differs",`2 1 2024
1 1 2024`,"1","other"],["Everything on one line","1 1 1 1 1 1","0","layout"],["One value on each line",`1
1
1
1
1
1`,"0","layout"],["Text where a number should be",`1 1 1
1 1 five`,0,"bad"],["Almost a number",`1 1 1
2.0 1 1`,0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuc25naXMgb3d0IGVodCBmbyBoY2FlIHJvZiBzbm9zaXJhcG1vYyBlZXJodCB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXDAgc2EgZXNsYUYgZG5hIDEgc2Egc3RudW9jIGV1clQgIyAgICApKWRub2NlcyA8IHRzcmlmKCAtIClkbm9jZXMgPiB0c3JpZigodG5pcnBuXHRoZ2lyIG90IHRmZWwgbW9yZiBzZWxwdXQgc2VyYXBtb2Mgbm9odHlQICMgICAgICkyZCAsMm0gLDJ5KCAsKTFkICwxbSAsMXkoID0gZG5vY2VzICx0c3JpZm5cblwpXTY6W2F0YWQgLHRuaShwYW0gPSAyeSAsMm0gLDJkICwxeSAsMW0gLDFkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieWFkIGVodCBuZWh0ICxodG5vbSBlaHQgbmVodCAsdHNyaWYgcmFleSBlaHQgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},D01:{x:"Which weekday contains the date?",in:"A date in day, month, year order.",out:"Print `MON`, `TUE`, `WED`, `THU`, `FRI`, `SAT` or `SUN`.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["The first supported date","1 1 1","MON","min"],["February 29 is a valid date in this year","29 2 2000","TUE"],["Last representable date","31 12 9999","FRI","max"],["Calendar date 2 1 1","2 1 1","TUE"],["Calendar date 28 2 1900","28 2 1900","WED"],["Calendar date 1 3 1900","1 3 1900","THU"],["Calendar date 1 3 2000","1 3 2000","WED"],["Calendar date 30 4 2024","30 4 2024","TUE"],["Calendar date 1 5 2024","1 5 2024","WED"],["Calendar date 31 12 2023","31 12 2023","SUN"],["Calendar date 1 1 2024","1 1 2024","MON"],["Calendar date 28 2 2024","28 2 2024","WED"],["Calendar date 30 12 9999","30 12 9999","THU"],["A leap day","29 2 2024","THU","other"],["After a leap day that is left out","1 3 2100","MON","other"],["One value on each line",`1
1
1`,"MON","layout"],["Extra spaces and blank lines",`
1   1   1
`,"MON","layout"],["Text where a number should be","1 1 abc",0,"bad"],["Almost a number","1 12x 1",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dMjEwMC4wWzoieXAiLF05NDhbOiJzcGV0cyIsIiAuOTk5OSBvdCAxIHNyYWV5IGVodCByb2YgLHJhZG5lbGFjIGVtYXMgZWh0IHN3b25rIGVsdWRvbSBlbWl0ZXRhZCBzJ25vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0Iiwiblx5YWRub00gc2kgMCA6KSh5YWRrZWV3ICMgICApXSkoeWFka2Vldy4pZCAsbSAseShldGFkW3NlbWFuKHRuaXJwblxdIlxOVVMiXCAsIlxUQVMiXCAsIlxJUkYiXCAsIlxVSFQiXCAsIlxERVciXCAsIlxFVVQiXCAsIlxOT00iXFsgPSBzZW1hbm5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB5ICxtICxkblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGV0YWQgdHJvcG1pIGVtaXRldGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2QgZW1pdGV0YWQgdGVMIjoidCJ7LH1dNzEwMC4wWzoieXAiLF0zMls6InNwZXRzIiwiLnNyYWV5IGVodCByZXZvIHBvb2wgb24gc2RlZW4gdGkgb3MgLHNodGduZWwgaHRub20gMTEgdHNvbSB0YSBzZGRhIGRuYSBzbm9pc2l2aWQgZWVyaHQgaHRpdyBlcm9mZWIgc3JhZXkgcGFlbCBlaHQgc3RudW9jIHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHlhZG5vTSBhIHNhdyAxIHlhZCAjICAgKV03ICUgKTEgLSApeSAsbSAsZChyZWJtdW4oW3NlbWFuKHRuaXJwblxdIlxOVVMiXCAsIlxUQVMiXCAsIlxJUkYiXCAsIlxVSFQiXCAsIlxERVciXCAsIlxFVVQiXCAsIlxOT00iXFsgPSBzZW1hbm5cblxuXGQgKyApXTEgLSBtOlspeShzeWFkKG11cyArIDAwNCAvLyBwICsgMDAxIC8vIHAgLSA0IC8vIHAgKyBwICogNTYzIG5ydXRlciAgICBuXG5vIG9zIGRuYSAseWFkIGVyb20gZW5vIHNhaCBtZWh0IGZvIGh0NCB5cmV2ZSA7ZXJvZmViIHNyYWV5IGVsb2h3IGVodCAjICAgICAgICAgICAgICAgIDEgLSB5ID0gcCAgICBuXDEgcmFleSBmbyB5cmF1bmFKIDEgbW9yZiBzeWFkIGVodCB0bnVvYyAjICAgICAgICAgOil5ICxtICxkKHJlYm11biBmZWRuXG5cblxdMTMgLDAzICwxMyAsMDMgLDEzICwxMyAsMDMgLDEzICwwMyAsMTMgLCl5KHBhZWwgKyA4MiAsMTNbIG5ydXRlciAgICBuXDEgc2Egc3RudW9jIGV1clQgO3NodG5vbSAyMSBlaHQgZm8gc2h0Z25lbCBlaHQgIyAgICAgICAgICAgICAgICAgOil5KHN5YWQgZmVkblxuXG5cMCA9PSAwMDQgJSB5IHJvIDAgPSEgMDAxICUgeSBkbmEgMCA9PSA0ICUgeSBucnV0ZXIgICAgblxodDAwNCB5cmV2ZSB0cGVjeGUgLGh0MDAxIHlyZXZlIHRvbiB0dWIgLHJhZXkgaHQ0IHlyZXZlICMgICAgICAgICAgICAgICAgIDopeShwYWVsIGZlZG5cblxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5YWRub00gYSBlY25pcyBzeWFkIGVodCB0bnVvQyI6InQie1s6InRzaWwiew=="},607:{x:"Store the province in a typed record.",in:"One record containing integer code, province name, decimal area.",out:"Print the record in the same field order.",lim:"Integer code from 1 to 32767, name up to 30 characters, area in (0, 10⁷].",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["Lower bounds","1;Nam;0.01","1;Nam;0.01"],["Spaced name","48;Da Nang;1285.4","48;Da Nang;1285.4"],["Upper bounds","32767;Ban Mai;10000000","32767;Ban Mai;10000000"],["Area 1","101;Da Nang;1","101;Da Nang;1"],["Area 100","102;Ban Mai;100","102;Ban Mai;100"],["Area 35.75","103;Nam;35.75","103;Nam;35.75"],["Area 10","104;Da Nang;10","104;Da Nang;10"],["Area 9999999","105;Ban Mai;9999999","105;Ban Mai;9999999"],["Area 3000","106;Nam;3000","106;Nam;3000"],["Area 1234.5","107;Da Nang;1234.5","107;Da Nang;1234.5"],["Area 0.02","108;Ban Mai;0.02","108;Ban Mai;0.02"],["Area 0.1","109;Nam;0.1","109;Nam;0.1"],["The longest name and the largest numbers","32767;Nguyen Thi Minh Khai Ha Noi VN;10000000","32767;Nguyen Thi Minh Khai Ha Noi VN;10000000","max"],["One field on each line",`48
Da Nang
1285.4`,"48;Da Nang;1285.4","layout"],["Spaces around the fields and blank lines",`
48 ; Da Nang ; 1285.4
`,"48;Da Nang;1285.4","layout"],["Text where a number should be","4 8;Da Nang;1285.4",0,"bad"],["Almost a number","48;Da Nang;1.285.4",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTcwMi4wWzoieXAiLF04OTJbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICwpYWVyYS5wKHdvaHMgLGVtYW4ucCAsZWRvYy5wKHRuaXJwblwpKWFlcmEodGFvbGYgLGVtYW4gLCllZG9jKHRuaShlY25pdm9yUCA9IHBuXHNkbGVpZiA9IGFlcmEgLGVtYW4gLGVkb2NuXG5cblx0YW9sZiA6YWVyYSAgICBuXHJ0cyA6ZW1hbiAgICBuXHRuaSA6ZWRvYyAgICBuXDplY25pdm9yUCBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNkbGVpZiBkZXB5dCBodGl3IHNzYWxjYXRhZCBBIjoidCJ7WzoidHNpbCJ7"},608:{x:"Store the milk carton in a typed record.",in:"One record containing brand, decimal weight in grams, expiry date.",out:"Print the record in the same field order.",lim:"Brand up to 20 characters, weight in (0, 10⁶] grams. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["The weight is at its lower limit","A;0.01;1 1 1","A;0.01;1 1 1"],["Leap date","Blue Milk;250;29 2 2024","Blue Milk;250;29 2 2024"],["Largest weight","Farm;1000000;31 12 9999","Farm;1000000;31 12 9999"],["Expiry 1 1 1","R1;100.5;1 1 1","R1;100.5;1 1 1"],["Expiry 28 2 1900","R2;200.5;28 2 1900","R2;200.5;28 2 1900"],["Expiry 29 2 2000","R3;300.5;29 2 2000","R3;300.5;29 2 2000"],["Expiry 30 4 2024","R4;400.5;30 4 2024","R4;400.5;30 4 2024"],["Expiry 31 5 2024","R5;500.5;31 5 2024","R5;500.5;31 5 2024"],["Expiry 1 3 2025","R6;600.5;1 3 2025","R6;600.5;1 3 2025"],["Expiry 1 1 2026","R7;700.5;1 1 2026","R7;700.5;1 1 2026"],["Expiry 31 12 2026","R8;800.5;31 12 2026","R8;800.5;31 12 2026"],["Expiry 31 12 9999","R9;900.5;31 12 9999","R9;900.5;31 12 9999"],["The longest brand and the largest numbers","Abcdefghij Klmnopqrs;1000000;31 12 9999","Abcdefghij Klmnopqrs;1000000;31 12 9999","max"],["One field on each line",`Blue Milk
250
29 2 2024`,"Blue Milk;250;29 2 2024","layout"],["Spaces around the fields and blank lines",`
Blue Milk ; 250 ; 29 2 2024
`,"Blue Milk;250;29 2 2024","layout"],["Text where a number should be","Blue Milk;heavy;29 2 2024",0,"bad"],["Almost a number","Blue Milk;250;29 2 2o24",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTIwNC4wWzoieXAiLF0xNTVbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICx5cmlweGUuYyAsKXRoZ2lldy5jKHdvaHMgLGRuYXJiLmModG5pcnBuXCkpKSkodGlscHMueXJpcHhlICx0bmkocGFtKihldGFEICwpdGhnaWV3KHRhb2xmICxkbmFyYihub3RyYUMgPSBjblxzZGxlaWYgPSB5cmlweGUgLHRoZ2lldyAsZG5hcmJuXG5cblxldGFEIDp5cmlweGUgICAgblx0YW9sZiA6dGhnaWV3ICAgIG5ccnRzIDpkbmFyYiAgICBuXDpub3RyYUMgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cIlx9cmFleS5mbGVzeyB9aHRub20uZmxlc3sgfXlhZC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx0bmkgOnJhZXkgICAgblx0bmkgOmh0bm9tICAgIG5cdG5pIDp5YWQgICAgblw6ZXRhRCBzc2FsY25cc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2RsZWlmIGRlcHl0IGh0aXcgc3NhbGNhdGFkIEEiOiJ0IntbOiJ0c2lsIns="},609:{x:"Store the movie ticket in a typed record.",in:"One record containing film title, integer price, time, date.",out:"Print the record in the same field order.",lim:"Title up to 20 characters. Price 0 to 2147483647. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["Free ticket","Sky;0;00:00;1 1 2024","Sky;0;00:00;1 1 2024"],["Leap date","Blue Sea;90000;12:30;29 2 2024","Blue Sea;90000;12:30;29 2 2024"],["Last minute","Moon;2147483647;23:59;31 12 2026","Moon;2147483647;23:59;31 12 2026"],["Time 00:01","R1;90000;00:01;29 2 2024","R1;90000;00:01;29 2 2024"],["Time 01:00","R2;2147483647;01:00;31 12 2026","R2;2147483647;01:00;31 12 2026"],["Time 09:59","R3;0;09:59;1 1 2024","R3;0;09:59;1 1 2024"],["Time 10:00","R4;90000;10:00;29 2 2024","R4;90000;10:00;29 2 2024"],["Time 11:59","R5;2147483647;11:59;31 12 2026","R5;2147483647;11:59;31 12 2026"],["Time 12:00","R6;0;12:00;1 1 2024","R6;0;12:00;1 1 2024"],["Time 12:01","R7;90000;12:01;29 2 2024","R7;90000;12:01;29 2 2024"],["Time 23:00","R8;2147483647;23:00;31 12 2026","R8;2147483647;23:00;31 12 2026"],["Time 23:58","R9;0;23:58;1 1 2024","R9;0;23:58;1 1 2024"],["The longest title and the largest numbers","Abcdefghij Klmnopqrs;2147483647;23:59;31 12 9999","Abcdefghij Klmnopqrs;2147483647;23:59;31 12 9999","max"],["One field on each line",`Blue Sea
90000
12:30
29 2 2024`,"Blue Sea;90000;12:30;29 2 2024","layout"],["Spaces around the fields and blank lines",`
Blue Sea ; 90000 ; 12:30 ; 29 2 2024
`,"Blue Sea;90000;12:30;29 2 2024","layout"],["Text where a number should be","Blue Sea;free;12:30;29 2 2024",0,"bad"],["Almost a number","Blue Sea;90000;12:3x;29 2 2024",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTY5LjBbOiJ5cCIsXTIwOFs6InNwZXRzIiwiLnJldGNhcmFoYyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IG1laHQgZ25pdG5pcnAgZG5hIHNkbGVpZiBlaHQgZ25pcm90cyAsdGkgZ25pdHRpbHBTIC50dXBuaSBlaHQgZm8gaHRnbmVsIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCkiXDsiXD1wZXMgLHlhZC50ICx0cmF0cy50ICxlY2lycC50ICxlbHRpdC50KHRuaXJwblwpKSkpKHRpbHBzLnlhZCAsdG5pKHBhbSooZXRhRCAsKSkpIlw6IlwodGlscHMudHJhdHMgLHRuaShwYW0qKGVtaVQgLCllY2lycCh0bmkgLGVsdGl0KHRla2NpVCA9IHRuXHNkbGVpZiA9IHlhZCAsdHJhdHMgLGVjaXJwICxlbHRpdG5cblxuXGV0YUQgOnlhZCAgICBuXGVtaVQgOnRyYXRzICAgIG5cdG5pIDplY2lycCAgICBuXHJ0cyA6ZWx0aXQgICAgblw6dGVrY2lUIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCJcfWQyMDpldHVuaW0uZmxlc3s6fWQyMDpydW9oLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRuaSA6ZXR1bmltICAgIG5cdG5pIDpydW9oICAgIG5cOmVtaVQgc3NhbGNuXHNzYWxjYXRhZEBuXG5cblwiXH1yYWV5LmZsZXN7IH1odG5vbS5mbGVzeyB9eWFkLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRuaSA6cmFleSAgICBuXHRuaSA6aHRub20gICAgblx0bmkgOnlhZCAgICBuXDpldGFEIHNzYWxjblxzc2FsY2F0YWRAblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNkbGVpZiBkZXB5dCBodGl3IHNzYWxjYXRhZCBBIjoidCJ7WzoidHNpbCJ7"},610:{x:"Store the stock item in a typed record.",in:"One record containing item name, integer unit price, integer stock.",out:"Print the record in the same field order.",lim:"Name up to 20 characters. Both numbers are in [0, 2147483647].",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["Free item","Tea;0;4","Tea;0;4"],["No stock","Hot Tea;20;0","Hot Tea;20;0"],["Highest price","Rice;2147483647;200","Rice;2147483647;200"],["Stock 9","R1;0;9","R1;0;9"],["Stock 8","R2;1;8","R2;1;8"],["Stock 7","R3;2;7","R3;2;7"],["Stock 6","R4;3;6","R4;3;6"],["Stock 5","R5;4;5","R5;4;5"],["Stock 4","R6;5;4","R6;5;4"],["Stock 3","R7;6;3","R7;6;3"],["Stock 2","R8;7;2","R8;7;2"],["Stock 1","R9;8;1","R9;8;1"],["The longest name and the largest numbers","Abcdefghij Klmnopqrs;2147483647;2147483647","Abcdefghij Klmnopqrs;2147483647;2147483647","max"],["The smallest numbers","A;0;0","A;0;0","min"],["One field on each line",`Hot Tea
20
5`,"Hot Tea;20;5","layout"],["Spaces around the fields and blank lines",`
Hot Tea ; 20 ; 5
`,"Hot Tea;20;5","layout"],["Text where a number should be","Hot Tea;cheap;5",0,"bad"],["Almost a number","Hot Tea;20;5.0",0,"bad"]],s:"fTUxOiJ0c2V0IiwwOiJmZXIiLF19XTg1Mi4wWzoieXAiLF02OTJbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICxrY290cy5tZXRpICxlY2lycC5tZXRpICxlbWFuLm1ldGkodG5pcnBuXCkpa2NvdHModG5pICwpZWNpcnAodG5pICxlbWFuKG1ldEkgPSBtZXRpblxzZGxlaWYgPSBrY290cyAsZWNpcnAgLGVtYW5uXG5cblx0bmkgOmtjb3RzICAgIG5cdG5pIDplY2lycCAgICBuXHJ0cyA6ZW1hbiAgICBuXDptZXRJIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzZGxlaWYgZGVweXQgaHRpdyBzc2FsY2F0YWQgQSI6InQie1s6InRzaWwiew=="},611:{x:"Store the flight in a typed record.",in:"One record containing flight ID, date, time, origin, destination.",out:"Print the record in the same field order.",lim:"ID up to 5 characters, locations up to 20 each. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["Midnight","A;1 1 2024;00:00;Hue;Hanoi","A;1 1 2024;00:00;Hue;Hanoi"],["Leap date","VN123;29 2 2024;09:15;Ha Noi;Da Nang","VN123;29 2 2024;09:15;Ha Noi;Da Nang"],["Last minute","Q9;31 12 2026;23:59;Da Lat;Hue","Q9;31 12 2026;23:59;Da Lat;Hue"],["Departure 00:01","R1;29 2 2024;00:01;Ha Noi;Da Nang","R1;29 2 2024;00:01;Ha Noi;Da Nang"],["Departure 01:00","R2;31 12 2026;01:00;Da Lat;Hue","R2;31 12 2026;01:00;Da Lat;Hue"],["Departure 09:59","R3;1 1 2024;09:59;Hue;Hanoi","R3;1 1 2024;09:59;Hue;Hanoi"],["Departure 10:00","R4;29 2 2024;10:00;Ha Noi;Da Nang","R4;29 2 2024;10:00;Ha Noi;Da Nang"],["Departure 11:59","R5;31 12 2026;11:59;Da Lat;Hue","R5;31 12 2026;11:59;Da Lat;Hue"],["Departure 12:00","R6;1 1 2024;12:00;Hue;Hanoi","R6;1 1 2024;12:00;Hue;Hanoi"],["Departure 12:01","R7;29 2 2024;12:01;Ha Noi;Da Nang","R7;29 2 2024;12:01;Ha Noi;Da Nang"],["Departure 23:00","R8;31 12 2026;23:00;Da Lat;Hue","R8;31 12 2026;23:00;Da Lat;Hue"],["Departure 23:58","R9;1 1 2024;23:58;Hue;Hanoi","R9;1 1 2024;23:58;Hue;Hanoi"],["The longest names","VN999;31 12 9999;23:59;Abcdefghij Klmnopqrs;Abcdefghij Klmnopqrs","VN999;31 12 9999;23:59;Abcdefghij Klmnopqrs;Abcdefghij Klmnopqrs","max"],["One field on each line",`VN123
29 2 2024
09:15
Ha Noi
Da Nang`,"VN123;29 2 2024;09:15;Ha Noi;Da Nang","layout"],["Spaces around the fields and blank lines",`
VN123 ; 29 2 2024 ; 09:15 ; Ha Noi ; Da Nang
`,"VN123;29 2 2024;09:15;Ha Noi;Da Nang","layout"],["Text where a number should be","VN123;29 2 2024;now;Ha Noi;Da Nang",0,"bad"],["Almost a number","VN123;29 2 2024;09:1S;Ha Noi;Da Nang",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTYzNi4wWzoieXAiLF05NThbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICxub2l0YW5pdHNlZC5mICxuaWdpcm8uZiAsdHJhdHMuZiAseWFkLmYgLGVkb2MuZih0bmlycG5cKW5vaXRhbml0c2VkICxuaWdpcm8gLCkpKSJcOiJcKHRpbHBzLnRyYXRzICx0bmkocGFtKihlbWlUICwpKSkodGlscHMueWFkICx0bmkocGFtKihldGFEICxlZG9jKHRoZ2lsRiA9IGZuXHNkbGVpZiA9IG5vaXRhbml0c2VkICxuaWdpcm8gLHRyYXRzICx5YWQgLGVkb2NuXG5cblxydHMgOm5vaXRhbml0c2VkICAgIG5ccnRzIDpuaWdpcm8gICAgblxlbWlUIDp0cmF0cyAgICBuXGV0YUQgOnlhZCAgICBuXHJ0cyA6ZWRvYyAgICBuXDp0aGdpbEYgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cIlx9ZDIwOmV0dW5pbS5mbGVzezp9ZDIwOnJ1b2guZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cdG5pIDpldHVuaW0gICAgblx0bmkgOnJ1b2ggICAgblw6ZW1pVCBzc2FsY25cc3NhbGNhdGFkQG5cblxuXCJcfXJhZXkuZmxlc3sgfWh0bm9tLmZsZXN7IH15YWQuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cdG5pIDpyYWV5ICAgIG5cdG5pIDpodG5vbSAgICBuXHRuaSA6eWFkICAgIG5cOmV0YUQgc3NhbGNuXHNzYWxjYXRhZEBuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2RsZWlmIGRlcHl0IGh0aXcgc3NhbGNhdGFkIEEiOiJ0IntbOiJ0c2lsIns="},612:{x:"Store the player in a typed record.",in:"One record containing player ID, name, date of birth.",out:"Print the record in the same field order.",lim:"ID up to 10 characters, name up to 30. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["Short ID","A;An;1 1 2001","A;An;1 1 2001"],["Leap birthday","P10;Minh Anh;29 2 2000","P10;Minh Anh;29 2 2000"],["Longest ID","ABCDE12345;Nam;31 12 1999","ABCDE12345;Nam;31 12 1999"],["Birth date 1 1 1999","R1;Minh Anh;1 1 1999","R1;Minh Anh;1 1 1999"],["Birth date 1 3 2000","R2;Nam;1 3 2000","R2;Nam;1 3 2000"],["Birth date 29 2 2004","R3;An;29 2 2004","R3;An;29 2 2004"],["Birth date 30 4 2005","R4;Minh Anh;30 4 2005","R4;Minh Anh;30 4 2005"],["Birth date 31 8 2006","R5;Nam;31 8 2006","R5;Nam;31 8 2006"],["Birth date 28 2 2007","R6;An;28 2 2007","R6;An;28 2 2007"],["Birth date 29 2 2008","R7;Minh Anh;29 2 2008","R7;Minh Anh;29 2 2008"],["Birth date 1 1 2009","R8;Nam;1 1 2009","R8;Nam;1 1 2009"],["Birth date 31 12 2010","R9;An;31 12 2010","R9;An;31 12 2010"],["The longest name","ABCDE12345;Nguyen Thi Minh Khai Ha Noi VN;31 12 9999","ABCDE12345;Nguyen Thi Minh Khai Ha Noi VN;31 12 9999","max"],["One field on each line",`P10
Minh Anh
29 2 2000`,"P10;Minh Anh;29 2 2000","layout"],["Spaces around the fields and blank lines",`
P10 ; Minh Anh ; 29 2 2000
`,"P10;Minh Anh;29 2 2000","layout"],["Text where a number should be","P10;Minh Anh;29 Feb 2000",0,"bad"],["Almost a number","P10;Minh Anh;29 2 2000.0",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTU5My4wWzoieXAiLF05NDVbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICxucm9iLnAgLGVtYW4ucCAsZWRvYy5wKHRuaXJwblwpKSkpKHRpbHBzLm5yb2IgLHRuaShwYW0qKGV0YUQgLGVtYW4gLGVkb2MocmV5YWxQID0gcG5cc2RsZWlmID0gbnJvYiAsZW1hbiAsZWRvY25cblxuXGV0YUQgOm5yb2IgICAgblxydHMgOmVtYW4gICAgblxydHMgOmVkb2MgICAgblw6cmV5YWxQIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCJcfXJhZXkuZmxlc3sgfWh0bm9tLmZsZXN7IH15YWQuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cdG5pIDpyYWV5ICAgIG5cdG5pIDpodG5vbSAgICBuXHRuaSA6eWFkICAgIG5cOmV0YUQgc3NhbGNuXHNzYWxjYXRhZEBuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2RsZWlmIGRlcHl0IGh0aXcgc3NhbGNhdGFkIEEiOiJ0IntbOiJ0c2lsIns="},613:{x:"Read a team record and its roster.",in:"Team ID, name and count n on line 1. Then n player records, each with ID, name and birth date.",out:"Print the header followed by the records in order.",lim:"Team ID up to 5 characters, team name up to 30, 0 ≤ n ≤ 30. ID up to 10 characters, name up to 30. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["Empty team","T;City;0","T;City;0"],["One player",`Q1;United;1
P1;Linh;29 2 2004`,`Q1;United;1
P1;Linh;29 2 2004`],["Two players",`A1234;Blue Sky;2
A;An;1 1 1999
B;Bao;3 2 2002`,`A1234;Blue Sky;2
A;An;1 1 1999
B;Bao;3 2 2002`],["Birth date 1 1 1999",`T0;City;1
R1;Minh Anh;1 1 1999`,`T0;City;1
R1;Minh Anh;1 1 1999`],["Birth date 1 3 2000",`T1;City;2
R2;Nam;1 3 2000
R3;An;29 2 2004`,`T1;City;2
R2;Nam;1 3 2000
R3;An;29 2 2004`],["Birth date 29 2 2004",`T2;City;1
R3;An;29 2 2004`,`T2;City;1
R3;An;29 2 2004`],["Birth date 30 4 2005",`T3;City;2
R4;Minh Anh;30 4 2005
R5;Nam;31 8 2006`,`T3;City;2
R4;Minh Anh;30 4 2005
R5;Nam;31 8 2006`],["Birth date 31 8 2006",`T4;City;1
R5;Nam;31 8 2006`,`T4;City;1
R5;Nam;31 8 2006`],["Birth date 28 2 2007",`T5;City;2
R6;An;28 2 2007
R7;Minh Anh;29 2 2008`,`T5;City;2
R6;An;28 2 2007
R7;Minh Anh;29 2 2008`],["Birth date 29 2 2008",`T6;City;1
R7;Minh Anh;29 2 2008`,`T6;City;1
R7;Minh Anh;29 2 2008`],["Birth date 1 1 2009",`T7;City;2
R8;Nam;1 1 2009
R9;An;31 12 2010`,`T7;City;2
R8;Nam;1 1 2009
R9;An;31 12 2010`],["The largest team",`ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;30
P01;Player 1;2 2 1991
P02;Player 2;3 3 1992
P03;Player 3;4 4 1993
P04;Player 4;5 5 1994
P05;Player 5;6 6 1995
P06;Player 6;7 7 1996
P07;Player 7;8 8 1997
P08;Player 8;9 9 1998
P09;Player 9;10 10 1999
P10;Player 10;11 11 2000
P11;Player 11;12 12 2001
P12;Player 12;13 1 2002
P13;Player 13;14 2 2003
P14;Player 14;15 3 2004
P15;Player 15;16 4 2005
P16;Player 16;17 5 2006
P17;Player 17;18 6 2007
P18;Player 18;19 7 2008
P19;Player 19;20 8 2009
P20;Player 20;21 9 2010
P21;Player 21;22 10 2011
P22;Player 22;23 11 2012
P23;Player 23;24 12 2013
P24;Player 24;25 1 2014
P25;Player 25;26 2 2015
P26;Player 26;27 3 2016
P27;Player 27;28 4 2017
P28;Player 28;1 5 2018
P29;Player 29;2 6 2019
P30;Player 30;3 7 2020`,`ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;30
P01;Player 1;2 2 1991
P02;Player 2;3 3 1992
P03;Player 3;4 4 1993
P04;Player 4;5 5 1994
P05;Player 5;6 6 1995
P06;Player 6;7 7 1996
P07;Player 7;8 8 1997
P08;Player 8;9 9 1998
P09;Player 9;10 10 1999
P10;Player 10;11 11 2000
P11;Player 11;12 12 2001
P12;Player 12;13 1 2002
P13;Player 13;14 2 2003
P14;Player 14;15 3 2004
P15;Player 15;16 4 2005
P16;Player 16;17 5 2006
P17;Player 17;18 6 2007
P18;Player 18;19 7 2008
P19;Player 19;20 8 2009
P20;Player 20;21 9 2010
P21;Player 21;22 10 2011
P22;Player 22;23 11 2012
P23;Player 23;24 12 2013
P24;Player 24;25 1 2014
P25;Player 25;26 2 2015
P26;Player 26;27 3 2016
P27;Player 27;28 4 2017
P28;Player 28;1 5 2018
P29;Player 29;2 6 2019
P30;Player 30;3 7 2020`,"max"],["One field on each line",`A1234
Blue Sky
2
A
An
1 1 1999
B
Bao
3 2 2002`,`A1234;Blue Sky;2
A;An;1 1 1999
B;Bao;3 2 2002`,"layout"],["Everything on one line","A1234;Blue Sky;2;A;An;1 1 1999;B;Bao;3 2 2002",`A1234;Blue Sky;2
A;An;1 1 1999
B;Bao;3 2 2002`,"layout"],["Spaces around the fields and blank lines",`
A1234 ; Blue Sky ; 2

A ; An ; 1 1 1999

B ; Bao ; 3 2 2002
`,`A1234;Blue Sky;2
A;An;1 1 1999
B;Bao;3 2 2002`,"layout"],["Text where a number should be",`A1234;Blue Sky;two
A;An;1 1 1999
B;Bao;3 2 2002`,0,"bad"],["Almost a number",`A1234;Blue Sky;2
A;An;1 1 1999
B;Bao;3 2 200x`,0,"bad"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTk3NC4wWzoieXAiLF0wODAxWzoic3BldHMiLCIuc2Ryb2NlciBuIHNkbG9oIHRzaWwgZWhUIC5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICxucm9iLnggLHJleWFscC54ICxlZG9jLngodG5pcnAgICAgblw6bWFldCBuaSB4IHJvZm5cKSJcOyJcPXBlcyAsbiAsZW1hbiAsZGlfbWFldCh0bmlycG5cKSkpKSkodGlscHMubnJvYiAsdG5pKHBhbSooZXRhRCAscmV5YWxwICxlZG9jKHJleWFsUChkbmVwcGEubWFldCAgICBuXF1pICogMyArIDY6aSAqIDMgKyAzW3NkbGVpZiA9IG5yb2IgLHJleWFscCAsZWRvYyAgICBuXHJleWFscCBlbm8gb3QgZ25vbGViIHNkbGVpZiAzIHR4ZW4gZWh0ICMgICAgICAgICAgIDopbihlZ25hciBuaSBpIHJvZm5cXVsgPSBtYWV0blwpXTJbc2RsZWlmKHRuaSAsXTFbc2RsZWlmICxdMFtzZGxlaWYgPSBuICxlbWFuICxkaV9tYWV0blxuXG5cZXRhRCA6bnJvYiAgICBuXHJ0cyA6cmV5YWxwICAgIG5ccnRzIDplZG9jICAgIG5cOnJleWFsUCBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwiXH1yYWV5LmZsZXN7IH1odG5vbS5mbGVzeyB9eWFkLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHRuaSA6cmFleSAgICBuXHRuaSA6aHRub20gICAgblx0bmkgOnlhZCAgICBuXDpldGFEIHNzYWxjblxzc2FsY2F0YWRAblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNkcm9jZXIgZm8gdHNpbCBBIjoidCJ7WzoidHNpbCJ7"},614:{x:"Store the employee in a typed record.",in:"One record containing employee ID, name, decimal salary.",out:"Print the record in the same field order.",lim:"ID up to 5 characters, name up to 30, salary in [0, 10⁹].",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["Zero salary","A;An;0","A;An;0"],["Decimal salary","E07;Minh An;1234.5","E07;Minh An;1234.5"],["Upper limit","A1234;Bao;1000000000","A1234;Bao;1000000000"],["Salary 99.99","R1;Minh An;99.99","R1;Minh An;99.99"],["Salary 199.99","R2;Bao;199.99","R2;Bao;199.99"],["Salary 299.99","R3;An;299.99","R3;An;299.99"],["Salary 399.99","R4;Minh An;399.99","R4;Minh An;399.99"],["Salary 499.99","R5;Bao;499.99","R5;Bao;499.99"],["Salary 599.99","R6;An;599.99","R6;An;599.99"],["Salary 699.99","R7;Minh An;699.99","R7;Minh An;699.99"],["Salary 799.99","R8;Bao;799.99","R8;Bao;799.99"],["Salary 899.99","R9;An;899.99","R9;An;899.99"],["The longest name and the largest salary","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;1000000000","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;1000000000","max"],["One field on each line",`E07
Minh An
1234.5`,"E07;Minh An;1234.5","layout"],["Spaces around the fields and blank lines",`
E07 ; Minh An ; 1234.5
`,"E07;Minh An;1234.5","layout"],["Text where a number should be","E07;Minh An;high",0,"bad"],["Almost a number","E07;Minh An;1234,5",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTc5MS4wWzoieXAiLF04OTJbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICwpeXJhbGFzLmUod29ocyAsZW1hbi5lICxlZG9jLmUodG5pcnBuXCkpeXJhbGFzKHRhb2xmICxlbWFuICxlZG9jKGVleW9scG1FID0gZW5cc2RsZWlmID0geXJhbGFzICxlbWFuICxlZG9jblxuXG5cdGFvbGYgOnlyYWxhcyAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDplZXlvbHBtRSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNkbGVpZiBkZXB5dCBodGl3IHNzYWxjYXRhZCBBIjoidCJ7WzoidHNpbCJ7"},615:{x:"Read the applicant details and compute the total mark.",in:"One record containing ID, name, decimal math, physics and chemistry marks.",out:"Print the record in the same field order. Append the sum of the marks.",lim:"ID up to 5 characters, name up to 30, each mark in [0, 10].",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["All zero","A;An;0;0;0","A;An;0;0;0;0"],["Fractional mark","T1;Mai Anh;7.5;8;9","T1;Mai Anh;7.5;8;9;24.5"],["All marks are at the upper limit","X1234;Giang;10;10;10","X1234;Giang;10;10;10;30"],["Math mark 1","R1;Mai Anh;1;0;9","R1;Mai Anh;1;0;9;10"],["Math mark 2","R2;Giang;2;1;8","R2;Giang;2;1;8;11"],["Math mark 3","R3;An;3;2;7","R3;An;3;2;7;12"],["Math mark 4","R4;Mai Anh;4;3;6","R4;Mai Anh;4;3;6;13"],["Math mark 5","R5;Giang;5;4;5","R5;Giang;5;4;5;14"],["Math mark 6","R6;An;6;5;4","R6;An;6;5;4;15"],["Math mark 7","R7;Mai Anh;7;6;3","R7;Mai Anh;7;6;3;16"],["Math mark 8","R8;Giang;8;7;2","R8;Giang;8;7;2;17"],["Math mark 9","R9;An;9;8;1","R9;An;9;8;1;18"],["Marks with two decimals","T2;Giang;3.33;3.33;3.34","T2;Giang;3.33;3.33;3.34;10","other"],["The longest name","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;10;10;10","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;10;10;10;30","max"],["One field on each line",`T1
Mai Anh
7.5
8
9`,"T1;Mai Anh;7.5;8;9;24.5","layout"],["Spaces around the fields and blank lines",`
T1 ; Mai Anh ; 7.5 ; 8 ; 9
`,"T1;Mai Anh;7.5;8;9;24.5","layout"],["Text where a number should be","T1;Mai Anh;good;8;9",0,"bad"],["Almost a number","T1;Mai Anh;7.5;8;9.5.",0,"bad"]],s:"fTUxOiJ0c2V0IiwwOiJmZXIiLF19XTYzMi4wWzoieXAiLF01MTRbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICwpeXJ0c2ltZWhjLmEgKyBzY2lzeWhwLmEgKyBodGFtLmEod29ocyAsKXlydHNpbWVoYy5hKHdvaHMgLClzY2lzeWhwLmEod29ocyAsKWh0YW0uYSh3b2hzICxlbWFuLmEgLGVkb2MuYSh0bmlycG5cKSl5cnRzaW1laGModGFvbGYgLClzY2lzeWhwKHRhb2xmICwpaHRhbSh0YW9sZiAsZW1hbiAsZWRvYyh0bmFjaWxwcEEgPSBhblxzZGxlaWYgPSB5cnRzaW1laGMgLHNjaXN5aHAgLGh0YW0gLGVtYW4gLGVkb2NuXG5cblx0YW9sZiA6eXJ0c2ltZWhjICAgIG5cdGFvbGYgOnNjaXN5aHAgICAgblx0YW9sZiA6aHRhbSAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDp0bmFjaWxwcEEgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzZGxlaWYgZGVweXQgaHRpdyBzc2FsY2F0YWQgQSI6InQie1s6InRzaWwiew=="},616:{x:"Store the thesis in a typed record.",in:"One record containing ID, title, student, supervisor, integer year.",out:"Print the record in the same field order.",lim:"ID up to 10 characters, title up to 100, each name up to 30. Year 1 to 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["First year","A;AI;An;Le;1","A;AI;An;Le;1"],["Multiple words","LV012;River Travel;Mai Anh;Bao Le;2026","LV012;River Travel;Mai Anh;Bao Le;2026"],["Last year","ABCDEFGHIJ;Math;Nam;Long;9999","ABCDEFGHIJ;Math;Nam;Long;9999"],["Year 2011","R1;River Travel;Mai Anh;Bao Le;2011","R1;River Travel;Mai Anh;Bao Le;2011"],["Year 2012","R2;Math;Nam;Long;2012","R2;Math;Nam;Long;2012"],["Year 2013","R3;AI;An;Le;2013","R3;AI;An;Le;2013"],["Year 2014","R4;River Travel;Mai Anh;Bao Le;2014","R4;River Travel;Mai Anh;Bao Le;2014"],["Year 2015","R5;Math;Nam;Long;2015","R5;Math;Nam;Long;2015"],["Year 2016","R6;AI;An;Le;2016","R6;AI;An;Le;2016"],["Year 2017","R7;River Travel;Mai Anh;Bao Le;2017","R7;River Travel;Mai Anh;Bao Le;2017"],["Year 2018","R8;Math;Nam;Long;2018","R8;Math;Nam;Long;2018"],["Year 2019","R9;AI;An;Le;2019","R9;AI;An;Le;2019"],["The longest title and names","ABCDEFGHIJ;Very long title Very long title Very long title Very long title Very long title Very long title end.;Nguyen Thi Minh Khai Ha Noi VN;Nguyen Thi Minh Khai Ha Noi VN;9999","ABCDEFGHIJ;Very long title Very long title Very long title Very long title Very long title Very long title end.;Nguyen Thi Minh Khai Ha Noi VN;Nguyen Thi Minh Khai Ha Noi VN;9999","max"],["One field on each line",`LV012
River Travel
Mai Anh
Bao Le
2026`,"LV012;River Travel;Mai Anh;Bao Le;2026","layout"],["Spaces around the fields and blank lines",`
LV012 ; River Travel ; Mai Anh ; Bao Le ; 2026
`,"LV012;River Travel;Mai Anh;Bao Le;2026","layout"],["Text where a number should be","LV012;River Travel;Mai Anh;Bao Le;soon",0,"bad"],["Almost a number","LV012;River Travel;Mai Anh;Bao Le;2026.0",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTYyMi4wWzoieXAiLF0wMTRbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICxyYWV5LnQgLHJvc2l2cmVwdXMudCAsdG5lZHV0cy50ICxlbHRpdC50ICxlZG9jLnQodG5pcnBuXCkpcmFleSh0bmkgLHJvc2l2cmVwdXMgLHRuZWR1dHMgLGVsdGl0ICxlZG9jKHNpc2VoVCA9IHRuXHNkbGVpZiA9IHJhZXkgLHJvc2l2cmVwdXMgLHRuZWR1dHMgLGVsdGl0ICxlZG9jblxuXG5cdG5pIDpyYWV5ICAgIG5ccnRzIDpyb3NpdnJlcHVzICAgIG5ccnRzIDp0bmVkdXRzICAgIG5ccnRzIDplbHRpdCAgICBuXHJ0cyA6ZWRvYyAgICBuXDpzaXNlaFQgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNkbGVpZiBkZXB5dCBodGl3IHNzYWxjYXRhZCBBIjoidCJ7WzoidHNpbCJ7"},617:{x:"Read the student details and compute the average mark.",in:"One record containing name, integer marks for math and literature.",out:"Print the record in the same field order. Append the arithmetic mean of the marks.",lim:"Name up to 30 characters, both marks in [0, 10].",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["All zero","An;0;0","An;0;0;0"],["Half mark","Le Mai;8;9","Le Mai;8;9;8.5"],["All marks are at the upper limit","Hoa;10;10","Hoa;10;10;10"],["Math mark 1","Bo;1;0","Bo;1;0;0.5"],["Math mark 2","Cy;2;1","Cy;2;1;1.5"],["Math mark 3","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5"],["Math mark 4","E;4;3","E;4;3;3.5"],["Math mark 5","Fin;5;4","Fin;5;4;4.5"],["Math mark 6","G;6;5","G;6;5;5.5"],["Math mark 7","Ho;7;6","Ho;7;6;6.5"],["Math mark 8","Ina;8;7","Ina;8;7;7.5"],["Math mark 9","J;9;8","J;9;8;8.5"],["The longest name","Nguyen Thi Minh Khai Ha Noi VN;10;9","Nguyen Thi Minh Khai Ha Noi VN;10;9;9.5","max"],["One field on each line",`Le Mai
8
9`,"Le Mai;8;9;8.5","layout"],["Spaces around the fields and blank lines",`
Le Mai ; 8 ; 9
`,"Le Mai;8;9;8.5","layout"],["Text where a number should be","Le Mai;eight;9",0,"bad"],["Almost a number","Le Mai;8;9.5",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTM5MS4wWzoieXAiLF04OTJbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICwpMiAvICllcnV0YXJldGlsLnMgKyBodGFtLnMoKHdvaHMgLGVydXRhcmV0aWwucyAsaHRhbS5zICxlbWFuLnModG5pcnBuXCkpZXJ1dGFyZXRpbCh0bmkgLClodGFtKHRuaSAsZW1hbih0bmVkdXRTID0gc25cc2RsZWlmID0gZXJ1dGFyZXRpbCAsaHRhbSAsZW1hbm5cblxuXHRuaSA6ZXJ1dGFyZXRpbCAgICBuXHRuaSA6aHRhbSAgICBuXHJ0cyA6ZW1hbiAgICBuXDp0bmVkdXRTIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2RsZWlmIGRlcHl0IGh0aXcgc3NhbGNhdGFkIEEiOiJ0IntbOiJ0c2lsIns="},618:{x:"Read a class record and its roster.",in:"Class name and count n on line 1. Then n records with name and two integer marks for math and literature.",out:"Print the header followed by the records in order. Append each student’s mean to their record.",lim:"Class name up to 30 characters, 0 ≤ n ≤ 50. Name up to 30 characters, both marks in [0, 10].",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["Empty class","A;0","A;0"],["The class has one student",`Grade 1;1
Mai;7;8`,`Grade 1;1
Mai;7;8;7.5`],["Two student records in input order",`K12;2
An;0;0
Bao;10;10`,`K12;2
An;0;0;0
Bao;10;10;10`],["Math mark 1",`Group 0;1
Bo;1;0`,`Group 0;1
Bo;1;0;0.5`],["Math mark 2",`Group 1;2
Cy;2;1
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2`,`Group 1;2
Cy;2;1;1.5
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5`],["Math mark 3",`Group 2;1
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2`,`Group 2;1
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5`],["Math mark 4",`Group 3;2
E;4;3
Fin;5;4`,`Group 3;2
E;4;3;3.5
Fin;5;4;4.5`],["Math mark 5",`Group 4;1
Fin;5;4`,`Group 4;1
Fin;5;4;4.5`],["Math mark 6",`Group 5;2
G;6;5
Ho;7;6`,`Group 5;2
G;6;5;5.5
Ho;7;6;6.5`],["Math mark 7",`Group 6;1
Ho;7;6`,`Group 6;1
Ho;7;6;6.5`],["Math mark 8",`Group 7;2
Ina;8;7
J;9;8`,`Group 7;2
Ina;8;7;7.5
J;9;8;8.5`],["The largest class",`Nguyen Thi Minh Khai Ha Noi VN;50
Student 1;1;7
Student 2;2;3
Student 3;3;10
Student 4;4;6
Student 5;5;2
Student 6;6;9
Student 7;7;5
Student 8;8;1
Student 9;9;8
Student 10;10;4
Student 11;0;0
Student 12;1;7
Student 13;2;3
Student 14;3;10
Student 15;4;6
Student 16;5;2
Student 17;6;9
Student 18;7;5
Student 19;8;1
Student 20;9;8
Student 21;10;4
Student 22;0;0
Student 23;1;7
Student 24;2;3
Student 25;3;10
Student 26;4;6
Student 27;5;2
Student 28;6;9
Student 29;7;5
Student 30;8;1
Student 31;9;8
Student 32;10;4
Student 33;0;0
Student 34;1;7
Student 35;2;3
Student 36;3;10
Student 37;4;6
Student 38;5;2
Student 39;6;9
Student 40;7;5
Student 41;8;1
Student 42;9;8
Student 43;10;4
Student 44;0;0
Student 45;1;7
Student 46;2;3
Student 47;3;10
Student 48;4;6
Student 49;5;2
Student 50;6;9`,`Nguyen Thi Minh Khai Ha Noi VN;50
Student 1;1;7;4
Student 2;2;3;2.5
Student 3;3;10;6.5
Student 4;4;6;5
Student 5;5;2;3.5
Student 6;6;9;7.5
Student 7;7;5;6
Student 8;8;1;4.5
Student 9;9;8;8.5
Student 10;10;4;7
Student 11;0;0;0
Student 12;1;7;4
Student 13;2;3;2.5
Student 14;3;10;6.5
Student 15;4;6;5
Student 16;5;2;3.5
Student 17;6;9;7.5
Student 18;7;5;6
Student 19;8;1;4.5
Student 20;9;8;8.5
Student 21;10;4;7
Student 22;0;0;0
Student 23;1;7;4
Student 24;2;3;2.5
Student 25;3;10;6.5
Student 26;4;6;5
Student 27;5;2;3.5
Student 28;6;9;7.5
Student 29;7;5;6
Student 30;8;1;4.5
Student 31;9;8;8.5
Student 32;10;4;7
Student 33;0;0;0
Student 34;1;7;4
Student 35;2;3;2.5
Student 36;3;10;6.5
Student 37;4;6;5
Student 38;5;2;3.5
Student 39;6;9;7.5
Student 40;7;5;6
Student 41;8;1;4.5
Student 42;9;8;8.5
Student 43;10;4;7
Student 44;0;0;0
Student 45;1;7;4
Student 46;2;3;2.5
Student 47;3;10;6.5
Student 48;4;6;5
Student 49;5;2;3.5
Student 50;6;9;7.5`,"max"],["One field on each line",`K12
2
An
0
0
Bao
10
10`,`K12;2
An;0;0;0
Bao;10;10;10`,"layout"],["Everything on one line","K12;2;An;0;0;Bao;10;10",`K12;2
An;0;0;0
Bao;10;10;10`,"layout"],["Spaces around the fields and blank lines",`
K12 ; 2

An ; 0 ; 0

Bao ; 10 ; 10
`,`K12;2
An;0;0;0
Bao;10;10;10`,"layout"],["Text where a number should be",`K12;x
An;0;0
Bao;10;10`,0,"bad"],["Almost a number",`K12;2
An;0;0
Bao;10;1O`,0,"bad"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTExMy4wWzoieXAiLF00OThbOiJzcGV0cyIsIi5zZHJvY2VyIG4gc2Rsb2ggdHNpbCBlaFQgLnJldGNhcmFoYyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IG1laHQgZ25pdG5pcnAgZG5hIHNkbGVpZiBlaHQgZ25pcm90cyAsdGkgZ25pdHRpbHBTIC50dXBuaSBlaHQgZm8gaHRnbmVsIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCkiXDsiXD1wZXMgLCkyIC8gKWVydXRhcmV0aWwueCArIGh0YW0ueCgod29ocyAsZXJ1dGFyZXRpbC54ICxodGFtLnggLHRuZWR1dHMueCh0bmlycCAgICBuXDpwdW9yZyBuaSB4IHJvZm5cKSJcOyJcPXBlcyAsbiAsZW1hbih0bmlycG5cKSkpZXJ1dGFyZXRpbCh0bmkgLClodGFtKHRuaSAsdG5lZHV0cyh0bmVkdXRTKGRuZXBwYS5wdW9yZyAgICBuXF1pICogMyArIDU6aSAqIDMgKyAyW3NkbGVpZiA9IGVydXRhcmV0aWwgLGh0YW0gLHRuZWR1dHMgICAgblx0bmVkdXRzIGVubyBvdCBnbm9sZWIgc2RsZWlmIDMgdHhlbiBlaHQgIyAgICAgICAgICAgOiluKGVnbmFyIG5pIGkgcm9mblxdWyA9IHB1b3JnblwpXTFbc2RsZWlmKHRuaSAsXTBbc2RsZWlmID0gbiAsZW1hbm5cblxuXHRuaSA6ZXJ1dGFyZXRpbCAgICBuXHRuaSA6aHRhbSAgICBuXHJ0cyA6dG5lZHV0cyAgICBuXDp0bmVkdXRTIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblxvb3QgLHNkbGVpZiBzZXRhcmFwZXMgZW5pbCB3ZW4gYSAjICAgXSkocGlydHMuZiBmaSApIlw7IlwodGlscHMuKSJcOyJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBuaSBmIHJvZiApKHBpcnRzLmZbID0gc2RsZWlmblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2Ryb2NlciBmbyB0c2lsIEEiOiJ0IntbOiJ0c2lsIns="},619:{x:"Store the savings account in a typed record.",in:"One record containing ID, savings type, customer, integer identity number, opening date, decimal deposit.",out:"Print the record in the same field order.",lim:"Lengths up to 5, 10 and 30 characters respectively. Identity 1 to 2147483647, deposit in [0, 10¹²]. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,real:1e-6,txt:1,t:[["Zero deposit","A;Flex;An;1;1 1 2024;0","A;Flex;An;1;1 1 2024;0"],["Leap date","ST123;Fixed;Mai Anh;1234;29 2 2024;22.5","ST123;Fixed;Mai Anh;1234;29 2 2024;22.5"],["Maximum deposit","Z;Long;Binh;2147483647;31 12 2026;1000000000000","Z;Long;Binh;2147483647;31 12 2026;1000000000000"],["Deposit 100.25","R1;Fixed;Mai Anh;1234;29 2 2024;100.25","R1;Fixed;Mai Anh;1234;29 2 2024;100.25"],["Deposit 200.5","R2;Long;Binh;2147483647;31 12 2026;200.5","R2;Long;Binh;2147483647;31 12 2026;200.5"],["Deposit 300.75","R3;Flex;An;1;1 1 2024;300.75","R3;Flex;An;1;1 1 2024;300.75"],["Deposit 401.0","R4;Fixed;Mai Anh;1234;29 2 2024;401.0","R4;Fixed;Mai Anh;1234;29 2 2024;401"],["Deposit 501.25","R5;Long;Binh;2147483647;31 12 2026;501.25","R5;Long;Binh;2147483647;31 12 2026;501.25"],["Deposit 601.5","R6;Flex;An;1;1 1 2024;601.5","R6;Flex;An;1;1 1 2024;601.5"],["Deposit 701.75","R7;Fixed;Mai Anh;1234;29 2 2024;701.75","R7;Fixed;Mai Anh;1234;29 2 2024;701.75"],["Deposit 802.0","R8;Long;Binh;2147483647;31 12 2026;802.0","R8;Long;Binh;2147483647;31 12 2026;802"],["Deposit 902.25","R9;Flex;An;1;1 1 2024;902.25","R9;Flex;An;1;1 1 2024;902.25"],["The longest names and the largest numbers","ZZZZZ;ABCDEFGHIJ;Nguyen Thi Minh Khai Ha Noi VN;2147483647;31 12 9999;1000000000000","ZZZZZ;ABCDEFGHIJ;Nguyen Thi Minh Khai Ha Noi VN;2147483647;31 12 9999;1000000000000","max"],["The smallest numbers","A;B;C;1;1 1 1;0","A;B;C;1;1 1 1;0","min"],["One field on each line",`ST123
Fixed
Mai Anh
1234
29 2 2024
22.5`,"ST123;Fixed;Mai Anh;1234;29 2 2024;22.5","layout"],["Spaces around the fields and blank lines",`
ST123 ; Fixed ; Mai Anh ; 1234 ; 29 2 2024 ; 22.5
`,"ST123;Fixed;Mai Anh;1234;29 2 2024;22.5","layout"],["Text where a number should be","ST123;Fixed;Mai Anh;id;29 2 2024;22.5",0,"bad"],["Almost a number","ST123;Fixed;Mai Anh;1234;29 2 2024;22..5",0,"bad"]],s:"fTUxOiJ0c2V0IiwwOiJmZXIiLF19XTUuMFs6InlwIixdMjI3Wzoic3BldHMiLCIucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgbWVodCBnbml0bmlycCBkbmEgc2RsZWlmIGVodCBnbmlyb3RzICx0aSBnbml0dGlscFMgLnR1cG5pIGVodCBmbyBodGduZWwgZWh0IHNpIEwiOiJ5aHciLCIpTChPIjoiZWNhcHMiLCIpTChPIjoiZW1pdCIsIm5cKSJcOyJcPXBlcyAsKXRpc29wZWQuYSh3b2hzICxkZW5lcG8uYSAseXRpdG5lZGkuYSAscmVtb3RzdWMuYSAsZG5pay5hICxlZG9jLmEodG5pcnBuXCkpdGlzb3BlZCh0YW9sZiAsKSkpKHRpbHBzLmRlbmVwbyAsdG5pKHBhbSooZXRhRCAsKXl0aXRuZWRpKHRuaSAscmVtb3RzdWMgLGRuaWsgLGVkb2ModG51b2NjQSA9IGFuXHNkbGVpZiA9IHRpc29wZWQgLGRlbmVwbyAseXRpdG5lZGkgLHJlbW90c3VjICxkbmlrICxlZG9jblxuXG5cdGFvbGYgOnRpc29wZWQgICAgblxldGFEIDpkZW5lcG8gICAgblx0bmkgOnl0aXRuZWRpICAgIG5ccnRzIDpyZW1vdHN1YyAgICBuXHJ0cyA6ZG5payAgICBuXHJ0cyA6ZWRvYyAgICBuXDp0bnVvY2NBIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCJcfXJhZXkuZmxlc3sgfWh0bm9tLmZsZXN7IH15YWQuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cdG5pIDpyYWV5ICAgIG5cdG5pIDpodG5vbSAgICBuXHRuaSA6eWFkICAgIG5cOmV0YUQgc3NhbGNuXHNzYWxjYXRhZEBuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cb290ICxzZGxlaWYgc2V0YXJhcGVzIGVuaWwgd2VuIGEgIyAgIF0pKHBpcnRzLmYgZmkgKSJcOyJcKHRpbHBzLikiXDsiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgbmkgZiByb2YgKShwaXJ0cy5mWyA9IHNkbGVpZm5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNkbGVpZiBkZXB5dCBodGl3IHNzYWxjYXRhZCBBIjoidCJ7WzoidHNpbCJ7"},620:{x:"Store the agency in a typed record.",in:"One record containing ID, name, integer phone number, start date, address, email.",out:"Print the record in the same field order.",lim:"ID up to 5 characters, name up to 30, address and email up to 50 each. Phone 1 to 2147483647. Valid Gregorian dates, years 1 through 9999.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
`,txt:1,t:[["Smallest phone","A;An;1;1 1 2001;Hue;a@x.co","A;An;1;1 1 2001;Hue;a@x.co"],["Leap date","DL2;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn","DL2;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn"],["Maximum phone","Q1234;Bay;2147483647;31 12 2026;Da Lat;y@x.vn","Q1234;Bay;2147483647;31 12 2026;Da Lat;y@x.vn"],["Phone 123456","R1;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn","R1;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn"],["Phone 246912","R2;Bay;246912;31 12 2026;Da Lat;y@x.vn","R2;Bay;246912;31 12 2026;Da Lat;y@x.vn"],["Phone 370368","R3;An;370368;1 1 2001;Hue;a@x.co","R3;An;370368;1 1 2001;Hue;a@x.co"],["Phone 493824","R4;Sun Tours;493824;29 2 2024;Ha Noi;a+b@x.vn","R4;Sun Tours;493824;29 2 2024;Ha Noi;a+b@x.vn"],["Phone 617280","R5;Bay;617280;31 12 2026;Da Lat;y@x.vn","R5;Bay;617280;31 12 2026;Da Lat;y@x.vn"],["Phone 740736","R6;An;740736;1 1 2001;Hue;a@x.co","R6;An;740736;1 1 2001;Hue;a@x.co"],["Phone 864192","R7;Sun Tours;864192;29 2 2024;Ha Noi;a+b@x.vn","R7;Sun Tours;864192;29 2 2024;Ha Noi;a+b@x.vn"],["Phone 987648","R8;Bay;987648;31 12 2026;Da Lat;y@x.vn","R8;Bay;987648;31 12 2026;Da Lat;y@x.vn"],["Phone 1111104","R9;An;1111104;1 1 2001;Hue;a@x.co","R9;An;1111104;1 1 2001;Hue;a@x.co"],["The longest texts and the largest phone number","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;2147483647;31 12 9999;Nguyen Thi Minh Khai Ha Noi VN Abcdefghij Klmnopqr;aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@x.vn","ZZZZZ;Nguyen Thi Minh Khai Ha Noi VN;2147483647;31 12 9999;Nguyen Thi Minh Khai Ha Noi VN Abcdefghij Klmnopqr;aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@x.vn","max"],["One field on each line",`DL2
Sun Tours
123456
29 2 2024
Ha Noi
a+b@x.vn`,"DL2;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn","layout"],["Spaces around the fields and blank lines",`
DL2 ; Sun Tours ; 123456 ; 29 2 2024 ; Ha Noi ; a+b@x.vn
`,"DL2;Sun Tours;123456;29 2 2024;Ha Noi;a+b@x.vn","layout"],["Text where a number should be","DL2;Sun Tours;call us;29 2 2024;Ha Noi;a+b@x.vn",0,"bad"],["Almost a number","DL2;Sun Tours;123-456;29 2 2024;Ha Noi;a+b@x.vn",0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTk1NC4wWzoieXAiLF0wMjdbOiJzcGV0cyIsIi5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbm8gZWthdCBtZWh0IGduaXRuaXJwIGRuYSBzZGxlaWYgZWh0IGduaXJvdHMgLHRpIGduaXR0aWxwUyAudHVwbmkgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlw7Ilw9cGVzICxsaWFtZS5hICxzc2VyZGRhLmEgLHRyYXRzLmEgLGVub2hwLmEgLGVtYW4uYSAsZWRvYy5hKHRuaXJwblwpbGlhbWUgLHNzZXJkZGEgLCkpKSh0aWxwcy50cmF0cyAsdG5pKHBhbSooZXRhRCAsKWVub2hwKHRuaSAsZW1hbiAsZWRvYyh5Y25lZ0EgPSBhblxzZGxlaWYgPSBsaWFtZSAsc3NlcmRkYSAsdHJhdHMgLGVub2hwICxlbWFuICxlZG9jblxuXG5ccnRzIDpsaWFtZSAgICBuXHJ0cyA6c3NlcmRkYSAgICBuXGV0YUQgOnRyYXRzICAgIG5cdG5pIDplbm9ocCAgICBuXHJ0cyA6ZW1hbiAgICBuXHJ0cyA6ZWRvYyAgICBuXDp5Y25lZ0Egc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cIlx9cmFleS5mbGVzeyB9aHRub20uZmxlc3sgfXlhZC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx0bmkgOnJhZXkgICAgblx0bmkgOmh0bm9tICAgIG5cdG5pIDp5YWQgICAgblw6ZXRhRCBzc2FsY25cc3NhbGNhdGFkQG5cblxuXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzZGxlaWYgZGVweXQgaHRpdyBzc2FsY2F0YWQgQSI6InQie1s6InRzaWwiew=="}};
