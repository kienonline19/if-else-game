EX_BODY[8]={475:{x:"Define a record for a fraction and read its fields.",in:"Integers p, q representing p/q.",out:"Print all fields in input order.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["The fraction has a zero numerator","0 5","0 5"],["Reducible","-6 8","-6 8"],["Negative divisor","3 -4","3 -4"],["Both fields equal one","1 1","1 1"],["Negative integer","-1 1","-1 1"],["Zero with a negative denominator","0 -1","0 -1"],["Small positive","1 1000000","1 1000000"],["Top numerator bound","1000000 1","1000000 1"],["Both fields are negative","-2 -4","-2 -4"],["Reducible with negative denominator","12 -18","12 -18"],["Proper fraction","2 3","2 3"],["Equal parts","8 8","8 8"],["Zero reducible","0 10","0 10"],["Negative values","-7 -3","-7 -3","neg"],["Largest allowed values","1000000 1000000","1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000 -1000000","min"],["Largest and smallest values in turn","1000000 -1000000","1000000 -1000000","max"],["Smallest and largest values in turn","-1000000 1000000","-1000000 1000000","neg"],["One value on each line",`0
5`,"0 5","layout"],["Extra spaces and blank lines",`
0   5
`,"0 5","layout"],["The same numbers, written in unusual ways","-0 005","0 5","odd"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 12x",0,"bad"],["p is just below its limits","-1000001 5",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjcxLjBbOiJ5cCIsXTA0Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLmYgLHAuZih0bmlycG5cKXEgLHAobm9pdGNhckYgPSBmblxuXG5cdG5pIDpxICAgIG5cdG5pIDpwICAgIG5cOm5vaXRjYXJGIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBxIHJvIHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwID0hIHEgZG5hIDYqKjAxID08IHEgPTwgNioqMDEtIGRuYSA2KiowMSA9PCBwID08IDYqKjAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTM0MDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcS5mICxwLmYodG5pcnBuXClxICxwKG5vaXRjYXJGID0gZm5cblxuXHEgPSBxLmZsZXMgICAgICAgIG5ccCA9IHAuZmxlcyAgICAgICAgblw6KXEgLHAgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOm5vaXRjYXJGIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHEgcm8gcCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAgPSEgcSBkbmEgNioqMDEgPTwgcSA9PCA2KiowMS0gZG5hIDYqKjAxID08IHAgPTwgNioqMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},476:{x:"Define a record for a mixed number and read its fields.",in:"Integers w, p, q representing w + p/q.",out:"Print all fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
if not (-10**4 <= w <= 10**4 and -10**4 <= p <= 10**4 and 1 <= q <= 10**4):
    raise ValueError("w, p or q is out of range")
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways","-0 +0 +01","0 0 1","odd"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 3.5 1",0,"bad"],["w is just below its limits","-10001 0 1",0,"out"],["p is just above its limits","0 10001 1",0,"out"],["The denominator is 0","0 0 0",0,"out"],["q is just above its limits","0 0 10001",0,"out"],["The denominator is negative","0 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number with 31 digits","0 0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjgxLjBbOiJ5cCIsXTg5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLnJlYm11biAscC5yZWJtdW4gLHcucmVibXVuKHRuaXJwblwpcSAscCAsdyhyZWJtdU5kZXhpTSA9IHJlYm11bm5cblxuXHRuaSA6cSAgICBuXHRuaSA6cCAgICBuXHRuaSA6dyAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICx3Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgcSA9PCAxIGRuYSA0KiowMSA9PCBwID08IDQqKjAxLSBkbmEgNCoqMDEgPTwgdyA9PCA0KiowMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV03NDAwLjBbOiJ5cCIsXTExWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXEucmVibXVuICxwLnJlYm11biAsdy5yZWJtdW4odG5pcnBuXClxICxwICx3KHJlYm11TmRleGlNID0gcmVibXVublxuXG5ccSA9IHEuZmxlcyAgICAgICAgblxwID0gcC5mbGVzICAgICAgICBuXHcgPSB3LmZsZXMgICAgICAgIG5cOilxICxwICx3ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBxIHJvIHAgLHciXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCBxID08IDEgZG5hIDQqKjAxID08IHAgPTwgNCoqMDEtIGRuYSA0KiowMSA9PCB3ID08IDQqKjAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRuaShwYW0gPSBxICxwICx3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},477:{x:"Define a record for a point in the plane and read its fields.",in:"Decimal coordinates x, y.",out:"Print all fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 -3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["x = 0, y < 0","0 -4","0 -4","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 two",0,"bad"],["Almost a number","0 4..5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzgxLjBbOiJ5cCIsXTA0Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnkgICAgblx0YW9sZiA6eCAgICBuXDp0bmlvUCBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTg0MDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeS50bmlvcCAseC50bmlvcCh0bmlycG5cKXkgLHgodG5pb1AgPSB0bmlvcG5cblxuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHkgcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgeSA9PCAwMDAxLSBkbmEgMDAwMSA9PCB4ID08IDAwMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},478:{x:"Define a record for a point in space and read its fields.",in:"Decimal coordinates x, y, z.",out:"Print all fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 2"],["Positive coordinates","1 1 1","1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","-2.5 -4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 -3 0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","6.75 -8 -2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDAyLjBbOiJ5cCIsXTQwM1s6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6LnRuaW9wICx5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeiAseSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnogICAgblx0YW9sZiA6eSAgICBuXHRhb2xmIDp4ICAgIG5cOnRuaW9QIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV02NTAwLjBbOiJ5cCIsXTcxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXoudG5pb3AgLHkudG5pb3AgLHgudG5pb3AodG5pcnBuXCl6ICx5ICx4KHRuaW9QID0gdG5pb3BuXG5cblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHogcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV0zOlthdGFkICx0YW9sZihwYW0gPSB6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},479:{x:"Define a record for a monomial and read its fields.",in:"Integers a, n for axⁿ.",out:"Print all fields in input order.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n = map(int, data[:2])
if not (-100 <= a <= 100 and 0 <= n <= 30):
    raise ValueError("a or n is out of range")
`,t:[["Zero","0 0","0 0"],["Linear","-1 1","-1 1"],["Higher degree","3 5","3 5"],["Unit constant","1 0","1 0"],["Negative constant","-1 0","-1 0"],["Zero factor","0 9","0 9"],["Linear","1 1","1 1"],["Square","-2 2","-2 2"],["Cube","3 3","3 3"],["Both bounds","-100 30","-100 30","neg"],["Maximum coefficient","100 1","100 1"],["Largest degree","1 30","1 30"],["Negative values","-7 3","-7 3","neg"],["Largest allowed values","100 30","100 30","max"],["Smallest allowed values","-100 0","-100 0","min"],["Largest and smallest values in turn","100 0","100 0","max"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways","-0 +0","0 0","odd"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"],["a is just below its limits","-101 0",0,"out"],["a is just above its limits","101 0",0,"out"],["n is just below its limits","0 -1",0,"out"],["n is just above its limits","0 31",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTgxLjBbOiJ5cCIsXTA0Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCluLm1yZXQgLGEubXJldCh0bmlycG5cKW4gLGEobGFpbW9ub00gPSBtcmV0blxuXG5cdG5pIDpuICAgIG5cdG5pIDphICAgIG5cOmxhaW1vbm9NIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIHJvIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMyA9PCBuID08IDAgZG5hIDAwMSA9PCBhID08IDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gbiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV02NDAwLjBbOiJ5cCIsXTAxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKW4ubXJldCAsYS5tcmV0KHRuaXJwblwpbiAsYShsYWltb25vTSA9IG1yZXRuXG5cblxuID0gbi5mbGVzICAgICAgICBuXGEgPSBhLmZsZXMgICAgICAgIG5cOiluICxhICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpsYWltb25vTSBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIHJvIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMyA9PCBuID08IDAgZG5hIDAwMSA9PCBhID08IDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gbiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},480:{x:"Store a polynomial and report its degree and coefficients.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀.",out:"Print the same fields in descending degree order.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
if not (0 <= n <= 20 and len(p) == n + 1 and (p[0] != 0 or n == 0)):
    raise ValueError("the degree is wrong")
if min(p) < -100 or max(p) > 100:
    raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Zero polynomial","0 0","0 0","zero"],["Linear","1 1 -2","1 1 -2"],["Missing power","3 -1 0 2 3","3 -1 0 2 3"],["Constant","0 1","0 1"],["Linear through zero","1 1 0","1 1 0"],["Negative slope","1 -2 1","1 -2 1"],["Two simple roots","2 1 0 -1","2 1 0 -1"],["Repeated root","2 1 -2 1","2 1 -2 1"],["Missing terms","3 2 0 0 -4","3 2 0 0 -4"],["Four simple roots","4 1 0 -5 0 4","4 1 0 -5 0 4"],["Negative quadratic","2 -1 0 -1","2 -1 0 -1"],["Triple zero","3 1 0 0 0","3 1 0 0 0"],["Every coefficient is negative","3 -2 -5 -1 -7","3 -2 -5 -1 -7","neg"],["Highest degree, largest coefficients","20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100","20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100","max"],["Highest degree, smallest coefficients","20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100","20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100","min"],["Largest and smallest coefficients in turn","20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100","20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100","max"],["A constant","0 -100","0 -100","one"],["Only the highest power","20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["Zeros between the coefficients","5 2 0 0 -3 0 0","5 2 0 0 -3 0 0","zero"],["One value on each line",`3
-1
0
2
3`,"3 -1 0 2 3","layout"],["Extra spaces and blank lines",`
3   -1   0   2   3
`,"3 -1 0 2 3","layout"],["The same numbers, written in unusual ways","+3 -01 -0 +2 003","3 -1 0 2 3","odd"],["Text where a number should be","3 -1 0 2 five",0,"bad"],["Almost a number","3 -1 2.0 2 3",0,"bad"],["A number just below the limits","3 -101 0 2 3",0,"out"],["A number just above the limits","3 -1 0 2 101",0,"out"],["A negative degree","-1",0,"out"],["The degree is just above its limits","21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",0,"out"],["The leading coefficient is 0","2 0 3 -1",0,"out"],["No input at all","",0,"miss"],["A coefficient is missing","3 1 2 5",0,"miss"],["A number with 31 digits","3 -1 0 2 -1000000000000000000000000000000",0,"over"],["A degree with 31 digits","1000000000000000000000000000000 -1 0 2 3",0,"over"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTU4MDAuMFs6InlwIixdNjlbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCB0c2lsIGVoVCAuc3RuZWljaWZmZW9jIDEgKyBuIGVodCBmbyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClzdG5laWNpZmZlb2MueWxvcCogLGVlcmdlZC55bG9wKHRuaXJwblwpcCAsbihsYWltb255bG9QID0geWxvcG5cblxuXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgIyAgIHN0bmVpY2lmZmVvYyA9IHN0bmVpY2lmZmVvYy5mbGVzICAgICAgICBuXGVlcmdlZCA9IGVlcmdlZC5mbGVzICAgICAgICBuXDopc3RuZWljaWZmZW9jICxlZXJnZWQgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmxhaW1vbnlsb1Agc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgdG5laWNpZmZlb2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAxID4gKXAoeGFtIHJvIDAwMS0gPCApcChuaW0gZmluXCkiXGdub3J3IHNpIGVlcmdlZCBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpMCA9PSBuIHJvIDAgPSEgXTBbcCggZG5hIDEgKyBuID09IClwKG5lbCBkbmEgMDIgPTwgbiA9PCAwKCB0b24gZmluXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgLFAgIyAgICAgICkpXTIgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gcG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgYSBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},481:{x:"Define a record for a date and read its fields.",in:"A date in day, month, year order.",out:"Print all fields in input order.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys
from datetime import date

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
date(y, m, d)                # stops with a ValueError if there is no such date
`,t:[["The earliest valid date","1 1 1","1 1 1"],["February 29 is a valid date in this year","29 2 2000","29 2 2000"],["Last representable date","31 12 9999","31 12 9999"],["Second date","2 1 1","2 1 1"],["A century year that is not divisible by 400","28 2 1900","28 2 1900"],["March after 28 days","1 3 1900","1 3 1900"],["March after 29 days","1 3 2000","1 3 2000"],["End of April","30 4 2024","30 4 2024"],["Start of May","1 5 2024","1 5 2024"],["Year end","31 12 2023","31 12 2023"],["New year","1 1 2024","1 1 2024"],["Before leap day","28 2 2024","28 2 2024"],["Penultimate date","30 12 9999","30 12 9999"],["One value on each line",`1
1
1`,"1 1 1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"1 1 1","layout"],["The same numbers, written in unusual ways","+05 02 2024","5 2 2024","odd"],["Text where a number should be","1 1 abc",0,"bad"],["Almost a number","1 12x 1",0,"bad"],["29 February in a common year","29 2 2023",0,"out"],["29 February in a century year without a leap day","29 2 1900",0,"out"],["31 April","31 4 2024",0,"out"],["Day 0","0 5 2024",0,"out"],["A negative day","-5 5 2024",0,"out"],["Month 0","5 0 2024",0,"out"],["A negative month","5 -5 2024",0,"out"],["Month 13","1 13 2024",0,"out"],["Year 0","1 1 0",0,"out"],["A negative year","1 1 -2024",0,"out"],["Year 10000","1 1 10000",0,"out"],["No input at all","",0,"miss"],["The year is missing","29 2",0,"miss"],["A number with 31 digits","1 1 1000000000000000000000000000000",0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNjgxLjBbOiJ5cCIsXTYzMTFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeS55YWQgLG0ueWFkICxkLnlhZCh0bmlycG5cKXkgLG0gLGQoZXRhRCA9IHlhZG5cblxuXHRuaSA6eSAgICBuXHRuaSA6bSAgICBuXHRuaSA6ZCAgICBuXDpldGFEIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXGV0YWQgaGN1cyBvbiBzaSBlcmVodCBmaSByb3JyRWV1bGFWIGEgaHRpdyBzcG90cyAjICAgICAgICAgICAgICAgIClkICxtICx5KGV0YWRuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZXRhZCB0cm9wbWkgZW1pdGV0YWQgbW9yZm5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dMjUwMC4wWzoieXAiLF05NDhbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeS55YWQgLG0ueWFkICxkLnlhZCh0bmlycG5cKXkgLG0gLGQoZXRhRCA9IHlhZG5cblxuXHkgPSB5LmZsZXMgICAgICAgIG5cbSA9IG0uZmxlcyAgICAgICAgblxkID0gZC5mbGVzICAgICAgICBuXDopeSAsbSAsZCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZXRhRCBzc2FsY25cblxuXGV0YWQgaGN1cyBvbiBzaSBlcmVodCBmaSByb3JyRWV1bGFWIGEgaHRpdyBzcG90cyAjICAgICAgICAgICAgICAgIClkICxtICx5KGV0YWRuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZXRhZCB0cm9wbWkgZW1pdGV0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},482:{x:"Define a record for a line and read its fields.",in:"Decimals a, b, c for ax + by + c = 0.",out:"Print all fields in input order.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶. a and b cannot both be zero.",rd:`import sys

data = sys.stdin.read().split()
a, b, c = map(float, data[:3])
if not all(-10**6 <= v <= 10**6 for v in (a, b, c)):
    raise ValueError("a, b or c is out of range")
if a == b == 0:
    raise ValueError("a and b cannot both be 0")
`,real:1e-6,t:[["Vertical","1 0 0","1 0 0"],["Horizontal","0 -1 3","0 -1 3"],["Oblique","2 1.5 -4","2 1.5 -4"],["Vertical","1 0 1","1 0 1"],["Horizontal","0 1 -2","0 1 -2"],["Through origin","1 1 0","1 1 0"],["Diagonal","1 -1 0","1 -1 0"],["Scaled coefficients","2 2 4","2 2 4"],["All negative","-1 -3 -4","-1 -3 -4"],["Small decimal","0.01 0 0","0.01 0 0"],["Maximum coefficient","1000000 1 -1","1000000 1 -1"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000000 1000000 1000000","1000000 1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000 -1000000","-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn","1000000 -1000000 1000000","1000000 -1000000 1000000","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000","-1000000 1000000 -1000000","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["a < 0, b = 0, c < 0","-2.5 0 -1.25","-2.5 0 -1.25","zero"],["a < 0, b < 0, c = 0","-7.5 -3 0","-7.5 -3 0","zero"],["a < 0, b < 0, c > 0","-6.75 -8 2.5","-6.75 -8 2.5","neg"],["a = 0, b < 0, c = 0","0 -1.25 0","0 -1.25 0","zero"],["One value on each line",`1
0
0`,"1 0 0","layout"],["Extra spaces and blank lines",`
1   0   0
`,"1 0 0","layout"],["The same numbers, written in unusual ways","1.0 +0. 0.","1 0 0","odd"],["Text where a number should be","1 0 x",0,"bad"],["Almost a number","1 2,5 0",0,"bad"],["a is just below its limits","-1000000.01 0 0",0,"out"],["c is just above its limits","1 0 1000000.01",0,"out"],["a and b are both 0","0 0 5",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 0",0,"miss"],["A number too large for a float","1 0 1e400",0,"over"],["nan, which stands for “not a number”","1 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjgxLjBbOiJ5cCIsXTUwM1s6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCljLmVuaWwgLGIuZW5pbCAsYS5lbmlsKHRuaXJwblwpYyAsYiAsYShlbmlMID0gZW5pbG5cblxuXHRhb2xmIDpjICAgIG5cdGFvbGYgOmIgICAgblx0YW9sZiA6YSAgICBuXDplbmlMIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXDAgZWIgaHRvYiB0b25uYWMgYiBkbmEgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSBiID09IGEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSBjIHJvIGIgLGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpYyAsYiAsYSggbmkgdiByb2YgNioqMDEgPTwgdiA9PCA2KiowMS0obGxhIHRvbiBmaW5cKV0zOlthdGFkICx0YW9sZihwYW0gPSBjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTU1MDAuMFs6InlwIixdODFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpYy5lbmlsICxiLmVuaWwgLGEuZW5pbCh0bmlycG5cKWMgLGIgLGEoZW5pTCA9IGVuaWxuXG5cblxjID0gYy5mbGVzICAgICAgICBuXGIgPSBiLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblw6KWMgLGIgLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVuaUwgc3NhbGNuXG5cblwpIlwwIGViIGh0b2IgdG9ubmFjIGIgZG5hIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gYiA9PSBhIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgYyBybyBiICxhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKWMgLGIgLGEoIG5pIHYgcm9mIDYqKjAxID08IHYgPTwgNioqMDEtKGxsYSB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0gYyAsYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},483:{x:"Define a record for a circle and read its fields.",in:"Decimals x, y, r for center and radius.",out:"Print all fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","0 0 1"],["The center is away from the origin","-1 3 2","-1 3 2"],["The radius is less than one","1.5 -2 0.5","1.5 -2 0.5"],["Radius 0.01","0 0 0.01","0 0 0.01"],["Radius 1","1 1 1","1 1 1"],["Radius 2","-1 1 2","-1 1 2"],["Radius 3","-1 -1 3","-1 -1 3"],["Radius 4","1 -1 4","1 -1 4"],["Radius 1000","0 4 1000","0 4 1000"],["Radius 0.5","5 0 0.5","5 0 0.5"],["Radius 3.25","0.01 -0.01 3.25","0.01 -0.01 3.25"],["Radius 5","-1000 1000 5","-1000 1000 5"],["Radius 10","3.5 2.75 10","3.5 2.75 10"],["Negative values","-7.5 -3 3","-7.5 -3 3","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 0.01","-1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Smallest and largest values in turn","-1000 1000 0.01","-1000 1000 0.01","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["x < 0, y = 0","-2.5 0 1.25","-2.5 0 1.25","zero"],["x = 0, y < 0","0 -3 0.5","0 -3 0.5","zero"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","0 0 1","odd"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 4..5 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDgxLjBbOiJ5cCIsXTg5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpciAseSAseChlbGNyaUMgPSBlbGNyaWNuXG5cblx0YW9sZiA6ciAgICBuXHRhb2xmIDp5ICAgIG5cdGFvbGYgOnggICAgblw6ZWxjcmlDIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHIgPCAwIGRuYSAwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dMTUwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpciAseSAseChlbGNyaUMgPSBlbGNyaWNuXG5cblxyID0gci5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXIgLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVsY3JpQyBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHIgPCAwIGRuYSAwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},484:{x:"Find the area of the disk and the circumference of its boundary.",in:"Decimals x, y, r for center and radius.",out:"Print area followed by circumference.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","3.141593 6.283185"],["The center is away from the origin","-1 3 2","12.566371 12.566371"],["The radius is less than one","1.5 -2 0.5","0.785398 3.141593"],["Radius 0.01","0 0 0.01","0.000314 0.062832"],["Radius 1","1 1 1","3.141593 6.283185"],["Radius 2","-1 1 2","12.566371 12.566371"],["Radius 3","-1 -1 3","28.274334 18.849556"],["Radius 4","1 -1 4","50.265482 25.132741"],["Radius 1000","0 4 1000","3141592.65359 6283.185307"],["Radius 0.5","5 0 0.5","0.785398 3.141593"],["Radius 3.25","0.01 -0.01 3.25","33.183072 20.420352"],["Radius 5","-1000 1000 5","78.539816 31.415927"],["Radius 10","3.5 2.75 10","314.159265 62.831853"],["Negative values","-7.5 -3 3","28.274334 18.849556","neg"],["Largest allowed values","1000 1000 1000","3141592.65359 6283.185307","max"],["Smallest allowed values","-1000 -1000 0.01","0.000314 0.062832","min"],["Largest and smallest values in turn","1000 -1000 1000","3141592.65359 6283.185307","max"],["Smallest and largest values in turn","-1000 1000 0.01","0.000314 0.062832","neg"],["Values very close to zero","0.01 0.01 0.01","0.000314 0.062832","min"],["x < 0, y = 0","-2.5 0 1.25","4.908739 7.853982","zero"],["x = 0, y < 0","0 -3 0.5","0.785398 3.141593","zero"],["One value on each line",`0
0
1`,"3.141593 6.283185","layout"],["Extra spaces and blank lines",`
0   0   1
`,"3.141593 6.283185","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","3.141593 6.283185","odd"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTIwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICApciAqIGlwLmh0YW0gKiAyICxyICogciAqIGlwLmh0YW0odG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHIgcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgciA8IDAgZG5hIDAwMDEgPTwgeSA9PCAwMDAxLSBkbmEgMDAwMSA9PCB4ID08IDAwMDEtKCB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0gciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJzYWx1bXJvZiBvd3QgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},485:{x:"Find the area, perimeter and centroid of a triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print area, perimeter and both centroid coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","6 12 1 1.333333"],["Right isosceles","0 0 1 0 0 1","0.5 3.414214 0.333333 0.333333"],["Isosceles","-2 0 2 0 0 3","6 11.211103 0 1"],["Reversed orientation","0 0 0 1 1 0","0.5 3.414214 0.333333 0.333333"],["No vertex is at the origin","1 1 4 1 1 5","6 12 2 2.333333"],["Vertical base","-1 -2 -1 2 3 1","8 13.123106 0.333333 0.333333"],["Isosceles","0 0 2 0 1 3","3 8.324555 1 1"],["Smallest grid step","0 0 0.01 0 0 0.01","0.00005 0.034142 0.003333 0.003333"],["Coordinate bounds","-1000 0 0 1000 1000 0","1000000 4828.427125 0 333.333333"],["Almost collinear","0 0 1 1 2 2.01","0.005 5.671023 1 1.003333"],["Equal base heights","2 1 3 5 4 1","4 10.246211 3 2.333333"],["Mixed signs","1 -4 3 2 5 6","2 21.567021 3 1.333333"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","4.375 14.213622 -8.416667 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","2000000 6828.427125 333.333333 333.333333","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.0001 0.052361 0.003333 0.006667","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","9.375 23.985593 0.833333 -1.166667","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","11.25 19.085385 -2.833333 -1","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","25.3125 25.319309 1.833333 -2.5","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","31.0625 25.471378 2.333333 -2.833333","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","6.1875 27.668394 -3.25 1.166667","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","21.6875 22.240218 -5.166667 -0.25","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","9 25.434651 0.833333 -2.833333","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","40.5 30.4576 1.166667 2.25","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","5.0625 23.292439 -2.25 1","neg"],["One value on each line",`0
0
3
0
0
4`,"6 12 1 1.333333","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"6 12 1 1.333333","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","6 12 1 1.333333","odd"],["Text where a number should be","0 0 3 0 0 ?",0,"bad"],["Almost a number","0 0 3 3.5a 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODMwMC4wWzoieXAiLF0zMls6InNwZXRzIiwiLnNlbGduYWlydCBuaWh0IHJvZiBldGFydWNjYSBzeWF0cyB0aSBvcyAsdG9vciB5bmEgdHVvaHRpdyBhZXJhIGVodCBlY2l3dCBzZXZpZyBzZWRpcyBvd3QgZm8gdGN1ZG9ycCBzc29yYyBlaFQgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpMyAvICkzeSArIDJ5ICsgMXkoICwzIC8gKTN4ICsgMnggKyAxeCggLGMgKyBiICsgYSAsYWVyYSh0bmlycG5cKTJ5IC0gMXkgLDJ4IC0gMXgodG9weWguaHRhbSA9IGNuXCkzeSAtIDF5ICwzeCAtIDF4KHRvcHloLmh0YW0gPSBiblxBIGV0aXNvcHBvIGVkaXMgZWh0ICMgICAgICAgKTN5IC0gMnkgLDN4IC0gMngodG9weWguaHRhbSA9IGFuXDIgLyApKTF5IC0gMnkoICogKTF4IC0gM3goIC0gKTF5IC0gM3koICogKTF4IC0gMngoKHNiYSA9IGFlcmFuXG5cKSJcZW5pbCBlbm8gbm8gZWlsIHNlY2l0cmV2IGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTF5IC0gMnkoICogKTF4IC0gM3goID09ICkxeSAtIDN5KCAqICkxeCAtIDJ4KCBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwiaGNhZSByb2YgYWx1bXJvZiBlbk8iOiJ0IntbOiJ0c2lsIns="},486:{x:"Compute the product of the two monomials.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
if not (-100 <= a <= 100 and -100 <= b <= 100):
    raise ValueError("a or b is out of range")
if not (0 <= n <= 30 and 0 <= m <= 30):
    raise ValueError("n or m is out of range")
`,t:[["Zero factor","0 3 2 2","0 0"],["Constant","-1 0 5 2","-5 2"],["Higher powers","3 3 2 4","6 7"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","0 0"],["Different degrees","-2 1 3 2","-6 3"],["Equal powers","1 5 2 5","2 10"],["Opposite signs","2 3 -2 1","-4 4"],["Two negatives","-3 4 -4 2","12 6"],["Highest degrees","100 30 100 30","10000 60","max"],["Constant and high power","-100 0 1 30","-100 30"],["Equal terms","1 1 1 1","1 2"],["Negative values","-7 3 -12 3","84 6","neg"],["Smallest allowed values","-100 0 -100 0","10000 0","min"],["Largest and smallest values in turn","100 0 100 0","10000 0","max"],["Smallest and largest values in turn","-100 30 -100 30","10000 60","neg"],["a < 0, n = 0, b = 0, m > 0","-3 0 0 2","0 0","zero"],["a = 0, n = 0, b < 0, m = 0","0 0 -9 0","0 0","zero"],["a = 0, n = 0, b = 0, m = 0","0 0 0 0","0 0","zero"],["One value on each line",`0
3
2
2`,"0 0","layout"],["Extra spaces and blank lines",`
0   3   2   2
`,"0 0","layout"],["The same numbers, written in unusual ways","-0 003 +02 +2","0 0","odd"],["Text where a number should be","0 3 2 five",0,"bad"],["Almost a number","0 3 2.0 2",0,"bad"],["a is just below its limits","-101 3 2 2",0,"out"],["b is just above its limits","0 3 101 2",0,"out"],["n is just below its limits","0 -1 2 2",0,"out"],["m is just above its limits","0 3 2 31",0,"out"],["m is negative","0 3 2 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 3 2",0,"miss"],["A number with 31 digits","0 3 2 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF03Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHN0bmVub3B4ZSBlaHQgZGRhICMgICAgKTAgZXNsZSAwID0hIGMgZmkgbSArIG4gLGModG5pcnBuXHN0bmVpY2lmZmVvYyBlaHQgeWxwaXRsdW0gIyAgICAgICAgICAgICAgICAgICAgYiAqIGEgPSBjblxuXCkiXGVnbmFyIGZvIHR1byBzaSBtIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMyA9PCBtID08IDAgZG5hIDAzID08IG4gPTwgMCggdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgYiBybyBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAxID08IGIgPTwgMDAxLSBkbmEgMDAxID08IGEgPTwgMDAxLSggdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSBtICxiICxuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZGRhIGRuYSB5bHBpdGx1TSI6InQie1s6InRzaWwiew=="},487:{x:"Find the first derivative of axⁿ.",in:"Integers a, n for axⁿ.",out:"Print coefficient and exponent, using 0 0 for a zero polynomial.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n = map(int, data[:2])
if not (-100 <= a <= 100 and 0 <= n <= 30):
    raise ValueError("a or n is out of range")
`,t:[["Constant","3 0","0 0"],["Linear","-2 1","-2 0"],["Cubic","4 3","12 2"],["Constant","1 0","0 0"],["Zero coefficient","0 3","0 0"],["Linear","1 1","1 0"],["Negative quadratic","-2 2","-4 1"],["Cubic","3 3","9 2"],["High odd degree","-5 9","-45 8"],["Highest power","100 30","3000 29","max"],["Lowest coefficient","-100 1","-100 0"],["Even power","2 6","12 5"],["Largest degree","1 30","30 29"],["Negative values","-7 3","-21 2","neg"],["Smallest allowed values","-100 0","0 0","min"],["Largest and smallest values in turn","100 0","0 0","max"],["Smallest and largest values in turn","-100 30","-3000 29","neg"],["a = 0, n = 0","0 0","0 0","zero"],["One value on each line",`3
0`,"0 0","layout"],["Extra spaces and blank lines",`
3   0
`,"0 0","layout"],["The same numbers, written in unusual ways","+3 +0","0 0","odd"],["Text where a number should be","3 abc",0,"bad"],["Almost a number","3 12x",0,"bad"],["a is just below its limits","-101 0",0,"out"],["a is just above its limits","101 0",0,"out"],["n is just below its limits","3 -1",0,"out"],["n is just above its limits","3 31",0,"out"],["No input at all","",0,"miss"],["The last number is missing","3",0,"miss"],["A number with 31 digits","3 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTZbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTAgZXNsZSAwID0hIGEgZmkgMSAtIG4gLG4gKiBhKHRuaXJwICAgIG5cOmVzbGVuXCkwICwwKHRuaXJwICAgIG5cMCBzaSBldml0YXZpcmVkIHN0aSA6dG5hdHNub2MgYSAjICAgICAgICAgICAgICAgICAgIDowID09IG4gZmluXG5cKSJcZWduYXIgZm8gdHVvIHNpIG4gcm8gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAzID08IG4gPTwgMCBkbmEgMDAxID08IGEgPTwgMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSBuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWx1ciByZXdvcCBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},488:{x:"Compute the quotient of the first monomial by the second.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero. Negative exponents are allowed. Print `UNDEFINED` for division by zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
if not (-100 <= a <= 100 and -100 <= b <= 100):
    raise ValueError("a or b is out of range")
if not (0 <= n <= 30 and 0 <= m <= 30):
    raise ValueError("n or m is out of range")
`,real:1e-6,t:[["Division by zero is undefined","2 1 0 5","UNDEFINED"],["Zero dividend","0 3 -2 0","0 0"],["Negative exponent","3 2 4 5","0.75 -3"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","UNDEFINED"],["Different degrees","-2 1 3 2","-0.666667 -1"],["Equal powers","1 5 2 5","0.5 0"],["Opposite signs","2 3 -2 1","-1 2"],["Two negatives","-3 4 -4 2","0.75 2"],["Highest degrees","100 30 100 30","1 0","max"],["Constant and high power","-100 0 1 30","-100 -30"],["Equal terms","1 1 1 1","1 0"],["Negative values","-7 3 -12 3","0.583333 0","neg"],["Smallest allowed values","-100 0 -100 0","1 0","min"],["Largest and smallest values in turn","100 0 100 0","1 0","max"],["Smallest and largest values in turn","-100 30 -100 30","1 0","neg"],["a < 0, n = 0, b = 0, m = 0","-3 0 0 0","UNDEFINED","zero"],["a = 0, n = 0, b = 0, m = 0","0 0 0 0","UNDEFINED","zero"],["One value on each line",`2
1
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
2   1   0   5
`,"UNDEFINED","layout"],["The same numbers, written in unusual ways","+2 001 -0 +5","UNDEFINED","odd"],["Text where a number should be","2 1 0 x",0,"bad"],["Almost a number","2 1 3.5 5",0,"bad"],["a is just below its limits","-101 1 0 5",0,"out"],["b is just above its limits","2 1 101 5",0,"out"],["n is just below its limits","2 -1 0 5",0,"out"],["m is just above its limits","2 1 0 31",0,"out"],["m is negative","2 1 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2 1 0",0,"miss"],["A number with 31 digits","2 1 0 1000000000000000000000000000000",0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF04Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHN0bmVub3B4ZSBlaHQgdGNhcnRidXMgLHN0bmVpY2lmZmVvYyBlaHQgZWRpdmlkICMgICAgICApbSAtIG4gLGIgLyBhKHRuaXJwICAgIG5cOmVzbGVuXCkwICwwKHRuaXJwICAgIG5cOjAgPT0gYSBmaWxlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDowID09IGIgZmluXG5cKSJcZWduYXIgZm8gdHVvIHNpIG0gcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAzID08IG0gPTwgMCBkbmEgMDMgPTwgbiA9PCAwKCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBiIHJvIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDEgPTwgYiA9PCAwMDEtIGRuYSAwMDEgPTwgYSA9PCAwMDEtKCB0b24gZmluXCldNDpbYXRhZCAsdG5pKHBhbSA9IG0gLGIgLG4gLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0Y2FydGJ1cyBkbmEgZWRpdmlEIjoidCJ7WzoidHNpbCJ7"},489:{x:"Find the kth derivative of axⁿ.",in:"Integers a, n for axⁿ. Append an integer k.",out:"Print coefficient and exponent, using 0 0 for a zero polynomial.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30. 0 ≤ k ≤ 40. Order 0 leaves the function unchanged.",rd:`import sys

data = sys.stdin.read().split()
a, n, k = map(int, data[:3])
if not (-100 <= a <= 100 and 0 <= n <= 30 and 0 <= k <= 40):
    raise ValueError("a, n or k is out of range")
`,t:[["Order zero","3 2 0","3 2"],["Above degree","4 2 3","0 0"],["Second derivative","-3 4 2","-36 2"],["Constant","1 0 0","1 0"],["Zero coefficient","0 3 2","0 0"],["Linear","1 1 1","1 0"],["Negative quadratic","-2 2 2","-4 0"],["Cubic","3 3 4","0 0"],["High odd degree","-5 9 8","-1814400 1"],["Highest power","100 30 30","26525285981219105863630848000000000 0"],["Lowest coefficient","-100 1 40","0 0"],["Even power","2 6 1","12 5"],["Largest degree","1 30 0","1 30"],["Negative values","-7 3 3","-42 0","neg"],["Largest allowed values","100 30 40","0 0","max"],["Smallest allowed values","-100 0 0","-100 0","min"],["Largest and smallest values in turn","100 0 40","0 0","max"],["Smallest and largest values in turn","-100 30 0","-100 30","neg"],["a = 0, n = 0, k = 0","0 0 0","0 0","zero"],["One value on each line",`3
2
0`,"3 2","layout"],["Extra spaces and blank lines",`
3   2   0
`,"3 2","layout"],["The same numbers, written in unusual ways","+3 002 -0","3 2","odd"],["Text where a number should be","3 2 two",0,"bad"],["Almost a number","3 1O 0",0,"bad"],["a is just below its limits","-101 2 0",0,"out"],["a is just above its limits","101 2 0",0,"out"],["n is just below its limits","3 -1 0",0,"out"],["n is just above its limits","3 31 0",0,"out"],["k is just below its limits","3 2 -1",0,"out"],["k is just above its limits","3 2 41",0,"out"],["No input at all","",0,"miss"],["The last number is missing","3 2",0,"miss"],["A number with 31 digits","3 2 1000000000000000000000000000000",0,"over"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTU0MDAuMFs6InlwIixdNjhbOiJzcGV0cyIsIi4wMyA9IG4gcm9mIHN0aWdpZCA1MyBoY2FlciBuYWMgdGkgOmduaXdvcmcgc3BlZWsgdG5laWNpZmZlb2MgZWhUIC4wNCB0c29tIHRhICxzcGV0cyBrIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWsoTyI6ImVtaXQiLCJuXCkwIGVzbGUgMCA9ISBhIGZpIG4gLGEodG5pcnBuXDAgc3lhdHMgZG5hIDAgc2Vtb2NlYiBhICwwIHNpIG4gZWNubyAjICAgICAgMSAtIG4gLG4gKiBhID0gbiAsYSAgICBuXDopayhlZ25hciBuaSBfIHJvZm5cblwpIlxlZ25hciBmbyB0dW8gc2kgayBybyBuICxhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDQgPTwgayA9PCAwIGRuYSAwMyA9PCBuID08IDAgZG5hIDAwMSA9PCBhID08IDAwMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0bmkocGFtID0gayAsbiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlbWl0IGsgZWx1ciByZXdvcCBlaHQgeWxwcEEiOiJ0IntbOiJ0c2lsIns="},490:{x:"Find the value of axⁿ.",in:"Integers a, n, x.",out:"Print the value.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30. −10 ≤ x ≤ 10. At n = 0 the value is a.",rd:`import sys

data = sys.stdin.read().split()
a, n, x = map(int, data[:3])
if not (-100 <= a <= 100 and 0 <= n <= 30 and -10 <= x <= 10):
    raise ValueError("a, n or x is out of range")
`,t:[["Constant at zero","4 0 0","4"],["Zero input","3 4 0","0"],["Negative input","2 3 -2","-16"],["Constant","1 0 0","1"],["Zero coefficient","0 3 2","0"],["Linear","1 1 -1","-1"],["Negative quadratic","-2 2 -3","-18"],["Cubic","3 3 -2","-24"],["High odd degree","-5 9 1","-5"],["Highest power","100 30 10","100000000000000000000000000000000","max"],["Lowest coefficient","-100 1 -10","1000"],["Even power","2 6 0","0"],["Largest degree","1 30 2","1073741824"],["Negative values","-7 3 -10","7000","neg"],["Smallest allowed values","-100 0 -10","-100","min"],["Largest and smallest values in turn","100 0 10","100","max"],["Smallest and largest values in turn","-100 30 -10","-100000000000000000000000000000000","neg"],["a = 0, n = 0, x < 0","0 0 -7","0","zero"],["a < 0, n = 0, x = 0","-2 0 0","-2","zero"],["a = 0, n = 0, x = 0","0 0 0","0","zero"],["One value on each line",`4
0
0`,"4","layout"],["Extra spaces and blank lines",`
4   0   0
`,"4","layout"],["The same numbers, written in unusual ways","+4 +0 -0","4","odd"],["Text where a number should be","4 0 hello",0,"bad"],["Almost a number","4 --4 0",0,"bad"],["a is just below its limits","-101 0 0",0,"out"],["a is just above its limits","101 0 0",0,"out"],["n is just below its limits","4 -1 0",0,"out"],["n is just above its limits","4 31 0",0,"out"],["x is just below its limits","4 0 -11",0,"out"],["x is just above its limits","4 0 11",0,"out"],["No input at all","",0,"miss"],["The last number is missing","4 0",0,"miss"],["A number with 31 digits","4 0 -1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTVbOiJzcGV0cyIsIi4wMyA9IG4gcm9mIDAxIHRzb20gdGEgLHNub2l0YWNpbHBpdGx1bSBuIIKC4mdvbCAyIHR1b2JhIHNla2F0IL+B4nggb3MgLG5pYWdhIGRuYSBuaWFnYSBzZXJhdXFzIG5vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluIGdvbChPIjoiZW1pdCIsIm5cMCA9IHggcm9mIG5ldmUgLDEgc2kgMCAqKiB4ICMgICAgICAgICAgICApbiAqKiB4ICogYSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBuICxhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDEgPTwgeCA9PCAwMS0gZG5hIDAzID08IG4gPTwgMCBkbmEgMDAxID08IGEgPTwgMDAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRuaShwYW0gPSB4ICxuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmV3b3AgYSBvdCBlc2lhUiI6InQie1s6InRzaWwiew=="},491:{x:"Overload `*` to compute the product of the two monomials.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
if not (-100 <= a <= 100 and -100 <= b <= 100):
    raise ValueError("a or b is out of range")
if not (0 <= n <= 30 and 0 <= m <= 30):
    raise ValueError("n or m is out of range")
`,t:[["Zero factor","0 3 2 2","0 0"],["Constant","-1 0 5 2","-5 2"],["Higher powers","3 3 2 4","6 7"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","0 0"],["Different degrees","-2 1 3 2","-6 3"],["Equal powers","1 5 2 5","2 10"],["Opposite signs","2 3 -2 1","-4 4"],["Two negatives","-3 4 -4 2","12 6"],["Highest degrees","100 30 100 30","10000 60","max"],["Constant and high power","-100 0 1 30","-100 30"],["Equal terms","1 1 1 1","1 2"],["Negative values","-7 3 -12 3","84 6","neg"],["Smallest allowed values","-100 0 -100 0","10000 0","min"],["Largest and smallest values in turn","100 0 100 0","10000 0","max"],["Smallest and largest values in turn","-100 30 -100 30","10000 60","neg"],["a < 0, n = 0, b = 0, m > 0","-3 0 0 2","0 0","zero"],["a = 0, n = 0, b < 0, m = 0","0 0 -9 0","0 0","zero"],["a = 0, n = 0, b = 0, m = 0","0 0 0 0","0 0","zero"],["One value on each line",`0
3
2
2`,"0 0","layout"],["Extra spaces and blank lines",`
0   3   2   2
`,"0 0","layout"],["The same numbers, written in unusual ways","-0 003 +02 +2","0 0","odd"],["Text where a number should be","0 3 2 ?",0,"bad"],["Almost a number","0 3 5a 2",0,"bad"],["a is just below its limits","-101 3 2 2",0,"out"],["b is just above its limits","0 3 101 2",0,"out"],["n is just below its limits","0 -1 2 2",0,"out"],["m is just above its limits","0 3 2 31",0,"out"],["m is negative","0 3 2 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 3 2",0,"miss"],["A number with 31 digits","0 3 2 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjUwMC4wWzoieXAiLF04MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKW0gLGIobGFpbW9ub00gKiApbiAsYShsYWltb25vTSh0bmlycG5cblxuXCJcfW4uZmxlc3sgfWEuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cKW4ucmVodG8gKyBuLmZsZXMgLGEucmVodG8gKiBhLmZsZXMobGFpbW9ub00gbnJ1dGVyICAgICAgICBuXCogcm90YXJlcG8gZWh0ICMgICAgOilyZWh0byAsZmxlcyhfX2x1bV9fIGZlZCAgICBuXG5cMCBlc2xlIDAgPSEgYSBmaSBuID0gbi5mbGVzICAgICAgICBuXGEgPSBhLmZsZXMgICAgICAgIG5cbiByZXdvcCBlaHQgb3QgeCBzZW1pdCBhICMgICAgOiluICxhICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpsYWltb25vTSBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBtIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMyA9PCBtID08IDAgZG5hIDAzID08IG4gPTwgMCggdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgYiBybyBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAxID08IGIgPTwgMDAxLSBkbmEgMDAxID08IGEgPTwgMDAxLSggdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSBtICxiICxuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX19sdW1fXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},492:{x:"Overload `/` to compute the quotient of the first monomial by the second.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero. Negative exponents are allowed. Print `UNDEFINED` for division by zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
if not (-100 <= a <= 100 and -100 <= b <= 100):
    raise ValueError("a or b is out of range")
if not (0 <= n <= 30 and 0 <= m <= 30):
    raise ValueError("n or m is out of range")
`,real:1e-6,t:[["Division by zero is undefined","2 1 0 5","UNDEFINED"],["Zero dividend","0 3 -2 0","0 0"],["Negative exponent","3 2 4 5","0.75 -3"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","UNDEFINED"],["Different degrees","-2 1 3 2","-0.666667 -1"],["Equal powers","1 5 2 5","0.5 0"],["Opposite signs","2 3 -2 1","-1 2"],["Two negatives","-3 4 -4 2","0.75 2"],["Highest degrees","100 30 100 30","1 0","max"],["Constant and high power","-100 0 1 30","-100 -30"],["Equal terms","1 1 1 1","1 0"],["Negative values","-7 3 -12 3","0.583333 0","neg"],["Smallest allowed values","-100 0 -100 0","1 0","min"],["Largest and smallest values in turn","100 0 100 0","1 0","max"],["Smallest and largest values in turn","-100 30 -100 30","1 0","neg"],["a < 0, n = 0, b = 0, m = 0","-3 0 0 0","UNDEFINED","zero"],["a = 0, n = 0, b = 0, m = 0","0 0 0 0","UNDEFINED","zero"],["One value on each line",`2
1
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
2   1   0   5
`,"UNDEFINED","layout"],["The same numbers, written in unusual ways","+2 001 -0 +5","UNDEFINED","odd"],["Text where a number should be","2 1 0 five",0,"bad"],["Almost a number","2 1 2.0 5",0,"bad"],["a is just below its limits","-101 1 0 5",0,"out"],["b is just above its limits","2 1 101 5",0,"out"],["n is just below its limits","2 -1 0 5",0,"out"],["m is just above its limits","2 1 0 31",0,"out"],["m is negative","2 1 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2 1 0",0,"miss"],["A number with 31 digits","2 1 0 1000000000000000000000000000000",0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF05MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKW0gLGIobGFpbW9ub00gLyApbiAsYShsYWltb25vTSh0bmlycCAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDowID09IGIgZmluXG5cblwiXH1uLmZsZXN7IH1hLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCluLnJlaHRvIC0gbi5mbGVzICxhLnJlaHRvIC8gYS5mbGVzKGxhaW1vbm9NIG5ydXRlciAgICAgICAgblwvIHJvdGFyZXBvIGVodCAjICAgIDopcmVodG8gLGZsZXMoX192aWRldXJ0X18gZmVkICAgIG5cblwwIGVzbGUgMCA9ISBhIGZpIG4gPSBuLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblxuIHJld29wIGVodCBvdCB4IHNlbWl0IGEgIyAgICA6KW4gLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmxhaW1vbm9NIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIG0gcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAzID08IG0gPTwgMCBkbmEgMDMgPTwgbiA9PCAwKCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBiIHJvIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDEgPTwgYiA9PCAwMDEtIGRuYSAwMDEgPTwgYSA9PCAwMDEtKCB0b24gZmluXCldNDpbYXRhZCAsdG5pKHBhbSA9IG0gLGIgLG4gLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3ZpZGV1cnRfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},493:{x:"Compute the difference of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Lower first degree",`1 1 2
2 1 0 -1`,"2 -1 1 3"],["Common factor",`2 1 0 -1
1 1 -1`,"2 1 -1 0"],["Equal polynomials",`1 1 2
1 1 2`,"0 0"],["Zero polynomial",`0 0
1 1 0`,"1 -1 0"],["Constant",`0 1
0 0`,"0 1"],["Linear through zero",`1 1 0
2 1 -2 1`,"2 -1 3 -1"],["Negative slope",`1 -2 1
0 1`,"1 -2 0"],["Two simple roots",`2 1 0 -1
1 1 0`,"2 1 -1 -1"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"0 0"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"3 2 -1 0 -3"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"4 1 0 -5 2 3"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"4 -1 0 4 0 -5"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"3 1 1 0 1"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"3 -2 -2 3 -1","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 0","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"20 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 0 0 0","max"],["A constant",`0 -100
0 100`,"0 -200","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1 1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"2 -3 1 -4","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"2 3 -1 4","zero"],["Both polynomials are 0",`0 0
0 0`,"0 0","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"2 6 -2 8","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"0 0","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"5 2 0 1 -3 0 -7","zero"],["Everything on one line","1 1 2 2 1 0 -1","2 -1 1 3","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 -1 1 3","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"2 -1 1 3","odd"],["Text where a number should be",`1 1 2
2 1 0 abc`,0,"bad"],["Almost a number",`1 1 2
12x 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTE4MDAuMFs6InlwIixdODgxWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyApbSAsbih4YW0gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5yZXdvcCBoY2FlIHJvZiBwZXRzIGVuTyAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cKV0pcSAscChwaXogbmkgYiAsYSByb2YgYiAtIGFbKHdvaHNuXHEgKyApKXEobmVsIC0gZXppcyggKiBdMFsgPSBxblxwdSBlbmlsIHNyZXdvcCBsYXVxZSB0YWh0IG9zICxnbm9sIHlsbGF1cWUgc3RzaWwgaHRvYiBla2FtICMgICAgICAgICAgcCArICkpcChuZWwgLSBlemlzKCAqIF0wWyA9IHBuXCkpcShuZWwgLClwKG5lbCh4YW0gPSBlemlzblxuXG5cKXAqICwxIC0gKXAobmVsKHRuaXJwICAgIG5cXToxW3AgPSBwICAgICAgICBuXDowID09IF0wW3AgZG5hIDEgPiApcChuZWwgZWxpaHcgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHN0bmVpY2lmZmVvYyBlaHQgbmVodCAsZWVyZ2VkIGVodCB0bmlycCAjICAgICAgICAgICAgICAgICA6KXAod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgdG5laWNpZmZlb2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOjAwMSA+ICljKHhhbSBybyAwMDEtIDwgKWMobmltIGZpICAgIG5cKSJcZ25vcncgc2kgZWVyZ2VkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopKTAgPT0gZXppcyBybyAwID0hIF0wW2MoIGRuYSAxICsgZXppcyA9PSApYyhuZWwgZG5hIDAyID08IGV6aXMgPTwgMCggdG9uIGZpICAgIG5cOikpcSAsbSggLClwICxuKCggbmkgYyAsZXppcyByb2ZuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmV3b3AgeWIgcmV3b3AgdGNhcnRidVMiOiJ0IntbOiJ0c2lsIns="},494:{x:"Compute the sum of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Lower first degree",`1 1 2
2 1 0 -1`,"2 1 1 1"],["Common factor",`2 1 0 -1
1 1 -1`,"2 1 1 -2"],["Equal polynomials",`1 1 2
1 1 2`,"1 2 4"],["Zero polynomial",`0 0
1 1 0`,"1 1 0"],["Constant",`0 1
0 0`,"0 1"],["Linear through zero",`1 1 0
2 1 -2 1`,"2 1 -1 1"],["Negative slope",`1 -2 1
0 1`,"1 -2 2"],["Two simple roots",`2 1 0 -1
1 1 0`,"2 1 1 -1"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"2 2 -4 2"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"3 2 1 0 -5"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"4 1 0 -5 -2 5"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"4 1 0 -6 0 3"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"3 1 -1 0 -1"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"3 -2 -8 -5 -13","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"20 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 0","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 200 -200 200","max"],["A constant",`0 -100
0 100`,"0 0","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 -1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"2 3 -1 4","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"2 3 -1 4","zero"],["Both polynomials are 0",`0 0
0 0`,"0 0","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"0 0","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"2 6 -2 8","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"5 2 0 -1 -3 0 7","zero"],["Everything on one line","1 1 2 2 1 0 -1","2 1 1 1","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 1 1 1","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"2 1 1 1","odd"],["Text where a number should be",`1 1 2
2 1 0 x`,0,"bad"],["Almost a number",`1 1 2
3.5 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 -1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTU4MDAuMFs6InlwIixdODgxWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyApbSAsbih4YW0gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5yZXdvcCBoY2FlIHJvZiBwZXRzIGVuTyAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cKV0pcSAscChwaXogbmkgYiAsYSByb2YgYiArIGFbKHdvaHNuXHEgKyApKXEobmVsIC0gZXppcyggKiBdMFsgPSBxblxwdSBlbmlsIHNyZXdvcCBsYXVxZSB0YWh0IG9zICxnbm9sIHlsbGF1cWUgc3RzaWwgaHRvYiBla2FtICMgICAgICAgICAgcCArICkpcChuZWwgLSBlemlzKCAqIF0wWyA9IHBuXCkpcShuZWwgLClwKG5lbCh4YW0gPSBlemlzblxuXG5cKXAqICwxIC0gKXAobmVsKHRuaXJwICAgIG5cXToxW3AgPSBwICAgICAgICBuXDowID09IF0wW3AgZG5hIDEgPiApcChuZWwgZWxpaHcgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHN0bmVpY2lmZmVvYyBlaHQgbmVodCAsZWVyZ2VkIGVodCB0bmlycCAjICAgICAgICAgICAgICAgICA6KXAod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgdG5laWNpZmZlb2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOjAwMSA+ICljKHhhbSBybyAwMDEtIDwgKWMobmltIGZpICAgIG5cKSJcZ25vcncgc2kgZWVyZ2VkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopKTAgPT0gZXppcyBybyAwID0hIF0wW2MoIGRuYSAxICsgZXppcyA9PSApYyhuZWwgZG5hIDAyID08IGV6aXMgPTwgMCggdG9uIGZpICAgIG5cOikpcSAsbSggLClwICxuKCggbmkgYyAsZXppcyByb2ZuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmV3b3AgeWIgcmV3b3AgZGRBIjoidCJ7WzoidHNpbCJ7"},495:{x:"Compute the product of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Lower first degree",`1 1 2
2 1 0 -1`,"3 1 2 -1 -2"],["Common factor",`2 1 0 -1
1 1 -1`,"3 1 -1 -1 1"],["Equal polynomials",`1 1 2
1 1 2`,"2 1 4 4"],["Zero polynomial",`0 0
1 1 0`,"0 0"],["Constant",`0 1
0 0`,"0 0"],["Linear through zero",`1 1 0
2 1 -2 1`,"3 1 -2 1 0"],["Negative slope",`1 -2 1
0 1`,"1 -2 1"],["Two simple roots",`2 1 0 -1
1 1 0`,"3 1 0 -1 0"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"4 1 -4 6 -4 1"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"5 2 0 -2 -4 0 4"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"5 -2 1 10 -5 -8 4"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"6 -1 0 4 0 1 0 -4"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"5 -1 0 -1 0 0 0"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"5 6 23 35 55 34 42","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"40 10000 20000 30000 40000 50000 60000 70000 80000 90000 100000 110000 120000 130000 140000 150000 160000 170000 180000 190000 200000 210000 200000 190000 180000 170000 160000 150000 140000 130000 120000 110000 100000 90000 80000 70000 60000 50000 40000 30000 20000 10000","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"40 -10000 -20000 -30000 -40000 -50000 -60000 -70000 -80000 -90000 -100000 -110000 -120000 -130000 -140000 -150000 -160000 -170000 -180000 -190000 -200000 -210000 -200000 -190000 -180000 -170000 -160000 -150000 -140000 -130000 -120000 -110000 -100000 -90000 -80000 -70000 -60000 -50000 -40000 -30000 -20000 -10000","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"22 10000 -20000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -20000 10000","max"],["A constant",`0 -100
0 100`,"0 -10000","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"21 1 -1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"0 0","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"0 0","zero"],["Both polynomials are 0",`0 0
0 0`,"0 0","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"4 -9 6 -25 8 -16","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"4 9 -6 25 -8 16","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"8 -2 0 0 17 0 0 -21 0 0","zero"],["Everything on one line","1 1 2 2 1 0 -1","3 1 2 -1 -2","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"3 1 2 -1 -2","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"3 1 2 -1 -2","odd"],["Text where a number should be",`1 1 2
2 1 0 two`,0,"bad"],["Almost a number",`1 1 2
1O 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTc4NTAuMFs6InlwIixdMDExMVs6InNwZXRzIiwiLnN0bmVpY2lmZmVvYyAxICsgbSArIG4gc2FoIHRjdWRvcnAgZWhUIC5zbm9pdGFjaWxwaXRsdW0gMTQ0IHRzb20gdGEgOmVjbm8gUSBmbyBzdG5laWNpZmZlb2MgMSArIG0gZWh0IGZvIGhjYWUgc3RlZW0gUCBmbyBzdG5laWNpZmZlb2MgMSArIG4gZWh0IGZvIGhjYUUgLnNlZXJnZWQgb3d0IGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSC3wiBuKE8iOiJlbWl0IiwiblwpdGN1ZG9ycCh3b2hzblxdaltxICogXWlbcCA9KyBdaiArIGlbdGN1ZG9ycCAgICAgICAgblwpaiArIGkoIC0gbSArIG4gcmV3b3AgZWh0IGV2aWcgaiAtIG0gZG5hIGkgLSBuIHNyZXdvcCAjICAgOikxICsgbShlZ25hciBuaSBqIHJvZiAgICBuXDopMSArIG4oZWduYXIgbmkgaSByb2ZuXCkxICsgbSArIG4oICogXTBbID0gdGN1ZG9ycG5cblxuXClwKiAsMSAtIClwKG5lbCh0bmlycCAgICBuXF06MVtwID0gcCAgICAgICAgblw6MCA9PSBdMFtwIGRuYSAxID4gKXAobmVsIGVsaWh3ICAgIG5cdG5vcmYgbmkgc29yZXogdHVvaHRpdyBzdG5laWNpZmZlb2MgZWh0IG5laHQgLGVlcmdlZCBlaHQgdG5pcnAgIyAgICAgICAgICAgICAgICAgOilwKHdvaHMgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHRuZWljaWZmZW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDowMDEgPiApYyh4YW0gcm8gMDAxLSA8ICljKG5pbSBmaSAgICBuXCkiXGdub3J3IHNpIGVlcmdlZCBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6KSkwID09IGV6aXMgcm8gMCA9ISBdMFtjKCBkbmEgMSArIGV6aXMgPT0gKWMobmVsIGRuYSAwMiA9PCBlemlzID08IDAoIHRvbiBmaSAgICBuXDopKXEgLG0oICwpcCAsbigoIG5pIGMgLGV6aXMgcm9mblxyZWRybyBlbWFzIGVodCBuaSAsUSAjICApKV00ICsgbSArIG46MyArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gcW5cKV0yICsgblthdGFkKHRuaSA9IG1uXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgLFAgIyAgICAgICkpXTIgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gcG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNtcmV0IGZvIHJpYXAgeXJldmUgeWxwaXRsdU0iOiJ0IntbOiJ0c2lsIns="},496:{x:"Find the polynomial quotient when P is divided by Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0. Print `UNDEFINED` for a zero divisor.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',real:1e-6,t:[["Smaller dividend",`1 1 2
2 1 0 -1`,"0 0"],["Exact division",`2 1 0 -1
1 2 -2`,"1 0.5 0.5"],["Division by zero is undefined",`1 1 2
0 0`,"UNDEFINED"],["Zero polynomial",`0 0
1 1 0`,"0 0"],["Constant",`0 1
0 0`,"UNDEFINED"],["Linear through zero",`1 1 0
2 1 -2 1`,"0 0"],["Negative slope",`1 -2 1
0 1`,"1 -2 1"],["Two simple roots",`2 1 0 -1
1 1 0`,"1 1 0"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"0 1"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"1 2 0"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"3 -0.5 -0.25 2.375 1.1875"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"0 0"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"1 -1 0"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"1 0.666667 0.777778","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 1","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 -1","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"18 1 0 0 -1 0 0 1 0 0 -1 0 0 1 0 0 -1 0 0 1","max"],["A constant",`0 -100
0 100`,"0 -1","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"19 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"0 0","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"UNDEFINED","zero"],["Both polynomials are 0",`0 0
0 0`,"UNDEFINED","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"0 -1","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"0 1","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"2 -2 0 0","zero"],["Everything on one line","1 1 2 2 1 0 -1","0 0","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"0 0","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"0 0","odd"],["Text where a number should be",`1 1 2
2 1 0 hello`,0,"bad"],["Almost a number",`1 1 2
--4 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 -1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTYxOiJ0c2V0IiwwOiJmZXIiLF19XTUwMS4wWzoieXAiLF0zNDAzWzoic3BldHMiLCIuMCB5bGxhZXIgc2kgMCBmbyByZWRuaWFtZXIgYSBvcyAsdGNheGUgdG5laWNpZmZlb2MgeXJldmUgcGVlayBzbm9pdGNhckYgLjAyID0gbiByb2YgZG5payBzaWh0IGZvIHNwZXRzIDEyMSB0c29tIHRhIDpzbXJldCAxICsgbSBzdGNhcnRidXMgZW5vIGhjYWUgZG5hICxzZG51b3IgMSArIG0gkojiIG4gc2VrYXQgbm9pc2l2aWQgZ25vTCAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltILfCIG4oTyI6ImVtaXQiLCJuXCldMFspcSAscChlZGl2aWQod29ocyAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDpdMFsgPT0gcSBmaW5cblxuXCkpcCAsdGFvbGYocGFtKiAsMSAtIClwKG5lbCh0bmlycCAgICBuXF06MVtwID0gcCAgICAgICAgblw6MCA9PSBdMFtwIGRuYSAxID4gKXAobmVsIGVsaWh3ICAgIG5cdG5vcmYgbmkgc29yZXogdHVvaHRpdyBzdG5laWNpZmZlb2MgZWh0IG5laHQgLGVlcmdlZCBlaHQgdG5pcnAgIyAgICAgICAgICAgICAgICAgOilwKHdvaHMgZmVkblxuXG5cXTBbIHJvIHRzZXIgLF0wWyBybyB0bmVpdG91cSBucnV0ZXIgICAgblx3b24gZW5vZyBzaSByZXdvcCB0c2VoZ2loIHN0aSAjICAgICAgICAgICAgICAgICAgICAgICAgKTAocG9wLnRzZXIgICAgICAgIG5cXWlbcSAqIGYgPS0gXWlbdHNlciAgICAgICAgICAgIG5cOikpcShuZWwoZWduYXIgbmkgaSByb2YgICAgICAgIG5cKWYoZG5lcHBhLnRuZWl0b3VxICAgICAgICBuXHRuZWl0b3VxIGVodCBmbyB0bmVpY2lmZmVvYyB0eGVuIGVodCAjICAgICAgICAgICAgICAgICBdMFtxIC8gXTBbdHNlciA9IGYgICAgICAgIG5cOilxKG5lbCA9PiApdHNlcihuZWwgZWxpaHcgICAgblxdWyA9IHRuZWl0b3VxICAgIG5cXXAgbmkgYyByb2YgKWMobm9pdGNhckZbID0gdHNlciAgICBuXHJlZG5pYW1lciBlaHQgZG5hIHRuZWl0b3VxIGVodCA6bm9pc2l2aWQgZ25vbCAjICAgICAgICAgICAgOilxICxwKGVkaXZpZCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgdG5laWNpZmZlb2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOjAwMSA+ICljKHhhbSBybyAwMDEtIDwgKWMobmltIGZpICAgIG5cKSJcZ25vcncgc2kgZWVyZ2VkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopKTAgPT0gZXppcyBybyAwID0hIF0wW2MoIGRuYSAxICsgZXppcyA9PSApYyhuZWwgZG5hIDAyID08IGV6aXMgPTwgMCggdG9uIGZpICAgIG5cOikpcSAsbSggLClwICxuKCggbmkgYyAsZXppcyByb2ZuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGNhcmYgaHRpdyBub2lzaXZpZCBnbm9MIjoidCJ7WzoidHNpbCJ7"},497:{x:"Find the polynomial remainder when P is divided by Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0. Print `UNDEFINED` for a zero divisor.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',real:1e-6,t:[["Smaller dividend",`1 1 2
2 1 0 -1`,"1 1 2"],["Exact division",`2 1 0 -1
1 2 -2`,"0 0"],["Division by zero is undefined",`1 1 2
0 0`,"UNDEFINED"],["Zero polynomial",`0 0
1 1 0`,"0 0"],["Constant",`0 1
0 0`,"UNDEFINED"],["Linear through zero",`1 1 0
2 1 -2 1`,"1 1 0"],["Negative slope",`1 -2 1
0 1`,"0 0"],["Two simple roots",`2 1 0 -1
1 1 0`,"0 -1"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"0 0"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"1 2 -4"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"0 2.8125"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"2 -1 0 -1"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"1 -1 0"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"1 6.111111 -2.333333","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 0","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 0","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"0 0","max"],["A constant",`0 -100
0 100`,"0 0","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"0 1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"0 0","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"UNDEFINED","zero"],["Both polynomials are 0",`0 0
0 0`,"UNDEFINED","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"0 0","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"0 0","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"2 11 0 0","zero"],["Everything on one line","1 1 2 2 1 0 -1","1 1 2","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"1 1 2","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"1 1 2","odd"],["Text where a number should be",`1 1 2
2 1 0 ?`,0,"bad"],["Almost a number",`1 1 2
5a 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTYxOiJ0c2V0IiwwOiJmZXIiLF19XTEuMFs6InlwIixdMDk5Mls6InNwZXRzIiwiLjAgeWxsYWVyIHNpIDAgZm8gcmVkbmlhbWVyIGEgb3MgLHRjYXhlIHRuZWljaWZmZW9jIHlyZXZlIHBlZWsgc25vaXRjYXJGIC4wMiA9IG4gcm9mIGRuaWsgc2lodCBmbyBzcGV0cyAxMjEgdHNvbSB0YSA6c21yZXQgMSArIG0gc3RjYXJ0YnVzIGVubyBoY2FlIGRuYSAsc2RudW9yIDEgKyBtIJKI4iBuIHNla2F0IG5vaXNpdmlkIGdub0wgLnNlZXJnZWQgb3d0IGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSC3wiBuKE8iOiJlbWl0IiwiblwpXTFbKXEgLHAoZWRpdmlkKHdvaHMgICAgblw6ZXNsZW5cKSJcREVOSUZFRE5VIlwodG5pcnAgICAgblw6XTBbID09IHEgZmluXG5cblwpKXAgLHRhb2xmKHBhbSogLDEgLSApcChuZWwodG5pcnAgICAgblxdOjFbcCA9IHAgICAgICAgIG5cOjAgPT0gXTBbcCBkbmEgMSA+IClwKG5lbCBlbGlodyAgICBuXHRub3JmIG5pIHNvcmV6IHR1b2h0aXcgc3RuZWljaWZmZW9jIGVodCBuZWh0ICxlZXJnZWQgZWh0IHRuaXJwICMgICAgICAgICAgICAgICAgIDopcCh3b2hzIGZlZG5cblxuXF0wWyBybyB0c2VyICxdMFsgcm8gdG5laXRvdXEgbnJ1dGVyICAgIG5cd29uIGVub2cgc2kgcmV3b3AgdHNlaGdpaCBzdGkgIyAgICAgICAgICAgICAgICAgICAgICAgICkwKHBvcC50c2VyICAgICAgICBuXF1pW3EgKiBmID0tIF1pW3RzZXIgICAgICAgICAgICBuXDopKXEobmVsKGVnbmFyIG5pIGkgcm9mICAgICAgICBuXClmKGRuZXBwYS50bmVpdG91cSAgICAgICAgblx0bmVpdG91cSBlaHQgZm8gdG5laWNpZmZlb2MgdHhlbiBlaHQgIyAgICAgICAgICAgICAgICAgXTBbcSAvIF0wW3RzZXIgPSBmICAgICAgICBuXDopcShuZWwgPT4gKXRzZXIobmVsIGVsaWh3ICAgIG5cXVsgPSB0bmVpdG91cSAgICBuXF1wIG5pIGMgcm9mICljKG5vaXRjYXJGWyA9IHRzZXIgICAgblxyZWRuaWFtZXIgZWh0IGRuYSB0bmVpdG91cSBlaHQgOm5vaXNpdmlkIGdub2wgIyAgICAgICAgICAgIDopcSAscChlZGl2aWQgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHRuZWljaWZmZW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDowMDEgPiApYyh4YW0gcm8gMDAxLSA8ICljKG5pbSBmaSAgICBuXCkiXGdub3J3IHNpIGVlcmdlZCBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6KSkwID09IGV6aXMgcm8gMCA9ISBdMFtjKCBkbmEgMSArIGV6aXMgPT0gKWMobmVsIGRuYSAwMiA9PCBlemlzID08IDAoIHRvbiBmaSAgICBuXDopKXEgLG0oICwpcCAsbigoIG5pIGMgLGV6aXMgcm9mblxyZWRybyBlbWFzIGVodCBuaSAsUSAjICApKV00ICsgbSArIG46MyArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gcW5cKV0yICsgblthdGFkKHRuaSA9IG1uXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgLFAgIyAgICAgICkpXTIgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gcG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRjYXJmIGh0aXcgbm9pc2l2aWQgZ25vTCI6InQie1s6InRzaWwiew=="},498:{x:"Find the first derivative of P.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
if not (0 <= n <= 20 and len(p) == n + 1 and (p[0] != 0 or n == 0)):
    raise ValueError("the degree is wrong")
if min(p) < -100 or max(p) > 100:
    raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Zero polynomial","0 0","0 0","zero"],["Linear","1 1 -2","0 1"],["Missing power","3 -1 0 2 3","2 -3 0 2"],["Constant","0 1","0 0"],["Linear through zero","1 1 0","0 1"],["Negative slope","1 -2 1","0 -2"],["Two simple roots","2 1 0 -1","1 2 0"],["Repeated root","2 1 -2 1","1 2 -2"],["Missing terms","3 2 0 0 -4","2 6 0 0"],["Four simple roots","4 1 0 -5 0 4","3 4 0 -10 0"],["Negative quadratic","2 -1 0 -1","1 -2 0"],["Triple zero","3 1 0 0 0","2 3 0 0"],["Every coefficient is negative","3 -2 -5 -1 -7","2 -6 -10 -1","neg"],["Highest degree, largest coefficients","20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100","19 2000 1900 1800 1700 1600 1500 1400 1300 1200 1100 1000 900 800 700 600 500 400 300 200 100","max"],["Highest degree, smallest coefficients","20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100","19 -2000 -1900 -1800 -1700 -1600 -1500 -1400 -1300 -1200 -1100 -1000 -900 -800 -700 -600 -500 -400 -300 -200 -100","min"],["Largest and smallest coefficients in turn","20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100","19 2000 -1900 1800 -1700 1600 -1500 1400 -1300 1200 -1100 1000 -900 800 -700 600 -500 400 -300 200 -100","max"],["A constant","0 -100","0 0","one"],["Only the highest power","20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","19 20 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["Zeros between the coefficients","5 2 0 0 -3 0 0","4 10 0 0 -6 0","zero"],["One value on each line",`3
-1
0
2
3`,"2 -3 0 2","layout"],["Extra spaces and blank lines",`
3   -1   0   2   3
`,"2 -3 0 2","layout"],["The same numbers, written in unusual ways","+3 -01 -0 +2 003","2 -3 0 2","odd"],["Text where a number should be","3 -1 0 2 five",0,"bad"],["Almost a number","3 -1 2.0 2 3",0,"bad"],["A number just below the limits","3 -101 0 2 3",0,"out"],["A number just above the limits","3 -1 0 2 101",0,"out"],["A negative degree","-1",0,"out"],["The degree is just above its limits","21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",0,"out"],["The leading coefficient is 0","2 0 3 -1",0,"out"],["No input at all","",0,"miss"],["A coefficient is missing","3 1 2 5",0,"miss"],["A number with 31 digits","3 -1 0 2 -1000000000000000000000000000000",0,"over"],["A degree with 31 digits","1000000000000000000000000000000 -1 0 2 3",0,"over"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTI2MDAuMFs6InlwIixdNjExWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIG4gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5tZWh0IG5pIHggaHRpdyBzbXJldCBuIGVodCBmbyBoY2FlIHJvZiBub2l0YWNpbHBpdGx1bSBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKSlwKGV2aXRhdmlyZWQod29oc25cblxuXF0wWyBybyBdKW4oZWduYXIgbmkgaSByb2YgKWkgLSBuKCAqIF1pW3BbIG5ydXRlciAgICBuXDEgLSApcChuZWwgPSBuICAgIG5cMCBzZXZpZyB0bmF0c25vYyBhIDttcmV0IGhjYWUgcm9mIGVsdXIgcmV3b3AgZWh0ICMgICAgICAgICAgIDopcChldml0YXZpcmVkIGZlZG5cblxuXClwKiAsMSAtIClwKG5lbCh0bmlycCAgICBuXF06MVtwID0gcCAgICAgICAgblw6MCA9PSBdMFtwIGRuYSAxID4gKXAobmVsIGVsaWh3ICAgIG5cdG5vcmYgbmkgc29yZXogdHVvaHRpdyBzdG5laWNpZmZlb2MgZWh0IG5laHQgLGVlcmdlZCBlaHQgdG5pcnAgIyAgICAgICAgICAgICAgICAgOilwKHdvaHMgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHRuZWljaWZmZW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMSA+IClwKHhhbSBybyAwMDEtIDwgKXAobmltIGZpblwpIlxnbm9ydyBzaSBlZXJnZWQgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKTAgPT0gbiBybyAwID0hIF0wW3AoIGRuYSAxICsgbiA9PSApcChuZWwgZG5hIDAyID08IG4gPTwgMCggdG9uIGZpblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtcmV0IGhjYWUgb3QgZWx1ciByZXdvcCBlaHQgeWxwcEEiOiJ0IntbOiJ0c2lsIns="},499:{x:"Find the kth derivative of P.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives integer k.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0. 0 ≤ k ≤ 25. Order zero returns P.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
k = int(data[n + 2])
if not (0 <= n <= 20 and 0 <= k <= 25):
    raise ValueError("n or k is out of range")
if n > 0 and p[0] == 0:
    raise ValueError("the leading coefficient is 0")
if min(p) < -100 or max(p) > 100:
    raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Order zero",`1 3 2
0`,"1 3 2"],["Above degree",`1 1 3
2`,"0 0"],["Missing power",`3 2 0 1 2
2`,"1 12 0"],["Zero polynomial",`0 0
0`,"0 0"],["Constant",`0 1
1`,"0 0"],["Linear through zero",`1 1 0
2`,"0 0"],["Negative slope",`1 -2 1
1`,"0 -2"],["Two simple roots",`2 1 0 -1
2`,"0 2"],["Repeated root",`2 1 -2 1
3`,"0 0"],["Missing terms",`3 2 0 0 -4
0`,"3 2 0 0 -4"],["Four simple roots",`4 1 0 -5 0 4
3`,"1 24 0"],["Negative quadratic",`2 -1 0 -1
25`,"0 0"],["Triple zero",`3 1 0 0 0
2`,"1 6 0"],["Every coefficient is negative",`3 -2 -5 -1 -7
2`,"1 -12 -10","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20`,"0 243290200817664000000","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
25`,"0 0","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
7`,"13 39070080000 -25395552000 16039296000 -9801792000 5765760000 -3243240000 1729728000 -864864000 399168000 -166320000 60480000 -18144000 4032000 -504000","max"],["A constant",`0 -100
1`,"0 0","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1`,"19 20 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["k is 0",`5 2 0 0 -3 0 0
0`,"5 2 0 0 -3 0 0","zero"],["The zero polynomial",`0 0
2`,"0 0","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3`,"2 120 0 0","zero"],["Everything on one line","3 2 0 1 2 2","1 12 0","layout"],["One value on each line",`3
2
0
1
2
2`,"1 12 0","layout"],["The same numbers, written in unusual ways",`+3 002 -0 +1 002
+02`,"1 12 0","odd"],["Text where a number should be",`3 2 0 1 2
abc`,0,"bad"],["Almost a number",`3 2 0 12x 2
2`,0,"bad"],["A number just below the limits",`3 -101 0 1 2
2`,0,"out"],["A number just above the limits",`3 2 0 1 101
2`,0,"out"],["k is just below its limits",`3 2 0 1 2
-1`,0,"out"],["k is just above its limits",`3 2 0 1 2
26`,0,"out"],["A negative degree",`-1
2`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing","3 1 2 5",0,"miss"],["Line 2 is missing","3 2 0 1 2",0,"miss"],["A number with 31 digits",`3 2 0 1 2
1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 2 0 1 2
2`,0,"over"]],s:"fTUxOiJ0c2V0IiwwOiJmZXIiLF19XTg2MTAuMFs6InlwIixdODgzWzoic3BldHMiLCIuZW1pdCB5cmV2ZSByZXRyb2hzIHN0ZWcgdHNpbCBlaHQgZXN1YWNlYiAsbGxhIG5pIHNub2l0YWNpbHBpdGx1bSAwMTIgdHNvbSB0YSA6c21yZXQgbiB0c29tIHRhIHJldm8gc2VvZyBzZG51b3IgayBlaHQgZm8gaGNhRSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIGsoTyI6ImVtaXQiLCJuXClwKHdvaHNuXClwKGV2aXRhdmlyZWQgPSBwICAgIG5cOilrKGVnbmFyIG5pIF8gcm9mblxuXG5cXTBbIHJvIF0pbihlZ25hciBuaSBpIHJvZiApaSAtIG4oICogXWlbcFsgbnJ1dGVyICAgIG5cMSAtIClwKG5lbCA9IG4gICAgblwwIHNldmlnIHRuYXRzbm9jIGEgO21yZXQgaGNhZSByb2YgZWx1ciByZXdvcCBlaHQgIyAgICAgICAgICAgOilwKGV2aXRhdmlyZWQgZmVkblxuXG5cKXAqICwxIC0gKXAobmVsKHRuaXJwICAgIG5cXToxW3AgPSBwICAgICAgICBuXDowID09IF0wW3AgZG5hIDEgPiApcChuZWwgZWxpaHcgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHN0bmVpY2lmZmVvYyBlaHQgbmVodCAsZWVyZ2VkIGVodCB0bmlycCAjICAgICAgICAgICAgICAgICA6KXAod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgdG5laWNpZmZlb2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAxID4gKXAoeGFtIHJvIDAwMS0gPCApcChuaW0gZmluXCkiXDAgc2kgdG5laWNpZmZlb2MgZ25pZGFlbCBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gXTBbcCBkbmEgMCA+IG4gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik1MiA9PCBrID08IDAgZG5hIDAyID08IG4gPTwgMCggdG9uIGZpblwpXTIgKyBuW2F0YWQodG5pID0ga25cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VtaXQgayBldGFpdG5lcmVmZmlEIjoidCJ7WzoidHNpbCJ7"},500:{x:"Evaluate P(x) at the specified point.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives integer x.",out:"Print the value.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0. −100 ≤ x ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
x = int(data[n + 2])
if not (0 <= n <= 20 and -100 <= x <= 100):
    raise ValueError("n or x is out of range")
if n > 0 and p[0] == 0:
    raise ValueError("the leading coefficient is 0")
if min(p) < -100 or max(p) > 100:
    raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Constant",`0 3
0`,"3"],["Root",`2 1 0 -1
1`,"0"],["Negative argument",`3 2 0 3 4
-2`,"-18"],["Zero polynomial",`0 0
-100`,"0"],["Constant",`0 1
100`,"1"],["Linear through zero",`1 1 0
0`,"0"],["Negative slope",`1 -2 1
2`,"-3"],["Repeated root",`2 1 -2 1
-1`,"4"],["Missing terms",`3 2 0 0 -4
-2`,"-20"],["Four simple roots",`4 1 0 -5 0 4
3`,"40"],["Negative quadratic",`2 -1 0 -1
2`,"-5"],["Triple zero",`3 1 0 0 0
-2`,"-8"],["Every coefficient is negative",`3 -2 -5 -1 -7
-3`,"5","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
100`,"1010101010101010101010101010101010101010100","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
-100`,"-990099009900990099009900990099009900990100","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
-100`,"1010101010101010101010101010101010101010100","max"],["A constant",`0 -100
100`,"-100","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
-1`,"1","one"],["x is negative",`5 2 0 0 -3 0 0
-3`,"-513","neg"],["x is 0",`5 2 0 0 -3 0 0
0`,"0","zero"],["The zero polynomial",`0 0
-7`,"0","zero"],["Everything on one line","3 2 0 3 4 -2","-18","layout"],["One value on each line",`3
2
0
3
4
-2`,"-18","layout"],["The same numbers, written in unusual ways",`+3 002 -0 +3 004
-02`,"-18","odd"],["Text where a number should be",`3 2 0 3 4
x`,0,"bad"],["Almost a number",`3 2 0 3.5 4
-2`,0,"bad"],["A number just below the limits",`3 -101 0 3 4
-2`,0,"out"],["A number just above the limits",`3 2 0 3 4
101`,0,"out"],["A negative degree",`-1
-2`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
-2`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
-2`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing","3 1 2 5",0,"miss"],["Line 2 is missing","3 2 0 3 4",0,"miss"],["A number with 31 digits",`3 2 0 3 4
-1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 2 0 3 4
-2`,0,"over"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTM0MDAuMFs6InlwIixdNjExWzoic3BldHMiLCIuc25vaXRhY2lscGl0bHVtIDIvssJuIHR1b2JhIGVrYXQgZGx1b3cgbndvIHN0aSBubyByZXdvcCB5cmV2ZSB0dW8gZ25pa3JvVyAuc3RuZWljaWZmZW9jIDEgKyBuIGVodCBmbyBoY2FlIHJvZiBub2l0aWRkYSBlbm8gZG5hIG5vaXRhY2lscGl0bHVtIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpZXVsYXYodG5pcnBuXHJld29wIGVubyBwdSBzZXZvbSByYWYgb3MgZ25paHR5cmV2ZSAjICAgIGMgKyB4ICogZXVsYXYgPSBldWxhdiAgICBuXDpwIG5pIGMgcm9mblwwID0gZXVsYXZuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHRuZWljaWZmZW9jIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMSA+IClwKHhhbSBybyAwMDEtIDwgKXAobmltIGZpblwpIlwwIHNpIHRuZWljaWZmZW9jIGduaWRhZWwgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IF0wW3AgZG5hIDAgPiBuIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAxID08IHggPTwgMDAxLSBkbmEgMDIgPTwgbiA9PCAwKCB0b24gZmluXCldMiArIG5bYXRhZCh0bmkgPSB4blx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlbHVyIHMncmVucm9IIjoidCJ7WzoidHNpbCJ7"},501:{x:"Overload `+` to compute the sum of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Lower first degree",`1 1 2
2 1 0 -1`,"2 1 1 1"],["Common factor",`2 1 0 -1
1 1 -1`,"2 1 1 -2"],["Equal polynomials",`1 1 2
1 1 2`,"1 2 4"],["Zero polynomial",`0 0
1 1 0`,"1 1 0"],["Constant",`0 1
0 0`,"0 1"],["Linear through zero",`1 1 0
2 1 -2 1`,"2 1 -1 1"],["Negative slope",`1 -2 1
0 1`,"1 -2 2"],["Two simple roots",`2 1 0 -1
1 1 0`,"2 1 1 -1"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"2 2 -4 2"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"3 2 1 0 -5"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"4 1 0 -5 -2 5"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"4 1 0 -6 0 3"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"3 1 -1 0 -1"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"3 -2 -8 -5 -13","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"20 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200 200","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 0","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 200 -200 200","max"],["A constant",`0 -100
0 100`,"0 0","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 -1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"2 3 -1 4","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"2 3 -1 4","zero"],["Both polynomials are 0",`0 0
0 0`,"0 0","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"0 0","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"2 6 -2 8","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"5 2 0 -1 -3 0 7","zero"],["Everything on one line","1 1 2 2 1 0 -1","2 1 1 1","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 1 1 1","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"2 1 1 1","odd"],["Text where a number should be",`1 1 2
2 1 0 two`,0,"bad"],["Almost a number",`1 1 2
1O 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTYxMTAuMFs6InlwIixdODkxWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyApbSAsbih4YW0gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5yZXdvcCBoY2FlIHJvZiBwZXRzIGVuTyAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cKSlxKGxhaW1vbnlsb1AgKyApcChsYWltb255bG9QKHRuaXJwblxuXG5cKSljLmZsZXMgKyBdMSAtICljLmZsZXMobmVsWyAscnRzKHBhbShuaW9qLiJcICJcIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCldKWIgLGEocGl6IG5pIHkgLHggcm9mIHkgKyB4WyhsYWltb255bG9QIG5ydXRlciAgICAgICAgblxjLnJlaHRvICsgKSljLnJlaHRvKG5lbCAtIGV6aXMoICogXTBbID0gYiAgICAgICAgblxwdSBlbmlsIHNyZXdvcCBsYXVxZSB0YWh0IG9zICxnbm9sIHlsbGF1cWUgIyAgICAgIGMuZmxlcyArICkpYy5mbGVzKG5lbCAtIGV6aXMoICogXTBbID0gYSAgICAgICAgblwpKWMucmVodG8obmVsICwpYy5mbGVzKG5lbCh4YW0gPSBlemlzICAgICAgICBuXCsgcm90YXJlcG8gZWh0ICMgICAgICAgICAgICAgIDopcmVodG8gLGZsZXMoX19kZGFfXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB0bmVpY2lmZmVvYyBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6MDAxID4gKWMoeGFtIHJvIDAwMS0gPCApYyhuaW0gZmkgICAgblwpIlxnbm9ydyBzaSBlZXJnZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOikpMCA9PSBlemlzIHJvIDAgPSEgXTBbYyggZG5hIDEgKyBlemlzID09ICljKG5lbCBkbmEgMDIgPTwgZXppcyA9PCAwKCB0b24gZmkgICAgblw6KSlxICxtKCAsKXAgLG4oKCBuaSBjICxlemlzIHJvZm5ccmVkcm8gZW1hcyBlaHQgbmkgLFEgIyAgKSldNCArIG0gKyBuOjMgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IHFuXCldMiArIG5bYXRhZCh0bmkgPSBtblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX2RkYV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},502:{x:"Overload `-` to compute the difference of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Lower first degree",`1 1 2
2 1 0 -1`,"2 -1 1 3"],["Common factor",`2 1 0 -1
1 1 -1`,"2 1 -1 0"],["Equal polynomials",`1 1 2
1 1 2`,"0 0"],["Zero polynomial",`0 0
1 1 0`,"1 -1 0"],["Constant",`0 1
0 0`,"0 1"],["Linear through zero",`1 1 0
2 1 -2 1`,"2 -1 3 -1"],["Negative slope",`1 -2 1
0 1`,"1 -2 0"],["Two simple roots",`2 1 0 -1
1 1 0`,"2 1 -1 -1"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"0 0"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"3 2 -1 0 -3"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"4 1 0 -5 2 3"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"4 -1 0 4 0 -5"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"3 1 1 0 1"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"3 -2 -2 3 -1","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 0","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"20 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 0 0 0","max"],["A constant",`0 -100
0 100`,"0 -200","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1 1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"2 -3 1 -4","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"2 3 -1 4","zero"],["Both polynomials are 0",`0 0
0 0`,"0 0","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"2 6 -2 8","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"0 0","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"5 2 0 1 -3 0 -7","zero"],["Everything on one line","1 1 2 2 1 0 -1","2 -1 1 3","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 -1 1 3","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"2 -1 1 3","odd"],["Text where a number should be",`1 1 2
2 1 0 hello`,0,"bad"],["Almost a number",`1 1 2
--4 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 -1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTIyMTAuMFs6InlwIixdODkxWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyApbSAsbih4YW0gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5yZXdvcCBoY2FlIHJvZiBwZXRzIGVuTyAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cKSlxKGxhaW1vbnlsb1AgLSApcChsYWltb255bG9QKHRuaXJwblxuXG5cKSljLmZsZXMgKyBdMSAtICljLmZsZXMobmVsWyAscnRzKHBhbShuaW9qLiJcICJcIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCldKWIgLGEocGl6IG5pIHkgLHggcm9mIHkgLSB4WyhsYWltb255bG9QIG5ydXRlciAgICAgICAgblxjLnJlaHRvICsgKSljLnJlaHRvKG5lbCAtIGV6aXMoICogXTBbID0gYiAgICAgICAgblxwdSBlbmlsIHNyZXdvcCBsYXVxZSB0YWh0IG9zICxnbm9sIHlsbGF1cWUgIyAgICAgIGMuZmxlcyArICkpYy5mbGVzKG5lbCAtIGV6aXMoICogXTBbID0gYSAgICAgICAgblwpKWMucmVodG8obmVsICwpYy5mbGVzKG5lbCh4YW0gPSBlemlzICAgICAgICBuXC0gcm90YXJlcG8gZWh0ICMgICAgICAgICAgICAgIDopcmVodG8gLGZsZXMoX19idXNfXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB0bmVpY2lmZmVvYyBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6MDAxID4gKWMoeGFtIHJvIDAwMS0gPCApYyhuaW0gZmkgICAgblwpIlxnbm9ydyBzaSBlZXJnZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOikpMCA9PSBlemlzIHJvIDAgPSEgXTBbYyggZG5hIDEgKyBlemlzID09ICljKG5lbCBkbmEgMDIgPTwgZXppcyA9PCAwKCB0b24gZmkgICAgblw6KSlxICxtKCAsKXAgLG4oKCBuaSBjICxlemlzIHJvZm5ccmVkcm8gZW1hcyBlaHQgbmkgLFEgIyAgKSldNCArIG0gKyBuOjMgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IHFuXCldMiArIG5bYXRhZCh0bmkgPSBtblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX2J1c19fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},503:{x:"Overload `*` to compute the product of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Lower first degree",`1 1 2
2 1 0 -1`,"3 1 2 -1 -2"],["Common factor",`2 1 0 -1
1 1 -1`,"3 1 -1 -1 1"],["Equal polynomials",`1 1 2
1 1 2`,"2 1 4 4"],["Zero polynomial",`0 0
1 1 0`,"0 0"],["Constant",`0 1
0 0`,"0 0"],["Linear through zero",`1 1 0
2 1 -2 1`,"3 1 -2 1 0"],["Negative slope",`1 -2 1
0 1`,"1 -2 1"],["Two simple roots",`2 1 0 -1
1 1 0`,"3 1 0 -1 0"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"4 1 -4 6 -4 1"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"5 2 0 -2 -4 0 4"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"5 -2 1 10 -5 -8 4"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"6 -1 0 4 0 1 0 -4"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"5 -1 0 -1 0 0 0"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"5 6 23 35 55 34 42","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"40 10000 20000 30000 40000 50000 60000 70000 80000 90000 100000 110000 120000 130000 140000 150000 160000 170000 180000 190000 200000 210000 200000 190000 180000 170000 160000 150000 140000 130000 120000 110000 100000 90000 80000 70000 60000 50000 40000 30000 20000 10000","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"40 -10000 -20000 -30000 -40000 -50000 -60000 -70000 -80000 -90000 -100000 -110000 -120000 -130000 -140000 -150000 -160000 -170000 -180000 -190000 -200000 -210000 -200000 -190000 -180000 -170000 -160000 -150000 -140000 -130000 -120000 -110000 -100000 -90000 -80000 -70000 -60000 -50000 -40000 -30000 -20000 -10000","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"22 10000 -20000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -30000 30000 -20000 10000","max"],["A constant",`0 -100
0 100`,"0 -10000","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"21 1 -1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"0 0","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"0 0","zero"],["Both polynomials are 0",`0 0
0 0`,"0 0","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"4 -9 6 -25 8 -16","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"4 9 -6 25 -8 16","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"8 -2 0 0 17 0 0 -21 0 0","zero"],["Everything on one line","1 1 2 2 1 0 -1","3 1 2 -1 -2","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"3 1 2 -1 -2","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"3 1 2 -1 -2","odd"],["Text where a number should be",`1 1 2
2 1 0 ?`,0,"bad"],["Almost a number",`1 1 2
5a 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTQ3MzAuMFs6InlwIixdMDIxMVs6InNwZXRzIiwiLnN0bmVpY2lmZmVvYyAxICsgbSArIG4gc2FoIHRjdWRvcnAgZWhUIC5zbm9pdGFjaWxwaXRsdW0gMTQ0IHRzb20gdGEgOmVjbm8gUSBmbyBzdG5laWNpZmZlb2MgMSArIG0gZWh0IGZvIGhjYWUgc3RlZW0gUCBmbyBzdG5laWNpZmZlb2MgMSArIG4gZWh0IGZvIGhjYUUgLnNlZXJnZWQgb3d0IGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSC3wiBuKE8iOiJlbWl0IiwiblwpKXEobGFpbW9ueWxvUCAqIClwKGxhaW1vbnlsb1AodG5pcnBuXG5cblwpKWMuZmxlcyArIF0xIC0gKWMuZmxlcyhuZWxbICxydHMocGFtKG5pb2ouIlwgIlwgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cKXRjdWRvcnAobGFpbW9ueWxvUCBucnV0ZXIgICAgICAgIG5cYiAqIGEgPSsgXWogKyBpW3RjdWRvcnAgICAgICAgICAgICAgICAgblw6KWMucmVodG8oZXRhcmVtdW5lIG5pIGIgLGogcm9mICAgICAgICAgICAgblw6KWMuZmxlcyhldGFyZW11bmUgbmkgYSAsaSByb2YgICAgICAgIG5cKTEgLSApYy5yZWh0byhuZWwgKyApYy5mbGVzKG5lbCggKiBdMFsgPSB0Y3Vkb3JwICAgICAgICBuXCogcm90YXJlcG8gZWh0ICMgICAgICAgICAgICAgIDopcmVodG8gLGZsZXMoX19sdW1fXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB0bmVpY2lmZmVvYyBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6MDAxID4gKWMoeGFtIHJvIDAwMS0gPCApYyhuaW0gZmkgICAgblwpIlxnbm9ydyBzaSBlZXJnZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOikpMCA9PSBlemlzIHJvIDAgPSEgXTBbYyggZG5hIDEgKyBlemlzID09ICljKG5lbCBkbmEgMDIgPTwgZXppcyA9PCAwKCB0b24gZmkgICAgblw6KSlxICxtKCAsKXAgLG4oKCBuaSBjICxlemlzIHJvZm5ccmVkcm8gZW1hcyBlaHQgbmkgLFEgIyAgKSldNCArIG0gKyBuOjMgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IHFuXCldMiArIG5bYXRhZCh0bmkgPSBtblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX2x1bV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},504:{x:"Overload `/` to return the polynomial quotient when P is divided by Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0. Print `UNDEFINED` for a zero divisor.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
for size, c in ((n, p), (m, q)):
    if not (0 <= size <= 20 and len(c) == size + 1 and (c[0] != 0 or size == 0)):
        raise ValueError("a degree is wrong")
    if min(c) < -100 or max(c) > 100:
        raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',real:1e-6,t:[["Smaller dividend",`1 1 2
2 1 0 -1`,"0 0"],["Exact division",`2 1 0 -1
1 2 -2`,"1 0.5 0.5"],["Division by zero is undefined",`1 1 2
0 0`,"UNDEFINED"],["Zero polynomial",`0 0
1 1 0`,"0 0"],["Constant",`0 1
0 0`,"UNDEFINED"],["Linear through zero",`1 1 0
2 1 -2 1`,"0 0"],["Negative slope",`1 -2 1
0 1`,"1 -2 1"],["Two simple roots",`2 1 0 -1
1 1 0`,"1 1 0"],["Repeated root",`2 1 -2 1
2 1 -2 1`,"0 1"],["Missing terms",`3 2 0 0 -4
2 1 0 -1`,"1 2 0"],["Four simple roots",`4 1 0 -5 0 4
1 -2 1`,"3 -0.5 -0.25 2.375 1.1875"],["Negative quadratic",`2 -1 0 -1
4 1 0 -5 0 4`,"0 0"],["Triple zero",`3 1 0 0 0
2 -1 0 -1`,"1 -1 0"],["Every coefficient is negative",`3 -2 -5 -1 -7
2 -3 -4 -6`,"1 0.666667 0.777778","neg"],["Highest degree, largest coefficients",`20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 1","max"],["Highest degree, smallest coefficients",`20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100
20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100`,"0 -1","min"],["Largest and smallest coefficients in turn",`20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100
2 100 -100 100`,"18 1 0 0 -1 0 0 1 0 0 -1 0 0 1 0 0 -1 0 0 1","max"],["A constant",`0 -100
0 100`,"0 -1","one"],["Only the highest power",`20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 1 -1`,"19 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1","one"],["The first polynomial is 0",`0 0
2 3 -1 4`,"0 0","zero"],["The second polynomial is 0",`2 3 -1 4
0 0`,"UNDEFINED","zero"],["Both polynomials are 0",`0 0
0 0`,"UNDEFINED","zero"],["The two polynomials cancel each other out",`2 3 -1 4
2 -3 1 -4`,"0 -1","zero"],["Two equal polynomials",`2 3 -1 4
2 3 -1 4`,"0 1","zero"],["Zeros between the coefficients",`5 2 0 0 -3 0 0
3 -1 0 0 7`,"2 -2 0 0","zero"],["Everything on one line","1 1 2 2 1 0 -1","0 0","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"0 0","layout"],["The same numbers, written in unusual ways",`+1 001 +02
+2 001 +0 -01`,"0 0","odd"],["Text where a number should be",`1 1 2
2 1 0 five`,0,"bad"],["Almost a number",`1 1 2
2.0 1 0 -1`,0,"bad"],["A number just below the limits",`1 -101 2
2 1 0 -1`,0,"out"],["A number just above the limits",`1 1 2
2 1 0 101`,0,"out"],["A negative degree",`-1
2 1 0 -1`,0,"out"],["The degree is just above its limits",`21 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
2 1 0 -1`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
2 1 0 -1`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1`,0,"miss"],["Line 2 is missing","1 1 2",0,"miss"],["A number with 31 digits",`1 1 2
2 1 0 -1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 2
2 1 0 -1`,0,"over"]],s:"fTYxOiJ0c2V0IiwwOiJmZXIiLF19XTgxMS4wWzoieXAiLF0wNzAzWzoic3BldHMiLCIuMCB5bGxhZXIgc2kgMCBmbyByZWRuaWFtZXIgYSBvcyAsdGNheGUgdG5laWNpZmZlb2MgeXJldmUgcGVlayBzbm9pdGNhckYgLjAyID0gbiByb2YgZG5payBzaWh0IGZvIHNwZXRzIDEyMSB0c29tIHRhIDpzbXJldCAxICsgbSBzdGNhcnRidXMgZW5vIGhjYWUgZG5hICxzZG51b3IgMSArIG0gkojiIG4gc2VrYXQgbm9pc2l2aWQgZ25vTCAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltILfCIG4oTyI6ImVtaXQiLCJuXCkpcShsYWltb255bG9QIC8gKXAobGFpbW9ueWxvUCh0bmlycCAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDpdMFsgPT0gcSBmaW5cblxuXCkpXWMuZmxlcyBuaSBjIHJvZiApYyh0YW9sZlsgKyBdMSAtICljLmZsZXMobmVsWyAscnRzKHBhbShuaW9qLiJcICJcIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCldMFsgcm8gdG5laXRvdXEobGFpbW9ueWxvUCBucnV0ZXIgICAgICAgIG5cd29uIGVub2cgc2kgcmV3b3AgdHNlaGdpaCBzdGkgIyAgICAgICAgICAgICAgICAgICAgKTAocG9wLnRzZXIgICAgICAgICAgICBuXF1pW2MucmVodG8gKiBmID0tIF1pW3RzZXIgICAgICAgICAgICAgICAgblw6KSljLnJlaHRvKG5lbChlZ25hciBuaSBpIHJvZiAgICAgICAgICAgIG5cKWYoZG5lcHBhLnRuZWl0b3VxICAgICAgICAgICAgblx0bmVpdG91cSBlaHQgZm8gdG5laWNpZmZlb2MgdHhlbiBlaHQgIyAgICAgICBdMFtjLnJlaHRvIC8gXTBbdHNlciA9IGYgICAgICAgICAgICBuXDopYy5yZWh0byhuZWwgPT4gKXRzZXIobmVsIGVsaWh3ICAgICAgICBuXF1bID0gdG5laXRvdXEgICAgICAgIG5cXWMuZmxlcyBuaSBjIHJvZiApYyhub2l0Y2FyRlsgPSB0c2VyICAgICAgICBuXG5vaXNpdmlkIGdub2wgOi8gcm90YXJlcG8gZWh0ICMgICAgICAgICAgOilyZWh0byAsZmxlcyhfX3ZpZGV1cnRfXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB0bmVpY2lmZmVvYyBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6MDAxID4gKWMoeGFtIHJvIDAwMS0gPCApYyhuaW0gZmkgICAgblwpIlxnbm9ydyBzaSBlZXJnZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOikpMCA9PSBlemlzIHJvIDAgPSEgXTBbYyggZG5hIDEgKyBlemlzID09ICljKG5lbCBkbmEgMDIgPTwgZXppcyA9PCAwKCB0b24gZmkgICAgblw6KSlxICxtKCAsKXAgLG4oKCBuaSBjICxlemlzIHJvZm5ccmVkcm8gZW1hcyBlaHQgbmkgLFEgIyAgKSldNCArIG0gKyBuOjMgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IHFuXCldMiArIG5bYXRhZCh0bmkgPSBtblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fdmlkZXVydF9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},505:{x:"Find all real zeros of P on [l, r].",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives integers l, r.",out:"Print distinct real roots in ascending order, or `ALL` for an identity, `NONE` for no roots.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 8. The leading coefficient is nonzero unless n = 0. −1000 ≤ l < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
l, r = map(int, data[n + 2:n + 4])
if not (0 <= n <= 8 and -1000 <= l < r <= 1000):
    raise ValueError("n, l or r is out of range")
if n > 0 and p[0] == 0:
    raise ValueError("the leading coefficient is 0")
if min(p) < -100 or max(p) > 100:
    raise ValueError("a coefficient is out of range")
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',real:1e-6,t:[["Both interval endpoints are included",`2 1 0 -1
-1 1`,"-1 1"],["A double root appears once",`2 1 -4 4
0 3`,"2"],["The interval contains no real root",`2 1 0 1
-3 3`,"NONE"],["Zero polynomial · every value qualifies",`0 0
-2 2`,"ALL"],["Constant · no root qualifies",`0 1
-1 1`,"NONE"],["Linear through zero · 1 distinct root",`1 1 0
0 1`,"0"],["Negative slope · no root qualifies",`1 -2 1
-1 0`,"NONE"],["Two simple roots · 1 distinct root",`2 1 0 -1
-1 0`,"-1"],["Repeated root · 1 distinct root",`2 1 -2 1
1 3`,"1"],["Missing terms · 1 distinct root",`3 2 0 0 -4
-2 2`,"1.259921"],["Four simple roots · 4 distinct roots",`4 1 0 -5 0 4
-3 3`,"-2 -1 1 2"],["Negative quadratic · no root qualifies",`2 -1 0 -1
-2 2`,"NONE"],["Triple zero · 1 distinct root",`3 1 0 0 0
-1 1`,"0"],["The interval lies below zero",`2 1 0 -4
-5 -1`,"-2","neg"],["The interval ends at 0",`2 1 3 0
-5 0`,"-3 0","zero"],["The interval starts at 0",`2 1 3 0
0 5`,"0","zero"],["Seven roots, one of them twice",`8 1 0 -14 0 49 0 -36 0 0
-1000 1000`,"-3 -2 -1 0 1 2 3","max"],["A double root at the start of the interval",`2 1 -2 1
1 5`,"1","one"],["Two roots very close together",`8 1 0 0 0 0 0 -98 28 -2
0 1`,"0.142815 0.142899","min"],["Only negative roots",`3 1 6 11 6
-10 0`,"-3 -2 -1","neg"],["Roots just outside the interval",`2 1 0 -100
-9 9`,"NONE","max"],["The smallest and largest coefficients",`8 -100 100 -100 100 -100 100 -100 100 100
-1000 1000`,"-0.500994 1.14118","min"],["Everything on one line","2 1 -4 4 0 3","2","layout"],["One value on each line",`2
1
-4
4
0
3`,"2","layout"],["The same numbers, written in unusual ways",`+01 001 -03
-0 +5`,"3","odd"],["Text where a number should be",`2 1 -4 4
0 abc`,0,"bad"],["Almost a number",`2 1 -4 12x
0 3`,0,"bad"],["A negative degree",`-1
1 5`,0,"out"],["The degree is just above its limits",`9 1 0 0 0 0 0 0 0 0 1
1 5`,0,"out"],["The leading coefficient is 0",`2 0 3 -1
1 5`,0,"out"],["A coefficient just below its limits",`1 -101 5
1 5`,0,"out"],["A coefficient just above its limits",`1 5 101
1 5`,0,"out"],["l is just below its limits",`1 1 -3
-1001 5`,0,"out"],["r is just above its limits",`1 1 -3
1 1001`,0,"out"],["l is larger than r",`1 1 -3
5 1`,0,"out"],["l and r are equal",`1 1 -3
3 3`,0,"out"],["No input at all","",0,"miss"],["A coefficient is missing",`3 1 2 5
1 5`,0,"miss"],["Line 2 is missing","1 1 -3",0,"miss"],["The last number is missing",`1 1 -3
1`,0,"miss"],["A number with 31 digits",`1 1 -3
1 1000000000000000000000000000000`,0,"over"],["A degree with 31 digits",`1000000000000000000000000000000 1 -3
1 5`,0,"over"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTguNzFbOiJ5cCIsXTUzNTM1M1s6InNwZXRzIiwiLreB4ruB4jAxIG5haHQgcmV0cm9ocyAwMDAsMiBodGduZWwgZm8gbGF2cmV0bmkgbmEgZWthbSBoY2lodyAsc2duaXZsYWggNTMgPSBoIHNla2F0IHN0b29yIG4gdHNvbSB0YSBmbyBoY2FFIC5lY2l3dCB0bnVvYyByZWh0ZWdvdCBlc29sYyB5cmV2IHN0b29yIG93dCBkbmEgLGVjbm8gc3RudW9jIHN0YWVwZXIgdGFodCB0b29yIGEgOnlsdGNheGUgc3RudW9jIHRJIC5zcGV0cyAyL7LCbiB0dW9iYSBzZWthdCB0bmlvcCBhIG90IHB1IHN0b29yIGVodCBnbml0bnVvYyBvcyAsbiB0c29tIHRhIGVlcmdlZCBmbyBzbGFpbW9ueWxvcCAxICsgbiB0c29tIHRhIHNhaCBuaWFoYyBzJ21ydXRTIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIps8JuILfCIGgoTyI6ImVtaXQiLCJuXCkpXSJcRU5PTiJcWyBybyBzdG9vcigqKHRuaXJwICAgIG5cKSloZ2loKHRhb2xmKGRuZXBwYS5zdG9vciAgICAgICAgblxlbGRkaW0gPSB3b2wgICAgICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgICAgIG5cZWxkZGltID0gaGdpaCAgICAgICAgICAgICAgICBuXDprID0+ICllbGRkaW0oc2VnbmFoYyAtIHRyYXRzIGZpICAgICAgICAgICAgblwyIC8gKWhnaWggKyB3b2woID0gZWxkZGltICAgICAgICAgICAgblxzdG9vciBlc2VodCBmbyBodC1rIGVodCBzZGxvaCB0YWh0IGxhdnJldG5pIGVodCBldmxhaCAjICA6KTUzKGVnbmFyIG5pIF8gcm9mICAgICAgICBuXClyKG5vaXRjYXJGICwpbChub2l0Y2FyRiA9IGhnaWggLHdvbCAgICAgICAgblx4IG90IHB1ICxsIHJldGZhIHN0b29yIGZvIHJlYm11biBlaHQgPSApeChzZWduYWhjIC0gdHJhdHMgIyAgICAgOikxICsgKXIoc2VnbmFoYyAtIHRyYXRzICwxKGVnbmFyIG5pIGsgcm9mICAgIG5cKWwoc2VnbmFoYyA9IHRyYXRzICAgIG5cXVsgZXNsZSAwID09IClsICxwKGV1bGF2IGZpIF1sWyA9IHN0b29yICAgIG5cXW5pYWhjIG5pIGMgcm9mIF0wWylub21tb2MgLGMoZWRpdmlkWyA9IG5pYWhjICAgIG5cdGFlcGVyIHRhaHQgc3Rvb3IgbW9yZiBzZW1vYyB0aSA6ZXJhaHMgZXZpdGF2aXJlZCBzdGkgZG5hIFAgdGFodyAjICAgICAgIF0xLVtuaWFoYyA9IG5vbW1vYyAgICBuXClddHNlciBuaSBjIHJvZiBjLVsoZG5lcHBhLm5pYWhjICAgICAgICBuXGthZXJiICAgICAgICAgICAgblw6dHNlciB0b24gZmkgICAgICAgIG5cXTFbKV0xLVtuaWFoYyAsXTItW25pYWhjKGVkaXZpZCA9IHRzZXIgICAgICAgIG5cOmV1clQgZWxpaHcgICAgblxdXSluKGVnbmFyIG5pIGkgcm9mIClpIC0gbiggKiBdaVtwWyAscFsgPSBuaWFoYyAgICBuXC5ub2lzaXZpZCBoY2FlIGZvIHJlZG5pYW1lciBlaHQgc3VuaW0gbmVodCBkbmEgLGV2aXRhdmlyZWQgc3RpICxQIDpuaWFoYyBzJ21ydXRTICMgICAgblw6ZXNsZW5cKSJcRU5PTiJcKHRuaXJwICAgIG5cOjAgPT0gbiBmaWxlblwpIlxMTEEiXCh0bmlycCAgICBuXDpdMFsgPT0gcCBmaW5cblxuXCliID0hIGEgZmkgKV06MVtzbmdpcyAsc25naXMocGl6IG5pIGIgLGEgcm9mIDEobXVzIG5ydXRlciAgICBuXF0wID0hIHYgZmkgKW5pYWhjIG5pIGMgcm9mICl4ICxjKGV1bGF2KCBuaSB2IHJvZiAwID4gdlsgPSBzbmdpcyAgICBuXHNvcmV6IGduaXBwaWtzICx4IHRhIG5pYWhjIGVodCBnbm9sYSBzZWduYWhjIG5naXMgZWh0IG5ldGZvIHdvaCAjICAgICAgICAgICAgICA6KXgoc2VnbmFoYyBmZWRuXG5cblxsYXRvdCBucnV0ZXIgICAgblxjICsgeCAqIGxhdG90ID0gbGF0b3QgICAgICAgIG5cOnAgbmkgYyByb2YgICAgblwwID0gbGF0b3QgICAgblxlbHVyIHMncmVucm9IICMgICAgICAgICAgICAgOil4ICxwKGV1bGF2IGZlZG5cblxuXHRzZXIgLHRuZWl0b3VxIG5ydXRlciAgICBuXCkwKHBvcC50c2VyICAgICAgICBuXDowID09IF0wW3RzZXIgZG5hIHRzZXIgZWxpaHcgICAgblwpMChwb3AudHNlciAgICAgICAgblxdaVtxICogZiA9LSBdaVt0c2VyICAgICAgICAgICAgblw6KSlxKG5lbChlZ25hciBuaSBpIHJvZiAgICAgICAgblwpZihkbmVwcGEudG5laXRvdXEgICAgICAgIG5cXTBbcSAvIF0wW3RzZXIgPSBmICAgICAgICBuXDopcShuZWwgPT4gKXRzZXIobmVsIGVsaWh3ICAgIG5cXVsgPSB0bmVpdG91cSAgICBuXF1wIG5pIGMgcm9mICljKG5vaXRjYXJGWyA9IHRzZXIgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHJlZG5pYW1lciBlaHQgZG5hIHRuZWl0b3VxIGVodCA6bm9pc2l2aWQgZ25vbCAjICAgICAgICAgICAgOilxICxwKGVkaXZpZCBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgdG5laWNpZmZlb2MgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAxID4gKXAoeGFtIHJvIDAwMS0gPCApcChuaW0gZmluXCkiXDAgc2kgdG5laWNpZmZlb2MgZ25pZGFlbCBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gXTBbcCBkbmEgMCA+IG4gZmluXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIGwgLG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHIgPCBsID08IDAwMDEtIGRuYSA4ID08IG4gPTwgMCggdG9uIGZpblwpXTQgKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0gPSByICxsblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImxhdnJldG5pIGVodCBldmxhaCBuZWh0ICxuaWFoYyBzJ21ydXRTIGh0aXcgc3Rvb3IgdG51b0MiOiJ0IntbOiJ0c2lsIns="},506:{x:"Write the fraction in lowest terms.",in:"Integers p, q representing p/q.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["The fraction has a zero numerator","0 5","0 1"],["Reducible","-6 8","-3 4"],["Negative divisor","3 -4","-3 4"],["Both fields equal one","1 1","1 1"],["Negative integer","-1 1","-1 1"],["Zero with a negative denominator","0 -1","0 1"],["Small positive","1 1000000","1 1000000"],["Top numerator bound","1000000 1","1000000 1"],["Both fields are negative","-2 -4","1 2"],["Reducible with negative denominator","12 -18","-2 3"],["Proper fraction","2 3","2 3"],["Equal parts","8 8","1 1"],["Zero reducible","0 10","0 1"],["Both fields at their lower limit","-1000000 -1000000","1 1","min"],["Negative values","-7 -3","7 3","neg"],["Largest allowed values","1000000 1000000","1 1","max"],["Largest and smallest values in turn","1000000 -1000000","-1 1","max"],["Smallest and largest values in turn","-1000000 1000000","-1 1","neg"],["One value on each line",`0
5`,"0 1","layout"],["Extra spaces and blank lines",`
0   5
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 005","0 1","odd"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 3.5",0,"bad"],["p is just below its limits","-1000001 5",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 -1000000000000000000000000000000",0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNTEwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpcSAscChlY3VkZXIqKHRuaXJwblxuXG5cZyAvLyBxICxnIC8vIHAgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5ccm90YW5pbW9uZWQgZXZpdGlzb3AgYSBodGl3ICxzbXJldCB0c2V3b2wgIyAgICAgICAgICAgIDopcSAscChlY3VkZXIgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHEgcm8gcCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAgPSEgcSBkbmEgNioqMDEgPTwgcSA9PCA2KiowMS0gZG5hIDYqKjAxID08IHAgPTwgNioqMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZGNnIHJpZWh0IHliIGh0b2IgZWRpdmlEIjoidCJ7WzoidHNpbCJ7"},507:{x:"Compute the sum of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","0 1"],["The first value is zero","0 -3 4 5","4 5"],["A denominator is negative","1 3 2 -5","-1 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","1 1"],["Coprime denominators","1 3 1 7","10 21"],["Both negative","-1 2 -5 6","-4 3"],["Negative denominators","6 -8 7 -3","-37 12"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000001 1000000"],["Exactly one negative denominator","-2 3 9 -6","-13 6"],["Negative values","-7 -3 -12 -1","43 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","2 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","2 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","-2 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","-2 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","3 4","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","3 2","zero"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 1","odd"],["Text where a number should be","0 1 0 two",0,"bad"],["Almost a number","0 1 1O 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dMTMwMC4wWzoieXAiLF0xMTJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIC5zbXJldCB0c2V3b2wgbmkgdGx1c2VyIGVodCBzcGVlayBzeWF3bGEgZG5hIHNlbHVyIGVtYXMgZWh0IGh0aXcgc2tyb3cgbm9pdGNhckYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClyb3Rhbmltb25lZC50bHVzZXIgLHJvdGFyZW11bi50bHVzZXIodG5pcnBuXCl2ICx1KG5vaXRjYXJGICsgKXEgLHAobm9pdGNhckYgPSB0bHVzZXJuXG5cKSJcMCBzaSByb3Rhbmltb25lZCBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IHYgcm8gMCA9PSBxIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgdiBybyB1ICxxICxwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKXYgLHUgLHEgLHAoIG5pIHQgcm9mIDYqKjAxID08IHQgPTwgNioqMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInRpIG9kIG5vaXRjYXJGIHMnbm9odHlQIHRlTCI6InQieyx9XTEyMDAuMFs6InlwIixdMjJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0IiwiblwpKXYgKiBxICxxICogdSArIHYgKiBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpIlwwIHNpIHJvdGFuaW1vbmVkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gdiBybyAwID09IHEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB2IHJvIHUgLHEgLHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpdiAsdSAscSAscCggbmkgdCByb2YgNioqMDEgPTwgdCA9PCA2KiowMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlY3VkZXIgbmVodCAsZWx1ciBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},508:{x:"Compute the difference of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","1 1"],["The first value is zero","0 -3 4 5","-4 5"],["A denominator is negative","1 3 2 -5","11 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","-1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","0 1"],["Coprime denominators","1 3 1 7","4 21"],["Both negative","-1 2 -5 6","1 3"],["Negative denominators","6 -8 7 -3","19 12"],["Equivalent signs","-1 -2 1 2","0 1"],["Limits","1000000 1 1 1000000","999999999999 1000000"],["Exactly one negative denominator","-2 3 9 -6","5 6"],["Negative values","-7 -3 -12 -1","-29 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","0 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","0 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","0 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","0 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","3 4","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","-3 2","zero"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 1","odd"],["Text where a number should be","0 1 0 hello",0,"bad"],["Almost a number","0 1 --4 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dMzAwLjBbOiJ5cCIsXTExMls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYgLnNtcmV0IHRzZXdvbCBuaSB0bHVzZXIgZWh0IHNwZWVrIHN5YXdsYSBkbmEgc2VsdXIgZW1hcyBlaHQgaHRpdyBza3JvdyBub2l0Y2FyRiI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKXJvdGFuaW1vbmVkLnRsdXNlciAscm90YXJlbXVuLnRsdXNlcih0bmlycG5cKXYgLHUobm9pdGNhckYgLSApcSAscChub2l0Y2FyRiA9IHRsdXNlcm5cblwpIlwwIHNpIHJvdGFuaW1vbmVkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gdiBybyAwID09IHEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB2IHJvIHUgLHEgLHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpdiAsdSAscSAscCggbmkgdCByb2YgNioqMDEgPTwgdCA9PCA2KiowMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2Qgbm9pdGNhckYgcydub2h0eVAgdGVMIjoidCJ7LH1dMjAwLjBbOiJ5cCIsXTIyWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKSl2ICogcSAscSAqIHUgLSB2ICogcChlY3VkZXIqKHRuaXJwblxuXG5cZyAvLyBxICxnIC8vIHAgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5ccm90YW5pbW9uZWQgZXZpdGlzb3AgYSBodGl3ICxzbXJldCB0c2V3b2wgIyAgICAgICAgICAgIDopcSAscChlY3VkZXIgZmVkblxuXG5cKSJcMCBzaSByb3Rhbmltb25lZCBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IHYgcm8gMCA9PSBxIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgdiBybyB1ICxxICxwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKXYgLHUgLHEgLHAoIG5pIHQgcm9mIDYqKjAxID08IHQgPTwgNioqMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWN1ZGVyIG5laHQgLGVsdXIgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},509:{x:"Compute the product of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","-1 4"],["The first value is zero","0 -3 4 5","0 1"],["A denominator is negative","1 3 2 -5","-2 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","0 1"],["Equivalent values","1 2 2 4","1 4"],["Coprime denominators","1 3 1 7","1 21"],["Both negative","-1 2 -5 6","5 12"],["Negative denominators","6 -8 7 -3","7 4"],["Equivalent signs","-1 -2 1 2","1 4"],["Limits","1000000 1 1 1000000","1 1"],["Exactly one negative denominator","-2 3 9 -6","1 1"],["Negative values","-7 -3 -12 -1","28 1","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","0 1","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","0 1","zero"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 1","odd"],["Text where a number should be","0 1 0 ?",0,"bad"],["Almost a number","0 1 5a 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNDUwMC4wWzoieXAiLF0xMTJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIC5zbXJldCB0c2V3b2wgbmkgdGx1c2VyIGVodCBzcGVlayBzeWF3bGEgZG5hIHNlbHVyIGVtYXMgZWh0IGh0aXcgc2tyb3cgbm9pdGNhckYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClyb3Rhbmltb25lZC50bHVzZXIgLHJvdGFyZW11bi50bHVzZXIodG5pcnBuXCl2ICx1KG5vaXRjYXJGICogKXEgLHAobm9pdGNhckYgPSB0bHVzZXJuXG5cKSJcMCBzaSByb3Rhbmltb25lZCBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IHYgcm8gMCA9PSBxIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgdiBybyB1ICxxICxwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKXYgLHUgLHEgLHAoIG5pIHQgcm9mIDYqKjAxID08IHQgPTwgNioqMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInRpIG9kIG5vaXRjYXJGIHMnbm9odHlQIHRlTCI6InQieyx9XTIwMC4wWzoieXAiLF0yMls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHUgKiBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpIlwwIHNpIHJvdGFuaW1vbmVkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gdiBybyAwID09IHEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB2IHJvIHUgLHEgLHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpdiAsdSAscSAscCggbmkgdCByb2YgNioqMDEgPTwgdCA9PCA2KiowMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlY3VkZXIgbmVodCAsZWx1ciBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},510:{x:"Compute the quotient of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero. Print `UNDEFINED` for a zero divisor.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["A zero divisor is undefined","1 2 0 5","UNDEFINED"],["A zero dividend gives canonical zero","0 3 -1 2","0 1"],["The result carries a negative sign","3 -4 5 6","-9 10"],["Both zero","0 1 0 1","UNDEFINED"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","UNDEFINED"],["Equivalent values","1 2 2 4","1 1"],["Opposites","1 2 -1 2","-1 1"],["Coprime denominators","1 3 1 7","7 3"],["Both negative","-1 2 -5 6","3 5"],["Negative denominators","6 -8 7 -3","9 28"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000000 1"],["Exactly one negative denominator","-2 3 9 -6","4 9"],["Negative values","-7 -3 -12 -1","7 36","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["p = 0, q < 0, u = 0, v < 0","0 -4 0 -2","UNDEFINED","zero"],["p < 0, q < 0, u = 0, v < 0","-2 -5 0 -6","UNDEFINED","zero"],["One value on each line",`1
2
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
1   2   0   5
`,"UNDEFINED","layout"],["The same numbers, written in unusual ways","+1 002 -0 +5","UNDEFINED","odd"],["Text where a number should be","1 2 0 five",0,"bad"],["Almost a number","1 2 2.0 5",0,"bad"],["p is just below its limits","-1000001 2 0 5",0,"out"],["v is just above its limits","1 2 0 1000001",0,"out"],["The first denominator is 0","1 0 0 5",0,"out"],["The second denominator is 0","1 2 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 0",0,"miss"],["A number with 31 digits","1 2 0 1000000000000000000000000000000",0,"over"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTEzMDAuMFs6InlwIixdNTEyWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViAuc21yZXQgdHNld29sIG5pIHRsdXNlciBlaHQgc3BlZWsgc3lhd2xhIGRuYSBzZWx1ciBlbWFzIGVodCBodGl3IHNrcm93IG5vaXRjYXJGIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0Iiwiblwpcm90YW5pbW9uZWQudGx1c2VyICxyb3RhcmVtdW4udGx1c2VyKHRuaXJwICAgIG5cKXYgLHUobm9pdGNhckYgLyApcSAscChub2l0Y2FyRiA9IHRsdXNlciAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXG9yZXogeWIgbm9pc2l2aWQgIyAgICAgICAgICAgICAgICAgICA6MCA9PSB1IGZpblxuXCkiXDAgc2kgcm90YW5pbW9uZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSB2IHJvIDAgPT0gcSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHYgcm8gdSAscSAscCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl2ICx1ICxxICxwKCBuaSB0IHJvZiA2KiowMSA9PCB0ID08IDYqKjAxLShsbGEgdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJ0aSBvZCBub2l0Y2FyRiBzJ25vaHR5UCB0ZUwiOiJ0InssfV0xMjAwLjBbOiJ5cCIsXTMyWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKSl1ICogcSAsdiAqIHAoZWN1ZGVyKih0bmlycCAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXG9yZXogeWIgbm9pc2l2aWQgIyAgICAgICAgICAgICAgICAgICA6MCA9PSB1IGZpblxuXG5cZyAvLyBxICxnIC8vIHAgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5ccm90YW5pbW9uZWQgZXZpdGlzb3AgYSBodGl3ICxzbXJldCB0c2V3b2wgIyAgICAgICAgICAgIDopcSAscChlY3VkZXIgZmVkblxuXG5cKSJcMCBzaSByb3Rhbmltb25lZCBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IHYgcm8gMCA9PSBxIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgdiBybyB1ICxxICxwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKXYgLHUgLHEgLHAoIG5pIHQgcm9mIDYqKjAxID08IHQgPTwgNioqMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWN1ZGVyIG5laHQgLGVsdXIgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},511:{x:"Are the numerator and denominator coprime? Either denominator sign is allowed.",in:"Integers p, q representing p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["Zero","0 -1","1"],["Reducible","2 4","0"],["Coprime","-3 5","1"],["Both fields equal one","1 1","1"],["Negative integer","-1 1","1"],["Small positive","1 1000000","1"],["Top numerator bound","1000000 1","1"],["Both fields are negative","-2 -4","0"],["Reducible with negative denominator","12 -18","0"],["Proper fraction","2 3","1"],["Equal parts","8 8","0"],["Zero reducible","0 10","0"],["Both fields at their lower limit","-1000000 -1000000","0","min"],["Negative values","-7 -3","1","neg"],["Largest allowed values","1000000 1000000","0","max"],["Largest and smallest values in turn","1000000 -1000000","0","max"],["Smallest and largest values in turn","-1000000 1000000","0","neg"],["One value on each line",`2
4`,"0","layout"],["Extra spaces and blank lines",`
2   4
`,"0","layout"],["The same numbers, written in unusual ways","+2 004","0","odd"],["Text where a number should be","2 abc",0,"bad"],["Almost a number","2 12x",0,"bad"],["p is just below its limits","-1000001 4",0,"out"],["q is just above its limits","2 1000001",0,"out"],["The denominator is 0","2 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2",0,"miss"],["A number with 31 digits","2 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTEwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cc25naXMgc2Vyb25naSBkY2cgIyAgICkwIGVzbGUgMSA9PSApcSAscChkY2cgZmkgMSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMCA9ISBxIGRuYSA2KiowMSA9PCBxID08IDYqKjAxLSBkbmEgNioqMDEgPTwgcCA9PCA2KiowMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gcSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCIxIGViIHRzdW0gZGNnIGVoVCI6InQie1s6InRzaWwiew=="},512:{x:"Express the two fractions using their smallest shared positive denominator.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the first numerator, second numerator and common denominator.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","1 -1 2"],["The first value is zero","0 -3 4 5","0 4 5"],["A denominator is negative","1 3 2 -5","5 -6 15"],["Both zero","0 1 0 1","0 0 1"],["The first value is zero","0 2 1 2","0 1 2"],["The second value is zero","1 2 0 1","1 0 2"],["Equivalent values","1 2 2 4","1 1 2"],["Coprime denominators","1 3 1 7","7 3 21"],["Both negative","-1 2 -5 6","-3 -5 6"],["Negative denominators","6 -8 7 -3","-9 -28 12"],["Equivalent signs","-1 -2 1 2","1 1 2"],["Limits","1000000 1 1 1000000","1000000000000 1 1000000"],["Exactly one negative denominator","-2 3 9 -6","-4 -9 6"],["Negative values","-7 -3 -12 -1","7 36 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","-1 -1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","-1 -1 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","3 0 4","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","0 3 2","zero"],["One value on each line",`0
1
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 0 1","odd"],["Text where a number should be","0 1 0 x",0,"bad"],["Almost a number","0 1 3.5 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNjIwMC4wWzoieXAiLF03Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClodG9iICwpdiAvLyBodG9iKCAqIHUgLClxIC8vIGh0b2IoICogcCh0bmlycG5cc3JvdGFuaW1vbmVkIGVodCBmbyBlbHBpdGx1bSBub21tb2MgdHNhZWwgZWh0ICMgICAgKXYgLHEoZGNnIC8vIHYgKiBxID0gaHRvYm5cKXYgLHUoZWN1ZGVyID0gdiAsdW5cKXEgLHAoZWN1ZGVyID0gcSAscG5cblxuXGcgLy8gcSAsZyAvLyBwIG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgaHRpdyAsc21yZXQgdHNld29sICMgICAgICAgICAgICA6KXEgLHAoZWN1ZGVyIGZlZG5cblxuXCkiXDAgc2kgcm90YW5pbW9uZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSB2IHJvIDAgPT0gcSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHYgcm8gdSAscSAscCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl2ICx1ICxxICxwKCBuaSB0IHJvZiA2KiowMSA9PCB0ID08IDYqKjAxLShsbGEgdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIm1jbCBlaHQgZXN1IG5laHQgLGVjdWRlUiI6InQie1s6InRzaWwiew=="},513:{x:"Is the fraction strictly positive?",in:"Integers p, q representing p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["Zero","0 5","0"],["Negative","-6 8","0"],["Two negative signs","-3 -4","1"],["Both fields equal one","1 1","1"],["Negative integer","-1 1","0"],["Zero with a negative denominator","0 -1","0"],["Small positive","1 1000000","1"],["Top numerator bound","1000000 1","1"],["Both fields are negative","-2 -4","1"],["Reducible with negative denominator","12 -18","0"],["Proper fraction","2 3","1"],["Equal parts","8 8","1"],["Zero reducible","0 10","0"],["Both fields at their lower limit","-1000000 -1000000","1","min"],["Negative values","-7 -3","1","neg"],["Largest allowed values","1000000 1000000","1","max"],["Largest and smallest values in turn","1000000 -1000000","0","max"],["Smallest and largest values in turn","-1000000 1000000","0","neg"],["One value on each line",`0
5`,"0","layout"],["Extra spaces and blank lines",`
0   5
`,"0","layout"],["The same numbers, written in unusual ways","-0 005","0","odd"],["Text where a number should be","0 two",0,"bad"],["Almost a number","0 1O",0,"bad"],["p is just below its limits","-1000001 5",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTVbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cZXZpdGFnZW4gaHRvYiBybyBldml0aXNvcCBodG9iICMgICkwIGVzbGUgMCA+IHEgKiBwIGZpIDEodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHEgcm8gcCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAgPSEgcSBkbmEgNioqMDEgPTwgcSA9PCA2KiowMS0gZG5hIDYqKjAxID08IHAgPTwgNioqMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBlaHQgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},514:{x:"Is the fraction strictly negative?",in:"Integers p, q representing p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["Zero","0 5","0"],["Negative","-6 8","1"],["Two negative signs","-3 -4","0"],["Both fields equal one","1 1","0"],["Negative integer","-1 1","1"],["Zero with a negative denominator","0 -1","0"],["Small positive","1 1000000","0"],["Top numerator bound","1000000 1","0"],["Both fields are negative","-2 -4","0"],["Reducible with negative denominator","12 -18","1"],["Proper fraction","2 3","0"],["Equal parts","8 8","0"],["Zero reducible","0 10","0"],["Both fields at their lower limit","-1000000 -1000000","0","min"],["Negative values","-7 -3","0","neg"],["Largest allowed values","1000000 1000000","0","max"],["Largest and smallest values in turn","1000000 -1000000","1","max"],["Smallest and largest values in turn","-1000000 1000000","1","neg"],["One value on each line",`0
5`,"0","layout"],["Extra spaces and blank lines",`
0   5
`,"0","layout"],["The same numbers, written in unusual ways","-0 005","0","odd"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --4",0,"bad"],["p is just below its limits","-1000001 5",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 -1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTVbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cZXZpdGFnZW4gc2kgbWVodCBmbyBlbm8geWx0Y2F4ZSAjICApMCBlc2xlIDAgPCBxICogcCBmaSAxKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSBxIHJvIHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwID0hIHEgZG5hIDYqKjAxID08IHEgPTwgNioqMDEtIGRuYSA2KiowMSA9PCBwID08IDYqKjAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},515:{x:"Compare the first fraction with the second.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print −1, 0 or 1 for less than, equal or greater than.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["Equal","1 2 2 4","0"],["Smaller","1 -3 1 2","-1"],["Larger","2 3 -1 -2","1"],["Both zero","0 1 0 1","0"],["The first value is zero","0 2 1 2","-1"],["The second value is zero","1 2 0 1","1"],["Opposites","1 2 -1 2","1"],["Coprime denominators","1 3 1 7","1"],["Both negative","-1 2 -5 6","1"],["Negative denominators","6 -8 7 -3","1"],["Equivalent signs","-1 -2 1 2","0"],["Limits","1000000 1 1 1000000","1"],["Exactly one negative denominator","-2 3 9 -6","1"],["Negative values","-7 -3 -12 -1","-1","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","0","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","0","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","0","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","0","neg"],["Almost equal fractions","999999 1000000 999998 999999","1","max"],["p = 0, q < 0, u = 0, v < 0","0 -4 0 -2","0","zero"],["p < 0, q < 0, u = 0, v < 0","-2 -5 0 -6","1","zero"],["p = 0, q < 0, u < 0, v < 0","0 -8 -3 -4","-1","zero"],["One value on each line",`1
2
2
4`,"0","layout"],["Extra spaces and blank lines",`
1   2   2   4
`,"0","layout"],["The same numbers, written in unusual ways","+1 002 +02 +4","0","odd"],["Text where a number should be","1 2 2 ?",0,"bad"],["Almost a number","1 2 5a 4",0,"bad"],["p is just below its limits","-1000001 2 2 4",0,"out"],["v is just above its limits","1 2 2 1000001",0,"out"],["The first denominator is 0","1 0 2 4",0,"out"],["The second denominator is 0","1 2 2 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 2",0,"miss"],["A number with 31 digits","1 2 2 1000000000000000000000000000000",0,"over"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dODEwMC4wWzoieXAiLF05MVs6InNwZXRzIiwiLnRhb2xmIGVtYXMgZWh0IG90IHNub2l0Y2FyZiB0bmVyZWZmaWQgb3d0IGRudW9yIGRsdW9jIHRzcmlmIGduaWRpdmlkIDt5bHRjYXhlIGVyYXBtb2Mgc3JlYm11biBlbG9oVyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXDAgc2EgZXNsYUYgZG5hIDEgc2Egc3RudW9jIGV1clQgIyAgICApKXRoZ2lyIDwgdGZlbCggLSApdGhnaXIgPiB0ZmVsKCh0bmlycG5ccSAqIHUgLHYgKiBwID0gdGhnaXIgLHRmZWxuXHYtICx1LSA9IHYgLHUgICAgblw6MCA8IHYgZmluXHEtICxwLSA9IHEgLHAgICAgblxldml0aXNvcCBzcm90YW5pbW9uZWQgaHRvYiBla2FtICMgICAgICAgICAgICAgICAgICAgIDowIDwgcSBmaW5cblwpIlwwIHNpIHJvdGFuaW1vbmVkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gdiBybyAwID09IHEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB2IHJvIHUgLHEgLHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpdiAsdSAscSAscCggbmkgdCByb2YgNioqMDEgPTwgdCA9PCA2KiowMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlscGl0bHVtLXNzb3JDIjoidCJ7WzoidHNpbCJ7"},516:{x:"Overload `+` to compute the sum of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","0 1"],["The first value is zero","0 -3 4 5","4 5"],["A denominator is negative","1 3 2 -5","-1 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","1 1"],["Coprime denominators","1 3 1 7","10 21"],["Both negative","-1 2 -5 6","-4 3"],["Negative denominators","6 -8 7 -3","-37 12"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000001 1000000"],["Exactly one negative denominator","-2 3 9 -6","-13 6"],["Negative values","-7 -3 -12 -1","43 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","2 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","2 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","-2 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","-2 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","3 4","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","3 2","zero"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 1","odd"],["Text where a number should be","0 1 0 five",0,"bad"],["Almost a number","0 1 2.0 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dMTYwMC4wWzoieXAiLF01M1s6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAsdShub2l0Y2FyRiArIClxICxwKG5vaXRjYXJGKHRuaXJwblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpcS5yZWh0byAqIHEuZmxlcyAscS5mbGVzICogcC5yZWh0byArIHEucmVodG8gKiBwLmZsZXMobm9pdGNhckYgbnJ1dGVyICAgICAgICBuXCsgcm90YXJlcG8gZWh0ICMgICAgOilyZWh0byAsZmxlcyhfX2RkYV9fIGZlZCAgICBuXG5cZyAvLyBxID0gcS5mbGVzICAgICAgICBuXGcgLy8gcCA9IHAuZmxlcyAgICAgICAgblwpcSAscChkY2cgPSBnICAgICAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgICAgICBuXDowIDwgcSBmaSAgICAgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGRuYSBzbXJldCB0c2V3b2wgcGVlayAjICAgIDopcSAscCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bm9pdGNhckYgc3NhbGNuXG5cblwpIlwwIHNpIHJvdGFuaW1vbmVkIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAgPT0gdiBybyAwID09IHEgZmluXCkiXGVnbmFyIGZvIHR1byBzaSB2IHJvIHUgLHEgLHAiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpdiAsdSAscSAscCggbmkgdCByb2YgNioqMDEgPTwgdCA9PCA2KiowMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJfX2RkYV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},517:{x:"Overload `-` to compute the difference of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","1 1"],["The first value is zero","0 -3 4 5","-4 5"],["A denominator is negative","1 3 2 -5","11 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","-1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","0 1"],["Coprime denominators","1 3 1 7","4 21"],["Both negative","-1 2 -5 6","1 3"],["Negative denominators","6 -8 7 -3","19 12"],["Equivalent signs","-1 -2 1 2","0 1"],["Limits","1000000 1 1 1000000","999999999999 1000000"],["Exactly one negative denominator","-2 3 9 -6","5 6"],["Negative values","-7 -3 -12 -1","-29 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","0 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","0 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","0 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","0 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","3 4","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","-3 2","zero"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 1","odd"],["Text where a number should be","0 1 0 abc",0,"bad"],["Almost a number","0 1 12x 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNjAwLjBbOiJ5cCIsXTUzWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKSl2ICx1KG5vaXRjYXJGIC0gKXEgLHAobm9pdGNhckYodG5pcnBuXG5cblwiXH1xLmZsZXN7IH1wLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXClxLnJlaHRvICogcS5mbGVzICxxLmZsZXMgKiBwLnJlaHRvIC0gcS5yZWh0byAqIHAuZmxlcyhub2l0Y2FyRiBucnV0ZXIgICAgICAgIG5cLSByb3RhcmVwbyBlaHQgIyAgICA6KXJlaHRvICxmbGVzKF9fYnVzX18gZmVkICAgIG5cblxnIC8vIHEgPSBxLmZsZXMgICAgICAgIG5cZyAvLyBwID0gcC5mbGVzICAgICAgICBuXClxICxwKGRjZyA9IGcgICAgICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgICAgIG5cOjAgPCBxIGZpICAgICAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgZG5hIHNtcmV0IHRzZXdvbCBwZWVrICMgICAgOilxICxwICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpub2l0Y2FyRiBzc2FsY25cblxuXCkiXDAgc2kgcm90YW5pbW9uZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSB2IHJvIDAgPT0gcSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHYgcm8gdSAscSAscCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl2ICx1ICxxICxwKCBuaSB0IHJvZiA2KiowMSA9PCB0ID08IDYqKjAxLShsbGEgdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fYnVzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},518:{x:"Overload `*` to compute the product of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["The values are additive inverses","1 2 -1 2","-1 4"],["The first value is zero","0 -3 4 5","0 1"],["A denominator is negative","1 3 2 -5","-2 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","0 1"],["Equivalent values","1 2 2 4","1 4"],["Coprime denominators","1 3 1 7","1 21"],["Both negative","-1 2 -5 6","5 12"],["Negative denominators","6 -8 7 -3","7 4"],["Equivalent signs","-1 -2 1 2","1 4"],["Limits","1000000 1 1 1000000","1 1"],["Exactly one negative denominator","-2 3 9 -6","1 1"],["Negative values","-7 -3 -12 -1","28 1","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["p < 0, q < 0, u = 0, v < 0","-3 -4 0 -2","0 1","zero"],["p = 0, q < 0, u < 0, v < 0","0 -5 -9 -6","0 1","zero"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["The same numbers, written in unusual ways","-0 001 -0 +1","0 1","odd"],["Text where a number should be","0 1 0 x",0,"bad"],["Almost a number","0 1 3.5 1",0,"bad"],["p is just below its limits","-1000001 1 0 1",0,"out"],["v is just above its limits","0 1 0 1000001",0,"out"],["The first denominator is 0","0 0 0 1",0,"out"],["The second denominator is 0","0 1 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 1 0",0,"miss"],["A number with 31 digits","0 1 0 1000000000000000000000000000000",0,"over"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dOTUwMC4wWzoieXAiLF01M1s6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAsdShub2l0Y2FyRiAqIClxICxwKG5vaXRjYXJGKHRuaXJwblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpcS5yZWh0byAqIHEuZmxlcyAscC5yZWh0byAqIHAuZmxlcyhub2l0Y2FyRiBucnV0ZXIgICAgICAgIG5cKiByb3RhcmVwbyBlaHQgIyAgICA6KXJlaHRvICxmbGVzKF9fbHVtX18gZmVkICAgIG5cblxnIC8vIHEgPSBxLmZsZXMgICAgICAgIG5cZyAvLyBwID0gcC5mbGVzICAgICAgICBuXClxICxwKGRjZyA9IGcgICAgICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgICAgIG5cOjAgPCBxIGZpICAgICAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgZG5hIHNtcmV0IHRzZXdvbCBwZWVrICMgICAgOilxICxwICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpub2l0Y2FyRiBzc2FsY25cblxuXCkiXDAgc2kgcm90YW5pbW9uZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSB2IHJvIDAgPT0gcSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHYgcm8gdSAscSAscCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl2ICx1ICxxICxwKCBuaSB0IHJvZiA2KiowMSA9PCB0ID08IDYqKjAxLShsbGEgdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fbHVtX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},519:{x:"Overload `/` to compute the quotient of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero. Print `UNDEFINED` for a zero divisor.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
if not all(-10**6 <= t <= 10**6 for t in (p, q, u, v)):
    raise ValueError("p, q, u or v is out of range")
if q == 0 or v == 0:
    raise ValueError("a denominator is 0")
`,t:[["Division by zero is undefined","1 2 0 5","UNDEFINED"],["Zero dividend","0 3 -1 2","0 1"],["Negative sign","3 -4 5 6","-9 10"],["Both zero","0 1 0 1","UNDEFINED"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","UNDEFINED"],["Equivalent values","1 2 2 4","1 1"],["Opposites","1 2 -1 2","-1 1"],["Coprime denominators","1 3 1 7","7 3"],["Both negative","-1 2 -5 6","3 5"],["Negative denominators","6 -8 7 -3","9 28"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000000 1"],["Exactly one negative denominator","-2 3 9 -6","4 9"],["Negative values","-7 -3 -12 -1","7 36","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["p = 0, q < 0, u = 0, v < 0","0 -4 0 -2","UNDEFINED","zero"],["p < 0, q < 0, u = 0, v < 0","-2 -5 0 -6","UNDEFINED","zero"],["One value on each line",`1
2
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
1   2   0   5
`,"UNDEFINED","layout"],["The same numbers, written in unusual ways","+1 002 -0 +5","UNDEFINED","odd"],["Text where a number should be","1 2 0 two",0,"bad"],["Almost a number","1 2 1O 5",0,"bad"],["p is just below its limits","-1000001 2 0 5",0,"out"],["v is just above its limits","1 2 0 1000001",0,"out"],["The first denominator is 0","1 0 0 5",0,"out"],["The second denominator is 0","1 2 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 0",0,"miss"],["A number with 31 digits","1 2 0 1000000000000000000000000000000",0,"over"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTYwMC4wWzoieXAiLF03M1s6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAsdShub2l0Y2FyRiAvIClxICxwKG5vaXRjYXJGKHRuaXJwICAgIG5cOmVzbGVuXCkiXERFTklGRUROVSJcKHRuaXJwICAgIG5cb3JleiB5YiBub2lzaXZpZCAjICAgICAgICAgICAgICAgICAgIDowID09IHUgZmluXG5cblwiXH1xLmZsZXN7IH1wLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXClwLnJlaHRvICogcS5mbGVzICxxLnJlaHRvICogcC5mbGVzKG5vaXRjYXJGIG5ydXRlciAgICAgICAgblwvIHJvdGFyZXBvIGVodCAjICAgIDopcmVodG8gLGZsZXMoX192aWRldXJ0X18gZmVkICAgIG5cblxnIC8vIHEgPSBxLmZsZXMgICAgICAgIG5cZyAvLyBwID0gcC5mbGVzICAgICAgICBuXClxICxwKGRjZyA9IGcgICAgICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgICAgIG5cOjAgPCBxIGZpICAgICAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgZG5hIHNtcmV0IHRzZXdvbCBwZWVrICMgICAgOilxICxwICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpub2l0Y2FyRiBzc2FsY25cblxuXCkiXDAgc2kgcm90YW5pbW9uZWQgYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSB2IHJvIDAgPT0gcSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHYgcm8gdSAscSAscCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl2ICx1ICxxICxwKCBuaSB0IHJvZiA2KiowMSA9PCB0ID08IDYqKjAxLShsbGEgdG9uIGZpblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fdmlkZXVydF9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},520:{x:"Increment the fraction by one.",in:"Integers p, q representing p/q.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["Zero","0 2","1 1"],["Negative integer","-1 1","0 1"],["A denominator is negative","3 -4","1 4"],["Both fields equal one","1 1","2 1"],["Zero with a negative denominator","0 -1","1 1"],["Small positive","1 1000000","1000001 1000000"],["Top numerator bound","1000000 1","1000001 1"],["Both fields are negative","-2 -4","3 2"],["Reducible with negative denominator","12 -18","1 3"],["Proper fraction","2 3","5 3"],["Equal parts","8 8","2 1"],["Zero reducible","0 10","1 1"],["Both fields at their lower limit","-1000000 -1000000","2 1","min"],["Negative values","-7 -3","10 3","neg"],["Largest allowed values","1000000 1000000","2 1","max"],["Largest and smallest values in turn","1000000 -1000000","0 1","max"],["Smallest and largest values in turn","-1000000 1000000","0 1","neg"],["One value on each line",`0
2`,"1 1","layout"],["Extra spaces and blank lines",`
0   2
`,"1 1","layout"],["The same numbers, written in unusual ways","-0 002","1 1","odd"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --4",0,"bad"],["p is just below its limits","-1000001 2",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 -1000000000000000000000000000000",0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNTEwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXHEvcSBzaSAxICMgICAgICApKXEgLHEgKyBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMCA9ISBxIGRuYSA2KiowMSA9PCBxID08IDYqKjAxLSBkbmEgNioqMDEgPTwgcCA9PCA2KiowMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gcSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJyb3RhcmVtdW4gZWh0IG90IHEgZGRBIjoidCJ7WzoidHNpbCJ7"},521:{x:"Decrement the fraction by one.",in:"Integers p, q representing p/q.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
if not (-10**6 <= p <= 10**6 and -10**6 <= q <= 10**6 and q != 0):
    raise ValueError("p or q is out of range")
`,t:[["Zero","0 2","-1 1"],["Negative integer","-1 1","-2 1"],["A denominator is negative","3 -4","-7 4"],["Both fields equal one","1 1","0 1"],["Zero with a negative denominator","0 -1","-1 1"],["Small positive","1 1000000","-999999 1000000"],["Top numerator bound","1000000 1","999999 1"],["Both fields are negative","-2 -4","-1 2"],["Reducible with negative denominator","12 -18","-5 3"],["Proper fraction","2 3","-1 3"],["Equal parts","8 8","0 1"],["Zero reducible","0 10","-1 1"],["Both fields at their lower limit","-1000000 -1000000","0 1","min"],["Negative values","-7 -3","4 3","neg"],["Largest allowed values","1000000 1000000","0 1","max"],["Largest and smallest values in turn","1000000 -1000000","-2 1","max"],["Smallest and largest values in turn","-1000000 1000000","-2 1","neg"],["One value on each line",`0
2`,"-1 1","layout"],["Extra spaces and blank lines",`
0   2
`,"-1 1","layout"],["The same numbers, written in unusual ways","-0 002","-1 1","odd"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"],["p is just below its limits","-1000001 2",0,"out"],["q is just above its limits","0 1000001",0,"out"],["The denominator is 0","0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 1000000000000000000000000000000",0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNjIwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXHEvcSBzaSAxICMgICAgICApKXEgLHEgLSBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMCA9ISBxIGRuYSA2KiowMSA9PCBxID08IDYqKjAxLSBkbmEgNioqMDEgPTwgcCA9PCA2KiowMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0bmkocGFtID0gcSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJyb3RhcmVtdW4gZWh0IG1vcmYgcSB0Y2FydGJ1UyI6InQie1s6InRzaWwiew=="},522:{x:"Define a mixed-number record and read it.",in:"Integers w, p, q representing w + p/q.",out:"Print the fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
if not (-10**4 <= w <= 10**4 and -10**4 <= p <= 10**4 and 1 <= q <= 10**4):
    raise ValueError("w, p or q is out of range")
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways","-0 +0 +01","0 0 1","odd"],["Text where a number should be","0 0 five",0,"bad"],["Almost a number","0 2.0 1",0,"bad"],["w is just below its limits","-10001 0 1",0,"out"],["p is just above its limits","0 10001 1",0,"out"],["The denominator is 0","0 0 0",0,"out"],["q is just above its limits","0 0 10001",0,"out"],["The denominator is negative","0 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number with 31 digits","0 0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTgxLjBbOiJ5cCIsXTg5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLnJlYm11biAscC5yZWJtdW4gLHcucmVibXVuKHRuaXJwblwpcSAscCAsdyhyZWJtdU5kZXhpTSA9IHJlYm11bm5cblxuXHRuaSA6cSAgICBuXHRuaSA6cCAgICBuXHRuaSA6dyAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICx3Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgcSA9PCAxIGRuYSA0KiowMSA9PCBwID08IDQqKjAxLSBkbmEgNCoqMDEgPTwgdyA9PCA0KiowMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV03NDAwLjBbOiJ5cCIsXTExWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXEucmVibXVuICxwLnJlYm11biAsdy5yZWJtdW4odG5pcnBuXClxICxwICx3KHJlYm11TmRleGlNID0gcmVibXVublxuXG5ccSA9IHEuZmxlcyAgICAgICAgblxwID0gcC5mbGVzICAgICAgICBuXHcgPSB3LmZsZXMgICAgICAgIG5cOilxICxwICx3ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBxIHJvIHAgLHciXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCBxID08IDEgZG5hIDQqKjAxID08IHAgPTwgNCoqMDEtIGRuYSA0KiowMSA9PCB3ID08IDQqKjAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRuaShwYW0gPSBxICxwICx3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},523:{x:"Read a mixed number and preserve all fields.",in:"Integers w, p, q representing w + p/q.",out:"Print the fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
if not (-10**4 <= w <= 10**4 and -10**4 <= p <= 10**4 and 1 <= q <= 10**4):
    raise ValueError("w, p or q is out of range")
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways","-0 +0 +01","0 0 1","odd"],["Text where a number should be","0 0 abc",0,"bad"],["Almost a number","0 12x 1",0,"bad"],["w is just below its limits","-10001 0 1",0,"out"],["p is just above its limits","0 10001 1",0,"out"],["The denominator is 0","0 0 0",0,"out"],["q is just above its limits","0 0 10001",0,"out"],["The denominator is negative","0 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number with 31 digits","0 0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjUwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLnJlYm11biAscC5yZWJtdW4gLHcucmVibXVuKHRuaXJwblwpYXRhZChkYWVyLnJlYm11TmRleGlNID0gcmVibXVublxuXG5cKXEgLHAgLHcoc2xjIG5ydXRlciAgICAgICAgblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICx3Ilwocm9yckVldWxhViBlc2lhciAgICAgICAgICAgIG5cOik0KiowMSA9PCBxID08IDEgZG5hIDQqKjAxID08IHAgPTwgNCoqMDEtIGRuYSA0KiowMSA9PCB3ID08IDQqKjAxLSggdG9uIGZpICAgICAgICBuXCldMzpbc2Ryb3cgLHRuaShwYW0gPSBxICxwICx3ICAgICAgICBuXG1laHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gZG5hIHR1cG5pIGVodCBmbyBzZHJvdyBlaHQga2NlaGMgIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHEgPSBxLmZsZXMgICAgICAgIG5ccCA9IHAuZmxlcyAgICAgICAgblx3ID0gdy5mbGVzICAgICAgICBuXDopcSAscCAsdyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6cmVibXVOZGV4aU0gc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},524:{x:"Write the whole part, numerator and denominator unchanged.",in:"Integers w, p, q representing w + p/q.",out:"Print the fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
if not (-10**4 <= w <= 10**4 and -10**4 <= p <= 10**4 and 1 <= q <= 10**4):
    raise ValueError("w, p or q is out of range")
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways","-0 +0 +01","0 0 1","odd"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 3.5 1",0,"bad"],["w is just below its limits","-10001 0 1",0,"out"],["p is just above its limits","0 10001 1",0,"out"],["The denominator is 0","0 0 0",0,"out"],["q is just above its limits","0 0 10001",0,"out"],["The denominator is negative","0 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number with 31 digits","0 0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTQwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpcSAscCAsdyhyZWJtdU5kZXhpTSh0bmlycG5cblxuXCJcfXEuZmxlc3sgfXAuZmxlc3sgfXcuZmxlc3siXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHEgPSBxLmZsZXMgICAgICAgIG5ccCA9IHAuZmxlcyAgICAgICAgblx3ID0gdy5mbGVzICAgICAgICBuXDopcSAscCAsdyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6cmVibXVOZGV4aU0gc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICx3Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgcSA9PCAxIGRuYSA0KiowMSA9PCBwID08IDQqKjAxLSBkbmEgNCoqMDEgPTwgdyA9PCA0KiowMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},525:{x:"Write the value in canonical mixed form.",in:"Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
if not (-10**4 <= w <= 10**4 and -10**4 <= p <= 10**4 and 1 <= q <= 10**4):
    raise ValueError("w, p or q is out of range")
`,t:[["An integer has fractional part 0/1","0 0 1","0 0 1"],["The fractional part must stay nonnegative","-2 2 4","-2 1 2"],["The fractional part exceeds one initially","1 7 3","3 1 3"],["Zero over four","0 0 4","0 0 1"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","-1 1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","4 0 1"],["Both parts negative","-2 -3 4","-3 1 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","4 1 2"],["Negative values","-7 -3 3","-8 0 1","neg"],["Largest allowed values","10000 10000 10000","10001 0 1","max"],["Smallest allowed values","-10000 -10000 1","-20000 0 1","min"],["Largest and smallest values in turn","10000 -10000 10000","9999 0 1","max"],["Smallest and largest values in turn","-10000 10000 1","0 0 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways","-0 +0 +01","0 0 1","odd"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 1O 1",0,"bad"],["w is just below its limits","-10001 0 1",0,"out"],["p is just above its limits","0 10001 1",0,"out"],["The denominator is 0","0 0 0",0,"out"],["q is just above its limits","0 0 10001",0,"out"],["The denominator is negative","0 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number with 31 digits","0 0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzEwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpcSAscCArIHEgKiB3KGRleGltKih0bmlycG5cblxuXGcgLy8gcSAsZyAvLyBwICx3IG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxzcmVibXVuIGV2aXRhZ2VuIHJvZiBvc2xhIHEgPCBwID08IDAgb3MgLG53b2Qgc2RudW9yICMgICAgICApcSAscChkb212aWQgPSBwICx3ICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxzbXJldCB0c2V3b2wgbmkgbm9pdGNhcmYgcmVwb3JwIGEgZG5hIHRyYXAgZWxvaHcgYSBzYSBxL3AgZXRpcncgIyAgICAgICAgICAgICA6KXEgLHAoZGV4aW0gZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHEgcm8gcCAsdyJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTQqKjAxID08IHEgPTwgMSBkbmEgNCoqMDEgPTwgcCA9PCA0KiowMS0gZG5hIDQqKjAxID08IHcgPTwgNCoqMDEtKCB0b24gZmluXCldMzpbYXRhZCAsdG5pKHBhbSA9IHEgLHAgLHduXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWN1ZGVyIG5laHQgLHJlZG5pYW1lciBodGl3IGVkaXZpRCI6InQie1s6InRzaWwiew=="},526:{x:"Find the sum of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
if not all(-10**4 <= v <= 10**4 for v in (w1, p1, w2, p2)):
    raise ValueError("w1, p1, w2 or p2 is out of range")
if not (1 <= q1 <= 10**4 and 1 <= q2 <= 10**4):
    raise ValueError("q1 or q2 is out of range")
`,t:[["Unlike fractions",`0 1 2
0 1 3`,"0 5 6"],["The values are additive inverses",`-2 1 2
1 1 2`,"0 0 1"],["The second value is zero",`2 0 1
0 0 1`,"2 0 1"],["First input · zero over four",`0 0 4
0 1 2`,"0 1 2"],["First input · whole only",`1 0 1
0 0 4`,"1 0 1"],["First input · proper",`0 1 2
0 1 2`,"1 0 1"],["First input · negative remainder",`0 -1 2
-1 1 2`,"-1 0 1"],["First input · negative whole",`-1 1 2
2 4 2`,"3 1 2"],["First input · integer carry",`2 4 2
-2 -3 4`,"1 1 4"],["First input · both parts negative",`-2 -3 4
10000 1 10000`,"9997 2501 10000"],["First input · large positive",`10000 1 10000
1 0 1`,"10001 1 10000"],["First input · smallest whole",`-10000 0 1
3 12 8`,"-9996 1 2"],["First input · improper reducible",`3 12 8
0 -1 2`,"4 0 1"],["Negative values",`-7 -3 3
-1 -5 3`,"-11 1 3","neg"],["Largest allowed values",`10000 10000 10000
10000 10000 10000`,"20002 0 1","max"],["Smallest allowed values",`-10000 -10000 1
-10000 -10000 1`,"-40000 0 1","min"],["Largest and smallest values in turn",`10000 -10000 10000
-10000 10000 1`,"9999 0 1","max"],["Smallest and largest values in turn",`-10000 10000 1
10000 -10000 10000`,"9999 0 1","neg"],["w₁ < 0, p₁ < 0, w₂ = 0, p₂ = 0",`-3 -4 7
0 0 9`,"-4 3 7","zero"],["w₁ = 0, p₁ = 0, w₂ < 0, p₂ < 0",`0 0 9
-6 -8 3`,"-9 1 3","zero"],["w₁ = 0, p₁ < 0, w₂ < 0, p₂ = 0",`0 -8 3
-4 0 2`,"-7 1 3","zero"],["w₁ = 0, p₁ < 0, w₂ > 0, p₂ < 0",`0 -7 2
5 -9 6`,"0 0 1","zero"],["Everything on one line","0 1 2 0 1 3","0 5 6","layout"],["One value on each line",`0
1
2
0
1
3`,"0 5 6","layout"],["The same numbers, written in unusual ways",`-0 001 +02
+0 001 +03`,"0 5 6","odd"],["Text where a number should be",`0 1 2
0 1 hello`,0,"bad"],["Almost a number",`0 1 2
--4 1 3`,0,"bad"],["w is just below its limits",`-10001 1 2
0 1 3`,0,"out"],["p is just above its limits",`0 1 2
0 10001 3`,0,"out"],["The denominator is 0",`0 1 0
0 1 3`,0,"out"],["q is just above its limits",`0 1 2
0 1 10001`,0,"out"],["The denominator is negative",`0 1 -3
0 1 3`,0,"out"],["The second denominator is 0",`0 1 2
0 1 0`,0,"out"],["The second denominator is negative",`0 1 2
0 1 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 1 2
0 1`,0,"miss"],["A number with 31 digits",`0 1 2
0 1 1000000000000000000000000000000`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHEgKiB1ICsgdiAqIHAoZGV4aW0qKHRuaXJwblx2L3Ugc2EgZW5vIGRub2NlcyBlaHQgIyAgICAgIDJxICwycCArIDJxICogMncgPSB2ICx1blxxL3Agbm9pdGNhcmYgZW5vIHNhIHJlYm11biB0c3JpZiBlaHQgIyAgICAgIDFxICwxcCArIDFxICogMXcgPSBxICxwblxuXG5cZyAvLyBxICxnIC8vIHAgLHcgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHNyZWJtdW4gZXZpdGFnZW4gcm9mIG9zbGEgcSA8IHAgPTwgMCBvcyAsbndvZCBzZG51b3IgIyAgICAgIClxICxwKGRvbXZpZCA9IHAgLHcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHNtcmV0IHRzZXdvbCBuaSBub2l0Y2FyZiByZXBvcnAgYSBkbmEgdHJhcCBlbG9odyBhIHNhIHEvcCBldGlydyAjICAgICAgICAgICAgIDopcSAscChkZXhpbSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgMnEgcm8gMXEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCAycSA9PCAxIGRuYSA0KiowMSA9PCAxcSA9PCAxKCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSAycCBybyAydyAsMXAgLDF3Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKTJwICwydyAsMXAgLDF3KCBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRuaShwYW0gPSAycSAsMnAgLDJ3ICwxcSAsMXAgLDF3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNub2l0Y2FyZiByZXBvcnBtaSBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},527:{x:"Find the difference of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
if not all(-10**4 <= v <= 10**4 for v in (w1, p1, w2, p2)):
    raise ValueError("w1, p1, w2 or p2 is out of range")
if not (1 <= q1 <= 10**4 and 1 <= q2 <= 10**4):
    raise ValueError("q1 or q2 is out of range")
`,t:[["Unlike fractions",`0 1 2
0 1 3`,"0 1 6"],["The values are additive inverses",`-2 1 2
1 1 2`,"-3 0 1"],["The second value is zero",`2 0 1
0 0 1`,"2 0 1"],["First input · zero over four",`0 0 4
0 1 2`,"-1 1 2"],["First input · whole only",`1 0 1
0 0 4`,"1 0 1"],["First input · proper",`0 1 2
0 1 2`,"0 0 1"],["First input · negative remainder",`0 -1 2
-1 1 2`,"0 0 1"],["First input · negative whole",`-1 1 2
2 4 2`,"-5 1 2"],["First input · integer carry",`2 4 2
-2 -3 4`,"6 3 4"],["First input · both parts negative",`-2 -3 4
10000 1 10000`,"-10003 2499 10000"],["First input · large positive",`10000 1 10000
1 0 1`,"9999 1 10000"],["First input · smallest whole",`-10000 0 1
3 12 8`,"-10005 1 2"],["First input · improper reducible",`3 12 8
0 -1 2`,"5 0 1"],["Negative values",`-7 -3 3
-1 -5 3`,"-6 2 3","neg"],["Largest allowed values",`10000 10000 10000
10000 10000 10000`,"0 0 1","max"],["Smallest allowed values",`-10000 -10000 1
-10000 -10000 1`,"0 0 1","min"],["Largest and smallest values in turn",`10000 -10000 10000
-10000 10000 1`,"9999 0 1","max"],["Smallest and largest values in turn",`-10000 10000 1
10000 -10000 10000`,"-9999 0 1","neg"],["w₁ < 0, p₁ < 0, w₂ = 0, p₂ = 0",`-3 -4 7
0 0 9`,"-4 3 7","zero"],["w₁ = 0, p₁ = 0, w₂ < 0, p₂ < 0",`0 0 9
-6 -8 3`,"8 2 3","zero"],["w₁ = 0, p₁ < 0, w₂ < 0, p₂ = 0",`0 -8 3
-4 0 2`,"1 1 3","zero"],["w₁ = 0, p₁ < 0, w₂ > 0, p₂ < 0",`0 -7 2
5 -9 6`,"-7 0 1","zero"],["Everything on one line","0 1 2 0 1 3","0 1 6","layout"],["One value on each line",`0
1
2
0
1
3`,"0 1 6","layout"],["The same numbers, written in unusual ways",`-0 001 +02
+0 001 +03`,"0 1 6","odd"],["Text where a number should be",`0 1 2
0 1 ?`,0,"bad"],["Almost a number",`0 1 2
5a 1 3`,0,"bad"],["w is just below its limits",`-10001 1 2
0 1 3`,0,"out"],["p is just above its limits",`0 1 2
0 10001 3`,0,"out"],["The denominator is 0",`0 1 0
0 1 3`,0,"out"],["q is just above its limits",`0 1 2
0 1 10001`,0,"out"],["The denominator is negative",`0 1 -3
0 1 3`,0,"out"],["The second denominator is 0",`0 1 2
0 1 0`,0,"out"],["The second denominator is negative",`0 1 2
0 1 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 1 2
0 1`,0,"miss"],["A number with 31 digits",`0 1 2
0 1 1000000000000000000000000000000`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHEgKiB1IC0gdiAqIHAoZGV4aW0qKHRuaXJwblx2L3Ugc2EgZW5vIGRub2NlcyBlaHQgIyAgICAgIDJxICwycCArIDJxICogMncgPSB2ICx1blxxL3Agbm9pdGNhcmYgZW5vIHNhIHJlYm11biB0c3JpZiBlaHQgIyAgICAgIDFxICwxcCArIDFxICogMXcgPSBxICxwblxuXG5cZyAvLyBxICxnIC8vIHAgLHcgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHNyZWJtdW4gZXZpdGFnZW4gcm9mIG9zbGEgcSA8IHAgPTwgMCBvcyAsbndvZCBzZG51b3IgIyAgICAgIClxICxwKGRvbXZpZCA9IHAgLHcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHNtcmV0IHRzZXdvbCBuaSBub2l0Y2FyZiByZXBvcnAgYSBkbmEgdHJhcCBlbG9odyBhIHNhIHEvcCBldGlydyAjICAgICAgICAgICAgIDopcSAscChkZXhpbSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgMnEgcm8gMXEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCAycSA9PCAxIGRuYSA0KiowMSA9PCAxcSA9PCAxKCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSAycCBybyAydyAsMXAgLDF3Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKTJwICwydyAsMXAgLDF3KCBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRuaShwYW0gPSAycSAsMnAgLDJ3ICwxcSAsMXAgLDF3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNub2l0Y2FyZiByZXBvcnBtaSBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},528:{x:"Find the product of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
if not all(-10**4 <= v <= 10**4 for v in (w1, p1, w2, p2)):
    raise ValueError("w1, p1, w2 or p2 is out of range")
if not (1 <= q1 <= 10**4 and 1 <= q2 <= 10**4):
    raise ValueError("q1 or q2 is out of range")
`,t:[["Unlike fractions",`0 1 2
0 1 3`,"0 1 6"],["The values are additive inverses",`-2 1 2
1 1 2`,"-3 3 4"],["The second value is zero",`2 0 1
0 0 1`,"0 0 1"],["First input · zero over four",`0 0 4
0 1 2`,"0 0 1"],["First input · whole only",`1 0 1
0 0 4`,"0 0 1"],["First input · proper",`0 1 2
0 1 2`,"0 1 4"],["First input · negative remainder",`0 -1 2
-1 1 2`,"0 1 4"],["First input · negative whole",`-1 1 2
2 4 2`,"-2 0 1"],["First input · integer carry",`2 4 2
-2 -3 4`,"-11 0 1"],["First input · both parts negative",`-2 -3 4
10000 1 10000`,"-27501 39989 40000"],["First input · large positive",`10000 1 10000
1 0 1`,"10000 1 10000"],["First input · smallest whole",`-10000 0 1
3 12 8`,"-45000 0 1"],["First input · improper reducible",`3 12 8
0 -1 2`,"-3 3 4"],["Negative values",`-7 -3 3
-1 -5 3`,"21 1 3","neg"],["Largest allowed values",`10000 10000 10000
10000 10000 10000`,"100020001 0 1","max"],["Smallest allowed values",`-10000 -10000 1
-10000 -10000 1`,"400000000 0 1","min"],["Largest and smallest values in turn",`10000 -10000 10000
-10000 10000 1`,"0 0 1","max"],["Smallest and largest values in turn",`-10000 10000 1
10000 -10000 10000`,"0 0 1","neg"],["w₁ < 0, p₁ < 0, w₂ = 0, p₂ = 0",`-3 -4 7
0 0 9`,"0 0 1","zero"],["w₁ = 0, p₁ = 0, w₂ < 0, p₂ < 0",`0 0 9
-6 -8 3`,"0 0 1","zero"],["w₁ = 0, p₁ < 0, w₂ < 0, p₂ = 0",`0 -8 3
-4 0 2`,"10 2 3","zero"],["w₁ = 0, p₁ < 0, w₂ > 0, p₂ < 0",`0 -7 2
5 -9 6`,"-13 3 4","zero"],["Everything on one line","0 1 2 0 1 3","0 1 6","layout"],["One value on each line",`0
1
2
0
1
3`,"0 1 6","layout"],["The same numbers, written in unusual ways",`-0 001 +02
+0 001 +03`,"0 1 6","odd"],["Text where a number should be",`0 1 2
0 1 five`,0,"bad"],["Almost a number",`0 1 2
2.0 1 3`,0,"bad"],["w is just below its limits",`-10001 1 2
0 1 3`,0,"out"],["p is just above its limits",`0 1 2
0 10001 3`,0,"out"],["The denominator is 0",`0 1 0
0 1 3`,0,"out"],["q is just above its limits",`0 1 2
0 1 10001`,0,"out"],["The denominator is negative",`0 1 -3
0 1 3`,0,"out"],["The second denominator is 0",`0 1 2
0 1 0`,0,"out"],["The second denominator is negative",`0 1 2
0 1 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 1 2
0 1`,0,"miss"],["A number with 31 digits",`0 1 2
0 1 1000000000000000000000000000000`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHUgKiBwKGRleGltKih0bmlycG5cdi91IHNhIGVubyBkbm9jZXMgZWh0ICMgICAgICAycSAsMnAgKyAycSAqIDJ3ID0gdiAsdW5ccS9wIG5vaXRjYXJmIGVubyBzYSByZWJtdW4gdHNyaWYgZWh0ICMgICAgICAxcSAsMXAgKyAxcSAqIDF3ID0gcSAscG5cblxuXGcgLy8gcSAsZyAvLyBwICx3IG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxzcmVibXVuIGV2aXRhZ2VuIHJvZiBvc2xhIHEgPCBwID08IDAgb3MgLG53b2Qgc2RudW9yICMgICAgICApcSAscChkb212aWQgPSBwICx3ICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxzbXJldCB0c2V3b2wgbmkgbm9pdGNhcmYgcmVwb3JwIGEgZG5hIHRyYXAgZWxvaHcgYSBzYSBxL3AgZXRpcncgIyAgICAgICAgICAgICA6KXEgLHAoZGV4aW0gZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIDJxIHJvIDFxIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgMnEgPTwgMSBkbmEgNCoqMDEgPTwgMXEgPTwgMSggdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgMnAgcm8gMncgLDFwICwxdyJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkycCAsMncgLDFwICwxdyggbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0bmkocGFtID0gMnEgLDJwICwydyAsMXEgLDFwICwxd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGNhcmYgcmVwb3JwbWkgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},529:{x:"Find the quotient of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer. Print `UNDEFINED` for division by zero.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
if not all(-10**4 <= v <= 10**4 for v in (w1, p1, w2, p2)):
    raise ValueError("w1, p1, w2 or p2 is out of range")
if not (1 <= q1 <= 10**4 and 1 <= q2 <= 10**4):
    raise ValueError("q1 or q2 is out of range")
`,t:[["Unlike fractions",`0 1 2
0 1 3`,"1 1 2"],["The values are additive inverses",`-2 1 2
1 1 2`,"-1 0 1"],["The second value is zero",`2 0 1
0 0 1`,"UNDEFINED"],["First input · zero over four",`0 0 4
0 1 2`,"0 0 1"],["First input · whole only",`1 0 1
0 0 4`,"UNDEFINED"],["First input · proper",`0 1 2
0 1 2`,"1 0 1"],["First input · negative remainder",`0 -1 2
-1 1 2`,"1 0 1"],["First input · negative whole",`-1 1 2
2 4 2`,"-1 7 8"],["First input · integer carry",`2 4 2
-2 -3 4`,"-2 6 11"],["First input · both parts negative",`-2 -3 4
10000 1 10000`,"-1 99972501 100000001"],["First input · large positive",`10000 1 10000
1 0 1`,"10000 1 10000"],["First input · smallest whole",`-10000 0 1
3 12 8`,"-2223 7 9"],["First input · improper reducible",`3 12 8
0 -1 2`,"-9 0 1"],["Negative values",`-7 -3 3
-1 -5 3`,"3 0 1","neg"],["Largest allowed values",`10000 10000 10000
10000 10000 10000`,"1 0 1","max"],["Smallest allowed values",`-10000 -10000 1
-10000 -10000 1`,"1 0 1","min"],["Largest and smallest values in turn",`10000 -10000 10000
-10000 10000 1`,"UNDEFINED","max"],["Smallest and largest values in turn",`-10000 10000 1
10000 -10000 10000`,"0 0 1","neg"],["w₁ < 0, p₁ < 0, w₂ = 0, p₂ = 0",`-3 -4 7
0 0 9`,"UNDEFINED","zero"],["w₁ = 0, p₁ = 0, w₂ < 0, p₂ < 0",`0 0 9
-6 -8 3`,"0 0 1","zero"],["w₁ = 0, p₁ < 0, w₂ < 0, p₂ = 0",`0 -8 3
-4 0 2`,"0 2 3","zero"],["w₁ = 0, p₁ < 0, w₂ > 0, p₂ < 0",`0 -7 2
5 -9 6`,"-1 0 1","zero"],["Everything on one line","0 1 2 0 1 3","1 1 2","layout"],["One value on each line",`0
1
2
0
1
3`,"1 1 2","layout"],["The same numbers, written in unusual ways",`-0 001 +02
+0 001 +03`,"1 1 2","odd"],["Text where a number should be",`0 1 2
0 1 abc`,0,"bad"],["Almost a number",`0 1 2
12x 1 3`,0,"bad"],["w is just below its limits",`-10001 1 2
0 1 3`,0,"out"],["p is just above its limits",`0 1 2
0 10001 3`,0,"out"],["The denominator is 0",`0 1 0
0 1 3`,0,"out"],["q is just above its limits",`0 1 2
0 1 10001`,0,"out"],["The denominator is negative",`0 1 -3
0 1 3`,0,"out"],["The second denominator is 0",`0 1 2
0 1 0`,0,"out"],["The second denominator is negative",`0 1 2
0 1 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 1 2
0 1`,0,"miss"],["A number with 31 digits",`0 1 2
0 1 1000000000000000000000000000000`,0,"over"]],s:"fTY6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF02Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpXSJcREVOSUZFRE5VIlxbIGVzbGUgMCA9ISB1IGZpICl1ICogcSAsdiAqIHAoZGV4aW0oKih0bmlycG5cdi91IHNhIGVubyBkbm9jZXMgZWh0ICMgICAgICAycSAsMnAgKyAycSAqIDJ3ID0gdiAsdW5ccS9wIG5vaXRjYXJmIGVubyBzYSByZWJtdW4gdHNyaWYgZWh0ICMgICAgICAxcSAsMXAgKyAxcSAqIDF3ID0gcSAscG5cblxuXGcgLy8gcSAsZyAvLyBwICx3IG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxzcmVibXVuIGV2aXRhZ2VuIHJvZiBvc2xhIHEgPCBwID08IDAgb3MgLG53b2Qgc2RudW9yICMgICAgICApcSAscChkb212aWQgPSBwICx3ICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxzbXJldCB0c2V3b2wgbmkgbm9pdGNhcmYgcmVwb3JwIGEgZG5hIHRyYXAgZWxvaHcgYSBzYSBxL3AgZXRpcncgIyAgICAgICAgICAgICA6KXEgLHAoZGV4aW0gZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIDJxIHJvIDFxIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgMnEgPTwgMSBkbmEgNCoqMDEgPTwgMXEgPTwgMSggdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgMnAgcm8gMncgLDFwICwxdyJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkycCAsMncgLDFwICwxdyggbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0bmkocGFtID0gMnEgLDJwICwydyAsMXEgLDFwICwxd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGNhcmYgcmVwb3JwbWkgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},530:{x:"Is the fraction proper, nonnegative and reduced?",in:"Integers w, p, q representing w + p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
if not (-10**4 <= w <= 10**4 and -10**4 <= p <= 10**4 and 1 <= q <= 10**4):
    raise ValueError("w, p or q is out of range")
`,t:[["Zero","0 0 1","1"],["Reducible","-2 2 4","0"],["Improper part","3 5 3","0"],["Zero over four","0 0 4","0"],["Whole only","1 0 1","1"],["Proper","0 1 2","1"],["Negative remainder","0 -1 2","0"],["Negative whole","-1 1 2","1"],["Integer carry","2 4 2","0"],["Both parts negative","-2 -3 4","0"],["Large positive","10000 1 10000","1"],["Smallest whole","-10000 0 1","1"],["Improper reducible","3 12 8","0"],["Negative values","-7 -3 3","0","neg"],["Largest allowed values","10000 10000 10000","0","max"],["Smallest allowed values","-10000 -10000 1","0","min"],["Largest and smallest values in turn","10000 -10000 10000","0","max"],["Smallest and largest values in turn","-10000 10000 1","0","neg"],["One value on each line",`0
0
1`,"1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"1","layout"],["The same numbers, written in unusual ways","-0 +0 +01","1","odd"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 3.5 1",0,"bad"],["w is just below its limits","-10001 0 1",0,"out"],["p is just above its limits","0 10001 1",0,"out"],["The denominator is 0","0 0 0",0,"out"],["q is just above its limits","0 0 10001",0,"out"],["The denominator is negative","0 0 -3",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number with 31 digits","0 0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKTAgZXNsZSAxID09IClxICxwKGRjZyBkbmEgcSA8IHAgPTwgMCBmaSAxKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSBxIHJvIHAgLHciXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCBxID08IDEgZG5hIDQqKjAxID08IHAgPTwgNCoqMDEtIGRuYSA0KiowMSA9PCB3ID08IDQqKjAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRuaShwYW0gPSBxICxwICx3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNub2l0aWRub2Mgb3d0IGVodCB0c2VUIjoidCJ7WzoidHNpbCJ7"},531:{x:"Express both numbers with proper, nonnegative fractional parts sharing the smallest possible denominator.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print two lines, each containing whole part, numerator and shared denominator.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
if not all(-10**4 <= v <= 10**4 for v in (w1, p1, w2, p2)):
    raise ValueError("w1, p1, w2 or p2 is out of range")
if not (1 <= q1 <= 10**4 and 1 <= q2 <= 10**4):
    raise ValueError("q1 or q2 is out of range")
`,t:[["Unlike fractions",`0 1 2
0 1 3`,`0 3 6
0 2 6`],["The values are additive inverses",`-2 1 2
1 1 2`,`-2 1 2
1 1 2`],["The second value is zero",`2 0 1
0 0 1`,`2 0 1
0 0 1`],["First input · zero over four",`0 0 4
0 1 2`,`0 0 2
0 1 2`],["First input · whole only",`1 0 1
0 0 4`,`1 0 1
0 0 1`],["First input · proper",`0 1 2
0 1 2`,`0 1 2
0 1 2`],["First input · negative remainder",`0 -1 2
-1 1 2`,`-1 1 2
-1 1 2`],["First input · negative whole",`-1 1 2
2 4 2`,`-1 1 2
4 0 2`],["First input · integer carry",`2 4 2
-2 -3 4`,`4 0 4
-3 1 4`],["First input · both parts negative",`-2 -3 4
10000 1 10000`,`-3 2500 10000
10000 1 10000`],["First input · large positive",`10000 1 10000
1 0 1`,`10000 1 10000
1 0 10000`],["First input · smallest whole",`-10000 0 1
3 12 8`,`-10000 0 2
4 1 2`],["First input · improper reducible",`3 12 8
0 -1 2`,`4 1 2
-1 1 2`],["Negative values",`-7 -3 3
-1 -5 3`,`-8 0 3
-3 1 3`,"neg"],["Largest allowed values",`10000 10000 10000
10000 10000 10000`,`10001 0 1
10001 0 1`,"max"],["Smallest allowed values",`-10000 -10000 1
-10000 -10000 1`,`-20000 0 1
-20000 0 1`,"min"],["Largest and smallest values in turn",`10000 -10000 10000
-10000 10000 1`,`9999 0 1
0 0 1`,"max"],["Smallest and largest values in turn",`-10000 10000 1
10000 -10000 10000`,`0 0 1
9999 0 1`,"neg"],["w₁ < 0, p₁ < 0, w₂ = 0, p₂ = 0",`-3 -4 7
0 0 9`,`-4 3 7
0 0 7`,"zero"],["w₁ = 0, p₁ = 0, w₂ < 0, p₂ < 0",`0 0 9
-6 -8 3`,`0 0 3
-9 1 3`,"zero"],["w₁ = 0, p₁ < 0, w₂ < 0, p₂ = 0",`0 -8 3
-4 0 2`,`-3 1 3
-4 0 3`,"zero"],["w₁ = 0, p₁ < 0, w₂ > 0, p₂ < 0",`0 -7 2
5 -9 6`,`-4 1 2
3 1 2`,"zero"],["Everything on one line","0 1 2 0 1 3",`0 3 6
0 2 6`,"layout"],["One value on each line",`0
1
2
0
1
3`,`0 3 6
0 2 6`,"layout"],["The same numbers, written in unusual ways",`-0 001 +02
+0 001 +03`,`0 3 6
0 2 6`,"odd"],["Text where a number should be",`0 1 2
0 1 two`,0,"bad"],["Almost a number",`0 1 2
1O 1 3`,0,"bad"],["w is just below its limits",`-10001 1 2
0 1 3`,0,"out"],["p is just above its limits",`0 1 2
0 10001 3`,0,"out"],["The denominator is 0",`0 1 0
0 1 3`,0,"out"],["q is just above its limits",`0 1 2
0 1 10001`,0,"out"],["The denominator is negative",`0 1 -3
0 1 3`,0,"out"],["The second denominator is 0",`0 1 2
0 1 0`,0,"out"],["The second denominator is negative",`0 1 2
0 1 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 1 2
0 1`,0,"miss"],["A number with 31 digits",`0 1 2
0 1 1000000000000000000000000000000`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDMwMC4wWzoieXAiLF0xM1s6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClodG9iICwpcSAvLyBodG9iKCAqIHAgLHcodG5pcnAgICAgblw6KWRub2NlcyAsdHNyaWYoIG5pIHEgLHAgLHcgcm9mblxlbHBpdGx1bSBub21tb2MgdHNhZWwgZWh0ICMgICApXTJbZG5vY2VzICxdMlt0c3JpZihkY2cgLy8gXTJbZG5vY2VzICogXTJbdHNyaWYgPSBodG9iblwpMnEgLDJwICsgMnEgKiAydyhkZXhpbSA9IGRub2Nlc25cKTFxICwxcCArIDFxICogMXcoZGV4aW0gPSB0c3JpZm5cblxuXGcgLy8gcSAsZyAvLyBwICx3IG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxzcmVibXVuIGV2aXRhZ2VuIHJvZiBvc2xhIHEgPCBwID08IDAgb3MgLG53b2Qgc2RudW9yICMgICAgICApcSAscChkb212aWQgPSBwICx3ICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxzbXJldCB0c2V3b2wgbmkgbm9pdGNhcmYgcmVwb3JwIGEgZG5hIHRyYXAgZWxvaHcgYSBzYSBxL3AgZXRpcncgIyAgICAgICAgICAgICA6KXEgLHAoZGV4aW0gZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIDJxIHJvIDFxIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNCoqMDEgPTwgMnEgPTwgMSBkbmEgNCoqMDEgPTwgMXEgPTwgMSggdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgMnAgcm8gMncgLDFwICwxdyJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkycCAsMncgLDFwICwxdyggbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0bmkocGFtID0gMnEgLDJwICwydyAsMXEgLDFwICwxd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJtY2wgZWh0IGVzdSBuZWh0ICxlemlsYW1yb04iOiJ0IntbOiJ0c2lsIns="},532:{x:"Define a type for a complex number with real and imaginary components.",in:"Decimals a, b for a + bi.",out:"Print the fields in input order.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
if not (-1000 <= a <= 1000 and -1000 <= b <= 1000):
    raise ValueError("a or b is out of range")
`,real:1e-6,t:[["Zero","0 0","0 0"],["Imaginary","0 -2","0 -2"],["Mixed parts","1.5 3","1.5 3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["a < 0, b = 0","-2.5 0","-2.5 0","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --1.5",0,"bad"],["a is just below its limits","-1000.01 0",0,"out"],["b is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDYxLjBbOiJ5cCIsXTA0Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCliLnogLGEueih0bmlycG5cKWIgLGEoeGVscG1vQyA9IHpuXG5cblx0YW9sZiA6YiAgICBuXHRhb2xmIDphICAgIG5cOnhlbHBtb0Mgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIGIgcm8gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgYiA9PCAwMDAxLSBkbmEgMDAwMSA9PCBhID08IDAwMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdGFvbGYocGFtID0gYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV03NDAwLjBbOiJ5cCIsXTAxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWIueiAsYS56KHRuaXJwblwpYiAsYSh4ZWxwbW9DID0gem5cblxuXGIgPSBiLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblw6KWIgLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnhlbHBtb0Mgc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgYiBybyBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCBiID08IDAwMDEtIGRuYSAwMDAxID08IGEgPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSBiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},533:{x:"Read a complex number with real and imaginary components.",in:"Decimals a, b for a + bi.",out:"Print the fields in input order.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
if not (-1000 <= a <= 1000 and -1000 <= b <= 1000):
    raise ValueError("a or b is out of range")
`,real:1e-6,t:[["Zero","0 0","0 0"],["Imaginary","0 -2","0 -2"],["Mixed parts","1.5 3","1.5 3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["a < 0, b = 0","-2.5 0","-2.5 0","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 3.5a",0,"bad"],["a is just below its limits","-1000.01 0",0,"out"],["b is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTQwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCliLnogLGEueih0bmlycG5cKWF0YWQoZGFlci54ZWxwbW9DID0gem5cblxuXCliICxhKHNsYyBucnV0ZXIgICAgICAgIG5cKSJcZWduYXIgZm8gdHVvIHNpIGIgcm8gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgICAgICBuXDopMDAwMSA9PCBiID08IDAwMDEtIGRuYSAwMDAxID08IGEgPTwgMDAwMS0oIHRvbiBmaSAgICAgICAgblwpXTI6W3Nkcm93ICx0YW9sZihwYW0gPSBiICxhICAgICAgICBuXG1laHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gZG5hIHR1cG5pIGVodCBmbyBzZHJvdyBlaHQga2NlaGMgIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXGIgPSBiLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblw6KWIgLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnhlbHBtb0Mgc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},534:{x:"Write a complex number with real and imaginary components.",in:"Decimals a, b for a + bi.",out:"Print the fields in input order.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
if not (-1000 <= a <= 1000 and -1000 <= b <= 1000):
    raise ValueError("a or b is out of range")
`,real:1e-6,t:[["Zero","0 0","0 0"],["Imaginary","0 -2","0 -2"],["Mixed parts","1.5 3","1.5 3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["a < 0, b = 0","-2.5 0","-2.5 0","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"],["a is just below its limits","-1000.01 0",0,"out"],["b is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTQwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpYiAsYSh4ZWxwbW9DKHRuaXJwblxuXG5cIlx9Yi5mbGVzeyB9YS5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cYiA9IGIuZmxlcyAgICAgICAgblxhID0gYS5mbGVzICAgICAgICBuXDopYiAsYSAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6eGVscG1vQyBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSBiIHJvIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IGIgPTwgMDAwMS0gZG5hIDAwMDEgPTwgYSA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IGIgLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3J0c19fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},535:{x:"Find the sum of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (a, b, c, d)):
    raise ValueError("a, b, c or d is out of range")
`,real:1e-6,t:[["The second value is zero","1 2 0 0","1 2"],["Imaginary units","0 1 0 1","0 2"],["Conjugates","3 -2 3 2","6 0"],["Both zero","0 0 0 0","0 0"],["The first value is zero","0 0 1 0","1 0"],["The second value is zero","1 0 0 0","1 0"],["Conjugates","1 1 1 -1","2 0"],["Real only","-1 0 2 0","1 0"],["Imaginary only","0 2 0 -2","0 0"],["Equal pair","1 1 1 1","2 2"],["Small components","0.01 0.01 1 0","1.01 0.01"],["Bounds","-1000 1000 1 1","-999 1001"],["General pair","3 4 1 -2","4 2"],["Negative values","-7.5 -3 -12.25 -1","-19.75 -4","neg"],["Largest allowed values","1000 1000 1000 1000","2000 2000","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","-2000 -2000","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","2000 -2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","-2000 2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.02 0.02","min"],["a = 0, b < 0, c < 0, d = 0","0 -4 -1.25 0","-1.25 -4","zero"],["a > 0, b = 0, c < 0, d < 0","7.5 0 -0.5 -6.75","7 -6.75","zero"],["a < 0, b < 0, c = 0, d < 0","-6.75 -8 0 -4","-6.75 -12","zero"],["a < 0, b = 0, c < 0, d > 0","-4 0 -7.5 3","-11.5 3","zero"],["One value on each line",`1
2
0
0`,"1 2","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"1 2","layout"],["The same numbers, written in unusual ways","1.0 +2. 0. +.0","1 2","odd"],["Text where a number should be","1 2 0 abc",0,"bad"],["Almost a number","1 2 1.2.3 0",0,"bad"],["a is just below its limits","-1000.01 2 0 0",0,"out"],["d is just above its limits","1 2 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 0",0,"miss"],["A number too large for a float","1 2 0 1e400",0,"over"],["nan, which stands for “not a number”","1 2 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTMxWzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClkICsgYiAsYyArIGEodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIGQgcm8gYyAsYiAsYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSlkICxjICxiICxhKCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3RyYXAgZWh0IGRkQSI6InQie1s6InRzaWwiew=="},536:{x:"Find the difference of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (a, b, c, d)):
    raise ValueError("a, b, c or d is out of range")
`,real:1e-6,t:[["The second value is zero","1 2 0 0","1 2"],["Imaginary units","0 1 0 1","0 0"],["Conjugates","3 -2 3 2","0 -4"],["Both zero","0 0 0 0","0 0"],["The first value is zero","0 0 1 0","-1 0"],["The second value is zero","1 0 0 0","1 0"],["Conjugates","1 1 1 -1","0 2"],["Real only","-1 0 2 0","-3 0"],["Imaginary only","0 2 0 -2","0 4"],["Equal pair","1 1 1 1","0 0"],["Small components","0.01 0.01 1 0","-0.99 0.01"],["Bounds","-1000 1000 1 1","-1001 999"],["General pair","3 4 1 -2","2 6"],["Negative values","-7.5 -3 -12.25 -1","4.75 -2","neg"],["Largest allowed values","1000 1000 1000 1000","0 0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0 0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0 0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0 0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0 0","min"],["a = 0, b < 0, c < 0, d = 0","0 -4 -1.25 0","1.25 -4","zero"],["a > 0, b = 0, c < 0, d < 0","7.5 0 -0.5 -6.75","8 6.75","zero"],["a < 0, b < 0, c = 0, d < 0","-6.75 -8 0 -4","-6.75 -4","zero"],["a < 0, b = 0, c < 0, d > 0","-4 0 -7.5 3","3.5 -3","zero"],["One value on each line",`1
2
0
0`,"1 2","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"1 2","layout"],["The same numbers, written in unusual ways","1.0 +2. 0. +.0","1 2","odd"],["Text where a number should be","1 2 0 x",0,"bad"],["Almost a number","1 2 2,5 0",0,"bad"],["a is just below its limits","-1000.01 2 0 0",0,"out"],["d is just above its limits","1 2 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 0",0,"miss"],["A number too large for a float","1 2 0 1e400",0,"over"],["nan, which stands for “not a number”","1 2 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTMxWzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClkIC0gYiAsYyAtIGEodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIGQgcm8gYyAsYiAsYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSlkICxjICxiICxhKCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3RyYXAgZWh0IHRjYXJ0YnVTIjoidCJ7WzoidHNpbCJ7"},537:{x:"Find the product of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (a, b, c, d)):
    raise ValueError("a, b, c or d is out of range")
`,real:1e-6,t:[["The second value is zero","1 2 0 0","0 0"],["Imaginary units","0 1 0 1","-1 0"],["Conjugates","3 -2 3 2","13 0"],["Both zero","0 0 0 0","0 0"],["The first value is zero","0 0 1 0","0 0"],["The second value is zero","1 0 0 0","0 0"],["Conjugates","1 1 1 -1","2 0"],["Real only","-1 0 2 0","-2 0"],["Imaginary only","0 2 0 -2","4 0"],["Equal pair","1 1 1 1","0 2"],["Small components","0.01 0.01 1 0","0.01 0.01"],["Bounds","-1000 1000 1 1","-2000 0"],["General pair","3 4 1 -2","11 -2"],["Negative values","-7.5 -3 -12.25 -1","88.875 44.25","neg"],["Largest allowed values","1000 1000 1000 1000","0 2000000","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0 2000000","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0 -2000000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0 -2000000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0 0.0002","min"],["a = 0, b < 0, c < 0, d = 0","0 -4 -1.25 0","0 5","zero"],["a > 0, b = 0, c < 0, d < 0","7.5 0 -0.5 -6.75","-3.75 -50.625","zero"],["a < 0, b < 0, c = 0, d < 0","-6.75 -8 0 -4","-32 27","zero"],["a < 0, b = 0, c < 0, d > 0","-4 0 -7.5 3","30 -12","zero"],["One value on each line",`1
2
0
0`,"0 0","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"0 0","layout"],["The same numbers, written in unusual ways","1.0 +2. 0. +.0","0 0","odd"],["Text where a number should be","1 2 0 two",0,"bad"],["Almost a number","1 2 4..5 0",0,"bad"],["a is just below its limits","-1000.01 2 0 0",0,"out"],["d is just above its limits","1 2 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 0",0,"miss"],["A number too large for a float","1 2 0 1e400",0,"over"],["nan, which stands for “not a number”","1 2 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTMxWzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXDEtIHNpIGkgc2VtaXQgaSAjICAgKWMgKiBiICsgZCAqIGEgLGQgKiBiIC0gYyAqIGEodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIGQgcm8gYyAsYiAsYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSlkICxjICxiICxhKCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHVvIHlscGl0bHVNIjoidCJ7WzoidHNpbCJ7"},538:{x:"Find the quotient of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part. Print `UNDEFINED` for division by zero.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (a, b, c, d)):
    raise ValueError("a, b, c or d is out of range")
`,real:1e-6,t:[["The second value is zero","1 2 0 0","UNDEFINED"],["Imaginary units","0 1 0 1","1 0"],["Conjugates","3 -2 3 2","0.384615 -0.923077"],["Both zero","0 0 0 0","UNDEFINED"],["The first value is zero","0 0 1 0","0 0"],["The second value is zero","1 0 0 0","UNDEFINED"],["Conjugates","1 1 1 -1","0 1"],["Real only","-1 0 2 0","-0.5 0"],["Imaginary only","0 2 0 -2","-1 0"],["Equal pair","1 1 1 1","1 0"],["Small components","0.01 0.01 1 0","0.01 0.01"],["Bounds","-1000 1000 1 1","0 1000"],["General pair","3 4 1 -2","-1 2"],["Negative values","-7.5 -3 -12.25 -1","0.628051 0.193628","neg"],["Largest allowed values","1000 1000 1000 1000","1 0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","1 0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","1 0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","1 0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","1 0","min"],["a = 0, b < 0, c < 0, d = 0","0 -4 -1.25 0","0 3.2","zero"],["a > 0, b = 0, c < 0, d < 0","7.5 0 -0.5 -6.75","-0.081855 1.105048","zero"],["a < 0, b < 0, c = 0, d < 0","-6.75 -8 0 -4","2 -1.6875","zero"],["a < 0, b = 0, c < 0, d > 0","-4 0 -7.5 3","0.45977 0.183908","zero"],["One value on each line",`1
2
0
0`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"UNDEFINED","layout"],["The same numbers, written in unusual ways","1.0 +2. 0. +.0","UNDEFINED","odd"],["Text where a number should be","1 2 0 hello",0,"bad"],["Almost a number","1 2 --1.5 0",0,"bad"],["a is just below its limits","-1000.01 2 0 0",0,"out"],["d is just above its limits","1 2 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1 2 0",0,"miss"],["A number too large for a float","1 2 0 1e400",0,"over"],["nan, which stands for “not a number”","1 2 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODEwMC4wWzoieXAiLF01MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXppcyAvIClkICogYSAtIGMgKiBiKCAsZXppcyAvIClkICogYiArIGMgKiBhKCh0bmlycCAgICBuXGlkIC0gYyB5YiB3b2xlYiBkbmEgZXZvYmEgeWxwaXRsdW0gIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDowID09IGV6aXMgZmluXClpZCAtIGMoKWlkICsgYyggIyAgICAgICAgIGQgKiBkICsgYyAqIGMgPSBlemlzblxuXCkiXGVnbmFyIGZvIHR1byBzaSBkIHJvIGMgLGIgLGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpZCAsYyAsYiAsYSggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdGFvbGYocGFtID0gZCAsYyAsYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV0YWd1am5vYyBlaHQgeWIgeWxwaXRsdU0iOiJ0IntbOiJ0c2lsIns="},539:{x:"Evaluate (a + bi)ⁿ.",in:"Integers a, b, n.",out:"Print real then imaginary part.",lim:"−10 ≤ a, b ≤ 10, 0 ≤ n ≤ 50. Exclude 0⁰.",rd:`import sys

data = sys.stdin.read().split()
a, b, n = map(int, data[:3])
if not (-10 <= a <= 10 and -10 <= b <= 10 and 0 <= n <= 50):
    raise ValueError("a, b or n is out of range")
if a == b == n == 0:
    raise ValueError("0 to the power of 0 is not allowed")
`,t:[["Exponent zero","2 3 0","1 0"],["Imaginary unit","0 1 4","1 0"],["Mixed parts","1 1 3","-2 2"],["The base is zero","0 0 1","0 0"],["Power zero","0 1 0","1 0"],["Imaginary square","0 1 2","-1 0"],["Negative imaginary","0 -1 3","0 1"],["Even power","-1 0 2","1 0"],["Odd power","-1 0 3","-1 0"],["Mixed square","2 3 2","-5 12"],["Upper bounds","-10 10 50","0 -3355443200000000000000000000000000000000000000000000000000"],["Multiple of four","1 -1 4","-4 0"],["Negative values","-7 -3 3","-154 -414","neg"],["Largest allowed values","10 10 50","0 3355443200000000000000000000000000000000000000000000000000","max"],["Smallest allowed values","-10 -10 0","1 0","min"],["Largest and smallest values in turn","10 -10 50","0 -3355443200000000000000000000000000000000000000000000000000","max"],["Smallest and largest values in turn","-10 10 0","1 0","neg"],["a > 0, b = 0, n = 0","3 0 0","1 0","zero"],["One value on each line",`2
3
0`,"1 0","layout"],["Extra spaces and blank lines",`
2   3   0
`,"1 0","layout"],["The same numbers, written in unusual ways","+2 003 -0","1 0","odd"],["Text where a number should be","2 3 ?",0,"bad"],["Almost a number","2 5a 0",0,"bad"],["a is just below its limits","-11 3 0",0,"out"],["b is just above its limits","2 11 0",0,"out"],["n is just below its limits","2 3 -1",0,"out"],["n is just above its limits","2 3 51",0,"out"],["0 to the power of 0","0 0 0",0,"out"],["No input at all","",0,"miss"],["The last number is missing","2 3",0,"miss"],["A number with 31 digits","2 3 1000000000000000000000000000000",0,"over"]],s:"fTAxOiJ0c2V0IiwxOiJmZXIiLF19XTM1MDAuMFs6InlwIixdOTJbOiJzcGV0cyIsIi5oY2FlIHNub2l0YWNpbHBpdGx1bSBvd3QgdHNvbSB0YSBodGl3ICwwNSA9IG4gcm9mIHNkbnVvciA2IDpuIGZvIHRpZ2lkIHlyYW5pYiBoY2FlIHJvZiBkbnVvciBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiBnb2woTyI6ImVtaXQiLCJuXCl5ICx4KHRuaXJwblwyID0vLyBuICAgIG5cYiAqIGEgKiAyICxiICogYiAtIGEgKiBhID0gYiAsYSAgICBuXGEgKiB5ICsgYiAqIHggLGIgKiB5IC0gYSAqIHggPSB5ICx4ICAgICAgICBuXG4gZm8gdHJhcCBzaSBvd3QgZm8gcmV3b3Agc2lodCAjICAgICAgICAgICA6MSA9PSAyICUgbiBmaSAgICBuXDowID4gbiBlbGlod25caXkgKyB4ICxyYWYgb3MgdGx1c2VyIGVodCAjICAgICAgICAgICAgICAgICAgMCAsMSA9IHkgLHhuXG5cKSJcZGV3b2xsYSB0b24gc2kgMCBmbyByZXdvcCBlaHQgb3QgMCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MCA9PSBuID09IGIgPT0gYSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIG4gcm8gYiAsYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTA1ID08IG4gPTwgMCBkbmEgMDEgPTwgYiA9PCAwMS0gZG5hIDAxID08IGEgPTwgMDEtKCB0b24gZmluXCldMzpbYXRhZCAsdG5pKHBhbSA9IG4gLGIgLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuaWFnYSBkbmEgbmlhZ2EgZXJhdXFTIjoidCJ7LH1dNzkwMC4wWzoieXAiLF04MDFbOiJzcGV0cyIsIi5lcmVoIHN0aWdpZCA4NSBvdCBwdSAsdGNheGUgeWF0cyBzcmVibXVuIGVsb2hXIC4wNSB0c29tIHRhICxzcmVibXVuIHhlbHBtb2MgZm8gc25vaXRhY2lscGl0bHVtIG4iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKXkgLHgodG5pcnBuXGEgKiB5ICsgYiAqIHggLGIgKiB5IC0gYSAqIHggPSB5ICx4ICAgIG5cOiluKGVnbmFyIG5pIF8gcm9mblxpeSArIHggLHJhZiBvcyB0bHVzZXIgZWh0ICMgICAgICAgICAgICAgICAgICAwICwxID0geSAseG5cblwpIlxkZXdvbGxhIHRvbiBzaSAwIGZvIHJld29wIGVodCBvdCAwIlwocm9yckVldWxhViBlc2lhciAgICBuXDowID09IG4gPT0gYiA9PSBhIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgbiBybyBiICxhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDUgPTwgbiA9PCAwIGRuYSAwMSA9PCBiID08IDAxLSBkbmEgMDEgPTwgYSA9PCAwMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0bmkocGFtID0gbiAsYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlbWl0IG4geWxwaXRsdU0iOiJ0IntbOiJ0c2lsIns="},540:{x:"Define and read a plane point using the specified fields.",in:"Decimal coordinates x, y.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 -3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["x = 0, y < 0","0 -4","0 -4","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzEuMFs6InlwIixdMDQyWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkudG5pb3AgLHgudG5pb3AodG5pcnBuXCl5ICx4KHRuaW9QID0gdG5pb3BuXG5cblx0YW9sZiA6eSAgICBuXHRhb2xmIDp4ICAgIG5cOnRuaW9QIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dOTQwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeSAseCh0bmlvUCA9IHRuaW9wblxuXG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopeSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6dG5pb1Agc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},541:{x:"Read a plane point using the specified fields.",in:"Decimal coordinates x, y.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 -3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["x = 0, y < 0","0 -4","0 -4","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 1.2.3",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzUwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpYXRhZChkYWVyLnRuaW9QID0gdG5pb3BuXG5cblwpeSAseChzbGMgbnJ1dGVyICAgICAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICAgICAgblw6KTAwMDEgPTwgeSA9PCAwMDAxLSBkbmEgMDAwMSA9PCB4ID08IDAwMDEtKCB0b24gZmkgICAgICAgIG5cKV0yOltzZHJvdyAsdGFvbGYocGFtID0geSAseCAgICAgICAgblxtZWh0IG1vcmYgdGNlamJvIGVodCBla2FtIGRuYSB0dXBuaSBlaHQgZm8gc2Ryb3cgZWh0IGtjZWhjICMgICAgOilzZHJvdyAsc2xjKGRhZXIgZmVkICAgIG5cZG9odGVtc3NhbGNAICAgIG5cblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOil5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDp0bmlvUCBzc2FsY25cblxuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgc2RhZXIgdGFodCBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},542:{x:"Format a plane point using the specified fields.",in:"Decimal coordinates x, y.",out:"Print `(x, y)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","(0, 0)"],["On an axis","-2 0","(-2, 0)"],["At least one coordinate is fractional","1.5 -3","(1.5, -3)"],["Positive pair","1 1","(1, 1)"],["Negative first","-1 1","(-1, 1)"],["Both negative","-1 -1","(-1, -1)"],["Negative second","1 -1","(1, -1)"],["Vertical axis","0 4","(0, 4)"],["Horizontal axis","5 0","(5, 0)"],["Hundredths","0.01 -0.01","(0.01, -0.01)"],["Boundary coordinates","-1000 1000","(-1000, 1000)","neg"],["Decimal pair","3.5 2.75","(3.5, 2.75)"],["Negative values","-7.5 -3","(-7.5, -3)","neg"],["Largest allowed values","1000 1000","(1000, 1000)","max"],["Smallest allowed values","-1000 -1000","(-1000, -1000)","min"],["Largest and smallest values in turn","1000 -1000","(1000, -1000)","max"],["Values very close to zero","0.01 0.01","(0.01, 0.01)","min"],["x = 0, y < 0","0 -4","(0, -4)","zero"],["One value on each line",`0
0`,"(0, 0)","layout"],["Extra spaces and blank lines",`
0   0
`,"(0, 0)","layout"],["The same numbers, written in unusual ways",".0 +0.","(0, 0)","odd"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 2,5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTUwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpeSAseCh0bmlvUCh0bmlycG5cblxuXCJcKX0peS5mbGVzKHdvaHN7ICx9KXguZmxlcyh3b2hzeygiXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3J0c19fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},543:{x:"Find the Euclidean distance between the points.",in:"Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2)):
    raise ValueError("x1, y1, x2 or y2 is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0","0"],["Vertical","-3 1 -3 4","3"],["Diagonal","1 2 4 6","5"],["First point at (1, 1)","1 1 0 0","1.414214"],["First point at (-1, 1)","-1 1 0 0","1.414214"],["First point at (-1, -1)","-1 -1 1 1","2.828427"],["First point at (1, -1)","1 -1 1 1","2"],["First point at (0, 4)","0 4 1 1","3.162278"],["First point at (5, 0)","5 0 -1 1","6.082763"],["First point at (0.01, -0.01)","0.01 -0.01 -1 1","1.428356"],["First point at (-1000, 1000)","-1000 1000 -1 1","1412.799349"],["First point at (3.5, 2.75)","3.5 2.75 -1 -1","5.857687"],["Negative values","-7.5 -3 -12.25 -1","5.153882","neg"],["Largest allowed values","1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0","min"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ = 0","0 -4 -1.25 0","4.190764","zero"],["x₁ < 0, y₁ = 0, x₂ = 0, y₂ < 0","-7.5 0 0 -6.75","10.090218","zero"],["x₁ < 0, y₁ < 0, x₂ = 0, y₂ > 0","-6.75 -8 0 4","13.76817","zero"],["x₁ < 0, y₁ = 0, x₂ > 0, y₂ = 0","-4 0 7.5 0","11.5","zero"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ < 0","0 -0.5 -6.75 -8","10.090218","zero"],["One value on each line",`0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0","0","odd"],["Text where a number should be","0 0 0 two",0,"bad"],["Almost a number","0 0 4..5 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0",0,"out"],["y is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTQxWzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHlkICogeWQgKyB4ZCAqIHhkIGZvIHRvb3IgZXJhdXFzIGVodCAjICAgKSkyeSAtIDF5ICwyeCAtIDF4KHRvcHloLmh0YW0odG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIDJ5IHJvIDJ4ICwxeSAsMXgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTQ6W2F0YWQgLHRhb2xmKHBhbSA9IDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsIm1lcm9laHQgJ3Nhcm9nYWh0eVAiOiJ0IntbOiJ0c2lsIns="},544:{x:"Find the absolute separation along the x-axis between the points.",in:"Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2)):
    raise ValueError("x1, y1, x2 or y2 is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0","0"],["Vertical","-3 1 -3 4","0"],["Diagonal","1 2 4 6","3"],["First point at (1, 1)","1 1 0 0","1"],["First point at (-1, 1)","-1 1 0 0","1"],["First point at (-1, -1)","-1 -1 1 1","2"],["First point at (1, -1)","1 -1 1 1","0"],["First point at (0, 4)","0 4 1 1","1"],["First point at (5, 0)","5 0 -1 1","6"],["First point at (0.01, -0.01)","0.01 -0.01 -1 1","1.01"],["First point at (-1000, 1000)","-1000 1000 -1 1","999"],["First point at (3.5, 2.75)","3.5 2.75 -1 -1","4.5"],["Negative values","-7.5 -3 -12.25 -1","4.75","neg"],["Largest allowed values","1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0","min"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ = 0","0 -4 -1.25 0","1.25","zero"],["x₁ < 0, y₁ = 0, x₂ = 0, y₂ < 0","-7.5 0 0 -6.75","7.5","zero"],["x₁ < 0, y₁ < 0, x₂ = 0, y₂ > 0","-6.75 -8 0 4","6.75","zero"],["x₁ < 0, y₁ = 0, x₂ > 0, y₂ = 0","-4 0 7.5 0","11.5","zero"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ < 0","0 -0.5 -6.75 -8","6.75","zero"],["One value on each line",`0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0","0","odd"],["Text where a number should be","0 0 0 hello",0,"bad"],["Almost a number","0 0 --1.5 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0",0,"out"],["y is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzEwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKTJ4IC0gMXgoc2JhKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSAyeSBybyAyeCAsMXkgLDF4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKTJ5ICwyeCAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSAyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV1bGF2IGV0dWxvc2JhIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},545:{x:"Find the absolute separation along the y-axis between the points.",in:"Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2)):
    raise ValueError("x1, y1, x2 or y2 is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0","0"],["Vertical","-3 1 -3 4","3"],["Diagonal","1 2 4 6","4"],["First point at (1, 1)","1 1 0 0","1"],["First point at (-1, 1)","-1 1 0 0","1"],["First point at (-1, -1)","-1 -1 1 1","2"],["First point at (1, -1)","1 -1 1 1","2"],["First point at (0, 4)","0 4 1 1","3"],["First point at (5, 0)","5 0 -1 1","1"],["First point at (0.01, -0.01)","0.01 -0.01 -1 1","1.01"],["First point at (-1000, 1000)","-1000 1000 -1 1","999"],["First point at (3.5, 2.75)","3.5 2.75 -1 -1","3.75"],["Negative values","-7.5 -3 -12.25 -1","2","neg"],["Largest allowed values","1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0","min"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ = 0","0 -4 -1.25 0","4","zero"],["x₁ < 0, y₁ = 0, x₂ = 0, y₂ < 0","-7.5 0 0 -6.75","6.75","zero"],["x₁ < 0, y₁ < 0, x₂ = 0, y₂ > 0","-6.75 -8 0 4","12","zero"],["x₁ < 0, y₁ = 0, x₂ > 0, y₂ = 0","-4 0 7.5 0","0","zero"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ < 0","0 -0.5 -6.75 -8","7.5","zero"],["One value on each line",`0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0","0","odd"],["Text where a number should be","0 0 0 ?",0,"bad"],["Almost a number","0 0 3.5a 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0",0,"out"],["y is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzEwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKTJ5IC0gMXkoc2JhKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSAyeSBybyAyeCAsMXkgLDF4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKTJ5ICwyeCAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSAyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV1bGF2IGV0dWxvc2JhIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},546:{x:"Reflect the point through the origin.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","2 0"],["At least one coordinate is fractional","1.5 -3","-1.5 3"],["Positive pair","1 1","-1 -1"],["Negative first","-1 1","1 -1"],["Both negative","-1 -1","1 1"],["Negative second","1 -1","-1 1"],["Vertical axis","0 4","0 -4"],["Horizontal axis","5 0","-5 0"],["Hundredths","0.01 -0.01","-0.01 0.01"],["Boundary coordinates","-1000 1000","1000 -1000","neg"],["Decimal pair","3.5 2.75","-3.5 -2.75"],["Negative values","-7.5 -3","7.5 3","neg"],["Largest allowed values","1000 1000","-1000 -1000","max"],["Smallest allowed values","-1000 -1000","1000 1000","min"],["Largest and smallest values in turn","1000 -1000","-1000 1000","max"],["Values very close to zero","0.01 0.01","-0.01 -0.01","min"],["x = 0, y < 0","0 -4","0 4","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkgLSAwICx4IC0gMCh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVnbmFoQyI6InQie1s6InRzaWwiew=="},547:{x:"Reflect the point through the x-axis.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 3"],["Positive pair","1 1","1 -1"],["Negative first","-1 1","-1 -1"],["Both negative","-1 -1","-1 1"],["Negative second","1 -1","1 1"],["Vertical axis","0 4","0 -4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 0.01"],["Boundary coordinates","-1000 1000","-1000 -1000","neg"],["Decimal pair","3.5 2.75","3.5 -2.75"],["Negative values","-7.5 -3","-7.5 3","neg"],["Largest allowed values","1000 1000","1000 -1000","max"],["Smallest allowed values","-1000 -1000","-1000 1000","min"],["Largest and smallest values in turn","1000 -1000","1000 1000","max"],["Values very close to zero","0.01 0.01","0.01 -0.01","min"],["x = 0, y < 0","0 -4","0 4","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 1.2.3",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkgLSAwICx4KHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBlaHQgZWduYWhDIjoidCJ7WzoidHNpbCJ7"},548:{x:"Reflect the point through the y-axis.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","2 0"],["At least one coordinate is fractional","1.5 -3","-1.5 -3"],["Positive pair","1 1","-1 1"],["Negative first","-1 1","1 1"],["Both negative","-1 -1","1 -1"],["Negative second","1 -1","-1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","-5 0"],["Hundredths","0.01 -0.01","-0.01 -0.01"],["Boundary coordinates","-1000 1000","1000 1000","neg"],["Decimal pair","3.5 2.75","-3.5 2.75"],["Negative values","-7.5 -3","7.5 -3","neg"],["Largest allowed values","1000 1000","-1000 1000","max"],["Smallest allowed values","-1000 -1000","1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","-1000 -1000","max"],["Values very close to zero","0.01 0.01","-0.01 0.01","min"],["x = 0, y < 0","0 -4","0 -4","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 2,5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkgLHggLSAwKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBlaHQgZWduYWhDIjoidCJ7WzoidHNpbCJ7"},549:{x:"Reflect the point through the line y = x.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","0 -2"],["At least one coordinate is fractional","1.5 -3","-3 1.5"],["Positive pair","1 1","1 1"],["Negative first","-1 1","1 -1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","-1 1"],["Vertical axis","0 4","4 0"],["Horizontal axis","5 0","0 5"],["Hundredths","0.01 -0.01","-0.01 0.01"],["Boundary coordinates","-1000 1000","1000 -1000","neg"],["Decimal pair","3.5 2.75","2.75 3.5"],["Negative values","-7.5 -3","-3 -7.5","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","-1000 1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["x = 0, y < 0","0 -4","-4 0","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 two",0,"bad"],["Almost a number","0 4..5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl4ICx5KHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZXRhbmlkcm9vYyBlaHQgZWduYWhjeEUiOiJ0IntbOiJ0c2lsIns="},550:{x:"Reflect the point through the line y = −x.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","0 2"],["At least one coordinate is fractional","1.5 -3","3 -1.5"],["Positive pair","1 1","-1 -1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","1 1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","-4 0"],["Horizontal axis","5 0","0 -5"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","-2.75 -3.5"],["Negative values","-7.5 -3","3 7.5","neg"],["Largest allowed values","1000 1000","-1000 -1000","max"],["Smallest allowed values","-1000 -1000","1000 1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","-0.01 -0.01","min"],["x = 0, y < 0","0 -4","4 0","zero"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0.","0 0","odd"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --1.5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjIwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXggLSAwICx5IC0gMCh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVnbmFoYyBkbmEgbWVodCBlZ25haGN4RSI6InQie1s6InRzaWwiew=="},551:{x:"Does the point lie strictly inside quadrant 1 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["Axis","0 1","0"],["Inside","1 1","1"],["Opposite","-1 -1","0"],["All input coordinates are zero","0 0","0"],["Negative first","-1 1","0"],["Negative second","1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","0"],["Boundary coordinates","-1000 1000","0","neg"],["Decimal pair","3.5 2.75","1"],["Negative values","-7.5 -3","0","neg"],["Largest allowed values","1000 1000","1","max"],["Smallest allowed values","-1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000","0","max"],["Values very close to zero","0.01 0.01","1","min"],["x < 0, y = 0","-2.5 0","0","zero"],["x = 0, y < 0","0 -3","0","zero"],["One value on each line",`0
1`,"0","layout"],["Extra spaces and blank lines",`
0   1
`,"0","layout"],["The same numbers, written in unusual ways",".0 +1.","0","odd"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 3.5a",0,"bad"],["x is just below its limits","-1000.01 1",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHRudW9jIHRvbiBvZCBzaXhhIG5hIG5vIHN0bmlvcCAjICAgKTAgZXNsZSAwID4geSBkbmEgMCA+IHggZmkgMSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgaHRvYiB0c2VUIjoidCJ7WzoidHNpbCJ7"},552:{x:"Does the point lie strictly inside quadrant 2 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["Axis","0 1","0"],["Inside","-1 1","1"],["Opposite","1 -1","0"],["All input coordinates are zero","0 0","0"],["Positive pair","1 1","0"],["Both negative","-1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","0"],["Boundary coordinates","-1000 1000","1","neg"],["Decimal pair","3.5 2.75","0"],["Negative values","-7.5 -3","0","neg"],["Largest allowed values","1000 1000","0","max"],["Smallest allowed values","-1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000","0","max"],["Values very close to zero","0.01 0.01","0","min"],["x < 0, y = 0","-2.5 0","0","zero"],["x = 0, y < 0","0 -3","0","zero"],["One value on each line",`0
1`,"0","layout"],["Extra spaces and blank lines",`
0   1
`,"0","layout"],["The same numbers, written in unusual ways",".0 +1.","0","odd"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"],["x is just below its limits","-1000.01 1",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHRudW9jIHRvbiBvZCBzaXhhIG5hIG5vIHN0bmlvcCAjICAgKTAgZXNsZSAwID4geSBkbmEgMCA8IHggZmkgMSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgaHRvYiB0c2VUIjoidCJ7WzoidHNpbCJ7"},553:{x:"Does the point lie strictly inside quadrant 3 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["Axis","0 -1","0"],["Inside","-1 -1","1"],["Opposite","1 1","0"],["All input coordinates are zero","0 0","0"],["Negative first","-1 1","0"],["Negative second","1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","0"],["Boundary coordinates","-1000 1000","0","neg"],["Decimal pair","3.5 2.75","0"],["Negative values","-7.5 -3","1","neg"],["Largest allowed values","1000 1000","0","max"],["Smallest allowed values","-1000 -1000","1","min"],["Largest and smallest values in turn","1000 -1000","0","max"],["Values very close to zero","0.01 0.01","0","min"],["x < 0, y = 0","-2.5 0","0","zero"],["One value on each line",`1
1`,"0","layout"],["Extra spaces and blank lines",`
1   1
`,"0","layout"],["The same numbers, written in unusual ways","1.0 +1.","0","odd"],["Text where a number should be","1 abc",0,"bad"],["Almost a number","1 1.2.3",0,"bad"],["x is just below its limits","-1000.01 1",0,"out"],["y is just above its limits","1 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1",0,"miss"],["A number too large for a float","1 1e400",0,"over"],["nan, which stands for “not a number”","1 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHRudW9jIHRvbiBvZCBzaXhhIG5hIG5vIHN0bmlvcCAjICAgKTAgZXNsZSAwIDwgeSBkbmEgMCA8IHggZmkgMSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgaHRvYiB0c2VUIjoidCJ7WzoidHNpbCJ7"},554:{x:"Does the point lie strictly inside quadrant 4 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000):
    raise ValueError("x or y is out of range")
`,real:1e-6,t:[["Axis","0 -1","0"],["Inside","1 -1","1"],["Opposite","-1 1","0"],["All input coordinates are zero","0 0","0"],["Positive pair","1 1","0"],["Both negative","-1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","1"],["Boundary coordinates","-1000 1000","0","neg"],["Decimal pair","3.5 2.75","0"],["Negative values","-7.5 -3","0","neg"],["Largest allowed values","1000 1000","0","max"],["Smallest allowed values","-1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000","1","max"],["Values very close to zero","0.01 0.01","0","min"],["x < 0, y = 0","-2.5 0","0","zero"],["One value on each line",`0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0.","0","odd"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 2,5",0,"bad"],["x is just below its limits","-1000.01 0",0,"out"],["y is just above its limits","0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number too large for a float","0 1e400",0,"over"],["nan, which stands for “not a number”","0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTVbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cdG51b2MgdG9uIG9kIHNpeGEgbmEgbm8gc3RuaW9wICMgICApMCBlc2xlIDAgPCB5IGRuYSAwID4geCBmaSAxKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSB5IHJvIHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBodG9iIHRzZVQiOiJ0IntbOiJ0c2lsIns="},555:{x:"Define and read a space point using the specified fields.",in:"Decimal coordinates x, y, z.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 2"],["Positive coordinates","1 1 1","1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","-2.5 -4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 -3 0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","6.75 -8 -2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 4..5 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODkxLjBbOiJ5cCIsXTQwM1s6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6LnRuaW9wICx5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeiAseSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnogICAgblx0YW9sZiA6eSAgICBuXHRhb2xmIDp4ICAgIG5cOnRuaW9QIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV00NTAwLjBbOiJ5cCIsXTcxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXoudG5pb3AgLHkudG5pb3AgLHgudG5pb3AodG5pcnBuXCl6ICx5ICx4KHRuaW9QID0gdG5pb3BuXG5cblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHogcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV0zOlthdGFkICx0YW9sZihwYW0gPSB6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},556:{x:"Read a space point using the specified fields.",in:"Decimal coordinates x, y, z.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 2"],["Positive coordinates","1 1 1","1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","-2.5 -4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 -3 0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","6.75 -8 -2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF05MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6LnRuaW9wICx5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpYXRhZChkYWVyLnRuaW9QID0gdG5pb3BuXG5cblwpeiAseSAseChzbGMgbnJ1dGVyICAgICAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICAgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaSAgICAgICAgblwpXTM6W3Nkcm93ICx0YW9sZihwYW0gPSB6ICx5ICx4ICAgICAgICBuXG1laHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gZG5hIHR1cG5pIGVodCBmbyBzZHJvdyBlaHQga2NlaGMgIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHogPSB6LmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopeiAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6dG5pb1Agc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},557:{x:"Format a space point using the specified fields.",in:"Decimal coordinates x, y, z.",out:"Print `(x, y, z)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","(0, 0, 0)"],["On a plane","-2 0 4","(-2, 0, 4)"],["At least one coordinate is fractional","1.5 -3 2","(1.5, -3, 2)"],["Positive coordinates","1 1 1","(1, 1, 1)"],["Negative z-axis","0 0 -1","(0, 0, -1)"],["On xy-plane","2 -1 0","(2, -1, 0)"],["On xz-plane","-1 0 1","(-1, 0, 1)"],["On yz-plane","0 -2 -3","(0, -2, -3)"],["Decimals","-1.5 1.5 0.25","(-1.5, 1.5, 0.25)"],["Bounds","-1000 1000 -1000","(-1000, 1000, -1000)","neg"],["Along x","1 0 0","(1, 0, 0)"],["Along y","0 1 0","(0, 1, 0)"],["Negative values","-7.5 -3 -12.25","(-7.5, -3, -12.25)","neg"],["Largest allowed values","1000 1000 1000","(1000, 1000, 1000)","max"],["Smallest allowed values","-1000 -1000 -1000","(-1000, -1000, -1000)","min"],["Largest and smallest values in turn","1000 -1000 1000","(1000, -1000, 1000)","max"],["Values very close to zero","0.01 0.01 0.01","(0.01, 0.01, 0.01)","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","(-2.5, -4, 0)","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","(0, -3, 0.5)","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","(6.75, -8, -2.5)","neg"],["One value on each line",`0
0
0`,"(0, 0, 0)","layout"],["Extra spaces and blank lines",`
0   0   0
`,"(0, 0, 0)","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","(0, 0, 0)","odd"],["Text where a number should be","0 0 ?",0,"bad"],["Almost a number","0 3.5a 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjUwMC4wWzoieXAiLF0yMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpeiAseSAseCh0bmlvUCh0bmlycG5cblxuXCJcKX0pei5mbGVzKHdvaHN7ICx9KXkuZmxlcyh3b2hzeyAsfSl4LmZsZXMod29oc3soIlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},558:{x:"Find the Euclidean distance between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, z1, x2, y2, z2)):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","8"],["All axes","1 2 3 3 5 9","7"],["First point at (1, 1, 1)","1 1 1 0 0 0","1.732051"],["First point at (0, 0, -1)","0 0 -1 0 0 0","1"],["First point at (2, -1, 0)","2 -1 0 1 1 1","2.44949"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","2.236068"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","5.09902"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","2.462214"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","1731.47365"],["First point at (1, 0, 0)","1 0 0 0 0 -1","1.414214"],["First point at (0, 1, 0)","0 1 0 2 -1 0","2.828427"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","12.392034","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","3464.101615","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","3464.101615","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["Signs: − − 0 − 0 0","-2.5 -4 0 -7.5 0 0","6.403124","zero"],["Signs: 0 0 + − − −","0 0 0.5 -6.75 -8 -2.5","10.888641","zero"],["Signs: + − − 0 − +","6.75 -8 -2.5 0 -1.25 7.5","13.824797","zero"],["Signs: − − − − 0 +","-4 -1.25 -7.5 -3 0 6.75","14.33963","zero"],["Signs: − − − 0 + 0","-3 -0.5 -6.75 0 2.5 0","7.972609","zero"],["Signs: − − − + 0 −","-8 -2.5 -4 1.25 0 -3","9.633924","zero"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0 0. +0.","0","odd"],["Text where a number should be","0 0 0 0 0 ten",0,"bad"],["Almost a number","0 0 0 0.5. 0 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0 0 0",0,"out"],["z is just above its limits","0 0 0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0 0 0",0,"miss"],["A number too large for a float","0 0 0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIwMC4wWzoieXAiLF04MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKTIgKiogKTJ6IC0gMXooICsgMiAqKiApMnkgLSAxeSggKyAyICoqICkyeCAtIDF4KCh0cnFzLmh0YW0odG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKTJ6ICwyeSAsMnggLDF6ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDJ6ICwyeSAsMnggLDF6ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwiZWNhcHMgbmkgbWVyb2VodCAnc2Fyb2dhaHR5UCI6InQie1s6InRzaWwiew=="},559:{x:"Find the absolute separation along the x-axis between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, z1, x2, y2, z2)):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","0"],["All axes","1 2 3 3 5 9","2"],["First point at (1, 1, 1)","1 1 1 0 0 0","1"],["First point at (0, 0, -1)","0 0 -1 0 0 0","0"],["First point at (2, -1, 0)","2 -1 0 1 1 1","1"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","2"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","1"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","1.5"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","1000"],["First point at (1, 0, 0)","1 0 0 0 0 -1","1"],["First point at (0, 1, 0)","0 1 0 2 -1 0","2"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","6.5","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["Signs: − − 0 − 0 0","-2.5 -4 0 -7.5 0 0","5","zero"],["Signs: 0 0 + − − −","0 0 0.5 -6.75 -8 -2.5","6.75","zero"],["Signs: + − − 0 − +","6.75 -8 -2.5 0 -1.25 7.5","6.75","zero"],["Signs: − − − − 0 +","-4 -1.25 -7.5 -3 0 6.75","1","zero"],["Signs: − − − 0 + 0","-3 -0.5 -6.75 0 2.5 0","3","zero"],["Signs: − − − + 0 −","-8 -2.5 -4 1.25 0 -3","9.25","zero"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0 0. +0.","0","odd"],["Text where a number should be","0 0 0 0 0 abc",0,"bad"],["Almost a number","0 0 0 1.2.3 0 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0 0 0",0,"out"],["z is just above its limits","0 0 0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0 0 0",0,"miss"],["A number too large for a float","0 0 0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjIwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKTJ4IC0gMXgoc2JhKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0YW9sZihwYW0gPSAyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},560:{x:"Find the absolute separation along the y-axis between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, z1, x2, y2, z2)):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","0"],["All axes","1 2 3 3 5 9","3"],["First point at (1, 1, 1)","1 1 1 0 0 0","1"],["First point at (0, 0, -1)","0 0 -1 0 0 0","0"],["First point at (2, -1, 0)","2 -1 0 1 1 1","2"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","1"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","3"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","1.5"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","1000"],["First point at (1, 0, 0)","1 0 0 0 0 -1","0"],["First point at (0, 1, 0)","0 1 0 2 -1 0","2"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","2.5","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["Signs: − − 0 − 0 0","-2.5 -4 0 -7.5 0 0","4","zero"],["Signs: 0 0 + − − −","0 0 0.5 -6.75 -8 -2.5","8","zero"],["Signs: + − − 0 − +","6.75 -8 -2.5 0 -1.25 7.5","6.75","zero"],["Signs: − − − − 0 +","-4 -1.25 -7.5 -3 0 6.75","1.25","zero"],["Signs: − − − 0 + 0","-3 -0.5 -6.75 0 2.5 0","3","zero"],["Signs: − − − + 0 −","-8 -2.5 -4 1.25 0 -3","2.5","zero"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0 0. +0.","0","odd"],["Text where a number should be","0 0 0 0 0 x",0,"bad"],["Almost a number","0 0 0 2,5 0 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0 0 0",0,"out"],["z is just above its limits","0 0 0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0 0 0",0,"miss"],["A number too large for a float","0 0 0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjIwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKTJ5IC0gMXkoc2JhKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0YW9sZihwYW0gPSAyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},561:{x:"Find the absolute separation along the z-axis between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, z1, x2, y2, z2)):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","8"],["All axes","1 2 3 3 5 9","6"],["First point at (1, 1, 1)","1 1 1 0 0 0","1"],["First point at (0, 0, -1)","0 0 -1 0 0 0","1"],["First point at (2, -1, 0)","2 -1 0 1 1 1","1"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","0"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","4"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","1.25"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","999"],["First point at (1, 0, 0)","1 0 0 0 0 -1","1"],["First point at (0, 1, 0)","0 1 0 2 -1 0","0"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","10.25","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["Signs: − − 0 − 0 0","-2.5 -4 0 -7.5 0 0","0","zero"],["Signs: 0 0 + − − −","0 0 0.5 -6.75 -8 -2.5","3","zero"],["Signs: + − − 0 − +","6.75 -8 -2.5 0 -1.25 7.5","10","zero"],["Signs: − − − − 0 +","-4 -1.25 -7.5 -3 0 6.75","14.25","zero"],["Signs: − − − 0 + 0","-3 -0.5 -6.75 0 2.5 0","6.75","zero"],["Signs: − − − + 0 −","-8 -2.5 -4 1.25 0 -3","1","zero"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0 0. +0.","0","odd"],["Text where a number should be","0 0 0 0 0 two",0,"bad"],["Almost a number","0 0 0 4..5 0 0",0,"bad"],["x is just below its limits","-1000.01 0 0 0 0 0",0,"out"],["z is just above its limits","0 0 0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0 0 0",0,"miss"],["A number too large for a float","0 0 0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjIwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKTJ6IC0gMXooc2JhKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0YW9sZihwYW0gPSAyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},562:{x:"Reflect the point through the origin.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","2 0 -4"],["At least one coordinate is fractional","1.5 -3 2","-1.5 3 -2"],["Positive coordinates","1 1 1","-1 -1 -1"],["Negative z-axis","0 0 -1","0 0 1"],["On xy-plane","2 -1 0","-2 1 0"],["On xz-plane","-1 0 1","1 0 -1"],["On yz-plane","0 -2 -3","0 2 3"],["Decimals","-1.5 1.5 0.25","1.5 -1.5 -0.25"],["Bounds","-1000 1000 -1000","1000 -1000 1000","neg"],["Along x","1 0 0","-1 0 0"],["Along y","0 1 0","0 -1 0"],["Negative values","-7.5 -3 -12.25","7.5 3 12.25","neg"],["Largest allowed values","1000 1000 1000","-1000 -1000 -1000","max"],["Smallest allowed values","-1000 -1000 -1000","1000 1000 1000","min"],["Largest and smallest values in turn","1000 -1000 1000","-1000 1000 -1000","max"],["Values very close to zero","0.01 0.01 0.01","-0.01 -0.01 -0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","2.5 4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 3 -0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","-6.75 8 2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTExWzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXogLSAwICx5IC0gMCAseCAtIDAodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHogcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV0zOlthdGFkICx0YW9sZihwYW0gPSB6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVnbmFoQyI6InQie1s6InRzaWwiew=="},563:{x:"Reflect the point through the xy-plane.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 -4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 -2"],["Positive coordinates","1 1 1","1 1 -1"],["Negative z-axis","0 0 -1","0 0 1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 -1"],["On yz-plane","0 -2 -3","0 -2 3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 -0.25"],["Bounds","-1000 1000 -1000","-1000 1000 1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 -1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 -1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 -0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","-2.5 -4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 -3 -0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","6.75 -8 2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 ?",0,"bad"],["Almost a number","0 3.5a 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTEwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLjAgcm9mIDAuMC0gZ25pdG5pcnAgc2Rpb3ZhIHgtIGZvIGRhZXRzbmkgeCAtIDAgZ25pdGlyVyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6IC0gMCAseSAseCh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeiBybyB5ICx4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKXogLHkgLHgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHogLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBlaHQgZWduYWhDIjoidCJ7WzoidHNpbCJ7"},564:{x:"Reflect the point through the xz-plane.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 3 2"],["Positive coordinates","1 1 1","1 -1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 -1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 -1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 -1 0"],["Negative values","-7.5 -3 -12.25","-7.5 3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 -1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 -0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","-2.5 4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 3 0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","6.75 8 -2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 ten",0,"bad"],["Almost a number","0 0.5. 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTExWzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXogLHkgLSAwICx4KHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},565:{x:"Reflect the point through the yz-plane.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","2 0 4"],["At least one coordinate is fractional","1.5 -3 2","-1.5 -3 2"],["Positive coordinates","1 1 1","-1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","-2 -1 0"],["On xz-plane","-1 0 1","1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","1000 1000 -1000","neg"],["Along x","1 0 0","-1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","-1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","-1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","-0.01 0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0","2.5 -4 0","zero"],["x = 0, y < 0, z > 0","0 -3 0.5","0 -3 0.5","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5","-6.75 -8 -2.5","neg"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 0.","0 0 0","odd"],["Text where a number should be","0 0 abc",0,"bad"],["Almost a number","0 1.2.3 0",0,"bad"],["x is just below its limits","-1000.01 0 0",0,"out"],["z is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTEwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLjAgcm9mIDAuMC0gZ25pdG5pcnAgc2Rpb3ZhIHgtIGZvIGRhZXRzbmkgeCAtIDAgZ25pdGlyVyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6ICx5ICx4IC0gMCh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeiBybyB5ICx4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKXogLHkgLHgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHogLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBlaHQgZWduYWhDIjoidCJ7WzoidHNpbCJ7"},566:{x:"Define and read a circle using the specified fields.",in:"Decimals x, y, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","0 0 1"],["The center is away from the origin","-1 3 2","-1 3 2"],["The radius is less than one","1.5 -2 0.5","1.5 -2 0.5"],["Radius 0.01","0 0 0.01","0 0 0.01"],["Radius 1","1 1 1","1 1 1"],["Radius 2","-1 1 2","-1 1 2"],["Radius 3","-1 -1 3","-1 -1 3"],["Radius 4","1 -1 4","1 -1 4"],["Radius 1000","0 4 1000","0 4 1000"],["Radius 0.5","5 0 0.5","5 0 0.5"],["Radius 3.25","0.01 -0.01 3.25","0.01 -0.01 3.25"],["Radius 5","-1000 1000 5","-1000 1000 5"],["Radius 10","3.5 2.75 10","3.5 2.75 10"],["Negative values","-7.5 -3 3","-7.5 -3 3","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 0.01","-1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Smallest and largest values in turn","-1000 1000 0.01","-1000 1000 0.01","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["x < 0, y = 0","-2.5 0 1.25","-2.5 0 1.25","zero"],["x = 0, y < 0","0 -3 0.5","0 -3 0.5","zero"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","0 0 1","odd"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 2,5 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjgxLjBbOiJ5cCIsXTg5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpciAseSAseChlbGNyaUMgPSBlbGNyaWNuXG5cblx0YW9sZiA6ciAgICBuXHRhb2xmIDp5ICAgIG5cdGFvbGYgOnggICAgblw6ZWxjcmlDIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHIgPCAwIGRuYSAwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dMzUwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpciAseSAseChlbGNyaUMgPSBlbGNyaWNuXG5cblxyID0gci5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXIgLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVsY3JpQyBzc2FsY25cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IHIgPCAwIGRuYSAwMDAxID08IHkgPTwgMDAwMS0gZG5hIDAwMDEgPTwgeCA9PCAwMDAxLSggdG9uIGZpblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},567:{x:"Read a circle using the specified fields.",in:"Decimals x, y, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","0 0 1"],["The center is away from the origin","-1 3 2","-1 3 2"],["The radius is less than one","1.5 -2 0.5","1.5 -2 0.5"],["Radius 0.01","0 0 0.01","0 0 0.01"],["Radius 1","1 1 1","1 1 1"],["Radius 2","-1 1 2","-1 1 2"],["Radius 3","-1 -1 3","-1 -1 3"],["Radius 4","1 -1 4","1 -1 4"],["Radius 1000","0 4 1000","0 4 1000"],["Radius 0.5","5 0 0.5","5 0 0.5"],["Radius 3.25","0.01 -0.01 3.25","0.01 -0.01 3.25"],["Radius 5","-1000 1000 5","-1000 1000 5"],["Radius 10","3.5 2.75 10","3.5 2.75 10"],["Negative values","-7.5 -3 3","-7.5 -3 3","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 0.01","-1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Smallest and largest values in turn","-1000 1000 0.01","-1000 1000 0.01","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["x < 0, y = 0","-2.5 0 1.25","-2.5 0 1.25","zero"],["x = 0, y < 0","0 -3 0.5","0 -3 0.5","zero"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","0 0 1","odd"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 4..5 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjUwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpYXRhZChkYWVyLmVsY3JpQyA9IGVsY3JpY25cblxuXClyICx5ICx4KHNsYyBucnV0ZXIgICAgICAgIG5cKSJcZWduYXIgZm8gdHVvIHNpIHIgcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgICAgICBuXDopMDAwMSA9PCByIDwgMCBkbmEgMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaSAgICAgICAgblwpXTM6W3Nkcm93ICx0YW9sZihwYW0gPSByICx5ICx4ICAgICAgICBuXG1laHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gZG5hIHR1cG5pIGVodCBmbyBzZHJvdyBlaHQga2NlaGMgIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHIgPSByLmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopciAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWxjcmlDIHNzYWxjblxuXG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBzZGFlciB0YWh0IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},568:{x:"Format a circle using the specified fields.",in:"Decimals x, y, r for center and radius.",out:"Print `((x, y), r)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","((0, 0), 1)"],["The center is away from the origin","-1 3 2","((-1, 3), 2)"],["The radius is less than one","1.5 -2 0.5","((1.5, -2), 0.5)"],["Radius 0.01","0 0 0.01","((0, 0), 0.01)"],["Radius 1","1 1 1","((1, 1), 1)"],["Radius 2","-1 1 2","((-1, 1), 2)"],["Radius 3","-1 -1 3","((-1, -1), 3)"],["Radius 4","1 -1 4","((1, -1), 4)"],["Radius 1000","0 4 1000","((0, 4), 1000)"],["Radius 0.5","5 0 0.5","((5, 0), 0.5)"],["Radius 3.25","0.01 -0.01 3.25","((0.01, -0.01), 3.25)"],["Radius 5","-1000 1000 5","((-1000, 1000), 5)"],["Radius 10","3.5 2.75 10","((3.5, 2.75), 10)"],["Negative values","-7.5 -3 3","((-7.5, -3), 3)","neg"],["Largest allowed values","1000 1000 1000","((1000, 1000), 1000)","max"],["Smallest allowed values","-1000 -1000 0.01","((-1000, -1000), 0.01)","min"],["Largest and smallest values in turn","1000 -1000 1000","((1000, -1000), 1000)","max"],["Smallest and largest values in turn","-1000 1000 0.01","((-1000, 1000), 0.01)","neg"],["Values very close to zero","0.01 0.01 0.01","((0.01, 0.01), 0.01)","min"],["x < 0, y = 0","-2.5 0 1.25","((-2.5, 0), 1.25)","zero"],["x = 0, y < 0","0 -3 0.5","((0, -3), 0.5)","zero"],["One value on each line",`0
0
1`,"((0, 0), 1)","layout"],["Extra spaces and blank lines",`
0   0   1
`,"((0, 0), 1)","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","((0, 0), 1)","odd"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjUwMC4wWzoieXAiLF02MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpciAseSAseChlbGNyaUModG5pcnBuXG5cblwiXCl9KXIuZmxlcyh3b2hzeyAsKX0peS5mbGVzKHdvaHN7ICx9KXguZmxlcyh3b2hzeygoIlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblxyID0gci5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXIgLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVsY3JpQyBzc2FsY25cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgciBybyB5ICx4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCByIDwgMCBkbmEgMDAwMSA9PCB5ID08IDAwMDEtIGRuYSAwMDAxID08IHggPTwgMDAwMS0oIHRvbiBmaW5cKV0zOlthdGFkICx0YW9sZihwYW0gPSByICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX19ydHNfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},569:{x:"Find the circumference of the circle.",in:"Decimals x, y, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","6.283185"],["The center is away from the origin","-1 3 2","12.566371"],["The radius is less than one","1.5 -2 0.5","3.141593"],["Radius 0.01","0 0 0.01","0.062832"],["Radius 1","1 1 1","6.283185"],["Radius 2","-1 1 2","12.566371"],["Radius 3","-1 -1 3","18.849556"],["Radius 4","1 -1 4","25.132741"],["Radius 1000","0 4 1000","6283.185307"],["Radius 0.5","5 0 0.5","3.141593"],["Radius 3.25","0.01 -0.01 3.25","20.420352"],["Radius 5","-1000 1000 5","31.415927"],["Radius 10","3.5 2.75 10","62.831853"],["Negative values","-7.5 -3 3","18.849556","neg"],["Largest allowed values","1000 1000 1000","6283.185307","max"],["Smallest allowed values","-1000 -1000 0.01","0.062832","min"],["Largest and smallest values in turn","1000 -1000 1000","6283.185307","max"],["Smallest and largest values in turn","-1000 1000 0.01","0.062832","neg"],["Values very close to zero","0.01 0.01 0.01","0.062832","min"],["x < 0, y = 0","-2.5 0 1.25","7.853982","zero"],["x = 0, y < 0","0 -3 0.5","3.141593","zero"],["One value on each line",`0
0
1`,"6.283185","layout"],["Extra spaces and blank lines",`
0   0   1
`,"6.283185","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","6.283185","odd"],["Text where a number should be","0 0 ?",0,"bad"],["Almost a number","0 3.5a 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzIwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICAgICAgIClyICogaXAuaHRhbSAqIDIodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHIgcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgciA8IDAgZG5hIDAwMDEgPTwgeSA9PCAwMDAxLSBkbmEgMDAwMSA9PCB4ID08IDAwMDEtKCB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0gciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJhbHVtcm9mIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},570:{x:"Find the area of the disk.",in:"Decimals x, y, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
if not (-1000 <= x <= 1000 and -1000 <= y <= 1000 and 0 < r <= 1000):
    raise ValueError("x, y or r is out of range")
`,real:1e-6,t:[["The radius is one","0 0 1","3.141593"],["The center is away from the origin","-1 3 2","12.566371"],["The radius is less than one","1.5 -2 0.5","0.785398"],["Radius 0.01","0 0 0.01","0.000314"],["Radius 1","1 1 1","3.141593"],["Radius 2","-1 1 2","12.566371"],["Radius 3","-1 -1 3","28.274334"],["Radius 4","1 -1 4","50.265482"],["Radius 1000","0 4 1000","3141592.65359"],["Radius 0.5","5 0 0.5","0.785398"],["Radius 3.25","0.01 -0.01 3.25","33.183072"],["Radius 5","-1000 1000 5","78.539816"],["Radius 10","3.5 2.75 10","314.159265"],["Negative values","-7.5 -3 3","28.274334","neg"],["Largest allowed values","1000 1000 1000","3141592.65359","max"],["Smallest allowed values","-1000 -1000 0.01","0.000314","min"],["Largest and smallest values in turn","1000 -1000 1000","3141592.65359","max"],["Smallest and largest values in turn","-1000 1000 0.01","0.000314","neg"],["Values very close to zero","0.01 0.01 0.01","0.000314","min"],["x < 0, y = 0","-2.5 0 1.25","4.908739","zero"],["x = 0, y < 0","0 -3 0.5","0.785398","zero"],["One value on each line",`0
0
1`,"3.141593","layout"],["Extra spaces and blank lines",`
0   0   1
`,"3.141593","layout"],["The same numbers, written in unusual ways",".0 +0. 1.","3.141593","odd"],["Text where a number should be","0 0 ten",0,"bad"],["Almost a number","0 0.5. 1",0,"bad"],["x is just below its limits","-1000.01 0 1",0,"out"],["y is just above its limits","0 1000.01 1",0,"out"],["The radius is 0","0 0 0",0,"out"],["A negative radius","0 0 -1",0,"out"],["r is just above its limits","0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0",0,"miss"],["A number too large for a float","0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjEwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICAgICAgIClyICogciAqIGlwLmh0YW0odG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHIgcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgciA8IDAgZG5hIDAwMDEgPTwgeSA9PCAwMDAxLSBkbmEgMDAwMSA9PCB4ID08IDAwMDEtKCB0b24gZmluXCldMzpbYXRhZCAsdGFvbGYocGFtID0gciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJhbHVtcm9mIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},571:{x:"How do the boundaries of the two circles meet?",in:"Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.",out:"Print `SAME` for coincident boundaries, `APART` for external separation, `INSIDE` for strict nesting, `TOUCH` for tangency, or `CROSS` otherwise.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, r1, x2, y2, r2 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2)):
    raise ValueError("x1, y1, x2 or y2 is out of range")
if not (0 < r1 <= 1000 and 0 < r2 <= 1000):
    raise ValueError("r1 or r2 is out of range")
`,t:[["Both boundaries coincide",`0 0 2
0 0 2`,"SAME"],["The smaller circle touches from inside",`0 0 2
1 0 1`,"TOUCH"],["The boundaries have two common points",`0 0 2
2 0 2`,"CROSS"],["The two objects coincide",`0 0 1
0 0 1`,"SAME"],["Concentric",`0 0 1
0 0 3`,"INSIDE"],["Nested",`0 0 3
1 0 1`,"INSIDE"],["Reversed touch",`0 0 1
1 0 2`,"TOUCH"],["Overlap",`0 0 1
1 0 1`,"CROSS"],["External touch",`0 0 1
2 0 1`,"TOUCH"],["Separated",`0 0 1
3 0 1`,"APART"],["Just inside contact",`0 0 1
1.99 0 1`,"CROSS"],["Just outside contact",`0 0 1
2.01 0 1`,"APART"],["Small radius",`0 0 0.01
1 0 1`,"CROSS"],["Negative values",`-7.5 -3 3
-1 -5.5 3`,"APART","neg"],["Largest allowed values",`1000 1000 1000
1000 1000 1000`,"SAME","max"],["Smallest allowed values",`-1000 -1000 0.01
-1000 -1000 0.01`,"SAME","min"],["Largest and smallest values in turn",`1000 -1000 1000
-1000 1000 0.01`,"APART","max"],["Smallest and largest values in turn",`-1000 1000 0.01
1000 -1000 1000`,"APART","neg"],["Values very close to zero",`0.01 0.01 0.01
0.01 0.01 0.01`,"SAME","min"],["Decimals that a float cannot hold exactly",`0 0 0.1
0.3 0 0.2`,"TOUCH","min"],["The largest circles, touching",`-1000 0 1000
1000 0 1000`,"TOUCH","max"],["The largest circles, far apart",`1000 1000 1000
-1000 -1000 1000`,"APART","max"],["Negative coordinates",`-3 -4 2
-3 -8 2`,"TOUCH","neg"],["The smallest radii",`0 0 0.01
0.01 0 0.01`,"CROSS","min"],["x₁ < 0, y₁ < 0, x₂ = 0, y₂ > 0",`-2.5 -4 1.25
0 3 0.5`,"APART","zero"],["x₁ = 0, y₁ < 0, x₂ < 0, y₂ = 0",`0 -3 0.5
-6.75 0 2.5`,"APART","zero"],["x₁ = 0, y₁ > 0, x₂ = 0, y₂ < 0",`0 8 2.5
0 -1.25 7.5`,"CROSS","zero"],["x₁ = 0, y₁ = 0, x₂ < 0, y₂ > 0",`0 0 7.5
-3 0.5 6.75`,"CROSS","zero"],["x₁ > 0, y₁ = 0, x₂ = 0, y₂ < 0",`3 0 6.75
0 -2.5 4`,"CROSS","zero"],["x₁ > 0, y₁ < 0, x₂ > 0, y₂ = 0",`8 -2.5 4
1.25 0 3`,"APART","zero"],["x₁ < 0, y₁ > 0, x₂ < 0, y₂ = 0",`-1.25 7.5 3
-0.5 0 8`,"CROSS","zero"],["Everything on one line","0 0 2 0 0 2","SAME","layout"],["One value on each line",`0
0
2
0
0
2`,"SAME","layout"],["The same numbers, written in unusual ways",`.0 +0. 2.
+.0 0. +2.`,"SAME","odd"],["Text where a number should be",`0 0 2
0 0 abc`,0,"bad"],["Almost a number",`0 0 2
1.2.3 0 2`,0,"bad"],["x is just below its limits",`-1000.01 0 2
0 0 2`,0,"out"],["y is just above its limits",`0 0 2
0 1000.01 2`,0,"out"],["The radius is 0",`0 0 0
0 0 2`,0,"out"],["A negative radius",`0 0 -1
0 0 2`,0,"out"],["r is just above its limits",`0 0 2
0 0 1000.01`,0,"out"],["The second radius is 0",`0 0 2
0 0 0`,0,"out"],["The second radius is negative",`0 0 2
0 0 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 2
0 0`,0,"miss"],["A number too large for a float",`0 0 2
0 0 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 2
0 0 nan`,0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dMjAuMFs6InlwIixdNDI3Wzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC50b29yIGVyYXVxcyBvbiBzZGVlbiBzZXJhdXFzIGduaXJhcG1vQyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkiXFNTT1JDIlwodG5pcnAgICAgblw6ZXNsZW5cKSJcSENVT1QiXCh0bmlycCAgICBuXDopMiAqKiApMnIgLSAxciggLDIgKiogKTJyICsgMXIoKCBuaSB0cmFwYSBmaWxlblwpIlxFRElTTkkiXCh0bmlycCAgICBuXDoyICoqICkyciAtIDFyKCA8IHRyYXBhIGZpbGVuXCkiXFRSQVBBIlwodG5pcnAgICAgblw6MiAqKiApMnIgKyAxciggPiB0cmFwYSBmaWxlblwpIlxFTUFTIlwodG5pcnAgICAgblw6MnIgPT0gMXIgZG5hIDAgPT0gdHJhcGEgZmluXGVjbmF0c2lkIGVodCBmbyBlcmF1cXMgZWh0ICMgICAgIDIgKiogKTJ5IC0gMXkoICsgMiAqKiApMnggLSAxeCggPSB0cmFwYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgMnIgcm8gMXIiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikwMDAxID08IDJyIDwgMCBkbmEgMDAwMSA9PCAxciA8IDAoIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIDJ5IHJvIDJ4ICwxeSAsMXgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLG5vaXRjYXJGKHBhbSA9IDJyICwyeSAsMnggLDFyICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImlpZGFyIGVodCBodGl3IHNyZXRuZWMgZWh0IGZvIGVjbmF0c2lkIGVodCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},572:{x:"Is the given point strictly inside the circle? Boundary points are outside.",in:"Decimals x, y, r for center and radius. Line 2 gives the point in 2 dimensions.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r, px, py = map(float, data[:5])
if not all(-1000 <= v <= 1000 for v in (x, y, px, py)):
    raise ValueError("x, y, px or py is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,t:[["The point is the center",`0 0 2
0 0`,"1"],["Boundary",`0 0 2
2 0`,"0"],["Exterior",`0 0 2
2 1`,"0"],["Point at x = -3",`0 0 2
-3 0`,"0"],["Point at x = -2",`0 0 2
-2 0`,"0"],["Point at x = -1.99",`0 0 2
-1.99 0`,"1"],["Point at x = -1",`0 0 2
-1 0`,"1"],["Point at x = 0.01",`0 0 2
0.01 0`,"1"],["Point at x = 1",`0 0 2
1 0`,"1"],["Point at x = 1.99",`0 0 2
1.99 0`,"1"],["Point at x = 3",`0 0 2
3 0`,"0"],["Off-axis boundary point",`0 0 1
0.6 0.8`,"0"],["Negative values",`-7.5 -3 3
-1 -5.5`,"0","neg"],["Largest allowed values",`1000 1000 1000
1000 1000`,"1","max"],["Smallest allowed values",`-1000 -1000 0.01
-1000 -1000`,"1","min"],["Largest and smallest values in turn",`1000 -1000 1000
-1000 1000`,"0","max"],["Smallest and largest values in turn",`-1000 1000 0.01
1000 -1000`,"0","neg"],["Values very close to zero",`0.01 0.01 0.01
0.01 0.01`,"1","min"],["Decimals that a float cannot hold exactly",`0 0 0.5
0.3 0.4`,"0","min"],["Negative coordinates, on the circle",`-1 -1 5
-4 -5`,"0","neg"],["x₁ > 0, y₁ = 0, x₂ = 0, y₂ < 0",`2.5 0 1.25
0 -3`,"0","zero"],["x₁ < 0, y₁ < 0, x₂ = 0, y₂ = 0",`-7.5 -3 0.5
0 0`,"0","zero"],["x₁ < 0, y₁ = 0, x₂ = 0, y₂ > 0",`-6.75 0 2.5
0 1.25`,"0","zero"],["x₁ = 0, y₁ < 0, x₂ > 0, y₂ < 0",`0 -1.25 7.5
3 -0.5`,"1","zero"],["x₁ = 0, y₁ > 0, x₂ < 0, y₂ = 0",`0 0.5 6.75
-8 0`,"0","zero"],["x₁ > 0, y₁ > 0, x₂ = 0, y₂ = 0",`8 2.5 4
0 0`,"0","zero"],["Everything on one line","0 0 2 0 0","1","layout"],["One value on each line",`0
0
2
0
0`,"1","layout"],["The same numbers, written in unusual ways",`.0 +0. 2.
+.0 0.`,"1","odd"],["Text where a number should be",`0 0 2
0 x`,0,"bad"],["Almost a number",`0 0 2,5
0 0`,0,"bad"],["x is just below its limits",`-1000.01 0 2
0 0`,0,"out"],["y is just above its limits",`0 0 2
0 1000.01`,0,"out"],["The radius is 0",`0 0 0
0 0`,0,"out"],["A negative radius",`0 0 -1
0 0`,0,"out"],["r is just above its limits",`0 0 1000.01
0 0`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 2
0`,0,"miss"],["A number too large for a float",`0 0 2
0 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 2
0 nan`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODMxMC4wWzoieXAiLF0xNTVbOiJzcGV0cyIsIi5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLnRvb3IgZXJhdXFzIG9uIHNkZWVuIHNlcmF1cXMgZ25pcmFwbW9DIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTAgZXNsZSAyICoqIHIgPCAyICoqICl5IC0geXAoICsgMiAqKiApeCAtIHhwKCBmaSAxKHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDAxID08IHIgPCAwIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHlwIHJvIHhwICx5ICx4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKXlwICx4cCAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNTpbYXRhZCAsbm9pdGNhckYocGFtID0geXAgLHhwICxyICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzZWNuYXRzaWQgb3d0IGZvIHNlcmF1cXMgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},573:{x:"Find the area covered by at least one disk. Count their overlap once.",in:"Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, r1, x2, y2, r2 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2)):
    raise ValueError("x1, y1, x2 or y2 is out of range")
if not (0 < r1 <= 1000 and 0 < r2 <= 1000):
    raise ValueError("r1 or r2 is out of range")
`,real:1e-6,t:[["The disks are disjoint",`0 0 1
3 0 1`,"6.283185"],["One disk contains the other",`0 0 3
1 0 1`,"28.274334"],["The overlap counts only once",`0 0 1
1 0 1`,"5.054816"],["The two objects coincide",`0 0 1
0 0 1`,"3.141593"],["Concentric",`0 0 1
0 0 3`,"28.274334"],["Internal touch",`0 0 2
1 0 1`,"12.566371"],["Reversed touch",`0 0 1
1 0 2`,"12.566371"],["External touch",`0 0 1
2 0 1`,"6.283185"],["Just inside contact",`0 0 1
1.99 0 1`,"6.281853"],["Just outside contact",`0 0 1
2.01 0 1`,"6.283185"],["Small radius",`0 0 0.01
1 0 1`,"3.14175"],["Negative values",`-7.5 -3 3
-1 -5.5 3`,"56.548668","neg"],["Largest allowed values",`1000 1000 1000
1000 1000 1000`,"3141592.65359","max"],["Smallest allowed values",`-1000 -1000 0.01
-1000 -1000 0.01`,"0.000314","min"],["Largest and smallest values in turn",`1000 -1000 1000
-1000 1000 0.01`,"3141592.653904","max"],["Smallest and largest values in turn",`-1000 1000 0.01
1000 -1000 1000`,"3141592.653904","neg"],["Values very close to zero",`0.01 0.01 0.01
0.01 0.01 0.01`,"0.000314","min"],["The largest disks, overlapping",`0 0 1000
1000 0 1000`,"5054815.608571","max"],["Negative centers",`-3 -4 2
-3 -6 1.5`,"16.671455","neg"],["The smallest disks, overlapping",`0 0 0.01
0.01 0 0.01`,"0.000505","min"],["x₁ < 0, y₁ = 0, x₂ = 0, y₂ > 0",`-2.5 0 1.25
0 3 0.5`,"5.694137","zero"],["x₁ = 0, y₁ > 0, x₂ < 0, y₂ = 0",`0 3 0.5
-6.75 0 2.5`,"20.420352","zero"],["x₁ > 0, y₁ = 0, x₂ = 0, y₂ < 0",`6.75 0 2.5
0 -1.25 7.5`,"184.063592","zero"],["x₁ < 0, y₁ < 0, x₂ = 0, y₂ = 0",`-4 -1.25 7.5
0 0 6.75`,"219.772991","zero"],["x₁ = 0, y₁ < 0, x₂ > 0, y₂ < 0",`0 -0.5 6.75
8 -2.5 4`,"182.13601","zero"],["x₁ = 0, y₁ = 0, x₂ < 0, y₂ > 0",`0 0 4
-1.25 7.5 3`,"78.539816","zero"],["x₁ > 0, y₁ > 0, x₂ = 0, y₂ = 0",`1.25 7.5 3
0 0 8`,"213.96911","zero"],["Everything on one line","0 0 1 3 0 1","6.283185","layout"],["One value on each line",`0
0
1
3
0
1`,"6.283185","layout"],["The same numbers, written in unusual ways",`.0 +0. 1.
+3.0 0. +1.`,"6.283185","odd"],["Text where a number should be",`0 0 1
3 0 two`,0,"bad"],["Almost a number",`0 0 1
4..5 0 1`,0,"bad"],["x is just below its limits",`-1000.01 0 1
3 0 1`,0,"out"],["y is just above its limits",`0 0 1
3 1000.01 1`,0,"out"],["The radius is 0",`0 0 0
3 0 1`,0,"out"],["A negative radius",`0 0 -1
3 0 1`,0,"out"],["r is just above its limits",`0 0 1
3 0 1000.01`,0,"out"],["The second radius is 0",`0 0 1
3 0 0`,0,"out"],["The second radius is negative",`0 0 1
3 0 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 1
3 0`,0,"miss"],["A number too large for a float",`0 0 1
3 0 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 1
3 0 nan`,0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNjMwMC4wWzoieXAiLF0yMls6InNwZXRzIiwiLmtzaWQgaGNhZSBtb3JmIGVubyAsZWxnbmFpcnQgYSBzdW5pbSByb3RjZXMgYSA6c3RuZW1nZXMgcmFsdWNyaWMgb3d0IGZvIGVkYW0gc2kgcGFscmV2byBlaFQgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcGFscmV2byAtICkyciAqIDJyICsgMXIgKiAxciggKiBpcC5odGFtKHRuaXJwICAgIG5cKTIgLyApYiAqIDIobmlzLmh0YW0gLSBiKCAqIDJyICogMnIgKyApMiAvIClhICogMihuaXMuaHRhbSAtIGEoICogMXIgKiAxciA9IHBhbHJldm8gICAgblwpKTJyICogZCAqIDIoIC8gKTFyICogMXIgLSAyciAqIDJyICsgZCAqIGQoKHNvY2EuaHRhbSA9IGIgICAgblxlY2lscyB0c3JpZiBlaHQgZm8gZWxnbmEgZWh0IGZsYWggIyAgICAgKSkxciAqIGQgKiAyKCAvICkyciAqIDJyIC0gMXIgKiAxciArIGQgKiBkKChzb2NhLmh0YW0gPSBhICAgIG5cZHJvaGMgbm9tbW9jIGVodCB5YiBmZm8gdHVjICxrc2lkIGhjYWUgZm8gZWNpbHMgYSA6cGFscmV2byBlaHQgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpZWdyYWwgKiBlZ3JhbCAqIGlwLmh0YW0odG5pcnAgICAgblxyZWh0byBlaHQgc3Jldm9jIGtzaWQgZW5vICMgICAgIDpsbGFtcyAtIGVncmFsID08IGQgZmlsZW5cKSkyciAqIDJyICsgMXIgKiAxciggKiBpcC5odGFtKHRuaXJwICAgIG5ccGFscmV2byBvbiAjICAgICAgICAgICAgIDoyciArIDFyID0+IGQgZmluXCldMnIgLDFyWyhkZXRyb3MgPSBlZ3JhbCAsbGxhbXNuXHNyZXRuZWMgZWh0IG5lZXd0ZWIgZWNuYXRzaWQgZWh0ICMgICAgICAgICAgICkyeSAtIDF5ICwyeCAtIDF4KHRvcHloLmh0YW0gPSBkblxuXCkiXGVnbmFyIGZvIHR1byBzaSAyciBybyAxciJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTAwMDEgPTwgMnIgPCAwIGRuYSAwMDAxID08IDFyIDwgMCggdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgMnkgcm8gMnggLDF5ICwxeCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkyeSAsMnggLDF5ICwxeCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNjpbYXRhZCAsdGFvbGYocGFtID0gMnIgLDJ5ICwyeCAsMXIgLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJwYWxyZXZvIGVodCB0Y2FydGJ1UyI6InQie1s6InRzaWwiew=="},574:{x:"Define and read a sphere using the specified fields.",in:"Decimals x, y, z, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,real:1e-6,t:[["Unit sphere","0 0 0 1","0 0 0 1"],["The center is away from the origin","-1 3 2 2","-1 3 2 2"],["The radius is less than one","1.5 -2 0 0.5","1.5 -2 0 0.5"],["Radius 0.01","0 0 0 0.01","0 0 0 0.01"],["Radius 1","1 1 1 1","1 1 1 1"],["Radius 2","0 0 -1 2","0 0 -1 2"],["Radius 3","2 -1 0 3","2 -1 0 3"],["Radius 4","-1 0 1 4","-1 0 1 4"],["Radius 1000","0 -2 -3 1000","0 -2 -3 1000"],["Radius 0.5","-1.5 1.5 0.25 0.5","-1.5 1.5 0.25 0.5"],["Radius 3.25","-1000 1000 -1000 3.25","-1000 1000 -1000 3.25"],["Radius 5","1 0 0 5","1 0 0 5"],["Radius 10","0 1 0 10","0 1 0 10"],["Negative values","-7.5 -3 -12.25 3","-7.5 -3 -12.25 3","neg"],["Largest allowed values","1000 1000 1000 1000","1000 1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","-1000 -1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","1000 -1000 1000 0.01","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","-1000 1000 -1000 1000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.01 0.01 0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0 7.5","-2.5 -4 0 7.5","zero"],["x = 0, y < 0, z > 0","0 -3 0.5 6.75","0 -3 0.5 6.75","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5 4","6.75 -8 -2.5 4","neg"],["One value on each line",`0
0
0
1`,"0 0 0 1","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"0 0 0 1","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +1.0","0 0 0 1","odd"],["Text where a number should be","0 0 0 hello",0,"bad"],["Almost a number","0 0 --1.5 1",0,"bad"],["x is just below its limits","-1000.01 0 0 1",0,"out"],["z is just above its limits","0 0 1000.01 1",0,"out"],["The radius is 0","0 0 0 0",0,"out"],["A negative radius","0 0 0 -1",0,"out"],["r is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjIyLjBbOiJ5cCIsXTM2M1s6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVyZWhwcyAsei5lcmVocHMgLHkuZXJlaHBzICx4LmVyZWhwcyh0bmlycG5cKXIgLHogLHkgLHgoZXJlaHBTID0gZXJlaHBzblxuXG5cdGFvbGYgOnIgICAgblx0YW9sZiA6eiAgICBuXHRhb2xmIDp5ICAgIG5cdGFvbGYgOnggICAgblw6ZXJlaHBTIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDAxID08IHIgPCAwIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHogcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSByICx6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTc1MDAuMFs6InlwIixdOTFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0Iiwiblwpci5lcmVocHMgLHouZXJlaHBzICx5LmVyZWhwcyAseC5lcmVocHModG5pcnBuXClyICx6ICx5ICx4KGVyZWhwUyA9IGVyZWhwc25cblxuXHIgPSByLmZsZXMgICAgICAgIG5ceiA9IHouZmxlcyAgICAgICAgblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOilyICx6ICx5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplcmVocFMgc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgciJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAwMSA9PCByIDwgMCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdGFvbGYocGFtID0gciAseiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},575:{x:"Read a sphere using the specified fields.",in:"Decimals x, y, z, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,real:1e-6,t:[["Unit sphere","0 0 0 1","0 0 0 1"],["The center is away from the origin","-1 3 2 2","-1 3 2 2"],["The radius is less than one","1.5 -2 0 0.5","1.5 -2 0 0.5"],["Radius 0.01","0 0 0 0.01","0 0 0 0.01"],["Radius 1","1 1 1 1","1 1 1 1"],["Radius 2","0 0 -1 2","0 0 -1 2"],["Radius 3","2 -1 0 3","2 -1 0 3"],["Radius 4","-1 0 1 4","-1 0 1 4"],["Radius 1000","0 -2 -3 1000","0 -2 -3 1000"],["Radius 0.5","-1.5 1.5 0.25 0.5","-1.5 1.5 0.25 0.5"],["Radius 3.25","-1000 1000 -1000 3.25","-1000 1000 -1000 3.25"],["Radius 5","1 0 0 5","1 0 0 5"],["Radius 10","0 1 0 10","0 1 0 10"],["Negative values","-7.5 -3 -12.25 3","-7.5 -3 -12.25 3","neg"],["Largest allowed values","1000 1000 1000 1000","1000 1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","-1000 -1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","1000 -1000 1000 0.01","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","-1000 1000 -1000 1000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.01 0.01 0.01 0.01","min"],["x < 0, y < 0, z = 0","-2.5 -4 0 7.5","-2.5 -4 0 7.5","zero"],["x = 0, y < 0, z > 0","0 -3 0.5 6.75","0 -3 0.5 6.75","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5 4","6.75 -8 -2.5 4","neg"],["One value on each line",`0
0
0
1`,"0 0 0 1","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"0 0 0 1","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +1.0","0 0 0 1","odd"],["Text where a number should be","0 0 0 ?",0,"bad"],["Almost a number","0 0 3.5a 1",0,"bad"],["x is just below its limits","-1000.01 0 0 1",0,"out"],["z is just above its limits","0 0 1000.01 1",0,"out"],["The radius is 0","0 0 0 0",0,"out"],["A negative radius","0 0 0 -1",0,"out"],["r is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTYwMC4wWzoieXAiLF0xMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVyZWhwcyAsei5lcmVocHMgLHkuZXJlaHBzICx4LmVyZWhwcyh0bmlycG5cKWF0YWQoZGFlci5lcmVocFMgPSBlcmVocHNuXG5cblwpciAseiAseSAseChzbGMgbnJ1dGVyICAgICAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSByIlwocm9yckVldWxhViBlc2lhciAgICAgICAgICAgIG5cOjAwMDEgPTwgciA8IDAgdG9uIGZpICAgICAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICAgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaSAgICAgICAgblwpXTQ6W3Nkcm93ICx0YW9sZihwYW0gPSByICx6ICx5ICx4ICAgICAgICBuXG1laHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gZG5hIHR1cG5pIGVodCBmbyBzZHJvdyBlaHQga2NlaGMgIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHIgPSByLmZsZXMgICAgICAgIG5ceiA9IHouZmxlcyAgICAgICAgblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOilyICx6ICx5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplcmVocFMgc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},576:{x:"Format a sphere using the specified fields.",in:"Decimals x, y, z, r for center and radius.",out:"Print `((x, y, z), r)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,real:1e-6,t:[["Unit sphere","0 0 0 1","((0, 0, 0), 1)"],["The center is away from the origin","-1 3 2 2","((-1, 3, 2), 2)"],["The radius is less than one","1.5 -2 0 0.5","((1.5, -2, 0), 0.5)"],["Radius 0.01","0 0 0 0.01","((0, 0, 0), 0.01)"],["Radius 1","1 1 1 1","((1, 1, 1), 1)"],["Radius 2","0 0 -1 2","((0, 0, -1), 2)"],["Radius 3","2 -1 0 3","((2, -1, 0), 3)"],["Radius 4","-1 0 1 4","((-1, 0, 1), 4)"],["Radius 1000","0 -2 -3 1000","((0, -2, -3), 1000)"],["Radius 0.5","-1.5 1.5 0.25 0.5","((-1.5, 1.5, 0.25), 0.5)"],["Radius 3.25","-1000 1000 -1000 3.25","((-1000, 1000, -1000), 3.25)"],["Radius 5","1 0 0 5","((1, 0, 0), 5)"],["Radius 10","0 1 0 10","((0, 1, 0), 10)"],["Negative values","-7.5 -3 -12.25 3","((-7.5, -3, -12.25), 3)","neg"],["Largest allowed values","1000 1000 1000 1000","((1000, 1000, 1000), 1000)","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","((-1000, -1000, -1000), 0.01)","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","((1000, -1000, 1000), 0.01)","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","((-1000, 1000, -1000), 1000)","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","((0.01, 0.01, 0.01), 0.01)","min"],["x < 0, y < 0, z = 0","-2.5 -4 0 7.5","((-2.5, -4, 0), 7.5)","zero"],["x = 0, y < 0, z > 0","0 -3 0.5 6.75","((0, -3, 0.5), 6.75)","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5 4","((6.75, -8, -2.5), 4)","neg"],["One value on each line",`0
0
0
1`,"((0, 0, 0), 1)","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"((0, 0, 0), 1)","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +1.0","((0, 0, 0), 1)","odd"],["Text where a number should be","0 0 0 ten",0,"bad"],["Almost a number","0 0 0.5. 1",0,"bad"],["x is just below its limits","-1000.01 0 0 1",0,"out"],["z is just above its limits","0 0 1000.01 1",0,"out"],["The radius is 0","0 0 0 0",0,"out"],["A negative radius","0 0 0 -1",0,"out"],["r is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjYwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpciAseiAseSAseChlcmVocFModG5pcnBuXG5cblwiXCl9KXIuZmxlcyh3b2hzeyAsKX0pei5mbGVzKHdvaHN7ICx9KXkuZmxlcyh3b2hzeyAsfSl4LmZsZXMod29oc3soKCJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cciA9IHIuZmxlcyAgICAgICAgblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXIgLHogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVyZWhwUyBzc2FsY25cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgciJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAwMSA9PCByIDwgMCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdGFvbGYocGFtID0gciAseiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},577:{x:"Find the surface area of the sphere.",in:"Decimals x, y, z, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,real:1e-6,t:[["Unit sphere","0 0 0 1","12.566371"],["The center is away from the origin","-1 3 2 2","50.265482"],["The radius is less than one","1.5 -2 0 0.5","3.141593"],["Radius 0.01","0 0 0 0.01","0.001257"],["Radius 1","1 1 1 1","12.566371"],["Radius 2","0 0 -1 2","50.265482"],["Radius 3","2 -1 0 3","113.097336"],["Radius 4","-1 0 1 4","201.06193"],["Radius 1000","0 -2 -3 1000","12566370.614359"],["Radius 0.5","-1.5 1.5 0.25 0.5","3.141593"],["Radius 3.25","-1000 1000 -1000 3.25","132.73229"],["Radius 5","1 0 0 5","314.159265"],["Radius 10","0 1 0 10","1256.637061"],["Negative values","-7.5 -3 -12.25 3","113.097336","neg"],["Largest allowed values","1000 1000 1000 1000","12566370.614359","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","0.001257","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","0.001257","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","12566370.614359","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.001257","min"],["x < 0, y < 0, z = 0","-2.5 -4 0 7.5","706.858347","zero"],["x = 0, y < 0, z > 0","0 -3 0.5 6.75","572.555261","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5 4","201.06193","neg"],["One value on each line",`0
0
0
1`,"12.566371","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"12.566371","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +1.0","12.566371","odd"],["Text where a number should be","0 0 0 abc",0,"bad"],["Almost a number","0 0 1.2.3 1",0,"bad"],["x is just below its limits","-1000.01 0 0 1",0,"out"],["z is just above its limits","0 0 1000.01 1",0,"out"],["The radius is 0","0 0 0 0",0,"out"],["A negative radius","0 0 0 -1",0,"out"],["r is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTIwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblxyZXR0YW0gdG9uIHNlb2QgcmV0bmVjIGVodCAjICAgKTIgKiogciAqIGlwLmh0YW0gKiA0KHRuaXJwblxuXCkiXGVnbmFyIGZvIHR1byBzaSByIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDAxID08IHIgPCAwIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHogcm8geSAseCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV00OlthdGFkICx0YW9sZihwYW0gPSByICx6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImFsdW1yb2YgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},578:{x:"Find the volume of the sphere.",in:"Decimals x, y, z, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
if not all(-1000 <= v <= 1000 for v in (x, y, z)):
    raise ValueError("x, y or z is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,real:1e-6,t:[["Unit sphere","0 0 0 1","4.18879"],["The center is away from the origin","-1 3 2 2","33.510322"],["The radius is less than one","1.5 -2 0 0.5","0.523599"],["Radius 0.01","0 0 0 0.01","0.000004"],["Radius 1","1 1 1 1","4.18879"],["Radius 2","0 0 -1 2","33.510322"],["Radius 3","2 -1 0 3","113.097336"],["Radius 4","-1 0 1 4","268.082573"],["Radius 1000","0 -2 -3 1000","4188790204.786391"],["Radius 0.5","-1.5 1.5 0.25 0.5","0.523599"],["Radius 3.25","-1000 1000 -1000 3.25","143.793314"],["Radius 5","1 0 0 5","523.598776"],["Radius 10","0 1 0 10","4188.790205"],["Negative values","-7.5 -3 -12.25 3","113.097336","neg"],["Largest allowed values","1000 1000 1000 1000","4188790204.78639","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","0.000004","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","0.000004","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","4188790204.78639","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.000004","min"],["x < 0, y < 0, z = 0","-2.5 -4 0 7.5","1767.145868","zero"],["x = 0, y < 0, z > 0","0 -3 0.5 6.75","1288.249338","zero"],["x > 0, y < 0, z < 0","6.75 -8 -2.5 4","268.082573","neg"],["One value on each line",`0
0
0
1`,"4.18879","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"4.18879","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +1.0","4.18879","odd"],["Text where a number should be","0 0 0 x",0,"bad"],["Almost a number","0 0 2,5 1",0,"bad"],["x is just below its limits","-1000.01 0 0 1",0,"out"],["z is just above its limits","0 0 1000.01 1",0,"out"],["The radius is 0","0 0 0 0",0,"out"],["A negative radius","0 0 0 -1",0,"out"],["r is just above its limits","0 0 0 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0",0,"miss"],["A number too large for a float","0 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTIwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblxyZXR0YW0gdG9uIHNlb2QgcmV0bmVjIGVodCAjICAgKTMgKiogciAqIGlwLmh0YW0gKiAzIC8gNCh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgciJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAwMSA9PCByIDwgMCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB6IHJvIHkgLHgiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeiAseSAseCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNDpbYXRhZCAsdGFvbGYocGFtID0gciAseiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJhbHVtcm9mIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},579:{x:"How do the boundaries of the two spheres meet?",in:"Decimals x, y, z, r for center and radius. Line 2 gives the second center and radius in the same order.",out:"Print `SAME` for coincident boundaries, `APART` for external separation, `INSIDE` for strict nesting, `TOUCH` for tangency, or `CROSS` otherwise.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, r1, x2, y2, z2, r2 = map(float, data[:8])
if not all(-1000 <= v <= 1000 for v in (x1, y1, z1, x2, y2, z2)):
    raise ValueError("a number is out of range")
if not (0 < r1 <= 1000 and 0 < r2 <= 1000):
    raise ValueError("r1 or r2 is out of range")
`,t:[["Separated",`0 0 0 1
3 0 0 1`,"APART"],["Nested",`0 0 0 3
1 0 0 1`,"INSIDE"],["External tangency",`0 0 0 2
3 0 0 1`,"TOUCH"],["The two objects coincide",`0 0 0 1
0 0 0 1`,"SAME"],["Concentric",`0 0 0 1
0 0 0 3`,"INSIDE"],["Internal touch",`0 0 0 2
1 0 0 1`,"TOUCH"],["Reversed touch",`0 0 0 1
1 0 0 2`,"TOUCH"],["Overlap",`0 0 0 1
1 0 0 1`,"CROSS"],["External touch",`0 0 0 1
2 0 0 1`,"TOUCH"],["Just inside contact",`0 0 0 1
1.99 0 0 1`,"CROSS"],["Just outside contact",`0 0 0 1
2.01 0 0 1`,"APART"],["Small radius",`0 0 0 0.01
1 0 0 1`,"CROSS"],["Negative values",`-7.5 -3 -12.25 3
-5.5 -2 -7.5 3`,"CROSS","neg"],["Largest allowed values",`1000 1000 1000 1000
1000 1000 1000 1000`,"SAME","max"],["Smallest allowed values",`-1000 -1000 -1000 0.01
-1000 -1000 -1000 0.01`,"SAME","min"],["Largest and smallest values in turn",`1000 -1000 1000 0.01
1000 -1000 1000 0.01`,"SAME","max"],["Smallest and largest values in turn",`-1000 1000 -1000 1000
-1000 1000 -1000 1000`,"SAME","neg"],["Values very close to zero",`0.01 0.01 0.01 0.01
0.01 0.01 0.01 0.01`,"SAME","min"],["Decimals that a float cannot hold exactly",`0 0 0 0.1
0 0.3 0 0.2`,"TOUCH","min"],["The largest spheres, touching",`0 0 -1000 1000
0 0 1000 1000`,"TOUCH","max"],["Negative coordinates",`-3 -4 -5 2
-3 -4 -9 2`,"TOUCH","neg"],["The smallest radii",`0 0 0 0.01
0.01 0 0 0.01`,"CROSS","min"],["Signs: + 0 + − 0 −",`2.5 0 1.25 7.5
-3 0 -6.75 8`,"CROSS","zero"],["Signs: − + 0 0 − 0",`-7.5 3 0 6.75
0 -2.5 0 1.25`,"APART","zero"],["Signs: − − 0 − 0 +",`-6.75 -8 0 4
-1.25 0 3 0.5`,"APART","zero"],["Signs: 0 − + − − 0",`0 -1.25 7.5 3
-0.5 -6.75 0 2.5`,"APART","zero"],["Signs: + − − 0 + 0",`3 -0.5 -6.75 8
0 4 0 7.5`,"CROSS","zero"],["Signs: − 0 − + − −",`-8 0 -4 1.25
7.5 -3 -0.5 6.75`,"APART","zero"],["Signs: 0 + 0 0 0 −",`0 7.5 0 0.5
0 0 -2.5 4`,"APART","zero"],["Signs: − − + 0 − −",`-0.5 -6.75 8 2.5
0 -1.25 -7.5 3`,"APART","zero"],["Signs: + − 0 − − −",`2.5 -4 0 7.5
-3 -0.5 -6.75 8`,"CROSS","zero"],["Everything on one line","0 0 0 1 3 0 0 1","APART","layout"],["One value on each line",`0
0
0
1
3
0
0
1`,"APART","layout"],["The same numbers, written in unusual ways",`.0 +0. 0. +1.0
3. +0. .0 1`,"APART","odd"],["Text where a number should be",`0 0 0 1
3 0 0 two`,0,"bad"],["Almost a number",`0 0 0 1
4..5 0 0 1`,0,"bad"],["x is just below its limits",`-1000.01 0 0 1
3 0 0 1`,0,"out"],["z is just above its limits",`0 0 0 1
3 0 1000.01 1`,0,"out"],["The radius is 0",`0 0 0 0
3 0 0 1`,0,"out"],["A negative radius",`0 0 0 -1
3 0 0 1`,0,"out"],["r is just above its limits",`0 0 0 1
3 0 0 1000.01`,0,"out"],["The second radius is 0",`0 0 0 1
3 0 0 0`,0,"out"],["The second radius is negative",`0 0 0 1
3 0 0 -3`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 0 1
3 0 0`,0,"miss"],["A number too large for a float",`0 0 0 1
3 0 0 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 0 1
3 0 0 nan`,0,"over"]],s:"fTc6InRzZXQiLDA6ImZlciIsXX1dMjUyMC4wWzoieXAiLF01ODhbOiJzcGV0cyIsIi5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLnRvb3IgZXJhdXFzIG9uIHNkZWVuIHNlcmF1cXMgZ25pcmFwbW9DIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKSJcU1NPUkMiXCh0bmlycCAgICBuXDplc2xlblwpIlxIQ1VPVCJcKHRuaXJwICAgIG5cOikyICoqICkyciAtIDFyKCAsMiAqKiApMnIgKyAxcigoIG5pIHRyYXBhIGZpbGVuXCkiXEVESVNOSSJcKHRuaXJwICAgIG5cOjIgKiogKTJyIC0gMXIoIDwgdHJhcGEgZmlsZW5cKSJcVFJBUEEiXCh0bmlycCAgICBuXDoyICoqICkyciArIDFyKCA+IHRyYXBhIGZpbGVuXCkiXEVNQVMiXCh0bmlycCAgICBuXDoyciA9PSAxciBkbmEgMCA9PSB0cmFwYSBmaW5cZWNuYXRzaWQgZWh0IGZvIGVyYXVxcyBlaHQgIyAgICAgMiAqKiApMnogLSAxeiggKyAyICoqICkyeSAtIDF5KCArIDIgKiogKTJ4IC0gMXgoID0gdHJhcGFuXG5cKSJcZWduYXIgZm8gdHVvIHNpIDJyIHJvIDFyIlwocm9yckVldWxhViBlc2lhciAgICBuXDopMDAwMSA9PCAyciA8IDAgZG5hIDAwMDEgPTwgMXIgPCAwKCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV04OlthdGFkICxub2l0Y2FyRihwYW0gPSAyciAsMnogLDJ5ICwyeCAsMXIgLDF6ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImlpZGFyIGVodCBodGl3IHNyZXRuZWMgZWh0IGZvIGVjbmF0c2lkIGVodCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},580:{x:"Is the point strictly inside the sphere? Exclude points on the surface.",in:"Decimals x, y, z, r for center and radius. Line 2 gives the point in 3 dimensions.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r, px, py, pz = map(float, data[:7])
if not all(-1000 <= v <= 1000 for v in (x, y, z, px, py, pz)):
    raise ValueError("a number is out of range")
if not 0 < r <= 1000:
    raise ValueError("r is out of range")
`,t:[["The point is the center",`0 0 0 2
0 0 0`,"1"],["On surface",`0 0 0 2
0 2 0`,"0"],["Exterior",`0 0 0 2
1 2 0`,"0"],["Point at x = -3",`0 0 0 2
-3 0 0`,"0"],["Point at x = -2",`0 0 0 2
-2 0 0`,"0"],["Point at x = -1.99",`0 0 0 2
-1.99 0 0`,"1"],["Point at x = -1",`0 0 0 2
-1 0 0`,"1"],["Point at x = 0.01",`0 0 0 2
0.01 0 0`,"1"],["Point at x = 1",`0 0 0 2
1 0 0`,"1"],["Point at x = 1.99",`0 0 0 2
1.99 0 0`,"1"],["Point at x = 2",`0 0 0 2
2 0 0`,"0"],["Point at x = 3",`0 0 0 2
3 0 0`,"0"],["Off-axis boundary point",`0 0 0 1
0.6 0.8 0`,"0"],["Negative values",`-7.5 -3 -12.25 3
-5.5 -2 -7.5`,"0","neg"],["Largest allowed values",`1000 1000 1000 1000
1000 1000 1000`,"1","max"],["Smallest allowed values",`-1000 -1000 -1000 0.01
-1000 -1000 -1000`,"1","min"],["Largest and smallest values in turn",`1000 -1000 1000 0.01
1000 -1000 1000`,"1","max"],["Smallest and largest values in turn",`-1000 1000 -1000 1000
-1000 1000 -1000`,"1","neg"],["Values very close to zero",`0.01 0.01 0.01 0.01
0.01 0.01 0.01`,"1","min"],["Decimals that a float cannot hold exactly",`0 0 0 0.3
0.1 0.2 0.2`,"0","min"],["Negative coordinates, on the surface",`-1 -1 -1 3
-2 -3 -3`,"0","neg"],["Signs: − 0 + 0 0 −",`-2.5 0 1.25 7.5
0 0 -6.75`,"0","zero"],["Signs: 0 + − 0 − 0",`0 3 -0.5 6.75
0 -2.5 0`,"1","zero"],["Signs: + − − 0 0 +",`6.75 -8 -2.5 4
0 0 3`,"0","zero"],["Signs: + 0 0 − − −",`4 0 0 3
-0.5 -6.75 -8`,"0","zero"],["Signs: − − 0 + + 0",`-3 -0.5 0 8
2.5 4 0`,"1","zero"],["Signs: − + 0 − 0 +",`-8 2.5 0 1.25
-7.5 0 0.5`,"0","zero"],["Signs: 0 − − + − −",`0 -7.5 -3 0.5
6.75 -8 -2.5`,"0","zero"],["Signs: 0 − + − − 0",`0 -6.75 8 2.5
-4 -1.25 0`,"0","zero"],["Signs: + 0 − − − 0",`2.5 0 -1.25 7.5
-3 -0.5 0`,"1","zero"],["Everything on one line","0 0 0 2 0 0 0","1","layout"],["One value on each line",`0
0
0
2
0
0
0`,"1","layout"],["The same numbers, written in unusual ways",`.0 +0. 0. +2.0
0. +0. .0`,"1","odd"],["Text where a number should be",`0 0 0 2
0 0 hello`,0,"bad"],["Almost a number",`0 0 0 --1.5
0 0 0`,0,"bad"],["x is just below its limits",`-1000.01 0 0 2
0 0 0`,0,"out"],["z is just above its limits",`0 0 0 2
0 0 1000.01`,0,"out"],["The radius is 0",`0 0 0 0
0 0 0`,0,"out"],["A negative radius",`0 0 0 -1
0 0 0`,0,"out"],["r is just above its limits",`0 0 0 1000.01
0 0 0`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 0 2
0 0`,0,"miss"],["A number too large for a float",`0 0 0 2
0 0 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 0 2
0 0 nan`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTgxMC4wWzoieXAiLF0yMTdbOiJzcGV0cyIsIi5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLnRvb3IgZXJhdXFzIG9uIHNkZWVuIHNlcmF1cXMgZ25pcmFwbW9DIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTAgZXNsZSAyICoqIHIgPCAyICoqICl6IC0genAoICsgMiAqKiApeSAtIHlwKCArIDIgKiogKXggLSB4cCggZmkgMSh0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgciJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAwMSA9PCByIDwgMCB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl6cCAseXAgLHhwICx6ICx5ICx4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV03OlthdGFkICxub2l0Y2FyRihwYW0gPSB6cCAseXAgLHhwICxyICx6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzZWNuYXRzaWQgb3d0IGZvIHNlcmF1cXMgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},581:{x:"Define and read a triangle using the specified fields.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","0 0 3 0 0 4"],["Right isosceles","0 0 1 0 0 1","0 0 1 0 0 1"],["Isosceles","-2 0 2 0 0 3","-2 0 2 0 0 3"],["Reversed orientation","0 0 0 1 1 0","0 0 0 1 1 0"],["No vertex is at the origin","1 1 4 1 1 5","1 1 4 1 1 5"],["Vertical base","-1 -2 -1 2 3 1","-1 -2 -1 2 3 1"],["Isosceles","0 0 2 0 1 3","0 0 2 0 1 3"],["Smallest grid step","0 0 0.01 0 0 0.01","0 0 0.01 0 0 0.01"],["Coordinate bounds","-1000 0 0 1000 1000 0","-1000 0 0 1000 1000 0"],["Almost collinear","0 0 1 1 2 2.01","0 0 1 1 2 2.01"],["Equal base heights","2 1 3 5 4 1","2 1 3 5 4 1"],["Mixed signs","1 -4 3 2 5 6","1 -4 3 2 5 6"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-7.5 -3 -12.25 -1 -5.5 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 1000 -1000 1000 1000 -1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0 0 0.01 0 0 0.02","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","2.5 4 0 -7.5 0 0","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","0 -3 -0.5 0 -8 0","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","6.75 0 0 0 -1.25 -7.5","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","0 1.25 7.5 -3 -0.5 -6.75","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","-3 -0.5 -6.75 8 0 -4","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","-8 -2.5 0 -1.25 -7.5 3","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","-1.25 0 -3 -0.5 6.75 -8","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","-0.5 6.75 8 0 -4 0","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","-2.5 -4 -1.25 7.5 -3 -0.5","neg"],["One value on each line",`0
0
3
0
0
4`,"0 0 3 0 0 4","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"0 0 3 0 0 4","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","0 0 3 0 0 4","odd"],["Text where a number should be","0 0 3 0 0 ?",0,"bad"],["Almost a number","0 0 3 3.5a 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzQyLjBbOiJ5cCIsXTU4NFs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkzeS50ICwzeC50ICwyeS50ICwyeC50ICwxeS50ICwxeC50KHRuaXJwblwpM3kgLDN4ICwyeSAsMnggLDF5ICwxeChlbGduYWlyVCA9IHRuXG5cblx0YW9sZiA6M3kgICAgblx0YW9sZiA6M3ggICAgblx0YW9sZiA6MnkgICAgblx0YW9sZiA6MnggICAgblx0YW9sZiA6MXkgICAgblx0YW9sZiA6MXggICAgblw6ZWxnbmFpclQgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKSJcZW5pbCBlbm8gbm8gZWlsIHNlY2l0cmV2IGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTF5IC0gMnkoICogKTF4IC0gM3goID09ICkxeSAtIDN5KCAqICkxeCAtIDJ4KCBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dMjcwMC4wWzoieXAiLF03Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkzeS50ICwzeC50ICwyeS50ICwyeC50ICwxeS50ICwxeC50KHRuaXJwblwpM3kgLDN4ICwyeSAsMnggLDF5ICwxeChlbGduYWlyVCA9IHRuXG5cblwzeSA9IDN5LmZsZXMgICAgICAgIG5cM3ggPSAzeC5mbGVzICAgICAgICBuXDJ5ID0gMnkuZmxlcyAgICAgICAgblwyeCA9IDJ4LmZsZXMgICAgICAgIG5cMXkgPSAxeS5mbGVzICAgICAgICBuXDF4ID0gMXguZmxlcyAgICAgICAgblw6KTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVsZ25haXJUIHNzYWxjblxuXG5cKSJcZW5pbCBlbm8gbm8gZWlsIHNlY2l0cmV2IGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTF5IC0gMnkoICogKTF4IC0gM3goID09ICkxeSAtIDN5KCAqICkxeCAtIDJ4KCBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},582:{x:"Read a triangle using the specified fields.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","0 0 3 0 0 4"],["Right isosceles","0 0 1 0 0 1","0 0 1 0 0 1"],["Isosceles","-2 0 2 0 0 3","-2 0 2 0 0 3"],["Reversed orientation","0 0 0 1 1 0","0 0 0 1 1 0"],["No vertex is at the origin","1 1 4 1 1 5","1 1 4 1 1 5"],["Vertical base","-1 -2 -1 2 3 1","-1 -2 -1 2 3 1"],["Isosceles","0 0 2 0 1 3","0 0 2 0 1 3"],["Smallest grid step","0 0 0.01 0 0 0.01","0 0 0.01 0 0 0.01"],["Coordinate bounds","-1000 0 0 1000 1000 0","-1000 0 0 1000 1000 0"],["Almost collinear","0 0 1 1 2 2.01","0 0 1 1 2 2.01"],["Equal base heights","2 1 3 5 4 1","2 1 3 5 4 1"],["Mixed signs","1 -4 3 2 5 6","1 -4 3 2 5 6"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-7.5 -3 -12.25 -1 -5.5 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 1000 -1000 1000 1000 -1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0 0 0.01 0 0 0.02","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","2.5 4 0 -7.5 0 0","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","0 -3 -0.5 0 -8 0","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","6.75 0 0 0 -1.25 -7.5","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","0 1.25 7.5 -3 -0.5 -6.75","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","-3 -0.5 -6.75 8 0 -4","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","-8 -2.5 0 -1.25 -7.5 3","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","-1.25 0 -3 -0.5 6.75 -8","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","-0.5 6.75 8 0 -4 0","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","-2.5 -4 -1.25 7.5 -3 -0.5","neg"],["One value on each line",`0
0
3
0
0
4`,"0 0 3 0 0 4","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"0 0 3 0 0 4","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","0 0 3 0 0 4","odd"],["Text where a number should be","0 0 3 0 0 ten",0,"bad"],["Almost a number","0 0 3 0.5. 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTcwMC4wWzoieXAiLF05Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkzeS50ICwzeC50ICwyeS50ICwyeC50ICwxeS50ICwxeC50KHRuaXJwblwpYXRhZChkYWVyLmVsZ25haXJUID0gdG5cblxuXCkzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4KHNsYyBucnV0ZXIgICAgICAgIG5cKSJcZW5pbCBlbm8gbm8gZWlsIHNlY2l0cmV2IGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgICAgICBuXDopMXkgLSAyeSggKiApMXggLSAzeCggPT0gKTF5IC0gM3koICogKTF4IC0gMngoIGZpICAgICAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgICAgICBuXDopKTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpICAgICAgICBuXCldNjpbc2Ryb3cgLHRhb2xmKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXggICAgICAgIG5cbWVodCBtb3JmIHRjZWpibyBlaHQgZWthbSBkbmEgdHVwbmkgZWh0IGZvIHNkcm93IGVodCBrY2VoYyAjICAgIDopc2Ryb3cgLHNsYyhkYWVyIGZlZCAgICBuXGRvaHRlbXNzYWxjQCAgICBuXG5cM3kgPSAzeS5mbGVzICAgICAgICBuXDN4ID0gM3guZmxlcyAgICAgICAgblwyeSA9IDJ5LmZsZXMgICAgICAgIG5cMnggPSAyeC5mbGVzICAgICAgICBuXDF5ID0gMXkuZmxlcyAgICAgICAgblwxeCA9IDF4LmZsZXMgICAgICAgIG5cOikzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplbGduYWlyVCBzc2FsY25cblxuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgc2RhZXIgdGFodCBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},583:{x:"Format a triangle using the specified fields.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print `((x1, y1), (x2, y2), (x3, y3))` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","((0, 0), (3, 0), (0, 4))"],["Right isosceles","0 0 1 0 0 1","((0, 0), (1, 0), (0, 1))"],["Isosceles","-2 0 2 0 0 3","((-2, 0), (2, 0), (0, 3))"],["Reversed orientation","0 0 0 1 1 0","((0, 0), (0, 1), (1, 0))"],["No vertex is at the origin","1 1 4 1 1 5","((1, 1), (4, 1), (1, 5))"],["Vertical base","-1 -2 -1 2 3 1","((-1, -2), (-1, 2), (3, 1))"],["Isosceles","0 0 2 0 1 3","((0, 0), (2, 0), (1, 3))"],["Smallest grid step","0 0 0.01 0 0 0.01","((0, 0), (0.01, 0), (0, 0.01))"],["Coordinate bounds","-1000 0 0 1000 1000 0","((-1000, 0), (0, 1000), (1000, 0))"],["Almost collinear","0 0 1 1 2 2.01","((0, 0), (1, 1), (2, 2.01))"],["Equal base heights","2 1 3 5 4 1","((2, 1), (3, 5), (4, 1))"],["Mixed signs","1 -4 3 2 5 6","((1, -4), (3, 2), (5, 6))"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","((-7.5, -3), (-12.25, -1), (-5.5, -2))","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","((1000, 1000), (-1000, 1000), (1000, -1000))","max"],["A very small triangle","0 0 0.01 0 0 0.02","((0, 0), (0.01, 0), (0, 0.02))","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","((2.5, 4), (0, -7.5), (0, 0))","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","((0, -3), (-0.5, 0), (-8, 0))","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","((6.75, 0), (0, 0), (-1.25, -7.5))","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","((0, 1.25), (7.5, -3), (-0.5, -6.75))","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","((-3, -0.5), (-6.75, 8), (0, -4))","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","((-8, -2.5), (0, -1.25), (-7.5, 3))","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","((-1.25, 0), (-3, -0.5), (6.75, -8))","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","((-0.5, 6.75), (8, 0), (-4, 0))","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","((-2.5, -4), (-1.25, 7.5), (-3, -0.5))","neg"],["One value on each line",`0
0
3
0
0
4`,"((0, 0), (3, 0), (0, 4))","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"((0, 0), (3, 0), (0, 4))","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","((0, 0), (3, 0), (0, 4))","odd"],["Text where a number should be","0 0 3 0 0 abc",0,"bad"],["Almost a number","0 0 3 1.2.3 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjcwMC4wWzoieXAiLF01M1s6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpM3kgLDN4ICwyeSAsMnggLDF5ICwxeChlbGduYWlyVCh0bmlycG5cblxuXCJcKSl9KTN5LmZsZXMod29oc3sgLH0pM3guZmxlcyh3b2hzeyggLCl9KTJ5LmZsZXMod29oc3sgLH0pMnguZmxlcyh3b2hzeyggLCl9KTF5LmZsZXMod29oc3sgLH0pMXguZmxlcyh3b2hzeygoIlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwzeSA9IDN5LmZsZXMgICAgICAgIG5cM3ggPSAzeC5mbGVzICAgICAgICBuXDJ5ID0gMnkuZmxlcyAgICAgICAgblwyeCA9IDJ4LmZsZXMgICAgICAgIG5cMXkgPSAxeS5mbGVzICAgICAgICBuXDF4ID0gMXguZmxlcyAgICAgICAgblw6KTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVsZ25haXJUIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCkiXGVuaWwgZW5vIG5vIGVpbCBzZWNpdHJldiBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikxeSAtIDJ5KCAqICkxeCAtIDN4KCA9PSApMXkgLSAzeSggKiApMXggLSAyeCggZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0YW9sZihwYW0gPSAzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX19ydHNfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},584:{x:"Do the points form a triangle with nonzero area?",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
`,t:[["Repeated","0 0 0 0 1 1","0"],["Collinear","0 0 1 1 2 2","0"],["Valid","0 0 0 1 2 3","1"],["Right angle","0 0 1 0 0 1","1"],["Reversed orientation","0 0 0 1 1 0","1"],["No vertex is at the origin","1 1 4 1 1 5","1"],["Vertical base","-1 -2 -1 2 3 1","1"],["Isosceles","0 0 2 0 1 3","1"],["Smallest grid step","0 0 0.01 0 0 0.01","1"],["Coordinate bounds","-1000 0 0 1000 1000 0","1"],["Almost collinear","0 0 1 1 2 2.01","1"],["Equal base heights","2 1 3 5 4 1","1"],["Mixed signs","1 -4 3 2 5 6","1"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","1","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["Decimals that a float cannot hold exactly","0.1 0.3 0.2 0.6 0.3 0.9","0","min"],["Three negative points on a line","-1 -1 -2 -3 -4 -7","0","neg"],["Signs: 0 + 0 − 0 −","0 4 0 -7.5 0 -0.5","0","zero"],["Signs: + − − 0 0 0","7.5 -3 -0.5 0 0 0","1","zero"],["Signs: − + + 0 − 0","-6.75 8 2.5 0 -1.25 0","1","zero"],["Signs: + 0 0 − − −","4 0 0 -3 -0.5 -6.75","1","zero"],["Signs: − − 0 + 0 −","-3 -0.5 0 8 0 -4","1","zero"],["Signs: 0 − − − − 0","0 -2.5 -4 -1.25 -7.5 0","1","zero"],["Signs: − 0 − − − +","-1.25 0 -3 -0.5 -6.75 8","1","zero"],["Signs: − − − 0 − −","-0.5 -6.75 -8 0 -4 -1.25","1","zero"],["One value on each line",`0
0
0
0
1
1`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   1   1
`,"0","layout"],["The same numbers, written in unusual ways",".0 +0. 0. +.0 1. +1.","0","odd"],["Text where a number should be","0 0 0 0 1 x",0,"bad"],["Almost a number","0 0 0 2,5 1 1",0,"bad"],["x is just below its limits","-1000.01 0 0 0 1 1",0,"out"],["y is just above its limits","0 0 0 0 1 1000.01",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 0 0 1",0,"miss"],["A number too large for a float","0 0 0 0 1 1e400",0,"over"],["nan, which stands for “not a number”","0 0 0 0 1 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDUxMC4wWzoieXAiLF03MzZbOiJzcGV0cyIsIi5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpMCBlc2xlIDAgPSEgc3NvcmMgZmkgMSh0bmlycG5cKTF5IC0gMnkoICogKTF4IC0gM3goIC0gKTF5IC0gM3koICogKTF4IC0gMngoID0gc3NvcmNuXC5lbmlsIGVubyBubyBlaWwgc3RuaW9wIGVodCBuZWh3IHlsdGNheGUgMCBzaSB0SSAubmdpcyBhIGh0aXcgLGVsZ25haXJ0IGVodCBmbyBhZXJhIGVodCBlY2l3VCAjblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICxub2l0Y2FyRihwYW0gPSAzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCIwIGViIHRvbiB0c3VtIHRjdWRvcnAgc3NvcmMgZWhUIjoidCJ7WzoidHNpbCJ7"},585:{x:"Find the perimeter of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","12"],["Right isosceles","0 0 1 0 0 1","3.414214"],["Isosceles","-2 0 2 0 0 3","11.211103"],["Reversed orientation","0 0 0 1 1 0","3.414214"],["No vertex is at the origin","1 1 4 1 1 5","12"],["Vertical base","-1 -2 -1 2 3 1","13.123106"],["Isosceles","0 0 2 0 1 3","8.324555"],["Smallest grid step","0 0 0.01 0 0 0.01","0.034142"],["Coordinate bounds","-1000 0 0 1000 1000 0","4828.427125"],["Almost collinear","0 0 1 1 2 2.01","5.671023"],["Equal base heights","2 1 3 5 4 1","10.246211"],["Mixed signs","1 -4 3 2 5 6","21.567021"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","14.213622","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","6828.427125","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.052361","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","23.985593","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","19.085385","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","25.319309","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","25.471378","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","27.668394","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","22.240218","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","25.434651","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","30.4576","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","23.292439","neg"],["One value on each line",`0
0
3
0
0
4`,"12","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"12","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","12","odd"],["Text where a number should be","0 0 3 0 0 two",0,"bad"],["Almost a number","0 0 3 4..5 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzIwMC4wWzoieXAiLF0yMls6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpYyArIGIgKyBhKHRuaXJwblwpMnkgLSAxeSAsMnggLSAxeCh0b3B5aC5odGFtID0gY25cKTN5IC0gMXkgLDN4IC0gMXgodG9weWguaHRhbSA9IGJuXEEgZXRpc29wcG8gZWRpcyBlaHQgIyAgICAgICApM3kgLSAyeSAsM3ggLSAyeCh0b3B5aC5odGFtID0gYW5cblwpIlxlbmlsIGVubyBubyBlaWwgc2VjaXRyZXYgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMXkgLSAyeSggKiApMXggLSAzeCggPT0gKTF5IC0gM3koICogKTF4IC0gMngoIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpM3kgLDN4ICwyeSAsMnggLDF5ICwxeCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJzZWRpcyBlZXJodCBlaHQgZGRBIjoidCJ7WzoidHNpbCJ7"},586:{x:"Find the area of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","6"],["Right isosceles","0 0 1 0 0 1","0.5"],["Isosceles","-2 0 2 0 0 3","6"],["Reversed orientation","0 0 0 1 1 0","0.5"],["No vertex is at the origin","1 1 4 1 1 5","6"],["Vertical base","-1 -2 -1 2 3 1","8"],["Isosceles","0 0 2 0 1 3","3"],["Smallest grid step","0 0 0.01 0 0 0.01","0.00005"],["Coordinate bounds","-1000 0 0 1000 1000 0","1000000"],["Almost collinear","0 0 1 1 2 2.01","0.005"],["Equal base heights","2 1 3 5 4 1","4"],["Mixed signs","1 -4 3 2 5 6","2"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","4.375","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","2000000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.0001","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","9.375","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","11.25","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","25.3125","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","31.0625","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","6.1875","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","21.6875","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","9","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","40.5","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","5.0625","neg"],["One value on each line",`0
0
3
0
0
4`,"6","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"6","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","6","odd"],["Text where a number should be","0 0 3 0 0 hello",0,"bad"],["Almost a number","0 0 3 --1.5 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIwMC4wWzoieXAiLF05MVs6InNwZXRzIiwiLnRvbiBzZW9kIGFsdW1yb2Ygcydub3JlSCBlcmVodyAsc2VsZ25haXJ0IG5paHQgcm9mIGV0YXJ1Y2NhIHN5YXRzIHRpIG9zICx0b29yIGVyYXVxcyBvbiBzZGVlbiB0SSAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClhZXJhKHRuaXJwblwyIC8gKSkxeSAtIDJ5KCAqICkxeCAtIDN4KCAtICkxeSAtIDN5KCAqICkxeCAtIDJ4KChzYmEgPSBhZXJhblxuXCkiXGVuaWwgZW5vIG5vIGVpbCBzZWNpdHJldiBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikxeSAtIDJ5KCAqICkxeCAtIDN4KCA9PSApMXkgLSAzeSggKiApMXggLSAyeCggZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV02OlthdGFkICx0YW9sZihwYW0gPSAzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGN1ZG9ycCBzc29yYyBlaHQgZm8gZmxhSCI6InQie1s6InRzaWwiew=="},587:{x:"Find the centroid of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the two centroid coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","1 1.333333"],["Right isosceles","0 0 1 0 0 1","0.333333 0.333333"],["Isosceles","-2 0 2 0 0 3","0 1"],["Reversed orientation","0 0 0 1 1 0","0.333333 0.333333"],["No vertex is at the origin","1 1 4 1 1 5","2 2.333333"],["Vertical base","-1 -2 -1 2 3 1","0.333333 0.333333"],["Isosceles","0 0 2 0 1 3","1 1"],["Smallest grid step","0 0 0.01 0 0 0.01","0.003333 0.003333"],["Coordinate bounds","-1000 0 0 1000 1000 0","0 333.333333"],["Almost collinear","0 0 1 1 2 2.01","1 1.003333"],["Equal base heights","2 1 3 5 4 1","3 2.333333"],["Mixed signs","1 -4 3 2 5 6","3 1.333333"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-8.416667 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","333.333333 333.333333","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.003333 0.006667","min"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","0.833333 -1.166667","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","-2.833333 -1","zero"],["Signs: + 0 0 0 − −","6.75 0 0 0 -1.25 -7.5","1.833333 -2.5","zero"],["Signs: 0 + + − − −","0 1.25 7.5 -3 -0.5 -6.75","2.333333 -2.833333","zero"],["Signs: − − − + 0 −","-3 -0.5 -6.75 8 0 -4","-3.25 1.166667","zero"],["Signs: − − 0 − − +","-8 -2.5 0 -1.25 -7.5 3","-5.166667 -0.25","zero"],["Signs: − 0 − − + −","-1.25 0 -3 -0.5 6.75 -8","0.833333 -2.833333","zero"],["Signs: − + + 0 − 0","-0.5 6.75 8 0 -4 0","1.166667 2.25","zero"],["Signs: − − − + − −","-2.5 -4 -1.25 7.5 -3 -0.5","-2.25 1","neg"],["One value on each line",`0
0
3
0
0
4`,"1 1.333333","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"1 1.333333","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","1 1.333333","odd"],["Text where a number should be","0 0 3 0 0 ?",0,"bad"],["Almost a number","0 0 3 3.5a 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODIwMC4wWzoieXAiLF04MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpMyAvICkzeSArIDJ5ICsgMXkoICwzIC8gKTN4ICsgMnggKyAxeCgodG5pcnBuXG5cKSJcZW5pbCBlbm8gbm8gZWlsIHNlY2l0cmV2IGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTF5IC0gMnkoICogKTF4IC0gM3goID09ICkxeSAtIDN5KCAqICkxeCAtIDJ4KCBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZXRhbmlkcm9vYyBlaHQgZWdhcmV2QSI6InQie1s6InRzaWwiew=="},588:{x:"Find the vertex with the greatest x-coordinate of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print both coordinates. Use the first vertex in a tie.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Tied x","0 0 3 0 3 4","3 0"],["Second vertex","0 0 1 0 0 1","1 0"],["Tied base height","-2 0 2 0 0 3","2 0"],["Reversed orientation","0 0 0 1 1 0","1 0"],["No vertex is at the origin","1 1 4 1 1 5","4 1"],["Vertical base","-1 -2 -1 2 3 1","3 1"],["Isosceles","0 0 2 0 1 3","2 0"],["Smallest grid step","0 0 0.01 0 0 0.01","0.01 0"],["Coordinate bounds","-1000 0 0 1000 1000 0","1000 0"],["Almost collinear","0 0 1 1 2 2.01","2 2.01"],["Equal base heights","2 1 3 5 4 1","4 1"],["Mixed signs","1 -4 3 2 5 6","5 6"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-5.5 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.01 0","min"],["Two vertices share the greatest x-coordinate","0 0 3 1 3 -4","3 1","other"],["Signs: + + 0 − 0 0","2.5 4 0 -7.5 0 0","2.5 4","zero"],["Signs: 0 − − 0 − 0","0 -3 -0.5 0 -8 0","0 -3","zero"],["Signs: + 0 0 − − +","6.75 0 0 -4 -1.25 7.5","6.75 0","zero"],["Signs: + − 0 0 0 −","4 -1.25 0 0 0 -6.75","4 -1.25","zero"],["Signs: 0 + + − − 0","0 0.5 6.75 -8 -2.5 0","6.75 -8","zero"],["Signs: − 0 − + 0 −","-8 0 -4 1.25 0 -3","0 -3","zero"],["Signs: − + − − + −","-1.25 7.5 -3 -0.5 6.75 -8","6.75 -8","neg"],["Signs: − − − + − −","-0.5 -6.75 -8 2.5 -4 -1.25","-0.5 -6.75","neg"],["Signs: − + − 0 − −","-2.5 4 -1.25 0 -3 -0.5","-1.25 0","zero"],["One value on each line",`0
0
3
0
3
4`,"3 0","layout"],["Extra spaces and blank lines",`
0   0   3   0   3   4
`,"3 0","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 3. +4.","3 0","odd"],["Text where a number should be","0 0 3 0 3 ten",0,"bad"],["Almost a number","0 0 3 0.5. 3 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 3 4",0,"out"],["y is just above its limits","0 0 3 0 3 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 3",0,"miss"],["A number too large for a float","0 0 3 0 3 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 3 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTIwMC4wWzoieXAiLF03Mls6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblxzZXVsYXYgbGF1cWUgZm8gdHNyaWYgZWh0IHNwZWVrIHhhbSAjICAgKSldMFtwIDpwIGFkYm1hbD15ZWsgLHNyZW5yb2MoeGFtKih0bmlycG5cXSkzeSAsM3goICwpMnkgLDJ4KCAsKTF5ICwxeChbID0gc3JlbnJvY25cblwpIlxlbmlsIGVubyBubyBlaWwgc2VjaXRyZXYgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMXkgLSAyeSggKiApMXggLSAzeCggPT0gKTF5IC0gM3koICogKTF4IC0gMngoIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpM3kgLDN4ICwyeSAsMnggLDF5ICwxeCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNldGFuaWRyb29jLXggZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},589:{x:"Find the vertex with the least y-coordinate of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print both coordinates. Use the first vertex in a tie.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","0 0"],["Right isosceles","0 0 1 0 0 1","0 0"],["Isosceles","-2 0 2 0 0 3","-2 0"],["Reversed orientation","0 0 0 1 1 0","0 0"],["No vertex is at the origin","1 1 4 1 1 5","1 1"],["Vertical base","-1 -2 -1 2 3 1","-1 -2"],["Isosceles","0 0 2 0 1 3","0 0"],["Smallest grid step","0 0 0.01 0 0 0.01","0 0"],["Coordinate bounds","-1000 0 0 1000 1000 0","-1000 0"],["Almost collinear","0 0 1 1 2 2.01","0 0"],["Equal base heights","2 1 3 5 4 1","2 1"],["Mixed signs","1 -4 3 2 5 6","1 -4"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-7.5 -3","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 -1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0 0","min"],["Two vertices share the least y-coordinate","0 5 3 -1 -3 -1","3 -1","other"],["Signs: + − 0 − 0 0","2.5 -4 0 -7.5 0 0","0 -7.5","zero"],["Signs: + 0 0 0 − −","7.5 0 0 0 -8 -2.5","-8 -2.5","zero"],["Signs: − + − 0 0 0","-6.75 8 -2.5 0 0 0","-2.5 0","zero"],["Signs: 0 0 − − − +","0 0 -7.5 -3 -0.5 6.75","-7.5 -3","zero"],["Signs: 0 − + 0 − 0","0 -0.5 6.75 0 -2.5 0","0 -0.5","zero"],["Signs: − + 0 − + +","-8 2.5 0 -1.25 7.5 3","0 -1.25","zero"],["Signs: − − − + 0 −","-1.25 -7.5 -3 0.5 0 -8","0 -8","zero"],["Signs: − − − + − −","-0.5 -6.75 -8 2.5 -4 -1.25","-0.5 -6.75","neg"],["One value on each line",`0
0
3
0
0
4`,"0 0","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"0 0","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","0 0","odd"],["Text where a number should be","0 0 3 0 0 abc",0,"bad"],["Almost a number","0 0 3 1.2.3 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODIwMC4wWzoieXAiLF03Mls6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblxzZXVsYXYgbGF1cWUgZm8gdHNyaWYgZWh0IHNwZWVrIG5pbSAjICAgKSldMVtwIDpwIGFkYm1hbD15ZWsgLHNyZW5yb2MobmltKih0bmlycG5cXSkzeSAsM3goICwpMnkgLDJ4KCAsKTF5ICwxeChbID0gc3JlbnJvY25cblwpIlxlbmlsIGVubyBubyBlaWwgc2VjaXRyZXYgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMXkgLSAyeSggKiApMXggLSAzeCggPT0gKTF5IC0gM3koICogKTF4IC0gMngoIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpM3kgLDN4ICwyeSAsMnggLDF5ICwxeCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNldGFuaWRyb29jLXkgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},590:{x:"Find the sum of the distances from P to the vertices.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3, px, py = map(float, data[:8])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3, px, py)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,real:1e-6,t:[["Interior",`0 0 3 0 0 4
1 1`,"6.812559"],["Vertex",`0 0 3 0 0 4
0 0`,"7"],["Exterior",`0 0 3 0 0 4
3 4`,"12"],["Vertex B",`0 0 3 0 0 4
3 0`,"8"],["Vertex C",`0 0 3 0 0 4
0 4`,"9"],["Horizontal edge",`0 0 3 0 0 4
1 0`,"7.123106"],["Vertical edge",`0 0 3 0 0 4
0 1`,"7.162278"],["Sloping edge",`0 0 3 0 0 4
1.5 2`,"7.5"],["Extended edge",`0 0 3 0 0 4
-1 0`,"9.123106"],["Near vertex",`0 0 3 0 0 4
0.01 0.01`,"6.994171"],["Just outside",`0 0 3 0 0 4
1.5 2.01`,"7.508022"],["Every coordinate is negative",`-7.5 -3 -12.25 -1 -5.5 -2
-1 -1`,"22.660507","neg"],["Coordinates at the limits",`1000 1000 -1000 1000 1000 -1000
-1000 -1000`,"6828.427125","max"],["A very small triangle",`0 0 0.01 0 0 0.02
0.01 0.01`,"0.038284","min"],["Signs: − − 0 + + 0 0 0",`-2.5 -4 0 7.5 3 0
0 0`,"15.216991","zero"],["Signs: + + 0 − − 0 + +",`7.5 3 0 -6.75 -8 0
4 1.25`,"24.922319","zero"],["Signs: − 0 0 0 0 − + −",`-6.75 0 0 0 0 -7.5
3 -0.5`,"20.419966","zero"],["Signs: 0 − − + + + + +",`0 -1.25 -7.5 3 0.5 6.75
8 2.5`,"32.963831","zero"],["Signs: 0 + + − − − 0 0",`0 0.5 6.75 -8 -2.5 -4
0 0`,"15.684201","zero"],["Signs: + − − 0 0 0 0 −",`8 -2.5 -4 0 0 0
0 -6.75`,"23.655013","zero"],["Signs: − 0 + − + 0 − +",`-1.25 0 3 -0.5 6.75 0
-2.5 4`,"21.374921","zero"],["Signs: + 0 + + − + − −",`0.5 0 8 2.5 -4 1.25
-7.5 -3`,"30.496567","zero"],["Signs: − + 0 − 0 + − −",`-2.5 4 0 -7.5 0 0.5
-6.75 -8`,"30.353017","zero"],["Signs: 0 + 0 0 − 0 − −",`0 3 0 0 -8 0
-4 -1.25`,"14.217836","zero"],["Signs: + 0 − 0 + − − 0",`6.75 0 -2.5 0 1.25 -7.5
-3 0`,"18.87047","zero"],["Signs: − − + + 0 − − +",`-4 -1.25 7.5 3 0 -6.75
-8 2.5`,"33.220565","zero"],["Everything on one line","0 0 3 0 0 4 1 1","6.812559","layout"],["One value on each line",`0
0
3
0
0
4
1
1`,"6.812559","layout"],["The same numbers, written in unusual ways",`.0 +0. 3. +.0 0. +4.
1.0 1`,"6.812559","odd"],["Text where a number should be",`0 0 3 0 0 4
1 x`,0,"bad"],["Almost a number",`0 0 3 0 2,5 4
1 1`,0,"bad"],["x is just below its limits",`-1000.01 0 3 0 0 4
1 1`,0,"out"],["y is just above its limits",`0 0 3 0 0 4
1 1000.01`,0,"out"],["The three vertices lie on one line",`0 0 1 1 3 3
1 1`,0,"out"],["Two vertices are the same point",`2 1 2 1 5 7
1 1`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 3 0 0 4
1`,0,"miss"],["A number too large for a float",`0 0 3 0 0 4
1 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 3 0 0 4
1 nan`,0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzMwMC4wWzoieXAiLF0wM1s6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKXNyZW5yb2MgbmkgeSAseCByb2YgKXkgLSB5cCAseCAtIHhwKHRvcHloLmh0YW0obXVzKHRuaXJwblxdKTN5ICwzeCggLCkyeSAsMngoICwpMXkgLDF4KFsgPSBzcmVucm9jblxuXCkiXGVuaWwgZW5vIG5vIGVpbCBzZWNpdHJldiBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikxeSAtIDJ5KCAqICkxeCAtIDN4KCA9PSApMXkgLSAzeSggKiApMXggLSAyeCggZmluXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSl5cCAseHAgLDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoIG5pIHYgcm9mIDAwMDEgPTwgdiA9PCAwMDAxLShsbGEgdG9uIGZpblwpXTg6W2F0YWQgLHRhb2xmKHBhbSA9IHlwICx4cCAsM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJzZWNuYXRzaWQgZWVyaHQgZGRBIjoidCJ7WzoidHNpbCJ7"},591:{x:"Is P inside the triangle or on its boundary?",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3, px, py = map(float, data[:8])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3, px, py)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,t:[["A strictly interior point qualifies",`0 0 3 0 0 4
1 1`,"1"],["A vertex lies on the included boundary",`0 0 3 0 0 4
0 0`,"1"],["The point is outside the triangle",`0 0 3 0 0 4
3 4`,"0"],["Vertex B",`0 0 3 0 0 4
3 0`,"1"],["Vertex C",`0 0 3 0 0 4
0 4`,"1"],["Horizontal edge",`0 0 3 0 0 4
1 0`,"1"],["Vertical edge",`0 0 3 0 0 4
0 1`,"1"],["Sloping edge",`0 0 3 0 0 4
1.5 2`,"1"],["Extended edge",`0 0 3 0 0 4
-1 0`,"0"],["Near vertex",`0 0 3 0 0 4
0.01 0.01`,"1"],["Just outside",`0 0 3 0 0 4
1.5 2.01`,"0"],["Every coordinate is negative",`-7.5 -3 -12.25 -1 -5.5 -2
-8 -2`,"1","neg"],["Coordinates at the limits",`1000 1000 -1000 1000 1000 -1000
1000 -999`,"1","max"],["A very small triangle",`0 0 0.01 0 0 0.02
0.01 0.01`,"0","min"],["Decimals that a float cannot hold exactly, on a side",`0 0 0.3 0.9 1 0
0.1 0.3`,"1","min"],["Signs: + + 0 − − 0 0 0",`2.5 4 0 -7.5 -3 0
0 0`,"1","zero"],["Signs: − − 0 + + + 0 0",`-7.5 -3 0 6.75 8 2.5
0 0`,"1","zero"],["Signs: − + − 0 0 0 − +",`-6.75 8 -2.5 0 0 0
-3 0.5`,"0","zero"],["Signs: 0 − 0 0 − − + +",`0 -1.25 0 0 -0.5 -6.75
8 2.5`,"0","zero"],["Signs: + 0 0 − 0 + − −",`3 0 0 -8 0 4
-1.25 -7.5`,"0","zero"],["Signs: + − + 0 0 − 0 −",`8 -2.5 4 0 0 -3
0 -6.75`,"0","zero"],["Signs: − 0 + − − − + 0",`-1.25 0 3 -0.5 -6.75 -8
2.5 0`,"0","zero"],["Signs: 0 + − − − + 0 −",`0 6.75 -8 -2.5 -4 1.25
0 -3`,"0","zero"],["Signs: + − − − + 0 − +",`2.5 -4 -1.25 -7.5 3 0
-6.75 8`,"0","zero"],["Signs: − 0 − + − − − 0",`-7.5 0 -0.5 6.75 -8 -2.5
-4 0`,"0","zero"],["Signs: − + + 0 + 0 − −",`-6.75 8 2.5 0 1.25 0
-3 -0.5`,"0","zero"],["Signs: − − − + 0 − − −",`-4 -1.25 -7.5 3 0 -6.75
-8 -2.5`,"0","zero"],["Everything on one line","0 0 3 0 0 4 1 1","1","layout"],["One value on each line",`0
0
3
0
0
4
1
1`,"1","layout"],["The same numbers, written in unusual ways",`.0 +0. 3. +.0 0. +4.
1.0 1`,"1","odd"],["Text where a number should be",`0 0 3 0 0 4
1 two`,0,"bad"],["Almost a number",`0 0 3 0 4..5 4
1 1`,0,"bad"],["x is just below its limits",`-1000.01 0 3 0 0 4
1 1`,0,"out"],["y is just above its limits",`0 0 3 0 0 4
1 1000.01`,0,"out"],["The three vertices lie on one line",`0 0 1 1 3 3
1 1`,0,"out"],["Two vertices are the same point",`2 1 2 1 5 7
1 1`,0,"out"],["No input at all","",0,"miss"],["The last number is missing",`0 0 3 0 0 4
1`,0,"miss"],["A number too large for a float",`0 0 3 0 0 4
1 1e400`,0,"over"],["nan, which stands for “not a number”",`0 0 3 0 0 4
1 nan`,0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNzkyMC4wWzoieXAiLF0xNDExWzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTAgZXNsZSAwID08IClzbnJ1dCh4YW0gcm8gMCA9PiApc25ydXQobmltIGZpIDEodG5pcnBuXC5lbm8gaHRpdyBlbmlsIG5pIHJvIGVkaXMgYSBubyBzaSB0aSB0YWh0IHNuYWVtIDAgQSAuZWVyaHQgbGxhIGZvIGVkaXMgZW1hcyBlaHQgbm8gc2kgUCAsZWRpc25JICNuXF0pMXkgLDF4ICwzeSAsM3goZWRpcyAsKTN5ICwzeCAsMnkgLDJ4KGVkaXMgLCkyeSAsMnggLDF5ICwxeChlZGlzWyA9IHNucnV0blxuXG5cKXhhIC0geHAoICogKXlhIC0geWIoIC0gKXlhIC0geXAoICogKXhhIC0geGIoIG5ydXRlciAgICBuXGVuaWwgZWh0IG5vIHNpIHRpIGZpIDAgLEIgb3QgQSBtb3JmIHlhdyBlaHQgZm8gdGZlbCBlaHQgbm8gc2kgUCBmaSBldml0aXNvcCAjICAgIDopeWIgLHhiICx5YSAseGEoZWRpcyBmZWRuXG5cblwpIlxlbmlsIGVubyBubyBlaWwgc2VjaXRyZXYgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMXkgLSAyeSggKiApMXggLSAzeCggPT0gKTF5IC0gM3koICogKTF4IC0gMngoIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpeXAgLHhwICwzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4KCBuaSB2IHJvZiAwMDAxID08IHYgPTwgMDAwMS0obGxhIHRvbiBmaW5cKV04OlthdGFkICxub2l0Y2FyRihwYW0gPSB5cCAseHAgLDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInRuaW9wIGVodCBtb3JmIHNlZGlzIGVodCB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},592:{x:"Classify the triangle by its vertices.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print `EQUILATERAL`, `RIGHT_ISOSCELES`, `RIGHT`, `ISOSCELES` or `SCALENE`. Use the first applicable label.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
if not all(-1000 <= v <= 1000 for v in (x1, y1, x2, y2, x3, y3)):
    raise ValueError("a number is out of range")
if (x2 - x1) * (y3 - y1) == (x3 - x1) * (y2 - y1):
    raise ValueError("the vertices lie on one line")
`,t:[["A right angle with unequal legs","0 0 3 0 0 4","RIGHT"],["Two classifications apply to the same triangle","0 0 1 0 0 1","RIGHT_ISOSCELES"],["Two equal sides without a right angle","-2 0 2 0 0 3","ISOSCELES"],["Reversed orientation","0 0 0 1 1 0","RIGHT_ISOSCELES"],["No vertex is at the origin","1 1 4 1 1 5","RIGHT"],["Vertical base","-1 -2 -1 2 3 1","SCALENE"],["Isosceles","0 0 2 0 1 3","ISOSCELES"],["Smallest grid step","0 0 0.01 0 0 0.01","RIGHT_ISOSCELES"],["Coordinate bounds","-1000 0 0 1000 1000 0","RIGHT_ISOSCELES"],["Almost collinear","0 0 1 1 2 2.01","SCALENE"],["Equal base heights","2 1 3 5 4 1","ISOSCELES"],["Mixed signs","1 -4 3 2 5 6","SCALENE"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","SCALENE","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","RIGHT_ISOSCELES","max"],["A very small triangle","0 0 0.01 0 0 0.02","RIGHT","min"],["Decimals that a float cannot hold exactly","0.1 0.1 0.4 0.2 0 0.4","RIGHT_ISOSCELES","min"],["Isosceles, with the equal sides longer than the third","0 0 1 5 2 0","ISOSCELES","other"],["Isosceles, with the equal sides shorter than the third","0 0 3 1 6 0","ISOSCELES","other"],["Signs: + + 0 0 − 0","2.5 4 0 0 -3 0","SCALENE","zero"],["Signs: 0 − − − 0 0","0 -3 -0.5 -6.75 0 0","SCALENE","zero"],["Signs: 0 0 + − − −","0 0 2.5 -4 -1.25 -7.5","SCALENE","zero"],["Signs: − − 0 0 0 −","-4 -1.25 0 0 0 -6.75","SCALENE","zero"],["Signs: − + 0 − − +","-3 0.5 0 -8 -2.5 4","SCALENE","zero"],["Signs: + 0 − − + −","8 0 -4 -1.25 7.5 -3","SCALENE","zero"],["Signs: 0 + − 0 − −","0 7.5 -3 0 -6.75 -8","SCALENE","zero"],["Signs: − − − + − −","-0.5 -6.75 -8 2.5 -4 -1.25","SCALENE","neg"],["One value on each line",`0
0
3
0
0
4`,"RIGHT","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"RIGHT","layout"],["The same numbers, written in unusual ways",".0 +0. 3. +.0 0. +4.","RIGHT","odd"],["Text where a number should be","0 0 3 0 0 hello",0,"bad"],["Almost a number","0 0 3 --1.5 0 4",0,"bad"],["x is just below its limits","-1000.01 0 3 0 0 4",0,"out"],["y is just above its limits","0 0 3 0 0 1000.01",0,"out"],["The three vertices lie on one line","0 0 1 1 3 3",0,"out"],["Two vertices are the same point","2 1 2 1 5 7",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0 0 3 0 0",0,"miss"],["A number too large for a float","0 0 3 0 0 1e400",0,"over"],["nan, which stands for “not a number”","0 0 3 0 0 nan",0,"over"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTY0MjAuMFs6InlwIixdMzk4Wzoic3BldHMiLCIuc2xhdXFlIGxhbWljZWQgb24gaGNpaHcgLDOaiOIgc2RlZW4gZWxnbmFpcnQgYSBoY3VzIGZvIHRoZ2llaCBlaHQgOnB1IHNlbW9jIHJldmVuIExBUkVUQUxJVVFFICxzZXRhbmlkcm9vYyB0Y2F4ZSBodGlXIC5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpIlxFTkVMQUNTIlwodG5pcnAgICAgblw6ZXNsZW5cKSJcU0VMRUNTT1NJIlwodG5pcnAgICAgblw6YyA9PSBiIHJvIGIgPT0gYSBmaWxlblwpIlxUSEdJUiJcKHRuaXJwICAgIG5cOnRoZ2lyIGZpbGVuXCkiXFNFTEVDU09TSV9USEdJUiJcKHRuaXJwICAgIG5cOmIgPT0gYSBkbmEgdGhnaXIgZmlsZW5cKSJcTEFSRVRBTElVUUUiXCh0bmlycCAgICBuXGxhdXFlIGVyYSB0c2Vnbm9sIGVodCBkbmEgdHNldHJvaHMgZWh0ICMgICAgICAgICAgICAgICAgICAgOmMgPT0gYSBmaW5cbWVyb2VodCAnc2Fyb2dhaHR5UCAjICAgICAgICAgICBjID09IGIgKyBhID0gdGhnaXJuXCldMiAqKiApMXkgLSAzeSggKyAyICoqICkxeCAtIDN4KCAgICAgICAgICAgICAgICAgIG5cLDIgKiogKTN5IC0gMnkoICsgMiAqKiApM3ggLSAyeCggICAgICAgICAgICAgICAgICBuXHRzYWwgdHNlZ25vbCBlaHQgLHNlZGlzIGVodCBmbyBzZXJhdXFzIGVodCAjICAgICAsMiAqKiApMnkgLSAxeSggKyAyICoqICkyeCAtIDF4KFsoZGV0cm9zID0gYyAsYiAsYW5cblwpIlxlbmlsIGVubyBubyBlaWwgc2VjaXRyZXYgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopMXkgLSAyeSggKiApMXggLSAzeCggPT0gKTF5IC0gM3koICogKTF4IC0gMngoIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpM3kgLDN4ICwyeSAsMnggLDF5ICwxeCggbmkgdiByb2YgMDAwMSA9PCB2ID08IDAwMDEtKGxsYSB0b24gZmluXCldNjpbYXRhZCAsbm9pdGNhckYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2VkaXMgZWh0IGZvIHNlcmF1cXMgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="}};
