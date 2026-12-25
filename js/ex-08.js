EX_BODY[8]={475:{x:"Define a record for a fraction and read its fields.",in:"Integers p, q representing p/q.",out:"Print all fields in input order.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["The fraction has a zero numerator","0 5","0 5"],["Reducible","-6 8","-6 8"],["Negative divisor","3 -4","3 -4"],["Both fields equal one","1 1","1 1"],["Negative integer","-1 1","-1 1"],["Zero with a negative denominator","0 -1","0 -1"],["Small positive","1 1000000","1 1000000"],["Top numerator bound","1000000 1","1000000 1"],["Both fields are negative","-2 -4","-2 -4"],["Reducible with negative denominator","12 -18","12 -18"],["Proper fraction","2 3","2 3"],["Equal parts","8 8","8 8"],["Zero reducible","0 10","0 10"],["Negative values","-7 -3","-7 -3","neg"],["Largest allowed values","1000000 1000000","1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000 -1000000","min"],["Largest and smallest values in turn","1000000 -1000000","1000000 -1000000","max"],["Smallest and largest values in turn","-1000000 1000000","-1000000 1000000","neg"],["One value on each line",`0
5`,"0 5","layout"],["Extra spaces and blank lines",`
0   5
`,"0 5","layout"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 12x",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDYxLjBbOiJ5cCIsXTQzMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLmYgLHAuZih0bmlycG5cKXEgLHAobm9pdGNhckYgPSBmblxuXG5cdG5pIDpxICAgIG5cdG5pIDpwICAgIG5cOm5vaXRjYXJGIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dNTQwMC4wWzoieXAiLF05Wzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXEuZiAscC5mKHRuaXJwblwpcSAscChub2l0Y2FyRiA9IGZuXG5cblxxID0gcS5mbGVzICAgICAgICBuXHAgPSBwLmZsZXMgICAgICAgIG5cOilxICxwICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpub2l0Y2FyRiBzc2FsY25cblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},476:{x:"Define a record for a mixed number and read its fields.",in:"Integers w, p, q representing w + p/q.",out:"Print all fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 3.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTgxLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLnJlYm11biAscC5yZWJtdW4gLHcucmVibXVuKHRuaXJwblwpcSAscCAsdyhyZWJtdU5kZXhpTSA9IHJlYm11bm5cblxuXHRuaSA6cSAgICBuXHRuaSA6cCAgICBuXHRuaSA6dyAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSBxICxwICx3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTc0MDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcS5yZWJtdW4gLHAucmVibXVuICx3LnJlYm11bih0bmlycG5cKXEgLHAgLHcocmVibXVOZGV4aU0gPSByZWJtdW5uXG5cblxxID0gcS5mbGVzICAgICAgICBuXHAgPSBwLmZsZXMgICAgICAgIG5cdyA9IHcuZmxlcyAgICAgICAgblw6KXEgLHAgLHcgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnJlYm11TmRleGlNIHNzYWxjblxuXG5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},477:{x:"Define a record for a point in the plane and read its fields.",in:"Decimal coordinates x, y.",out:"Print all fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 -3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 two",0,"bad"],["Almost a number","0 4..5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzcxLjBbOiJ5cCIsXTQzMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnkgICAgblx0YW9sZiA6eCAgICBuXDp0bmlvUCBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dNjQwMC4wWzoieXAiLF05Wzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkudG5pb3AgLHgudG5pb3AodG5pcnBuXCl5ICx4KHRuaW9QID0gdG5pb3BuXG5cblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOil5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDp0bmlvUCBzc2FsY25cblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},478:{x:"Define a record for a point in space and read its fields.",in:"Decimal coordinates x, y, z.",out:"Print all fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 2"],["Positive coordinates","1 1 1","1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDkxLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6LnRuaW9wICx5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeiAseSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnogICAgblx0YW9sZiA6eSAgICBuXHRhb2xmIDp4ICAgIG5cOnRuaW9QIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV05NDAwLjBbOiJ5cCIsXTAxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXoudG5pb3AgLHkudG5pb3AgLHgudG5pb3AodG5pcnBuXCl6ICx5ICx4KHRuaW9QID0gdG5pb3BuXG5cblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSB6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},479:{x:"Define a record for a monomial and read its fields.",in:"Integers a, n for axⁿ.",out:"Print all fields in input order.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n = map(int, data[:2])
`,t:[["Zero","0 0","0 0"],["Linear","-1 1","-1 1"],["Higher degree","3 5","3 5"],["Unit constant","1 0","1 0"],["Negative constant","-1 0","-1 0"],["Zero factor","0 9","0 9"],["Linear","1 1","1 1"],["Square","-2 2","-2 2"],["Cube","3 3","3 3"],["Both bounds","-100 30","-100 30","neg"],["Maximum coefficient","100 1","100 1"],["Largest degree","1 30","1 30"],["Negative values","-7 3","-7 3","neg"],["Largest allowed values","100 30","100 30","max"],["Smallest allowed values","-100 0","-100 0","min"],["Largest and smallest values in turn","100 0","100 0","max"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTcxLjBbOiJ5cCIsXTQzMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCluLm1yZXQgLGEubXJldCh0bmlycG5cKW4gLGEobGFpbW9ub00gPSBtcmV0blxuXG5cdG5pIDpuICAgIG5cdG5pIDphICAgIG5cOmxhaW1vbm9NIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IG4gLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dNDQwMC4wWzoieXAiLF05Wzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKW4ubXJldCAsYS5tcmV0KHRuaXJwblwpbiAsYShsYWltb25vTSA9IG1yZXRuXG5cblxuID0gbi5mbGVzICAgICAgICBuXGEgPSBhLmZsZXMgICAgICAgIG5cOiluICxhICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpsYWltb25vTSBzc2FsY25cblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IG4gLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},480:{x:"Store a polynomial and report its degree and coefficients.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀.",out:"Print the same fields in descending degree order.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Zero polynomial","0 0","0 0"],["Linear","1 1 -2","1 1 -2"],["Missing power","3 -1 0 2 3","3 -1 0 2 3"],["Constant","0 1","0 1"],["Linear through zero","1 1 0","1 1 0"],["Negative slope","1 -2 1","1 -2 1"],["Two simple roots","2 1 0 -1","2 1 0 -1"],["Repeated root","2 1 -2 1","2 1 -2 1"],["Missing terms","3 2 0 0 -4","3 2 0 0 -4"],["Four simple roots","4 1 0 -5 0 4","4 1 0 -5 0 4"],["Negative quadratic","2 -1 0 -1","2 -1 0 -1"],["Triple zero","3 1 0 0 0","3 1 0 0 0"],["Every coefficient is negative","3 -2 -5 -1 -7","3 -2 -5 -1 -7","neg"],["Highest degree, largest coefficients","20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100","20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100","max"],["Highest degree, smallest coefficients","20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100","20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100","min"],["Largest and smallest coefficients in turn","20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100","20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100","max"],["A constant","0 -100","0 -100","one"],["Only the highest power","20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["One value on each line",`3
-1
0
2
3`,"3 -1 0 2 3","layout"],["Extra spaces and blank lines",`
3   -1   0   2   3
`,"3 -1 0 2 3","layout"],["Text where a number should be","3 -1 0 2 five",0,"bad"],["Almost a number","3 -1 2.0 2 3",0,"bad"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTg3MDAuMFs6InlwIixdMTNbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCB0c2lsIGVoVCAuc3RuZWljaWZmZW9jIDEgKyBuIGVodCBmbyBoY2FlIHJvZiBwZXRzIGVubyBla2F0IGduaXRuaXJwIGRuYSBnbmlkYWVSIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClzdG5laWNpZmZlb2MueWxvcCogLGVlcmdlZC55bG9wKHRuaXJwblwpcCAsbihsYWltb255bG9QID0geWxvcG5cblxuXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgIyAgIHN0bmVpY2lmZmVvYyA9IHN0bmVpY2lmZmVvYy5mbGVzICAgICAgICBuXGVlcmdlZCA9IGVlcmdlZC5mbGVzICAgICAgICBuXDopc3RuZWljaWZmZW9jICxlZXJnZWQgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmxhaW1vbnlsb1Agc3NhbGNuXG5cblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},481:{x:"Define a record for a date and read its fields.",in:"A date in day, month, year order.",out:"Print all fields in input order.",lim:"Valid Gregorian dates, years 1 through 9999.",rd:`import sys

data = sys.stdin.read().split()
d, m, y = map(int, data[:3])
`,t:[["The earliest valid date","1 1 1","1 1 1"],["February 29 is a valid date in this year","29 2 2000","29 2 2000"],["Last representable date","31 12 9999","31 12 9999"],["Second date","2 1 1","2 1 1"],["A century year that is not divisible by 400","28 2 1900","28 2 1900"],["March after 28 days","1 3 1900","1 3 1900"],["March after 29 days","1 3 2000","1 3 2000"],["End of April","30 4 2024","30 4 2024"],["Start of May","1 5 2024","1 5 2024"],["Year end","31 12 2023","31 12 2023"],["New year","1 1 2024","1 1 2024"],["Before leap day","28 2 2024","28 2 2024"],["Penultimate date","30 12 9999","30 12 9999"],["One value on each line",`1
1
1`,"1 1 1","layout"],["Extra spaces and blank lines",`
1   1   1
`,"1 1 1","layout"],["Text where a number should be","1 1 abc",0,"bad"],["Almost a number","1 12x 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTAyLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LmV0YWQgLG0uZXRhZCAsZC5ldGFkKHRuaXJwblwpeSAsbSAsZChldGFEID0gZXRhZG5cblxuXHRuaSA6eSAgICBuXHRuaSA6bSAgICBuXHRuaSA6ZCAgICBuXDpldGFEIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dNzQwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LmV0YWQgLG0uZXRhZCAsZC5ldGFkKHRuaXJwblwpeSAsbSAsZChldGFEID0gZXRhZG5cblxuXHkgPSB5LmZsZXMgICAgICAgIG5cbSA9IG0uZmxlcyAgICAgICAgblxkID0gZC5mbGVzICAgICAgICBuXDopeSAsbSAsZCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZXRhRCBzc2FsY25cblxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHkgLG0gLGRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},482:{x:"Define a record for a line and read its fields.",in:"Decimals a, b, c for ax + by + c = 0.",out:"Print all fields in input order.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶. a and b cannot both be zero.",rd:`import sys

data = sys.stdin.read().split()
a, b, c = map(float, data[:3])
`,real:1e-6,t:[["Vertical","1 0 0","1 0 0"],["Horizontal","0 -1 3","0 -1 3"],["Oblique","2 1.5 -4","2 1.5 -4"],["Vertical","1 0 1","1 0 1"],["Horizontal","0 1 -2","0 1 -2"],["Through origin","1 1 0","1 1 0"],["Diagonal","1 -1 0","1 -1 0"],["Scaled coefficients","2 2 4","2 2 4"],["All negative","-1 -3 -4","-1 -3 -4"],["Small decimal","0.01 0 0","0.01 0 0"],["Maximum coefficient","1000000 1 -1","1000000 1 -1"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000000 1000000 1000000","1000000 1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000 -1000000","-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn","1000000 -1000000 1000000","1000000 -1000000 1000000","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000","-1000000 1000000 -1000000","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`1
0
0`,"1 0 0","layout"],["Extra spaces and blank lines",`
1   0   0
`,"1 0 0","layout"],["Text where a number should be","1 0 x",0,"bad"],["Almost a number","1 2,5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEyLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCljLmVuaWwgLGIuZW5pbCAsYS5lbmlsKHRuaXJwblwpYyAsYiAsYShlbmlMID0gZW5pbG5cblxuXHRhb2xmIDpjICAgIG5cdGFvbGYgOmIgICAgblx0YW9sZiA6YSAgICBuXDplbmlMIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0gYyAsYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV0yNTAwLjBbOiJ5cCIsXTAxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWMuZW5pbCAsYi5lbmlsICxhLmVuaWwodG5pcnBuXCljICxiICxhKGVuaUwgPSBlbmlsblxuXG5cYyA9IGMuZmxlcyAgICAgICAgblxiID0gYi5mbGVzICAgICAgICBuXGEgPSBhLmZsZXMgICAgICAgIG5cOiljICxiICxhICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplbmlMIHNzYWxjblxuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSBjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},483:{x:"Define a record for a circle and read its fields.",in:"Decimals x, y, r for center and radius.",out:"Print all fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","0 0 1"],["The center is away from the origin","-1 3 2","-1 3 2"],["The radius is less than one","1.5 -2 0.5","1.5 -2 0.5"],["Radius 0.01","0 0 0.01","0 0 0.01"],["Radius 1","1 1 1","1 1 1"],["Radius 2","-1 1 2","-1 1 2"],["Radius 3","-1 -1 3","-1 -1 3"],["Radius 4","1 -1 4","1 -1 4"],["Radius 1000","0 4 1000","0 4 1000"],["Radius 0.5","5 0 0.5","5 0 0.5"],["Radius 3.25","0.01 -0.01 3.25","0.01 -0.01 3.25"],["Radius 5","-1000 1000 5","-1000 1000 5"],["Radius 10","3.5 2.75 10","3.5 2.75 10"],["Negative values","-7.5 -3 3","-7.5 -3 3","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 0.01","-1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Smallest and largest values in turn","-1000 1000 0.01","-1000 1000 0.01","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 4..5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTEyLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpciAseSAseChlbGNyaUMgPSBlbGNyaWNuXG5cblx0YW9sZiA6ciAgICBuXHRhb2xmIDp5ICAgIG5cdGFvbGYgOnggICAgblw6ZWxjcmlDIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0gciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV01MDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0Iiwiblwpci5lbGNyaWMgLHkuZWxjcmljICx4LmVsY3JpYyh0bmlycG5cKXIgLHkgLHgoZWxjcmlDID0gZWxjcmljblxuXG5cciA9IHIuZmxlcyAgICAgICAgblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOilyICx5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplbGNyaUMgc3NhbGNuXG5cblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},484:{x:"Find the area of the disk and the circumference of its boundary.",in:"Decimals x, y, r for center and radius.",out:"Print area followed by circumference.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","3.141593 6.283185"],["The center is away from the origin","-1 3 2","12.566371 12.566371"],["The radius is less than one","1.5 -2 0.5","0.785398 3.141593"],["Radius 0.01","0 0 0.01","0.000314 0.062832"],["Radius 1","1 1 1","3.141593 6.283185"],["Radius 2","-1 1 2","12.566371 12.566371"],["Radius 3","-1 -1 3","28.274334 18.849556"],["Radius 4","1 -1 4","50.265482 25.132741"],["Radius 1000","0 4 1000","3141592.65359 6283.185307"],["Radius 0.5","5 0 0.5","0.785398 3.141593"],["Radius 3.25","0.01 -0.01 3.25","33.183072 20.420352"],["Radius 5","-1000 1000 5","78.539816 31.415927"],["Radius 10","3.5 2.75 10","314.159265 62.831853"],["Negative values","-7.5 -3 3","28.274334 18.849556","neg"],["Largest allowed values","1000 1000 1000","3141592.65359 6283.185307","max"],["Smallest allowed values","-1000 -1000 0.01","0.000314 0.062832","min"],["Largest and smallest values in turn","1000 -1000 1000","3141592.65359 6283.185307","max"],["Smallest and largest values in turn","-1000 1000 0.01","0.000314 0.062832","neg"],["Values very close to zero","0.01 0.01 0.01","0.000314 0.062832","min"],["One value on each line",`0
0
1`,"3.141593 6.283185","layout"],["Extra spaces and blank lines",`
0   0   1
`,"3.141593 6.283185","layout"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICApciAqIGlwLmh0YW0gKiAyICxyICogciAqIGlwLmh0YW0odG5pcnBuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSByICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsInNhbHVtcm9mIG93dCBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},485:{x:"Find the area, perimeter and centroid of a triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print area, perimeter and both centroid coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","6 12 1 1.333333"],["Right isosceles","0 0 1 0 0 1","0.5 3.414214 0.333333 0.333333"],["Isosceles","-2 0 2 0 0 3","6 11.211103 0 1"],["Reversed orientation","0 0 0 1 1 0","0.5 3.414214 0.333333 0.333333"],["No vertex is at the origin","1 1 4 1 1 5","6 12 2 2.333333"],["Vertical base","-1 -2 -1 2 3 1","8 13.123106 0.333333 0.333333"],["Isosceles","0 0 2 0 1 3","3 8.324555 1 1"],["Smallest grid step","0 0 0.01 0 0 0.01","0.00005 0.034142 0.003333 0.003333"],["Coordinate bounds","-1000 0 0 1000 1000 0","1000000 4828.427125 0 333.333333"],["Almost collinear","0 0 1 1 2 2.01","0.005 5.671023 1 1.003333"],["Equal base heights","2 1 3 5 4 1","4 10.246211 3 2.333333"],["Mixed signs","1 -4 3 2 5 6","2 21.567021 3 1.333333"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","4.375 14.213622 -8.416667 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","2000000 6828.427125 333.333333 333.333333","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.0001 0.052361 0.003333 0.006667","min"],["One value on each line",`0
0
3
0
0
4`,"6 12 1 1.333333","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"6 12 1 1.333333","layout"],["Text where a number should be","0 0 3 0 0 ?",0,"bad"],["Almost a number","0 0 3 3.5a 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzAwLjBbOiJ5cCIsXTlbOiJzcGV0cyIsIi5zZWxnbmFpcnQgbmlodCByb2YgZXRhcnVjY2Egc3lhdHMgdGkgb3MgLHRvb3IgeW5hIHR1b2h0aXcgYWVyYSBlaHQgZWNpd3Qgc2V2aWcgc2VkaXMgb3d0IGZvIHRjdWRvcnAgc3NvcmMgZWhUIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTMgLyApM3kgKyAyeSArIDF5KCAsMyAvICkzeCArIDJ4ICsgMXgoICxjICsgYiArIGEgLGFlcmEodG5pcnBuXCkyeSAtIDF5ICwyeCAtIDF4KHRvcHloLmh0YW0gPSBjblwpM3kgLSAxeSAsM3ggLSAxeCh0b3B5aC5odGFtID0gYm5cQSBldGlzb3BwbyBlZGlzIGVodCAjICAgICAgICkzeSAtIDJ5ICwzeCAtIDJ4KHRvcHloLmh0YW0gPSBhblwyIC8gKSkxeSAtIDJ5KCAqICkxeCAtIDN4KCAtICkxeSAtIDN5KCAqICkxeCAtIDJ4KChzYmEgPSBhZXJhblxuXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJoY2FlIHJvZiBhbHVtcm9mIGVuTyI6InQie1s6InRzaWwiew=="},486:{x:"Compute the product of the two monomials.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
`,t:[["Zero factor","0 3 2 2","0 0"],["Constant","-1 0 5 2","-5 2"],["Higher powers","3 3 2 4","6 7"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","0 0"],["Different degrees","-2 1 3 2","-6 3"],["Equal powers","1 5 2 5","2 10"],["Opposite signs","2 3 -2 1","-4 4"],["Two negatives","-3 4 -4 2","12 6"],["Highest degrees","100 30 100 30","10000 60","max"],["Constant and high power","-100 0 1 30","-100 30"],["Equal terms","1 1 1 1","1 2"],["Negative values","-7 3 -12 3","84 6","neg"],["Smallest allowed values","-100 0 -100 0","10000 0","min"],["Largest and smallest values in turn","100 0 100 0","10000 0","max"],["Smallest and largest values in turn","-100 30 -100 30","10000 60","neg"],["One value on each line",`0
3
2
2`,"0 0","layout"],["Extra spaces and blank lines",`
0   3   2   2
`,"0 0","layout"],["Text where a number should be","0 3 2 five",0,"bad"],["Almost a number","0 3 2.0 2",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHN0bmVub3B4ZSBlaHQgZGRhICMgICAgKTAgZXNsZSAwID0hIGMgZmkgbSArIG4gLGModG5pcnBuXHN0bmVpY2lmZmVvYyBlaHQgeWxwaXRsdW0gIyAgICAgICAgICAgICAgICAgICAgYiAqIGEgPSBjblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IG0gLGIgLG4gLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkZGEgZG5hIHlscGl0bHVNIjoidCJ7WzoidHNpbCJ7"},487:{x:"Find the first derivative of axⁿ.",in:"Integers a, n for axⁿ.",out:"Print coefficient and exponent, using 0 0 for a zero polynomial.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n = map(int, data[:2])
`,t:[["Constant","3 0","0 0"],["Linear","-2 1","-2 0"],["Cubic","4 3","12 2"],["Constant","1 0","0 0"],["Zero coefficient","0 3","0 0"],["Linear","1 1","1 0"],["Negative quadratic","-2 2","-4 1"],["Cubic","3 3","9 2"],["High odd degree","-5 9","-45 8"],["Highest power","100 30","3000 29","max"],["Lowest coefficient","-100 1","-100 0"],["Even power","2 6","12 5"],["Largest degree","1 30","30 29"],["Negative values","-7 3","-21 2","neg"],["Smallest allowed values","-100 0","0 0","min"],["Largest and smallest values in turn","100 0","0 0","max"],["Smallest and largest values in turn","-100 30","-3000 29","neg"],["One value on each line",`3
0`,"0 0","layout"],["Extra spaces and blank lines",`
3   0
`,"0 0","layout"],["Text where a number should be","3 abc",0,"bad"],["Almost a number","3 12x",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkwIGVzbGUgMCA9ISBhIGZpIDEgLSBuICxuICogYSh0bmlycCAgICBuXDplc2xlblwpMCAsMCh0bmlycCAgICBuXDAgc2kgZXZpdGF2aXJlZCBzdGkgOnRuYXRzbm9jIGEgIyAgICAgICAgICAgICAgICAgICA6MCA9PSBuIGZpblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IG4gLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlbHVyIHJld29wIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},488:{x:"Compute the quotient of the first monomial by the second.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero. Negative exponents are allowed. Print `UNDEFINED` for division by zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
`,real:1e-6,t:[["Division by zero is undefined","2 1 0 5","UNDEFINED"],["Zero dividend","0 3 -2 0","0 0"],["Negative exponent","3 2 4 5","0.75 -3"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","UNDEFINED"],["Different degrees","-2 1 3 2","-0.666667 -1"],["Equal powers","1 5 2 5","0.5 0"],["Opposite signs","2 3 -2 1","-1 2"],["Two negatives","-3 4 -4 2","0.75 2"],["Highest degrees","100 30 100 30","1 0","max"],["Constant and high power","-100 0 1 30","-100 -30"],["Equal terms","1 1 1 1","1 0"],["Negative values","-7 3 -12 3","0.583333 0","neg"],["Smallest allowed values","-100 0 -100 0","1 0","min"],["Largest and smallest values in turn","100 0 100 0","1 0","max"],["Smallest and largest values in turn","-100 30 -100 30","1 0","neg"],["One value on each line",`2
1
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
2   1   0   5
`,"UNDEFINED","layout"],["Text where a number should be","2 1 0 x",0,"bad"],["Almost a number","2 1 3.5 5",0,"bad"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTZbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cc3RuZW5vcHhlIGVodCB0Y2FydGJ1cyAsc3RuZWljaWZmZW9jIGVodCBlZGl2aWQgIyAgICAgICltIC0gbiAsYiAvIGEodG5pcnAgICAgblw6ZXNsZW5cKTAgLDAodG5pcnAgICAgblw6MCA9PSBhIGZpbGVuXCkiXERFTklGRUROVSJcKHRuaXJwICAgIG5cOjAgPT0gYiBmaW5cblwpXTQ6W2F0YWQgLHRuaShwYW0gPSBtICxiICxuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGNhcnRidXMgZG5hIGVkaXZpRCI6InQie1s6InRzaWwiew=="},489:{x:"Find the kth derivative of axⁿ.",in:"Integers a, n for axⁿ. Append an integer k.",out:"Print coefficient and exponent, using 0 0 for a zero polynomial.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30. 0 ≤ k ≤ 40. Order 0 leaves the function unchanged.",rd:`import sys

data = sys.stdin.read().split()
a, n, k = map(int, data[:3])
`,t:[["Order zero","3 2 0","3 2"],["Above degree","4 2 3","0 0"],["Second derivative","-3 4 2","-36 2"],["Constant","1 0 0","1 0"],["Zero coefficient","0 3 2","0 0"],["Linear","1 1 1","1 0"],["Negative quadratic","-2 2 2","-4 0"],["Cubic","3 3 4","0 0"],["High odd degree","-5 9 8","-1814400 1"],["Highest power","100 30 30","26525285981219105863630848000000000 0"],["Lowest coefficient","-100 1 40","0 0"],["Even power","2 6 1","12 5"],["Largest degree","1 30 0","1 30"],["Negative values","-7 3 3","-42 0","neg"],["Largest allowed values","100 30 40","0 0","max"],["Smallest allowed values","-100 0 0","-100 0","min"],["Largest and smallest values in turn","100 0 40","0 0","max"],["Smallest and largest values in turn","-100 30 0","-100 30","neg"],["One value on each line",`3
2
0`,"3 2","layout"],["Extra spaces and blank lines",`
3   2   0
`,"3 2","layout"],["Text where a number should be","3 2 two",0,"bad"],["Almost a number","3 1O 0",0,"bad"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTE0MDAuMFs6InlwIixdNThbOiJzcGV0cyIsIi4wMyA9IG4gcm9mIHN0aWdpZCA1MyBoY2FlciBuYWMgdGkgOmduaXdvcmcgc3BlZWsgdG5laWNpZmZlb2MgZWhUIC4wNCB0c29tIHRhICxzcGV0cyBrIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKWsoTyI6ImVtaXQiLCJuXCkwIGVzbGUgMCA9ISBhIGZpIG4gLGEodG5pcnBuXDAgc3lhdHMgZG5hIDAgc2Vtb2NlYiBhICwwIHNpIG4gZWNubyAjICAgICAgMSAtIG4gLG4gKiBhID0gbiAsYSAgICBuXDopayhlZ25hciBuaSBfIHJvZm5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSBrICxuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VtaXQgayBlbHVyIHJld29wIGVodCB5bHBwQSI6InQie1s6InRzaWwiew=="},490:{x:"Find the value of axⁿ.",in:"Integers a, n, x.",out:"Print the value.",lim:"−100 ≤ a ≤ 100, 0 ≤ n ≤ 30. −10 ≤ x ≤ 10. At n = 0 the value is a.",rd:`import sys

data = sys.stdin.read().split()
a, n, x = map(int, data[:3])
`,t:[["Constant at zero","4 0 0","4"],["Zero input","3 4 0","0"],["Negative input","2 3 -2","-16"],["Constant","1 0 0","1"],["Zero coefficient","0 3 2","0"],["Linear","1 1 -1","-1"],["Negative quadratic","-2 2 -3","-18"],["Cubic","3 3 -2","-24"],["High odd degree","-5 9 1","-5"],["Highest power","100 30 10","100000000000000000000000000000000","max"],["Lowest coefficient","-100 1 -10","1000"],["Even power","2 6 0","0"],["Largest degree","1 30 2","1073741824"],["Negative values","-7 3 -10","7000","neg"],["Smallest allowed values","-100 0 -10","-100","min"],["Largest and smallest values in turn","100 0 10","100","max"],["Smallest and largest values in turn","-100 30 -10","-100000000000000000000000000000000","neg"],["One value on each line",`4
0
0`,"4","layout"],["Extra spaces and blank lines",`
4   0   0
`,"4","layout"],["Text where a number should be","4 0 hello",0,"bad"],["Almost a number","4 --4 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi4wMyA9IG4gcm9mIDAxIHRzb20gdGEgLHNub2l0YWNpbHBpdGx1bSBuIIKC4mdvbCAyIHR1b2JhIHNla2F0IL+B4nggb3MgLG5pYWdhIGRuYSBuaWFnYSBzZXJhdXFzIG5vaHR5UCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluIGdvbChPIjoiZW1pdCIsIm5cMCA9IHggcm9mIG5ldmUgLDEgc2kgMCAqKiB4ICMgICAgICAgICAgICApbiAqKiB4ICogYSh0bmlycG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSB4ICxuICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmV3b3AgYSBvdCBlc2lhUiI6InQie1s6InRzaWwiew=="},491:{x:"Overload `*` to compute the product of the two monomials.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
`,t:[["Zero factor","0 3 2 2","0 0"],["Constant","-1 0 5 2","-5 2"],["Higher powers","3 3 2 4","6 7"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","0 0"],["Different degrees","-2 1 3 2","-6 3"],["Equal powers","1 5 2 5","2 10"],["Opposite signs","2 3 -2 1","-4 4"],["Two negatives","-3 4 -4 2","12 6"],["Highest degrees","100 30 100 30","10000 60","max"],["Constant and high power","-100 0 1 30","-100 30"],["Equal terms","1 1 1 1","1 2"],["Negative values","-7 3 -12 3","84 6","neg"],["Smallest allowed values","-100 0 -100 0","10000 0","min"],["Largest and smallest values in turn","100 0 100 0","10000 0","max"],["Smallest and largest values in turn","-100 30 -100 30","10000 60","neg"],["One value on each line",`0
3
2
2`,"0 0","layout"],["Extra spaces and blank lines",`
0   3   2   2
`,"0 0","layout"],["Text where a number should be","0 3 2 ?",0,"bad"],["Almost a number","0 3 5a 2",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTAwLjBbOiJ5cCIsXTYxWzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpbSAsYihsYWltb25vTSAqICluICxhKGxhaW1vbm9NKHRuaXJwblxuXG5cIlx9bi5mbGVzeyB9YS5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpbi5yZWh0byArIG4uZmxlcyAsYS5yZWh0byAqIGEuZmxlcyhsYWltb25vTSBucnV0ZXIgICAgICAgIG5cKiByb3RhcmVwbyBlaHQgIyAgICA6KXJlaHRvICxmbGVzKF9fbHVtX18gZmVkICAgIG5cblwwIGVzbGUgMCA9ISBhIGZpIG4gPSBuLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblxuIHJld29wIGVodCBvdCB4IHNlbWl0IGEgIyAgICA6KW4gLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmxhaW1vbm9NIHNzYWxjblxuXG5cKV00OlthdGFkICx0bmkocGFtID0gbSAsYiAsbiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fbHVtX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},492:{x:"Overload `/` to compute the quotient of the first monomial by the second.",in:"Integers a, n, b, m for axⁿ and bxᵐ.",out:"Print coefficient and exponent. Use 0 0 for zero. Negative exponents are allowed. Print `UNDEFINED` for division by zero.",lim:"−100 ≤ a, b ≤ 100, 0 ≤ n, m ≤ 30.",rd:`import sys

data = sys.stdin.read().split()
a, n, b, m = map(int, data[:4])
`,real:1e-6,t:[["Division by zero is undefined","2 1 0 5","UNDEFINED"],["Zero dividend","0 3 -2 0","0 0"],["Negative exponent","3 2 4 5","0.75 -3"],["Constants","1 0 1 0","1 0"],["First zero","0 0 1 3","0 0"],["Second zero","1 3 0 0","UNDEFINED"],["Different degrees","-2 1 3 2","-0.666667 -1"],["Equal powers","1 5 2 5","0.5 0"],["Opposite signs","2 3 -2 1","-1 2"],["Two negatives","-3 4 -4 2","0.75 2"],["Highest degrees","100 30 100 30","1 0","max"],["Constant and high power","-100 0 1 30","-100 -30"],["Equal terms","1 1 1 1","1 0"],["Negative values","-7 3 -12 3","0.583333 0","neg"],["Smallest allowed values","-100 0 -100 0","1 0","min"],["Largest and smallest values in turn","100 0 100 0","1 0","max"],["Smallest and largest values in turn","-100 30 -100 30","1 0","neg"],["One value on each line",`2
1
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
2   1   0   5
`,"UNDEFINED","layout"],["Text where a number should be","2 1 0 five",0,"bad"],["Almost a number","2 1 2.0 5",0,"bad"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKW0gLGIobGFpbW9ub00gLyApbiAsYShsYWltb25vTSh0bmlycCAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDowID09IGIgZmluXG5cblwiXH1uLmZsZXN7IH1hLmZsZXN7IlxmIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCluLnJlaHRvIC0gbi5mbGVzICxhLnJlaHRvIC8gYS5mbGVzKGxhaW1vbm9NIG5ydXRlciAgICAgICAgblwvIHJvdGFyZXBvIGVodCAjICAgIDopcmVodG8gLGZsZXMoX192aWRldXJ0X18gZmVkICAgIG5cblwwIGVzbGUgMCA9ISBhIGZpIG4gPSBuLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblxuIHJld29wIGVodCBvdCB4IHNlbWl0IGEgIyAgICA6KW4gLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmxhaW1vbm9NIHNzYWxjblxuXG5cKV00OlthdGFkICx0bmkocGFtID0gbSAsYiAsbiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdmlkZXVydF9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},493:{x:"Compute the difference of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1 1","one"],["Everything on one line","1 1 2 2 1 0 -1","2 -1 1 3","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 -1 1 3","layout"],["Text where a number should be",`1 1 2
2 1 0 abc`,0,"bad"],["Almost a number",`1 1 2
12x 1 0 -1`,0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTg2MDAuMFs6InlwIixdNjlbOiJzcGV0cyIsIi5zdG5laWNpZmZlb2MgMSArICltICxuKHhhbSBzZGxvaCB0c2lsIHdlbiBlaFQgLnJld29wIGhjYWUgcm9mIHBldHMgZW5PIC5zZWVyZ2VkIG93dCBlaHQgZXJhIG0gZG5hIG4iOiJ5aHciLCIpbSArIG4oTyI6ImVjYXBzIiwiKW0gKyBuKE8iOiJlbWl0IiwiblwpXSlxICxwKHBpeiBuaSBiICxhIHJvZiBiIC0gYVsod29oc25ccSArICkpcShuZWwgLSBlemlzKCAqIF0wWyA9IHFuXHB1IGVuaWwgc3Jld29wIGxhdXFlIHRhaHQgb3MgLGdub2wgeWxsYXVxZSBzdHNpbCBodG9iIGVrYW0gIyAgICAgICAgICBwICsgKSlwKG5lbCAtIGV6aXMoICogXTBbID0gcG5cKSlxKG5lbCAsKXAobmVsKHhhbSA9IGV6aXNuXG5cblwpcCogLDEgLSApcChuZWwodG5pcnAgICAgblxdOjFbcCA9IHAgICAgICAgIG5cOjAgPT0gXTBbcCBkbmEgMSA+IClwKG5lbCBlbGlodyAgICBuXHRub3JmIG5pIHNvcmV6IHR1b2h0aXcgc3RuZWljaWZmZW9jIGVodCBuZWh0ICxlZXJnZWQgZWh0IHRuaXJwICMgICAgICAgICAgICAgICAgIDopcCh3b2hzIGZlZG5cblxuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmV3b3AgeWIgcmV3b3AgdGNhcnRidVMiOiJ0IntbOiJ0c2lsIns="},494:{x:"Compute the sum of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 -1","one"],["Everything on one line","1 1 2 2 1 0 -1","2 1 1 1","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 1 1 1","layout"],["Text where a number should be",`1 1 2
2 1 0 x`,0,"bad"],["Almost a number",`1 1 2
3.5 1 0 -1`,0,"bad"]],s:"fTUxOiJ0c2V0IiwwOiJmZXIiLF19XTcwMC4wWzoieXAiLF02OVs6InNwZXRzIiwiLnN0bmVpY2lmZmVvYyAxICsgKW0gLG4oeGFtIHNkbG9oIHRzaWwgd2VuIGVoVCAucmV3b3AgaGNhZSByb2YgcGV0cyBlbk8gLnNlZXJnZWQgb3d0IGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSArIG4oTyI6ImVtaXQiLCJuXCldKXEgLHAocGl6IG5pIGIgLGEgcm9mIGIgKyBhWyh3b2hzblxxICsgKSlxKG5lbCAtIGV6aXMoICogXTBbID0gcW5ccHUgZW5pbCBzcmV3b3AgbGF1cWUgdGFodCBvcyAsZ25vbCB5bGxhdXFlIHN0c2lsIGh0b2IgZWthbSAjICAgICAgICAgIHAgKyApKXAobmVsIC0gZXppcyggKiBdMFsgPSBwblwpKXEobmVsICwpcChuZWwoeGFtID0gZXppc25cblxuXClwKiAsMSAtIClwKG5lbCh0bmlycCAgICBuXF06MVtwID0gcCAgICAgICAgblw6MCA9PSBdMFtwIGRuYSAxID4gKXAobmVsIGVsaWh3ICAgIG5cdG5vcmYgbmkgc29yZXogdHVvaHRpdyBzdG5laWNpZmZlb2MgZWh0IG5laHQgLGVlcmdlZCBlaHQgdG5pcnAgIyAgICAgICAgICAgICAgICAgOilwKHdvaHMgZmVkblxuXG5ccmVkcm8gZW1hcyBlaHQgbmkgLFEgIyAgKSldNCArIG0gKyBuOjMgKyBuW2F0YWQgLHRuaShwYW0odHNpbCA9IHFuXCldMiArIG5bYXRhZCh0bmkgPSBtblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyZXdvcCB5YiByZXdvcCBkZEEiOiJ0IntbOiJ0c2lsIns="},495:{x:"Compute the product of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"21 1 -1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["Everything on one line","1 1 2 2 1 0 -1","3 1 2 -1 -2","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"3 1 2 -1 -2","layout"],["Text where a number should be",`1 1 2
2 1 0 two`,0,"bad"],["Almost a number",`1 1 2
1O 1 0 -1`,0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTQ2NTAuMFs6InlwIixdODc5Wzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyBtICsgbiBzYWggdGN1ZG9ycCBlaFQgLnNub2l0YWNpbHBpdGx1bSAxNDQgdHNvbSB0YSA6ZWNubyBRIGZvIHN0bmVpY2lmZmVvYyAxICsgbSBlaHQgZm8gaGNhZSBzdGVlbSBQIGZvIHN0bmVpY2lmZmVvYyAxICsgbiBlaHQgZm8gaGNhRSAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltILfCIG4oTyI6ImVtaXQiLCJuXCl0Y3Vkb3JwKHdvaHNuXF1qW3EgKiBdaVtwID0rIF1qICsgaVt0Y3Vkb3JwICAgICAgICBuXClqICsgaSggLSBtICsgbiByZXdvcCBlaHQgZXZpZyBqIC0gbSBkbmEgaSAtIG4gc3Jld29wICMgICA6KTEgKyBtKGVnbmFyIG5pIGogcm9mICAgIG5cOikxICsgbihlZ25hciBuaSBpIHJvZm5cKTEgKyBtICsgbiggKiBdMFsgPSB0Y3Vkb3JwblxuXG5cKXAqICwxIC0gKXAobmVsKHRuaXJwICAgIG5cXToxW3AgPSBwICAgICAgICBuXDowID09IF0wW3AgZG5hIDEgPiApcChuZWwgZWxpaHcgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHN0bmVpY2lmZmVvYyBlaHQgbmVodCAsZWVyZ2VkIGVodCB0bmlycCAjICAgICAgICAgICAgICAgICA6KXAod29ocyBmZWRuXG5cblxyZWRybyBlbWFzIGVodCBuaSAsUSAjICApKV00ICsgbSArIG46MyArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gcW5cKV0yICsgblthdGFkKHRuaSA9IG1uXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgLFAgIyAgICAgICkpXTIgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gcG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNtcmV0IGZvIHJpYXAgeXJldmUgeWxwaXRsdU0iOiJ0IntbOiJ0c2lsIns="},496:{x:"Find the polynomial quotient when P is divided by Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0. Print `UNDEFINED` for a zero divisor.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"19 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1","one"],["Everything on one line","1 1 2 2 1 0 -1","0 0","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"0 0","layout"],["Text where a number should be",`1 1 2
2 1 0 hello`,0,"bad"],["Almost a number",`1 1 2
--4 1 0 -1`,0,"bad"]],s:"fTYxOiJ0c2V0IiwwOiJmZXIiLF19XTUwMS4wWzoieXAiLF04ODkyWzoic3BldHMiLCIuMCB5bGxhZXIgc2kgMCBmbyByZWRuaWFtZXIgYSBvcyAsdGNheGUgdG5laWNpZmZlb2MgeXJldmUgcGVlayBzbm9pdGNhckYgLjAyID0gbiByb2YgZG5payBzaWh0IGZvIHNwZXRzIDEyMSB0c29tIHRhIDpzbXJldCAxICsgbSBzdGNhcnRidXMgZW5vIGhjYWUgZG5hICxzZG51b3IgMSArIG0gkojiIG4gc2VrYXQgbm9pc2l2aWQgZ25vTCAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltILfCIG4oTyI6ImVtaXQiLCJuXCldMFspcSAscChlZGl2aWQod29ocyAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDpdMFsgPT0gcSBmaW5cblxuXCkpcCAsdGFvbGYocGFtKiAsMSAtIClwKG5lbCh0bmlycCAgICBuXF06MVtwID0gcCAgICAgICAgblw6MCA9PSBdMFtwIGRuYSAxID4gKXAobmVsIGVsaWh3ICAgIG5cdG5vcmYgbmkgc29yZXogdHVvaHRpdyBzdG5laWNpZmZlb2MgZWh0IG5laHQgLGVlcmdlZCBlaHQgdG5pcnAgIyAgICAgICAgICAgICAgICAgOilwKHdvaHMgZmVkblxuXG5cXTBbIHJvIHRzZXIgLF0wWyBybyB0bmVpdG91cSBucnV0ZXIgICAgblx3b24gZW5vZyBzaSByZXdvcCB0c2VoZ2loIHN0aSAjICAgICAgICAgICAgICAgICAgICAgICAgKTAocG9wLnRzZXIgICAgICAgIG5cXWlbcSAqIGYgPS0gXWlbdHNlciAgICAgICAgICAgIG5cOikpcShuZWwoZWduYXIgbmkgaSByb2YgICAgICAgIG5cKWYoZG5lcHBhLnRuZWl0b3VxICAgICAgICBuXHRuZWl0b3VxIGVodCBmbyB0bmVpY2lmZmVvYyB0eGVuIGVodCAjICAgICAgICAgICAgICAgICBdMFtxIC8gXTBbdHNlciA9IGYgICAgICAgIG5cOilxKG5lbCA9PiApdHNlcihuZWwgZWxpaHcgICAgblxdWyA9IHRuZWl0b3VxICAgIG5cXXAgbmkgYyByb2YgKWMobm9pdGNhckZbID0gdHNlciAgICBuXHJlZG5pYW1lciBlaHQgZG5hIHRuZWl0b3VxIGVodCA6bm9pc2l2aWQgZ25vbCAjICAgICAgICAgICAgOilxICxwKGVkaXZpZCBmZWRuXG5cblxyZWRybyBlbWFzIGVodCBuaSAsUSAjICApKV00ICsgbSArIG46MyArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gcW5cKV0yICsgblthdGFkKHRuaSA9IG1uXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgLFAgIyAgICAgICkpXTIgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gcG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRjYXJmIGh0aXcgbm9pc2l2aWQgZ25vTCI6InQie1s6InRzaWwiew=="},497:{x:"Find the polynomial remainder when P is divided by Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0. Print `UNDEFINED` for a zero divisor.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"0 1","one"],["Everything on one line","1 1 2 2 1 0 -1","1 1 2","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"1 1 2","layout"],["Text where a number should be",`1 1 2
2 1 0 ?`,0,"bad"],["Almost a number",`1 1 2
5a 1 0 -1`,0,"bad"]],s:"fTYxOiJ0c2V0IiwwOiJmZXIiLF19XTE3MS4wWzoieXAiLF01MzkyWzoic3BldHMiLCIuMCB5bGxhZXIgc2kgMCBmbyByZWRuaWFtZXIgYSBvcyAsdGNheGUgdG5laWNpZmZlb2MgeXJldmUgcGVlayBzbm9pdGNhckYgLjAyID0gbiByb2YgZG5payBzaWh0IGZvIHNwZXRzIDEyMSB0c29tIHRhIDpzbXJldCAxICsgbSBzdGNhcnRidXMgZW5vIGhjYWUgZG5hICxzZG51b3IgMSArIG0gkojiIG4gc2VrYXQgbm9pc2l2aWQgZ25vTCAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltILfCIG4oTyI6ImVtaXQiLCJuXCldMVspcSAscChlZGl2aWQod29ocyAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDpdMFsgPT0gcSBmaW5cblxuXCkpcCAsdGFvbGYocGFtKiAsMSAtIClwKG5lbCh0bmlycCAgICBuXF06MVtwID0gcCAgICAgICAgblw6MCA9PSBdMFtwIGRuYSAxID4gKXAobmVsIGVsaWh3ICAgIG5cdG5vcmYgbmkgc29yZXogdHVvaHRpdyBzdG5laWNpZmZlb2MgZWh0IG5laHQgLGVlcmdlZCBlaHQgdG5pcnAgIyAgICAgICAgICAgICAgICAgOilwKHdvaHMgZmVkblxuXG5cXTBbIHJvIHRzZXIgLF0wWyBybyB0bmVpdG91cSBucnV0ZXIgICAgblx3b24gZW5vZyBzaSByZXdvcCB0c2VoZ2loIHN0aSAjICAgICAgICAgICAgICAgICAgICAgICAgKTAocG9wLnRzZXIgICAgICAgIG5cXWlbcSAqIGYgPS0gXWlbdHNlciAgICAgICAgICAgIG5cOikpcShuZWwoZWduYXIgbmkgaSByb2YgICAgICAgIG5cKWYoZG5lcHBhLnRuZWl0b3VxICAgICAgICBuXHRuZWl0b3VxIGVodCBmbyB0bmVpY2lmZmVvYyB0eGVuIGVodCAjICAgICAgICAgICAgICAgICBdMFtxIC8gXTBbdHNlciA9IGYgICAgICAgIG5cOilxKG5lbCA9PiApdHNlcihuZWwgZWxpaHcgICAgblxdWyA9IHRuZWl0b3VxICAgIG5cXXAgbmkgYyByb2YgKWMobm9pdGNhckZbID0gdHNlciAgICBuXHJlZG5pYW1lciBlaHQgZG5hIHRuZWl0b3VxIGVodCA6bm9pc2l2aWQgZ25vbCAjICAgICAgICAgICAgOilxICxwKGVkaXZpZCBmZWRuXG5cblxyZWRybyBlbWFzIGVodCBuaSAsUSAjICApKV00ICsgbSArIG46MyArIG5bYXRhZCAsdG5pKHBhbSh0c2lsID0gcW5cKV0yICsgblthdGFkKHRuaSA9IG1uXHRuYXRzbm9jIGVodCBvdCBud29kIHJld29wIHRzZWhnaWggZWh0IG1vcmYgLFAgIyAgICAgICkpXTIgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gcG5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRjYXJmIGh0aXcgbm9pc2l2aWQgZ25vTCI6InQie1s6InRzaWwiew=="},498:{x:"Find the first derivative of P.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
`,m:'<math display="block"><mrow><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mi>x</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>x</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>x</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',t:[["Zero polynomial","0 0","0 0"],["Linear","1 1 -2","0 1"],["Missing power","3 -1 0 2 3","2 -3 0 2"],["Constant","0 1","0 0"],["Linear through zero","1 1 0","0 1"],["Negative slope","1 -2 1","0 -2"],["Two simple roots","2 1 0 -1","1 2 0"],["Repeated root","2 1 -2 1","1 2 -2"],["Missing terms","3 2 0 0 -4","2 6 0 0"],["Four simple roots","4 1 0 -5 0 4","3 4 0 -10 0"],["Negative quadratic","2 -1 0 -1","1 -2 0"],["Triple zero","3 1 0 0 0","2 3 0 0"],["Every coefficient is negative","3 -2 -5 -1 -7","2 -6 -10 -1","neg"],["Highest degree, largest coefficients","20 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100 100","19 2000 1900 1800 1700 1600 1500 1400 1300 1200 1100 1000 900 800 700 600 500 400 300 200 100","max"],["Highest degree, smallest coefficients","20 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100","19 -2000 -1900 -1800 -1700 -1600 -1500 -1400 -1300 -1200 -1100 -1000 -900 -800 -700 -600 -500 -400 -300 -200 -100","min"],["Largest and smallest coefficients in turn","20 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100 -100 100","19 2000 -1900 1800 -1700 1600 -1500 1400 -1300 1200 -1100 1000 -900 800 -700 600 -500 400 -300 200 -100","max"],["A constant","0 -100","0 0","one"],["Only the highest power","20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","19 20 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["One value on each line",`3
-1
0
2
3`,"2 -3 0 2","layout"],["Extra spaces and blank lines",`
3   -1   0   2   3
`,"2 -3 0 2","layout"],["Text where a number should be","3 -1 0 2 five",0,"bad"],["Almost a number","3 -1 2.0 2 3",0,"bad"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTc1MDAuMFs6InlwIixdMjVbOiJzcGV0cyIsIi5zdG5laWNpZmZlb2MgbiBzZGxvaCB0c2lsIHdlbiBlaFQgLm1laHQgbmkgeCBodGl3IHNtcmV0IG4gZWh0IGZvIGhjYWUgcm9mIG5vaXRhY2lscGl0bHVtIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKXAoZXZpdGF2aXJlZCh3b2hzblxuXG5cXTBbIHJvIF0pbihlZ25hciBuaSBpIHJvZiApaSAtIG4oICogXWlbcFsgbnJ1dGVyICAgIG5cMSAtIClwKG5lbCA9IG4gICAgblwwIHNldmlnIHRuYXRzbm9jIGEgO21yZXQgaGNhZSByb2YgZWx1ciByZXdvcCBlaHQgIyAgICAgICAgICAgOilwKGV2aXRhdmlyZWQgZmVkblxuXG5cKXAqICwxIC0gKXAobmVsKHRuaXJwICAgIG5cXToxW3AgPSBwICAgICAgICBuXDowID09IF0wW3AgZG5hIDEgPiApcChuZWwgZWxpaHcgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHN0bmVpY2lmZmVvYyBlaHQgbmVodCAsZWVyZ2VkIGVodCB0bmlycCAjICAgICAgICAgICAgICAgICA6KXAod29ocyBmZWRuXG5cblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtcmV0IGhjYWUgb3QgZWx1ciByZXdvcCBlaHQgeWxwcEEiOiJ0IntbOiJ0c2lsIns="},499:{x:"Find the kth derivative of P.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives integer k.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0. 0 ≤ k ≤ 25. Order zero returns P.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
k = int(data[n + 2])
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
1`,"19 20 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["Everything on one line","3 2 0 1 2 2","1 12 0","layout"],["One value on each line",`3
2
0
1
2
2`,"1 12 0","layout"],["Text where a number should be",`3 2 0 1 2
abc`,0,"bad"],["Almost a number",`3 2 0 12x 2
2`,0,"bad"]],s:"fTUxOiJ0c2V0IiwwOiJmZXIiLF19XTk1MTAuMFs6InlwIixdMjQzWzoic3BldHMiLCIuZW1pdCB5cmV2ZSByZXRyb2hzIHN0ZWcgdHNpbCBlaHQgZXN1YWNlYiAsbGxhIG5pIHNub2l0YWNpbHBpdGx1bSAwMTIgdHNvbSB0YSA6c21yZXQgbiB0c29tIHRhIHJldm8gc2VvZyBzZG51b3IgayBlaHQgZm8gaGNhRSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIGsoTyI6ImVtaXQiLCJuXClwKHdvaHNuXClwKGV2aXRhdmlyZWQgPSBwICAgIG5cOilrKGVnbmFyIG5pIF8gcm9mblxuXG5cXTBbIHJvIF0pbihlZ25hciBuaSBpIHJvZiApaSAtIG4oICogXWlbcFsgbnJ1dGVyICAgIG5cMSAtIClwKG5lbCA9IG4gICAgblwwIHNldmlnIHRuYXRzbm9jIGEgO21yZXQgaGNhZSByb2YgZWx1ciByZXdvcCBlaHQgIyAgICAgICAgICAgOilwKGV2aXRhdmlyZWQgZmVkblxuXG5cKXAqICwxIC0gKXAobmVsKHRuaXJwICAgIG5cXToxW3AgPSBwICAgICAgICBuXDowID09IF0wW3AgZG5hIDEgPiApcChuZWwgZWxpaHcgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHN0bmVpY2lmZmVvYyBlaHQgbmVodCAsZWVyZ2VkIGVodCB0bmlycCAjICAgICAgICAgICAgICAgICA6KXAod29ocyBmZWRuXG5cblwpXTIgKyBuW2F0YWQodG5pID0ga25cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VtaXQgayBldGFpdG5lcmVmZmlEIjoidCJ7WzoidHNpbCJ7"},500:{x:"Evaluate P(x) at the specified point.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives integer x.",out:"Print the value.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0. −100 ≤ x ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
x = int(data[n + 2])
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
-1`,"1","one"],["Everything on one line","3 2 0 3 4 -2","-18","layout"],["One value on each line",`3
2
0
3
4
-2`,"-18","layout"],["Text where a number should be",`3 2 0 3 4
x`,0,"bad"],["Almost a number",`3 2 0 3.5 4
-2`,0,"bad"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTQwMC4wWzoieXAiLF0xN1s6InNwZXRzIiwiLnNub2l0YWNpbHBpdGx1bSAyL7LCbiB0dW9iYSBla2F0IGRsdW93IG53byBzdGkgbm8gcmV3b3AgeXJldmUgdHVvIGduaWtyb1cgLnN0bmVpY2lmZmVvYyAxICsgbiBlaHQgZm8gaGNhZSByb2Ygbm9pdGlkZGEgZW5vIGRuYSBub2l0YWNpbHBpdGx1bSBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cKWV1bGF2KHRuaXJwblxyZXdvcCBlbm8gcHUgc2V2b20gcmFmIG9zIGduaWh0eXJldmUgIyAgICBjICsgeCAqIGV1bGF2ID0gZXVsYXYgICAgblw6cCBuaSBjIHJvZm5cMCA9IGV1bGF2blxuXCldMiArIG5bYXRhZCh0bmkgPSB4blx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlbHVyIHMncmVucm9IIjoidCJ7WzoidHNpbCJ7"},501:{x:"Overload `+` to compute the sum of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 -1","one"],["Everything on one line","1 1 2 2 1 0 -1","2 1 1 1","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 1 1 1","layout"],["Text where a number should be",`1 1 2
2 1 0 two`,0,"bad"],["Almost a number",`1 1 2
1O 1 0 -1`,0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTEwMTAuMFs6InlwIixdNzAxWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyApbSAsbih4YW0gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5yZXdvcCBoY2FlIHJvZiBwZXRzIGVuTyAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cKSlxKGxhaW1vbnlsb1AgKyApcChsYWltb255bG9QKHRuaXJwblxuXG5cKSljLmZsZXMgKyBdMSAtICljLmZsZXMobmVsWyAscnRzKHBhbShuaW9qLiJcICJcIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCldKWIgLGEocGl6IG5pIHkgLHggcm9mIHkgKyB4WyhsYWltb255bG9QIG5ydXRlciAgICAgICAgblxjLnJlaHRvICsgKSljLnJlaHRvKG5lbCAtIGV6aXMoICogXTBbID0gYiAgICAgICAgblxwdSBlbmlsIHNyZXdvcCBsYXVxZSB0YWh0IG9zICxnbm9sIHlsbGF1cWUgIyAgICAgIGMuZmxlcyArICkpYy5mbGVzKG5lbCAtIGV6aXMoICogXTBbID0gYSAgICAgICAgblwpKWMucmVodG8obmVsICwpYy5mbGVzKG5lbCh4YW0gPSBlemlzICAgICAgICBuXCsgcm90YXJlcG8gZWh0ICMgICAgICAgICAgICAgIDopcmVodG8gLGZsZXMoX19kZGFfXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX19kZGFfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},502:{x:"Overload `-` to compute the difference of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"20 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1 1","one"],["Everything on one line","1 1 2 2 1 0 -1","2 -1 1 3","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"2 -1 1 3","layout"],["Text where a number should be",`1 1 2
2 1 0 hello`,0,"bad"],["Almost a number",`1 1 2
--4 1 0 -1`,0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTcwMTAuMFs6InlwIixdNzAxWzoic3BldHMiLCIuc3RuZWljaWZmZW9jIDEgKyApbSAsbih4YW0gc2Rsb2ggdHNpbCB3ZW4gZWhUIC5yZXdvcCBoY2FlIHJvZiBwZXRzIGVuTyAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltICsgbihPIjoiZW1pdCIsIm5cKSlxKGxhaW1vbnlsb1AgLSApcChsYWltb255bG9QKHRuaXJwblxuXG5cKSljLmZsZXMgKyBdMSAtICljLmZsZXMobmVsWyAscnRzKHBhbShuaW9qLiJcICJcIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCldKWIgLGEocGl6IG5pIHkgLHggcm9mIHkgLSB4WyhsYWltb255bG9QIG5ydXRlciAgICAgICAgblxjLnJlaHRvICsgKSljLnJlaHRvKG5lbCAtIGV6aXMoICogXTBbID0gYiAgICAgICAgblxwdSBlbmlsIHNyZXdvcCBsYXVxZSB0YWh0IG9zICxnbm9sIHlsbGF1cWUgIyAgICAgIGMuZmxlcyArICkpYy5mbGVzKG5lbCAtIGV6aXMoICogXTBbID0gYSAgICAgICAgblwpKWMucmVodG8obmVsICwpYy5mbGVzKG5lbCh4YW0gPSBlemlzICAgICAgICBuXC0gcm90YXJlcG8gZWh0ICMgICAgICAgICAgICAgIDopcmVodG8gLGZsZXMoX19idXNfXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX19idXNfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},503:{x:"Overload `*` to compute the product of P and Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"21 1 -1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0","one"],["Everything on one line","1 1 2 2 1 0 -1","3 1 2 -1 -2","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"3 1 2 -1 -2","layout"],["Text where a number should be",`1 1 2
2 1 0 ?`,0,"bad"],["Almost a number",`1 1 2
5a 1 0 -1`,0,"bad"]],s:"fTQxOiJ0c2V0IiwwOiJmZXIiLF19XTc1MzAuMFs6InlwIixdOTIwMVs6InNwZXRzIiwiLnN0bmVpY2lmZmVvYyAxICsgbSArIG4gc2FoIHRjdWRvcnAgZWhUIC5zbm9pdGFjaWxwaXRsdW0gMTQ0IHRzb20gdGEgOmVjbm8gUSBmbyBzdG5laWNpZmZlb2MgMSArIG0gZWh0IGZvIGhjYWUgc3RlZW0gUCBmbyBzdG5laWNpZmZlb2MgMSArIG4gZWh0IGZvIGhjYUUgLnNlZXJnZWQgb3d0IGVodCBlcmEgbSBkbmEgbiI6InlodyIsIiltICsgbihPIjoiZWNhcHMiLCIpbSC3wiBuKE8iOiJlbWl0IiwiblwpKXEobGFpbW9ueWxvUCAqIClwKGxhaW1vbnlsb1AodG5pcnBuXG5cblwpKWMuZmxlcyArIF0xIC0gKWMuZmxlcyhuZWxbICxydHMocGFtKG5pb2ouIlwgIlwgbnJ1dGVyICAgICAgICBuXDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cKXRjdWRvcnAobGFpbW9ueWxvUCBucnV0ZXIgICAgICAgIG5cYiAqIGEgPSsgXWogKyBpW3RjdWRvcnAgICAgICAgICAgICAgICAgblw6KWMucmVodG8oZXRhcmVtdW5lIG5pIGIgLGogcm9mICAgICAgICAgICAgblw6KWMuZmxlcyhldGFyZW11bmUgbmkgYSAsaSByb2YgICAgICAgIG5cKTEgLSApYy5yZWh0byhuZWwgKyApYy5mbGVzKG5lbCggKiBdMFsgPSB0Y3Vkb3JwICAgICAgICBuXCogcm90YXJlcG8gZWh0ICMgICAgICAgICAgICAgIDopcmVodG8gLGZsZXMoX19sdW1fXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX19sdW1fXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},504:{x:"Overload `/` to return the polynomial quotient when P is divided by Q.",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives Q in the same format.",out:"Print degree then coefficients from highest to lowest. Represent zero as 0 0. Print `UNDEFINED` for a zero divisor.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 20. The leading coefficient is nonzero unless n = 0.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
m = int(data[n + 2])
q = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order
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
1 1 -1`,"19 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1","one"],["Everything on one line","1 1 2 2 1 0 -1","0 0","layout"],["One value on each line",`1
1
2
2
1
0
-1`,"0 0","layout"],["Text where a number should be",`1 1 2
2 1 0 five`,0,"bad"],["Almost a number",`1 1 2
2.0 1 0 -1`,0,"bad"]],s:"fTYxOiJ0c2V0IiwwOiJmZXIiLF19XTMxMS4wWzoieXAiLF01MTAzWzoic3BldHMiLCIuMCB5bGxhZXIgc2kgMCBmbyByZWRuaWFtZXIgYSBvcyAsdGNheGUgdG5laWNpZmZlb2MgeXJldmUgcGVlayBzbm9pdGNhckYgLjAyID0gbiByb2YgZG5payBzaWh0IGZvIHNwZXRzIDEyMSB0c29tIHRhIDpzbXJldCAxICsgbSBzdGNhcnRidXMgZW5vIGhjYWUgZG5hICxzZG51b3IgMSArIG0gkojiIG4gc2VrYXQgbm9pc2l2aWQgZ25vTCAuc2VlcmdlZCBvd3QgZWh0IGVyYSBtIGRuYSBuIjoieWh3IiwiKW0gKyBuKE8iOiJlY2FwcyIsIiltILfCIG4oTyI6ImVtaXQiLCJuXCkpcShsYWltb255bG9QIC8gKXAobGFpbW9ueWxvUCh0bmlycCAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXDpdMFsgPT0gcSBmaW5cblxuXCkpXWMuZmxlcyBuaSBjIHJvZiApYyh0YW9sZlsgKyBdMSAtICljLmZsZXMobmVsWyAscnRzKHBhbShuaW9qLiJcICJcIG5ydXRlciAgICAgICAgblw6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXCldMFsgcm8gdG5laXRvdXEobGFpbW9ueWxvUCBucnV0ZXIgICAgICAgIG5cd29uIGVub2cgc2kgcmV3b3AgdHNlaGdpaCBzdGkgIyAgICAgICAgICAgICAgICAgICAgKTAocG9wLnRzZXIgICAgICAgICAgICBuXF1pW2MucmVodG8gKiBmID0tIF1pW3RzZXIgICAgICAgICAgICAgICAgblw6KSljLnJlaHRvKG5lbChlZ25hciBuaSBpIHJvZiAgICAgICAgICAgIG5cKWYoZG5lcHBhLnRuZWl0b3VxICAgICAgICAgICAgblx0bmVpdG91cSBlaHQgZm8gdG5laWNpZmZlb2MgdHhlbiBlaHQgIyAgICAgICBdMFtjLnJlaHRvIC8gXTBbdHNlciA9IGYgICAgICAgICAgICBuXDopYy5yZWh0byhuZWwgPT4gKXRzZXIobmVsIGVsaWh3ICAgICAgICBuXF1bID0gdG5laXRvdXEgICAgICAgIG5cXWMuZmxlcyBuaSBjIHJvZiApYyhub2l0Y2FyRlsgPSB0c2VyICAgICAgICBuXG5vaXNpdmlkIGdub2wgOi8gcm90YXJlcG8gZWh0ICMgICAgICAgICAgOilyZWh0byAsZmxlcyhfX3ZpZGV1cnRfXyBmZWQgICAgblxuXHN0bmVpY2lmZmVvYyA9IGMuZmxlcyAgICAgICAgblxdOjFbc3RuZWljaWZmZW9jID0gc3RuZWljaWZmZW9jICAgICAgICAgICAgblw6MCA9PSBdMFtzdG5laWNpZmZlb2MgZG5hIDEgPiApc3RuZWljaWZmZW9jKG5lbCBlbGlodyAgICAgICAgblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICMgICAgICA6KXN0bmVpY2lmZmVvYyAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bGFpbW9ueWxvUCBzc2FsY25cblxuXHJlZHJvIGVtYXMgZWh0IG5pICxRICMgICkpXTQgKyBtICsgbjozICsgblthdGFkICx0bmkocGFtKHRzaWwgPSBxblwpXTIgKyBuW2F0YWQodG5pID0gbW5cdG5hdHNub2MgZWh0IG90IG53b2QgcmV3b3AgdHNlaGdpaCBlaHQgbW9yZiAsUCAjICAgICAgKSldMiArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBwblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJfX3ZpZGV1cnRfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},505:{x:"Find all real zeros of P on [l, r].",in:"Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀. Line 2 gives integers l, r.",out:"Print distinct real roots in ascending order, or `ALL` for an identity, `NONE` for no roots.",lim:"Each coefficient aⱼ is an integer with −100 ≤ aⱼ ≤ 100. 0 ≤ n ≤ 8. The leading coefficient is nonzero unless n = 0. −1000 ≤ l < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
p = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant
l, r = map(int, data[n + 2:n + 4])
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
-1 1`,"0"],["Seven roots, one of them twice",`8 1 0 -14 0 49 0 -36 0 0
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
3`,"2","layout"],["Text where a number should be",`2 1 -4 4
0 abc`,0,"bad"],["Almost a number",`2 1 -4 12x
0 3`,0,"bad"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTEuNzFbOiJ5cCIsXTcwNTM1M1s6InNwZXRzIiwiLreB4ruB4jAxIG5haHQgcmV0cm9ocyAwMDAsMiBodGduZWwgZm8gbGF2cmV0bmkgbmEgZWthbSBoY2lodyAsc2duaXZsYWggNTMgPSBoIHNla2F0IHN0b29yIG4gdHNvbSB0YSBmbyBoY2FFIC5lY2l3dCB0bnVvYyByZWh0ZWdvdCBlc29sYyB5cmV2IHN0b29yIG93dCBkbmEgLGVjbm8gc3RudW9jIHN0YWVwZXIgdGFodCB0b29yIGEgOnlsdGNheGUgc3RudW9jIHRJIC5zcGV0cyAyL7LCbiB0dW9iYSBzZWthdCB0bmlvcCBhIG90IHB1IHN0b29yIGVodCBnbml0bnVvYyBvcyAsbiB0c29tIHRhIGVlcmdlZCBmbyBzbGFpbW9ueWxvcCAxICsgbiB0c29tIHRhIHNhaCBuaWFoYyBzJ21ydXRTIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIps8JuILfCIGgoTyI6ImVtaXQiLCJuXCkpXSJcRU5PTiJcWyBybyBzdG9vcigqKHRuaXJwICAgIG5cKSloZ2loKHRhb2xmKGRuZXBwYS5zdG9vciAgICAgICAgblxlbGRkaW0gPSB3b2wgICAgICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgICAgIG5cZWxkZGltID0gaGdpaCAgICAgICAgICAgICAgICBuXDprID0+ICllbGRkaW0oc2VnbmFoYyAtIHRyYXRzIGZpICAgICAgICAgICAgblwyIC8gKWhnaWggKyB3b2woID0gZWxkZGltICAgICAgICAgICAgblxzdG9vciBlc2VodCBmbyBodC1rIGVodCBzZGxvaCB0YWh0IGxhdnJldG5pIGVodCBldmxhaCAjICA6KTUzKGVnbmFyIG5pIF8gcm9mICAgICAgICBuXClyKG5vaXRjYXJGICwpbChub2l0Y2FyRiA9IGhnaWggLHdvbCAgICAgICAgblx4IG90IHB1ICxsIHJldGZhIHN0b29yIGZvIHJlYm11biBlaHQgPSApeChzZWduYWhjIC0gdHJhdHMgIyAgICAgOikxICsgKXIoc2VnbmFoYyAtIHRyYXRzICwxKGVnbmFyIG5pIGsgcm9mICAgIG5cKWwoc2VnbmFoYyA9IHRyYXRzICAgIG5cXVsgZXNsZSAwID09IClsICxwKGV1bGF2IGZpIF1sWyA9IHN0b29yICAgIG5cXW5pYWhjIG5pIGMgcm9mIF0wWylub21tb2MgLGMoZWRpdmlkWyA9IG5pYWhjICAgIG5cdGFlcGVyIHRhaHQgc3Rvb3IgbW9yZiBzZW1vYyB0aSA6ZXJhaHMgZXZpdGF2aXJlZCBzdGkgZG5hIFAgdGFodyAjICAgICAgIF0xLVtuaWFoYyA9IG5vbW1vYyAgICBuXClddHNlciBuaSBjIHJvZiBjLVsoZG5lcHBhLm5pYWhjICAgICAgICBuXGthZXJiICAgICAgICAgICAgblw6dHNlciB0b24gZmkgICAgICAgIG5cXTFbKV0xLVtuaWFoYyAsXTItW25pYWhjKGVkaXZpZCA9IHRzZXIgICAgICAgIG5cOmV1clQgZWxpaHcgICAgblxdXSluKGVnbmFyIG5pIGkgcm9mIClpIC0gbiggKiBdaVtwWyAscFsgPSBuaWFoYyAgICBuXC5ub2lzaXZpZCBoY2FlIGZvIHJlZG5pYW1lciBlaHQgc3VuaW0gbmVodCBkbmEgLGV2aXRhdmlyZWQgc3RpICxQIDpuaWFoYyBzJ21ydXRTICMgICAgblw6ZXNsZW5cKSJcRU5PTiJcKHRuaXJwICAgIG5cOjAgPT0gbiBmaWxlblwpIlxMTEEiXCh0bmlycCAgICBuXDpdMFsgPT0gcCBmaW5cblxuXCliID0hIGEgZmkgKV06MVtzbmdpcyAsc25naXMocGl6IG5pIGIgLGEgcm9mIDEobXVzIG5ydXRlciAgICBuXF0wID0hIHYgZmkgKW5pYWhjIG5pIGMgcm9mICl4ICxjKGV1bGF2KCBuaSB2IHJvZiAwID4gdlsgPSBzbmdpcyAgICBuXHNvcmV6IGduaXBwaWtzICx4IHRhIG5pYWhjIGVodCBnbm9sYSBzZWduYWhjIG5naXMgZWh0IG5ldGZvIHdvaCAjICAgICAgICAgICAgICA6KXgoc2VnbmFoYyBmZWRuXG5cblxsYXRvdCBucnV0ZXIgICAgblxjICsgeCAqIGxhdG90ID0gbGF0b3QgICAgICAgIG5cOnAgbmkgYyByb2YgICAgblwwID0gbGF0b3QgICAgblxlbHVyIHMncmVucm9IICMgICAgICAgICAgICAgOil4ICxwKGV1bGF2IGZlZG5cblxuXHRzZXIgLHRuZWl0b3VxIG5ydXRlciAgICBuXCkwKHBvcC50c2VyICAgICAgICBuXDowID09IF0wW3RzZXIgZG5hIHRzZXIgZWxpaHcgICAgblwpMChwb3AudHNlciAgICAgICAgblxdaVtxICogZiA9LSBdaVt0c2VyICAgICAgICAgICAgblw6KSlxKG5lbChlZ25hciBuaSBpIHJvZiAgICAgICAgblwpZihkbmVwcGEudG5laXRvdXEgICAgICAgIG5cXTBbcSAvIF0wW3RzZXIgPSBmICAgICAgICBuXDopcShuZWwgPT4gKXRzZXIobmVsIGVsaWh3ICAgIG5cXVsgPSB0bmVpdG91cSAgICBuXF1wIG5pIGMgcm9mICljKG5vaXRjYXJGWyA9IHRzZXIgICAgblx0bm9yZiBuaSBzb3JleiB0dW9odGl3IHJlZG5pYW1lciBlaHQgZG5hIHRuZWl0b3VxIGVodCA6bm9pc2l2aWQgZ25vbCAjICAgICAgICAgICAgOilxICxwKGVkaXZpZCBmZWRuXG5cblwpXTQgKyBuOjIgKyBuW2F0YWQgLHRuaShwYW0gPSByICxsblx0bmF0c25vYyBlaHQgb3QgbndvZCByZXdvcCB0c2VoZ2loIGVodCBtb3JmICxQICMgICAgICApKV0yICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHBuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImxhdnJldG5pIGVodCBldmxhaCBuZWh0ICxuaWFoYyBzJ21ydXRTIGh0aXcgc3Rvb3IgdG51b0MiOiJ0IntbOiJ0c2lsIns="},506:{x:"Write the fraction in lowest terms.",in:"Integers p, q representing p/q.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["The fraction has a zero numerator","0 5","0 1"],["Reducible","-6 8","-3 4"],["Negative divisor","3 -4","-3 4"],["Both fields equal one","1 1","1 1"],["Negative integer","-1 1","-1 1"],["Zero with a negative denominator","0 -1","0 1"],["Small positive","1 1000000","1 1000000"],["Top numerator bound","1000000 1","1000000 1"],["Both fields are negative","-2 -4","1 2"],["Reducible with negative denominator","12 -18","-2 3"],["Proper fraction","2 3","2 3"],["Equal parts","8 8","1 1"],["Zero reducible","0 10","0 1"],["Both fields at their lower limit","-1000000 -1000000","1 1","min"],["Negative values","-7 -3","7 3","neg"],["Largest allowed values","1000000 1000000","1 1","max"],["Largest and smallest values in turn","1000000 -1000000","-1 1","max"],["Smallest and largest values in turn","-1000000 1000000","-1 1","neg"],["One value on each line",`0
5`,"0 1","layout"],["Extra spaces and blank lines",`
0   5
`,"0 1","layout"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 3.5",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpcSAscChlY3VkZXIqKHRuaXJwblxuXG5cZyAvLyBxICxnIC8vIHAgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5ccm90YW5pbW9uZWQgZXZpdGlzb3AgYSBodGl3ICxzbXJldCB0c2V3b2wgIyAgICAgICAgICAgIDopcSAscChlY3VkZXIgZmVkblxuXG5cKV0yOlthdGFkICx0bmkocGFtID0gcSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJkY2cgcmllaHQgeWIgaHRvYiBlZGl2aUQiOiJ0IntbOiJ0c2lsIns="},507:{x:"Compute the sum of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","0 1"],["The first value is zero","0 -3 4 5","4 5"],["A denominator is negative","1 3 2 -5","-1 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","1 1"],["Coprime denominators","1 3 1 7","10 21"],["Both negative","-1 2 -5 6","-4 3"],["Negative denominators","6 -8 7 -3","-37 12"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000001 1000000"],["Exactly one negative denominator","-2 3 9 -6","-13 6"],["Negative values","-7 -3 -12 -1","43 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","2 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","2 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","-2 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","-2 1","neg"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["Text where a number should be","0 1 0 two",0,"bad"],["Almost a number","0 1 1O 1",0,"bad"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF0xMDJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIC5zbXJldCB0c2V3b2wgbmkgdGx1c2VyIGVodCBzcGVlayBzeWF3bGEgZG5hIHNlbHVyIGVtYXMgZWh0IGh0aXcgc2tyb3cgbm9pdGNhckYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClyb3Rhbmltb25lZC50bHVzZXIgLHJvdGFyZW11bi50bHVzZXIodG5pcnBuXCl2ICx1KG5vaXRjYXJGICsgKXEgLHAobm9pdGNhckYgPSB0bHVzZXJuXG5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2Qgbm9pdGNhckYgcydub2h0eVAgdGVMIjoidCJ7LH1dNjEwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHEgKiB1ICsgdiAqIHAoZWN1ZGVyKih0bmlycG5cblxuXGcgLy8gcSAsZyAvLyBwIG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgaHRpdyAsc21yZXQgdHNld29sICMgICAgICAgICAgICA6KXEgLHAoZWN1ZGVyIGZlZG5cblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWN1ZGVyIG5laHQgLGVsdXIgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},508:{x:"Compute the difference of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","1 1"],["The first value is zero","0 -3 4 5","-4 5"],["A denominator is negative","1 3 2 -5","11 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","-1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","0 1"],["Coprime denominators","1 3 1 7","4 21"],["Both negative","-1 2 -5 6","1 3"],["Negative denominators","6 -8 7 -3","19 12"],["Equivalent signs","-1 -2 1 2","0 1"],["Limits","1000000 1 1 1000000","999999999999 1000000"],["Exactly one negative denominator","-2 3 9 -6","5 6"],["Negative values","-7 -3 -12 -1","-29 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","0 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","0 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","0 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","0 1","neg"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["Text where a number should be","0 1 0 hello",0,"bad"],["Almost a number","0 1 --4 1",0,"bad"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNjIwMC4wWzoieXAiLF0xMDJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIC5zbXJldCB0c2V3b2wgbmkgdGx1c2VyIGVodCBzcGVlayBzeWF3bGEgZG5hIHNlbHVyIGVtYXMgZWh0IGh0aXcgc2tyb3cgbm9pdGNhckYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClyb3Rhbmltb25lZC50bHVzZXIgLHJvdGFyZW11bi50bHVzZXIodG5pcnBuXCl2ICx1KG5vaXRjYXJGIC0gKXEgLHAobm9pdGNhckYgPSB0bHVzZXJuXG5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2Qgbm9pdGNhckYgcydub2h0eVAgdGVMIjoidCJ7LH1dNjEwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHEgKiB1IC0gdiAqIHAoZWN1ZGVyKih0bmlycG5cblxuXGcgLy8gcSAsZyAvLyBwIG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgaHRpdyAsc21yZXQgdHNld29sICMgICAgICAgICAgICA6KXEgLHAoZWN1ZGVyIGZlZG5cblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiZWN1ZGVyIG5laHQgLGVsdXIgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},509:{x:"Compute the product of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","-1 4"],["The first value is zero","0 -3 4 5","0 1"],["A denominator is negative","1 3 2 -5","-2 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","0 1"],["Equivalent values","1 2 2 4","1 4"],["Coprime denominators","1 3 1 7","1 21"],["Both negative","-1 2 -5 6","5 12"],["Negative denominators","6 -8 7 -3","7 4"],["Equivalent signs","-1 -2 1 2","1 4"],["Limits","1000000 1 1 1000000","1 1"],["Exactly one negative denominator","-2 3 9 -6","1 1"],["Negative values","-7 -3 -12 -1","28 1","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["Text where a number should be","0 1 0 ?",0,"bad"],["Almost a number","0 1 5a 1",0,"bad"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF0xMDJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIC5zbXJldCB0c2V3b2wgbmkgdGx1c2VyIGVodCBzcGVlayBzeWF3bGEgZG5hIHNlbHVyIGVtYXMgZWh0IGh0aXcgc2tyb3cgbm9pdGNhckYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClyb3Rhbmltb25lZC50bHVzZXIgLHJvdGFyZW11bi50bHVzZXIodG5pcnBuXCl2ICx1KG5vaXRjYXJGICogKXEgLHAobm9pdGNhckYgPSB0bHVzZXJuXG5cKV00OlthdGFkICx0bmkocGFtID0gdiAsdSAscSAscG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwidGkgb2Qgbm9pdGNhckYgcydub2h0eVAgdGVMIjoidCJ7LH1dNzIwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAqIHEgLHUgKiBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVjdWRlciBuZWh0ICxlbHVyIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},510:{x:"Compute the quotient of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero. Print `UNDEFINED` for a zero divisor.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["A zero divisor is undefined","1 2 0 5","UNDEFINED"],["A zero dividend gives canonical zero","0 3 -1 2","0 1"],["The result carries a negative sign","3 -4 5 6","-9 10"],["Both zero","0 1 0 1","UNDEFINED"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","UNDEFINED"],["Equivalent values","1 2 2 4","1 1"],["Opposites","1 2 -1 2","-1 1"],["Coprime denominators","1 3 1 7","7 3"],["Both negative","-1 2 -5 6","3 5"],["Negative denominators","6 -8 7 -3","9 28"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000000 1"],["Exactly one negative denominator","-2 3 9 -6","4 9"],["Negative values","-7 -3 -12 -1","7 36","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["One value on each line",`1
2
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
1   2   0   5
`,"UNDEFINED","layout"],["Text where a number should be","1 2 0 five",0,"bad"],["Almost a number","1 2 2.0 5",0,"bad"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTY0MDAuMFs6InlwIixdNTAyWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViAuc21yZXQgdHNld29sIG5pIHRsdXNlciBlaHQgc3BlZWsgc3lhd2xhIGRuYSBzZWx1ciBlbWFzIGVodCBodGl3IHNrcm93IG5vaXRjYXJGIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0Iiwiblwpcm90YW5pbW9uZWQudGx1c2VyICxyb3RhcmVtdW4udGx1c2VyKHRuaXJwICAgIG5cKXYgLHUobm9pdGNhckYgLyApcSAscChub2l0Y2FyRiA9IHRsdXNlciAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXG9yZXogeWIgbm9pc2l2aWQgIyAgICAgICAgICAgICAgICAgICA6MCA9PSB1IGZpblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInRpIG9kIG5vaXRjYXJGIHMnbm9odHlQIHRlTCI6InQieyx9XTgyMDAuMFs6InlwIixdMTFbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0IiwiblwpKXUgKiBxICx2ICogcChlY3VkZXIqKHRuaXJwICAgIG5cOmVzbGVuXCkiXERFTklGRUROVSJcKHRuaXJwICAgIG5cb3JleiB5YiBub2lzaXZpZCAjICAgICAgICAgICAgICAgICAgIDowID09IHUgZmluXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImVjdWRlciBuZWh0ICxlbHVyIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},511:{x:"Are the numerator and denominator coprime? Either denominator sign is allowed.",in:"Integers p, q representing p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["Zero","0 -1","1"],["Reducible","2 4","0"],["Coprime","-3 5","1"],["Both fields equal one","1 1","1"],["Negative integer","-1 1","1"],["Small positive","1 1000000","1"],["Top numerator bound","1000000 1","1"],["Both fields are negative","-2 -4","0"],["Reducible with negative denominator","12 -18","0"],["Proper fraction","2 3","1"],["Equal parts","8 8","0"],["Zero reducible","0 10","0"],["Both fields at their lower limit","-1000000 -1000000","0","min"],["Negative values","-7 -3","1","neg"],["Largest allowed values","1000000 1000000","0","max"],["Largest and smallest values in turn","1000000 -1000000","0","max"],["Smallest and largest values in turn","-1000000 1000000","0","neg"],["One value on each line",`2
4`,"0","layout"],["Extra spaces and blank lines",`
2   4
`,"0","layout"],["Text where a number should be","2 abc",0,"bad"],["Almost a number","2 12x",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cc25naXMgc2Vyb25naSBkY2cgIyAgICkwIGVzbGUgMSA9PSApcSAscChkY2cgZmkgMSh0bmlycG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIjEgZWIgdHN1bSBkY2cgZWhUIjoidCJ7WzoidHNpbCJ7"},512:{x:"Express the two fractions using their smallest shared positive denominator.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the first numerator, second numerator and common denominator.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","1 -1 2"],["The first value is zero","0 -3 4 5","0 4 5"],["A denominator is negative","1 3 2 -5","5 -6 15"],["Both zero","0 1 0 1","0 0 1"],["The first value is zero","0 2 1 2","0 1 2"],["The second value is zero","1 2 0 1","1 0 2"],["Equivalent values","1 2 2 4","1 1 2"],["Coprime denominators","1 3 1 7","7 3 21"],["Both negative","-1 2 -5 6","-3 -5 6"],["Negative denominators","6 -8 7 -3","-9 -28 12"],["Equivalent signs","-1 -2 1 2","1 1 2"],["Limits","1000000 1 1 1000000","1000000000000 1 1000000"],["Exactly one negative denominator","-2 3 9 -6","-4 -9 6"],["Negative values","-7 -3 -12 -1","7 36 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","-1 -1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","-1 -1 1","neg"],["One value on each line",`0
1
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 0 1","layout"],["Text where a number should be","0 1 0 x",0,"bad"],["Almost a number","0 1 3.5 1",0,"bad"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dMTIwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXClodG9iICwpdiAvLyBodG9iKCAqIHUgLClxIC8vIGh0b2IoICogcCh0bmlycG5cc3JvdGFuaW1vbmVkIGVodCBmbyBlbHBpdGx1bSBub21tb2MgdHNhZWwgZWh0ICMgICAgKXYgLHEoZGNnIC8vIHYgKiBxID0gaHRvYm5cKXYgLHUoZWN1ZGVyID0gdiAsdW5cKXEgLHAoZWN1ZGVyID0gcSAscG5cblxuXGcgLy8gcSAsZyAvLyBwIG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgaHRpdyAsc21yZXQgdHNld29sICMgICAgICAgICAgICA6KXEgLHAoZWN1ZGVyIGZlZG5cblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwibWNsIGVodCBlc3UgbmVodCAsZWN1ZGVSIjoidCJ7WzoidHNpbCJ7"},513:{x:"Is the fraction strictly positive?",in:"Integers p, q representing p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["Zero","0 5","0"],["Negative","-6 8","0"],["Two negative signs","-3 -4","1"],["Both fields equal one","1 1","1"],["Negative integer","-1 1","0"],["Zero with a negative denominator","0 -1","0"],["Small positive","1 1000000","1"],["Top numerator bound","1000000 1","1"],["Both fields are negative","-2 -4","1"],["Reducible with negative denominator","12 -18","0"],["Proper fraction","2 3","1"],["Equal parts","8 8","1"],["Zero reducible","0 10","0"],["Both fields at their lower limit","-1000000 -1000000","1","min"],["Negative values","-7 -3","1","neg"],["Largest allowed values","1000000 1000000","1","max"],["Largest and smallest values in turn","1000000 -1000000","0","max"],["Smallest and largest values in turn","-1000000 1000000","0","neg"],["One value on each line",`0
5`,"0","layout"],["Extra spaces and blank lines",`
0   5
`,"0","layout"],["Text where a number should be","0 two",0,"bad"],["Almost a number","0 1O",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXGV2aXRhZ2VuIGh0b2Igcm8gZXZpdGlzb3AgaHRvYiAjICApMCBlc2xlIDAgPiBxICogcCBmaSAxKHRuaXJwblxuXCldMjpbYXRhZCAsdG5pKHBhbSA9IHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbmdpcyBlaHQgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},514:{x:"Is the fraction strictly negative?",in:"Integers p, q representing p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["Zero","0 5","0"],["Negative","-6 8","1"],["Two negative signs","-3 -4","0"],["Both fields equal one","1 1","0"],["Negative integer","-1 1","1"],["Zero with a negative denominator","0 -1","0"],["Small positive","1 1000000","0"],["Top numerator bound","1000000 1","0"],["Both fields are negative","-2 -4","0"],["Reducible with negative denominator","12 -18","1"],["Proper fraction","2 3","0"],["Equal parts","8 8","0"],["Zero reducible","0 10","0"],["Both fields at their lower limit","-1000000 -1000000","0","min"],["Negative values","-7 -3","0","neg"],["Largest allowed values","1000000 1000000","0","max"],["Largest and smallest values in turn","1000000 -1000000","1","max"],["Smallest and largest values in turn","-1000000 1000000","1","neg"],["One value on each line",`0
5`,"0","layout"],["Extra spaces and blank lines",`
0   5
`,"0","layout"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTAwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXGV2aXRhZ2VuIHNpIG1laHQgZm8gZW5vIHlsdGNheGUgIyAgKTAgZXNsZSAwIDwgcSAqIHAgZmkgMSh0bmlycG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},515:{x:"Compare the first fraction with the second.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print −1, 0 or 1 for less than, equal or greater than.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["Equal","1 2 2 4","0"],["Smaller","1 -3 1 2","-1"],["Larger","2 3 -1 -2","1"],["Both zero","0 1 0 1","0"],["The first value is zero","0 2 1 2","-1"],["The second value is zero","1 2 0 1","1"],["Opposites","1 2 -1 2","1"],["Coprime denominators","1 3 1 7","1"],["Both negative","-1 2 -5 6","1"],["Negative denominators","6 -8 7 -3","1"],["Equivalent signs","-1 -2 1 2","0"],["Limits","1000000 1 1 1000000","1"],["Exactly one negative denominator","-2 3 9 -6","1"],["Negative values","-7 -3 -12 -1","-1","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","0","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","0","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","0","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","0","neg"],["Almost equal fractions","999999 1000000 999998 999999","1","max"],["One value on each line",`1
2
2
4`,"0","layout"],["Extra spaces and blank lines",`
1   2   2   4
`,"0","layout"],["Text where a number should be","1 2 2 ?",0,"bad"],["Almost a number","1 2 5a 4",0,"bad"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF05Wzoic3BldHMiLCIudGFvbGYgZW1hcyBlaHQgb3Qgc25vaXRjYXJmIHRuZXJlZmZpZCBvd3QgZG51b3IgZGx1b2MgdHNyaWYgZ25pZGl2aWQgO3lsdGNheGUgZXJhcG1vYyBzcmVibXVuIGVsb2hXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cMCBzYSBlc2xhRiBkbmEgMSBzYSBzdG51b2MgZXVyVCAjICAgICkpdGhnaXIgPCB0ZmVsKCAtICl0aGdpciA+IHRmZWwoKHRuaXJwblxxICogdSAsdiAqIHAgPSB0aGdpciAsdGZlbG5cdi0gLHUtID0gdiAsdSAgICBuXDowIDwgdiBmaW5ccS0gLHAtID0gcSAscCAgICBuXGV2aXRpc29wIHNyb3Rhbmltb25lZCBodG9iIGVrYW0gIyAgICAgICAgICAgICAgICAgICAgOjAgPCBxIGZpblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bHBpdGx1bS1zc29yQyI6InQie1s6InRzaWwiew=="},516:{x:"Overload `+` to compute the sum of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","0 1"],["The first value is zero","0 -3 4 5","4 5"],["A denominator is negative","1 3 2 -5","-1 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","1 1"],["Coprime denominators","1 3 1 7","10 21"],["Both negative","-1 2 -5 6","-4 3"],["Negative denominators","6 -8 7 -3","-37 12"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000001 1000000"],["Exactly one negative denominator","-2 3 9 -6","-13 6"],["Negative values","-7 -3 -12 -1","43 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","2 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","2 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","-2 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","-2 1","neg"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["Text where a number should be","0 1 0 five",0,"bad"],["Almost a number","0 1 2.0 1",0,"bad"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAsdShub2l0Y2FyRiArIClxICxwKG5vaXRjYXJGKHRuaXJwblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpcS5yZWh0byAqIHEuZmxlcyAscS5mbGVzICogcC5yZWh0byArIHEucmVodG8gKiBwLmZsZXMobm9pdGNhckYgbnJ1dGVyICAgICAgICBuXCsgcm90YXJlcG8gZWh0ICMgICAgOilyZWh0byAsZmxlcyhfX2RkYV9fIGZlZCAgICBuXG5cZyAvLyBxID0gcS5mbGVzICAgICAgICBuXGcgLy8gcCA9IHAuZmxlcyAgICAgICAgblwpcSAscChkY2cgPSBnICAgICAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgICAgICBuXDowIDwgcSBmaSAgICAgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGRuYSBzbXJldCB0c2V3b2wgcGVlayAjICAgIDopcSAscCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bm9pdGNhckYgc3NhbGNuXG5cblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fZGRhX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},517:{x:"Overload `-` to compute the difference of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","1 1"],["The first value is zero","0 -3 4 5","-4 5"],["A denominator is negative","1 3 2 -5","11 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","-1 2"],["The second value is zero","1 2 0 1","1 2"],["Equivalent values","1 2 2 4","0 1"],["Coprime denominators","1 3 1 7","4 21"],["Both negative","-1 2 -5 6","1 3"],["Negative denominators","6 -8 7 -3","19 12"],["Equivalent signs","-1 -2 1 2","0 1"],["Limits","1000000 1 1 1000000","999999999999 1000000"],["Exactly one negative denominator","-2 3 9 -6","5 6"],["Negative values","-7 -3 -12 -1","-29 3","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","0 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","0 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","0 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","0 1","neg"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["Text where a number should be","0 1 0 abc",0,"bad"],["Almost a number","0 1 12x 1",0,"bad"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNjUwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAsdShub2l0Y2FyRiAtIClxICxwKG5vaXRjYXJGKHRuaXJwblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpcS5yZWh0byAqIHEuZmxlcyAscS5mbGVzICogcC5yZWh0byAtIHEucmVodG8gKiBwLmZsZXMobm9pdGNhckYgbnJ1dGVyICAgICAgICBuXC0gcm90YXJlcG8gZWh0ICMgICAgOilyZWh0byAsZmxlcyhfX2J1c19fIGZlZCAgICBuXG5cZyAvLyBxID0gcS5mbGVzICAgICAgICBuXGcgLy8gcCA9IHAuZmxlcyAgICAgICAgblwpcSAscChkY2cgPSBnICAgICAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgICAgICBuXDowIDwgcSBmaSAgICAgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGRuYSBzbXJldCB0c2V3b2wgcGVlayAjICAgIDopcSAscCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bm9pdGNhckYgc3NhbGNuXG5cblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fYnVzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},518:{x:"Overload `*` to compute the product of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["The values are additive inverses","1 2 -1 2","-1 4"],["The first value is zero","0 -3 4 5","0 1"],["A denominator is negative","1 3 2 -5","-2 15"],["Both zero","0 1 0 1","0 1"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","0 1"],["Equivalent values","1 2 2 4","1 4"],["Coprime denominators","1 3 1 7","1 21"],["Both negative","-1 2 -5 6","5 12"],["Negative denominators","6 -8 7 -3","7 4"],["Equivalent signs","-1 -2 1 2","1 4"],["Limits","1000000 1 1 1000000","1 1"],["Exactly one negative denominator","-2 3 9 -6","1 1"],["Negative values","-7 -3 -12 -1","28 1","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["One value on each line",`0
1
0
1`,"0 1","layout"],["Extra spaces and blank lines",`
0   1   0   1
`,"0 1","layout"],["Text where a number should be","0 1 0 x",0,"bad"],["Almost a number","0 1 3.5 1",0,"bad"]],s:"fTk6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF01Mls6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpdiAsdShub2l0Y2FyRiAqIClxICxwKG5vaXRjYXJGKHRuaXJwblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpcS5yZWh0byAqIHEuZmxlcyAscC5yZWh0byAqIHAuZmxlcyhub2l0Y2FyRiBucnV0ZXIgICAgICAgIG5cKiByb3RhcmVwbyBlaHQgIyAgICA6KXJlaHRvICxmbGVzKF9fbHVtX18gZmVkICAgIG5cblxnIC8vIHEgPSBxLmZsZXMgICAgICAgIG5cZyAvLyBwID0gcC5mbGVzICAgICAgICBuXClxICxwKGRjZyA9IGcgICAgICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgICAgIG5cOjAgPCBxIGZpICAgICAgICBuXHJvdGFuaW1vbmVkIGV2aXRpc29wIGEgZG5hIHNtcmV0IHRzZXdvbCBwZWVrICMgICAgOilxICxwICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpub2l0Y2FyRiBzc2FsY25cblxuXCldNDpbYXRhZCAsdG5pKHBhbSA9IHYgLHUgLHEgLHBuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwiX19sdW1fXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},519:{x:"Overload `/` to compute the quotient of the first and second fractions.",in:"Two fractions p/q, u/v as four integers p, q, u, v.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero. Print `UNDEFINED` for a zero divisor.",lim:"−10⁶ ≤ p, q, u, v ≤ 10⁶. Both q and v must be nonzero.",rd:`import sys

data = sys.stdin.read().split()
p, q, u, v = map(int, data[:4])
`,t:[["Division by zero is undefined","1 2 0 5","UNDEFINED"],["Zero dividend","0 3 -1 2","0 1"],["Negative sign","3 -4 5 6","-9 10"],["Both zero","0 1 0 1","UNDEFINED"],["The first value is zero","0 2 1 2","0 1"],["The second value is zero","1 2 0 1","UNDEFINED"],["Equivalent values","1 2 2 4","1 1"],["Opposites","1 2 -1 2","-1 1"],["Coprime denominators","1 3 1 7","7 3"],["Both negative","-1 2 -5 6","3 5"],["Negative denominators","6 -8 7 -3","9 28"],["Equivalent signs","-1 -2 1 2","1 1"],["Limits","1000000 1 1 1000000","1000000000000 1"],["Exactly one negative denominator","-2 3 9 -6","4 9"],["Negative values","-7 -3 -12 -1","7 36","neg"],["Largest allowed values","1000000 1000000 1000000 1000000","1 1","max"],["Smallest allowed values","-1000000 -1000000 -1000000 -1000000","1 1","min"],["Largest and smallest values in turn","1000000 -1000000 1000000 -1000000","1 1","max"],["Smallest and largest values in turn","-1000000 1000000 -1000000 1000000","1 1","neg"],["One value on each line",`1
2
0
5`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
1   2   0   5
`,"UNDEFINED","layout"],["Text where a number should be","1 2 0 two",0,"bad"],["Almost a number","1 2 1O 5",0,"bad"]],s:"fTAxOiJ0c2V0IiwwOiJmZXIiLF19XTY1MDAuMFs6InlwIixdNzJbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0IiwiblwpKXYgLHUobm9pdGNhckYgLyApcSAscChub2l0Y2FyRih0bmlycCAgICBuXDplc2xlblwpIlxERU5JRkVETlUiXCh0bmlycCAgICBuXG9yZXogeWIgbm9pc2l2aWQgIyAgICAgICAgICAgICAgICAgICA6MCA9PSB1IGZpblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwpcC5yZWh0byAqIHEuZmxlcyAscS5yZWh0byAqIHAuZmxlcyhub2l0Y2FyRiBucnV0ZXIgICAgICAgIG5cLyByb3RhcmVwbyBlaHQgIyAgICA6KXJlaHRvICxmbGVzKF9fdmlkZXVydF9fIGZlZCAgICBuXG5cZyAvLyBxID0gcS5mbGVzICAgICAgICBuXGcgLy8gcCA9IHAuZmxlcyAgICAgICAgblwpcSAscChkY2cgPSBnICAgICAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgICAgICBuXDowIDwgcSBmaSAgICAgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGRuYSBzbXJldCB0c2V3b2wgcGVlayAjICAgIDopcSAscCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6bm9pdGNhckYgc3NhbGNuXG5cblwpXTQ6W2F0YWQgLHRuaShwYW0gPSB2ICx1ICxxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIl9fdmlkZXVydF9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},520:{x:"Increment the fraction by one.",in:"Integers p, q representing p/q.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["Zero","0 2","1 1"],["Negative integer","-1 1","0 1"],["A denominator is negative","3 -4","1 4"],["Both fields equal one","1 1","2 1"],["Zero with a negative denominator","0 -1","1 1"],["Small positive","1 1000000","1000001 1000000"],["Top numerator bound","1000000 1","1000001 1"],["Both fields are negative","-2 -4","3 2"],["Reducible with negative denominator","12 -18","1 3"],["Proper fraction","2 3","5 3"],["Equal parts","8 8","2 1"],["Zero reducible","0 10","1 1"],["Both fields at their lower limit","-1000000 -1000000","2 1","min"],["Negative values","-7 -3","10 3","neg"],["Largest allowed values","1000000 1000000","2 1","max"],["Largest and smallest values in turn","1000000 -1000000","0 1","max"],["Smallest and largest values in turn","-1000000 1000000","0 1","neg"],["One value on each line",`0
2`,"1 1","layout"],["Extra spaces and blank lines",`
0   2
`,"1 1","layout"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --4",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXHEvcSBzaSAxICMgICAgICApKXEgLHEgKyBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInJvdGFyZW11biBlaHQgb3QgcSBkZEEiOiJ0IntbOiJ0c2lsIns="},521:{x:"Decrement the fraction by one.",in:"Integers p, q representing p/q.",out:"Print the reduced numerator and positive denominator, using 0 1 for zero.",lim:"−10⁶ ≤ p, q ≤ 10⁶, q ≠ 0.",rd:`import sys

data = sys.stdin.read().split()
p, q = map(int, data[:2])
`,t:[["Zero","0 2","-1 1"],["Negative integer","-1 1","-2 1"],["A denominator is negative","3 -4","-7 4"],["Both fields equal one","1 1","0 1"],["Zero with a negative denominator","0 -1","-1 1"],["Small positive","1 1000000","-999999 1000000"],["Top numerator bound","1000000 1","999999 1"],["Both fields are negative","-2 -4","-1 2"],["Reducible with negative denominator","12 -18","-5 3"],["Proper fraction","2 3","-1 3"],["Equal parts","8 8","0 1"],["Zero reducible","0 10","-1 1"],["Both fields at their lower limit","-1000000 -1000000","0 1","min"],["Negative values","-7 -3","4 3","neg"],["Largest allowed values","1000000 1000000","0 1","max"],["Largest and smallest values in turn","1000000 -1000000","-2 1","max"],["Smallest and largest values in turn","-1000000 1000000","-2 1","neg"],["One value on each line",`0
2`,"-1 1","layout"],["Extra spaces and blank lines",`
0   2
`,"-1 1","layout"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXHEvcSBzaSAxICMgICAgICApKXEgLHEgLSBwKGVjdWRlcioodG5pcnBuXG5cblxnIC8vIHEgLGcgLy8gcCBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxyb3Rhbmltb25lZCBldml0aXNvcCBhIGh0aXcgLHNtcmV0IHRzZXdvbCAjICAgICAgICAgICAgOilxICxwKGVjdWRlciBmZWRuXG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSBxICxwblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInJvdGFyZW11biBlaHQgbW9yZiBxIHRjYXJ0YnVTIjoidCJ7WzoidHNpbCJ7"},522:{x:"Define a mixed-number record and read it.",in:"Integers w, p, q representing w + p/q.",out:"Print the fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 five",0,"bad"],["Almost a number","0 2.0 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjMyLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClxLnJlYm11biAscC5yZWJtdW4gLHcucmVibXVuKHRuaXJwblwpcSAscCAsdyhyZWJtdU5kZXhpTSA9IHJlYm11bm5cblxuXHRuaSA6cSAgICBuXHRuaSA6cCAgICBuXHRuaSA6dyAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpXTM6W2F0YWQgLHRuaShwYW0gPSBxICxwICx3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTU0MDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcS5yZWJtdW4gLHAucmVibXVuICx3LnJlYm11bih0bmlycG5cKXEgLHAgLHcocmVibXVOZGV4aU0gPSByZWJtdW5uXG5cblxxID0gcS5mbGVzICAgICAgICBuXHAgPSBwLmZsZXMgICAgICAgIG5cdyA9IHcuZmxlcyAgICAgICAgblw6KXEgLHAgLHcgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnJlYm11TmRleGlNIHNzYWxjblxuXG5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},523:{x:"Read a mixed number and preserve all fields.",in:"Integers w, p, q representing w + p/q.",out:"Print the fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 abc",0,"bad"],["Almost a number","0 12x 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTAwLjBbOiJ5cCIsXTQxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXEucmVibXVuICxwLnJlYm11biAsdy5yZWJtdW4odG5pcnBuXClhdGFkKGRhZXIucmVibXVOZGV4aU0gPSByZWJtdW5uXG5cblwpKV0zOltzZHJvdyAsdG5pKHBhbSooc2xjIG5ydXRlciAgICAgICAgblx0dXBuaSBlaHQgZm8gc2Ryb3cgZWh0IG1vcmYgdGNlamJvIGVodCBla2FtICMgICAgOilzZHJvdyAsc2xjKGRhZXIgZmVkICAgIG5cZG9odGVtc3NhbGNAICAgIG5cblxxID0gcS5mbGVzICAgICAgICBuXHAgPSBwLmZsZXMgICAgICAgIG5cdyA9IHcuZmxlcyAgICAgICAgblw6KXEgLHAgLHcgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnJlYm11TmRleGlNIHNzYWxjblxuXG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBzZGFlciB0YWh0IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},524:{x:"Write the whole part, numerator and denominator unchanged.",in:"Integers w, p, q representing w + p/q.",out:"Print the fields in input order.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
`,t:[["Zero","0 0 1","0 0 1"],["Negative whole","-2 2 4","-2 2 4"],["Improper fraction","1 7 3","1 7 3"],["Zero over four","0 0 4","0 0 4"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","0 -1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","2 4 2"],["Both parts negative","-2 -3 4","-2 -3 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","3 12 8"],["Negative values","-7 -3 3","-7 -3 3","neg"],["Largest allowed values","10000 10000 10000","10000 10000 10000","max"],["Smallest allowed values","-10000 -10000 1","-10000 -10000 1","min"],["Largest and smallest values in turn","10000 -10000 10000","10000 -10000 10000","max"],["Smallest and largest values in turn","-10000 10000 1","-10000 10000 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 3.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODAwLjBbOiJ5cCIsXTExWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKSlxICxwICx3KHJlYm11TmRleGlNKHRuaXJwblxuXG5cIlx9cS5mbGVzeyB9cC5mbGVzeyB9dy5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5ccSA9IHEuZmxlcyAgICAgICAgblxwID0gcC5mbGVzICAgICAgICBuXHcgPSB3LmZsZXMgICAgICAgIG5cOilxICxwICx3ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDpyZWJtdU5kZXhpTSBzc2FsY25cblxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IHEgLHAgLHduXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3J0c19fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},525:{x:"Write the value in canonical mixed form.",in:"Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
`,t:[["An integer has fractional part 0/1","0 0 1","0 0 1"],["The fractional part must stay nonnegative","-2 2 4","-2 1 2"],["The fractional part exceeds one initially","1 7 3","3 1 3"],["Zero over four","0 0 4","0 0 1"],["Whole only","1 0 1","1 0 1"],["Proper","0 1 2","0 1 2"],["Negative remainder","0 -1 2","-1 1 2"],["Negative whole","-1 1 2","-1 1 2"],["Integer carry","2 4 2","4 0 1"],["Both parts negative","-2 -3 4","-3 1 4"],["Large positive","10000 1 10000","10000 1 10000"],["Smallest whole","-10000 0 1","-10000 0 1"],["Improper reducible","3 12 8","4 1 2"],["Negative values","-7 -3 3","-8 0 1","neg"],["Largest allowed values","10000 10000 10000","10001 0 1","max"],["Smallest allowed values","-10000 -10000 1","-20000 0 1","min"],["Largest and smallest values in turn","10000 -10000 10000","9999 0 1","max"],["Smallest and largest values in turn","-10000 10000 1","0 0 1","neg"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 1O 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTIwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpcSAscCArIHEgKiB3KGRleGltKih0bmlycG5cblxuXGcgLy8gcSAsZyAvLyBwICx3IG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxzcmVibXVuIGV2aXRhZ2VuIHJvZiBvc2xhIHEgPCBwID08IDAgb3MgLG53b2Qgc2RudW9yICMgICAgICApcSAscChkb212aWQgPSBwICx3ICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxzbXJldCB0c2V3b2wgbmkgbm9pdGNhcmYgcmVwb3JwIGEgZG5hIHRyYXAgZWxvaHcgYSBzYSBxL3AgZXRpcncgIyAgICAgICAgICAgICA6KXEgLHAoZGV4aW0gZmVkblxuXG5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJlY3VkZXIgbmVodCAscmVkbmlhbWVyIGh0aXcgZWRpdmlEIjoidCJ7WzoidHNpbCJ7"},526:{x:"Find the sum of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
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
10000 -10000 10000`,"9999 0 1","neg"],["Everything on one line","0 1 2 0 1 3","0 5 6","layout"],["One value on each line",`0
1
2
0
1
3`,"0 5 6","layout"],["Text where a number should be",`0 1 2
0 1 hello`,0,"bad"],["Almost a number",`0 1 2
--4 1 3`,0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTIxWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKSl2ICogcSAscSAqIHUgKyB2ICogcChkZXhpbSoodG5pcnBuXHYvdSBzYSBlbm8gZG5vY2VzIGVodCAjICAgICAgMnEgLDJwICsgMnEgKiAydyA9IHYgLHVuXHEvcCBub2l0Y2FyZiBlbm8gc2EgcmVibXVuIHRzcmlmIGVodCAjICAgICAgMXEgLDFwICsgMXEgKiAxdyA9IHEgLHBuXG5cblxnIC8vIHEgLGcgLy8gcCAsdyBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5cc3JlYm11biBldml0YWdlbiByb2Ygb3NsYSBxIDwgcCA9PCAwIG9zICxud29kIHNkbnVvciAjICAgICAgKXEgLHAoZG9tdmlkID0gcCAsdyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5cc21yZXQgdHNld29sIG5pIG5vaXRjYXJmIHJlcG9ycCBhIGRuYSB0cmFwIGVsb2h3IGEgc2EgcS9wIGV0aXJ3ICMgICAgICAgICAgICAgOilxICxwKGRleGltIGZlZG5cblxuXCldNjpbYXRhZCAsdG5pKHBhbSA9IDJxICwycCAsMncgLDFxICwxcCAsMXduXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRjYXJmIHJlcG9ycG1pIGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},527:{x:"Find the difference of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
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
10000 -10000 10000`,"-9999 0 1","neg"],["Everything on one line","0 1 2 0 1 3","0 1 6","layout"],["One value on each line",`0
1
2
0
1
3`,"0 1 6","layout"],["Text where a number should be",`0 1 2
0 1 ?`,0,"bad"],["Almost a number",`0 1 2
5a 1 3`,0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTIxWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKSl2ICogcSAscSAqIHUgLSB2ICogcChkZXhpbSoodG5pcnBuXHYvdSBzYSBlbm8gZG5vY2VzIGVodCAjICAgICAgMnEgLDJwICsgMnEgKiAydyA9IHYgLHVuXHEvcCBub2l0Y2FyZiBlbm8gc2EgcmVibXVuIHRzcmlmIGVodCAjICAgICAgMXEgLDFwICsgMXEgKiAxdyA9IHEgLHBuXG5cblxnIC8vIHEgLGcgLy8gcCAsdyBucnV0ZXIgICAgblwpcSAscChkY2cgPSBnICAgIG5cc3JlYm11biBldml0YWdlbiByb2Ygb3NsYSBxIDwgcCA9PCAwIG9zICxud29kIHNkbnVvciAjICAgICAgKXEgLHAoZG9tdmlkID0gcCAsdyAgICBuXHEtICxwLSA9IHEgLHAgICAgICAgIG5cOjAgPCBxIGZpICAgIG5cc21yZXQgdHNld29sIG5pIG5vaXRjYXJmIHJlcG9ycCBhIGRuYSB0cmFwIGVsb2h3IGEgc2EgcS9wIGV0aXJ3ICMgICAgICAgICAgICAgOilxICxwKGRleGltIGZlZG5cblxuXCldNjpbYXRhZCAsdG5pKHBhbSA9IDJxICwycCAsMncgLDFxICwxcCAsMXduXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cZGNnIHRyb3BtaSBodGFtIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic25vaXRjYXJmIHJlcG9ycG1pIGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},528:{x:"Find the product of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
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
10000 -10000 10000`,"0 0 1","neg"],["Everything on one line","0 1 2 0 1 3","0 1 6","layout"],["One value on each line",`0
1
2
0
1
3`,"0 1 6","layout"],["Text where a number should be",`0 1 2
0 1 five`,0,"bad"],["Almost a number",`0 1 2
2.0 1 3`,0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTIxWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKSl2ICogcSAsdSAqIHAoZGV4aW0qKHRuaXJwblx2L3Ugc2EgZW5vIGRub2NlcyBlaHQgIyAgICAgIDJxICwycCArIDJxICogMncgPSB2ICx1blxxL3Agbm9pdGNhcmYgZW5vIHNhIHJlYm11biB0c3JpZiBlaHQgIyAgICAgIDFxICwxcCArIDFxICogMXcgPSBxICxwblxuXG5cZyAvLyBxICxnIC8vIHAgLHcgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHNyZWJtdW4gZXZpdGFnZW4gcm9mIG9zbGEgcSA8IHAgPTwgMCBvcyAsbndvZCBzZG51b3IgIyAgICAgIClxICxwKGRvbXZpZCA9IHAgLHcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHNtcmV0IHRzZXdvbCBuaSBub2l0Y2FyZiByZXBvcnAgYSBkbmEgdHJhcCBlbG9odyBhIHNhIHEvcCBldGlydyAjICAgICAgICAgICAgIDopcSAscChkZXhpbSBmZWRuXG5cblwpXTY6W2F0YWQgLHRuaShwYW0gPSAycSAsMnAgLDJ3ICwxcSAsMXAgLDF3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNub2l0Y2FyZiByZXBvcnBtaSBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},529:{x:"Find the quotient of the first and second mixed numbers.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print w, p, q with 0 ≤ p < q and a reduced fractional part. Use 0 1 for the fractional part of an integer. Print `UNDEFINED` for division by zero.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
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
10000 -10000 10000`,"0 0 1","neg"],["Everything on one line","0 1 2 0 1 3","1 1 2","layout"],["One value on each line",`0
1
2
0
1
3`,"1 1 2","layout"],["Text where a number should be",`0 1 2
0 1 abc`,0,"bad"],["Almost a number",`0 1 2
12x 1 3`,0,"bad"]],s:"fTY6InRzZXQiLDA6ImZlciIsXX1dNjMwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLlYgZm8gdGlnaWQgaGNhZSByb2Ygc3BldHMgNSB0dW9iYSB0c29tIHRhIG5pIGRjZyBlaHQgc2RuaWYgbWh0aXJvZ2xhIHMnZGlsY3VFIGRuYSAsc2VtaXQgZm8gcmVibXVuIGRleGlmIGEgZGVpbHBpdGx1bSB0ZWcgc3JlYm11biBlaFQgLnB1IHNlbW9jIHRhaHQgcm90YW5pbW9uZWQgcm8gcm90YXJlbXVuIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpViBnb2woTyI6ImVtaXQiLCJuXCkpXSJcREVOSUZFRE5VIlxbIGVzbGUgMCA9ISB1IGZpICl1ICogcSAsdiAqIHAoZGV4aW0oKih0bmlycG5cdi91IHNhIGVubyBkbm9jZXMgZWh0ICMgICAgICAycSAsMnAgKyAycSAqIDJ3ID0gdiAsdW5ccS9wIG5vaXRjYXJmIGVubyBzYSByZWJtdW4gdHNyaWYgZWh0ICMgICAgICAxcSAsMXAgKyAxcSAqIDF3ID0gcSAscG5cblxuXGcgLy8gcSAsZyAvLyBwICx3IG5ydXRlciAgICBuXClxICxwKGRjZyA9IGcgICAgblxzcmVibXVuIGV2aXRhZ2VuIHJvZiBvc2xhIHEgPCBwID08IDAgb3MgLG53b2Qgc2RudW9yICMgICAgICApcSAscChkb212aWQgPSBwICx3ICAgIG5ccS0gLHAtID0gcSAscCAgICAgICAgblw6MCA8IHEgZmkgICAgblxzbXJldCB0c2V3b2wgbmkgbm9pdGNhcmYgcmVwb3JwIGEgZG5hIHRyYXAgZWxvaHcgYSBzYSBxL3AgZXRpcncgIyAgICAgICAgICAgICA6KXEgLHAoZGV4aW0gZmVkblxuXG5cKV02OlthdGFkICx0bmkocGFtID0gMnEgLDJwICwydyAsMXEgLDFwICwxd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGNhcmYgcmVwb3JwbWkgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},530:{x:"Is the fraction proper, nonnegative and reduced?",in:"Integers w, p, q representing w + p/q.",out:"Print 1 for yes and 0 for no.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w, p, q = map(int, data[:3])
`,t:[["Zero","0 0 1","1"],["Reducible","-2 2 4","0"],["Improper part","3 5 3","0"],["Zero over four","0 0 4","0"],["Whole only","1 0 1","1"],["Proper","0 1 2","1"],["Negative remainder","0 -1 2","0"],["Negative whole","-1 1 2","1"],["Integer carry","2 4 2","0"],["Both parts negative","-2 -3 4","0"],["Large positive","10000 1 10000","1"],["Smallest whole","-10000 0 1","1"],["Improper reducible","3 12 8","0"],["Negative values","-7 -3 3","0","neg"],["Largest allowed values","10000 10000 10000","0","max"],["Smallest allowed values","-10000 -10000 1","0","min"],["Largest and smallest values in turn","10000 -10000 10000","0","max"],["Smallest and largest values in turn","-10000 10000 1","0","neg"],["One value on each line",`0
0
1`,"1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"1","layout"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 3.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTVbOiJzcGV0cyIsIi5WIGZvIHRpZ2lkIGhjYWUgcm9mIHNwZXRzIDUgdHVvYmEgdHNvbSB0YSBuaSBkY2cgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2RpbGN1RSBkbmEgLHNlbWl0IGZvIHJlYm11biBkZXhpZiBhIGRlaWxwaXRsdW0gdGVnIHNyZWJtdW4gZWhUIC5wdSBzZW1vYyB0YWh0IHJvdGFuaW1vbmVkIHJvIHJvdGFyZW11biB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVYgZ29sKE8iOiJlbWl0IiwiblwpMCBlc2xlIDEgPT0gKXEgLHAoZGNnIGRuYSBxIDwgcCA9PCAwIGZpIDEodG5pcnBuXG5cKV0zOlthdGFkICx0bmkocGFtID0gcSAscCAsd25cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxkY2cgdHJvcG1pIGh0YW0gbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGlkbm9jIG93dCBlaHQgdHNlVCI6InQie1s6InRzaWwiew=="},531:{x:"Express both numbers with proper, nonnegative fractional parts sharing the smallest possible denominator.",in:"Two mixed numbers, one per line. Integers w, p, q representing w + p/q.",out:"Print two lines, each containing whole part, numerator and shared denominator.",lim:"−10⁴ ≤ w, p ≤ 10⁴, 1 ≤ q ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
w1, p1, q1, w2, p2, q2 = map(int, data[:6])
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
9999 0 1`,"neg"],["Everything on one line","0 1 2 0 1 3",`0 3 6
0 2 6`,"layout"],["One value on each line",`0
1
2
0
1
3`,`0 3 6
0 2 6`,"layout"],["Text where a number should be",`0 1 2
0 1 two`,0,"bad"],["Almost a number",`0 1 2
1O 1 3`,0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTAwLjBbOiJ5cCIsXTEyWzoic3BldHMiLCIuViBmbyB0aWdpZCBoY2FlIHJvZiBzcGV0cyA1IHR1b2JhIHRzb20gdGEgbmkgZGNnIGVodCBzZG5pZiBtaHRpcm9nbGEgcydkaWxjdUUgZG5hICxzZW1pdCBmbyByZWJtdW4gZGV4aWYgYSBkZWlscGl0bHVtIHRlZyBzcmVibXVuIGVoVCAucHUgc2Vtb2MgdGFodCByb3Rhbmltb25lZCBybyByb3RhcmVtdW4gdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWIGdvbChPIjoiZW1pdCIsIm5cKWh0b2IgLClxIC8vIGh0b2IoICogcCAsdyh0bmlycCAgICBuXDopZG5vY2VzICx0c3JpZiggbmkgcSAscCAsdyByb2ZuXGVscGl0bHVtIG5vbW1vYyB0c2FlbCBlaHQgIyAgICldMltkbm9jZXMgLF0yW3RzcmlmKGRjZyAvLyBdMltkbm9jZXMgKiBdMlt0c3JpZiA9IGh0b2JuXCkycSAsMnAgKyAycSAqIDJ3KGRleGltID0gZG5vY2VzblwpMXEgLDFwICsgMXEgKiAxdyhkZXhpbSA9IHRzcmlmblxuXG5cZyAvLyBxICxnIC8vIHAgLHcgbnJ1dGVyICAgIG5cKXEgLHAoZGNnID0gZyAgICBuXHNyZWJtdW4gZXZpdGFnZW4gcm9mIG9zbGEgcSA8IHAgPTwgMCBvcyAsbndvZCBzZG51b3IgIyAgICAgIClxICxwKGRvbXZpZCA9IHAgLHcgICAgblxxLSAscC0gPSBxICxwICAgICAgICBuXDowIDwgcSBmaSAgICBuXHNtcmV0IHRzZXdvbCBuaSBub2l0Y2FyZiByZXBvcnAgYSBkbmEgdHJhcCBlbG9odyBhIHNhIHEvcCBldGlydyAjICAgICAgICAgICAgIDopcSAscChkZXhpbSBmZWRuXG5cblwpXTY6W2F0YWQgLHRuaShwYW0gPSAycSAsMnAgLDJ3ICwxcSAsMXAgLDF3blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXGRjZyB0cm9wbWkgaHRhbSBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIm1jbCBlaHQgZXN1IG5laHQgLGV6aWxhbXJvTiI6InQie1s6InRzaWwiew=="},532:{x:"Define a type for a complex number with real and imaginary components.",in:"Decimals a, b for a + bi.",out:"Print the fields in input order.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
`,real:1e-6,t:[["Zero","0 0","0 0"],["Imaginary","0 -2","0 -2"],["Mixed parts","1.5 3","1.5 3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --1.5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODEuMFs6InlwIixdNDMyWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWIueiAsYS56KHRuaXJwblwpYiAsYSh4ZWxwbW9DID0gem5cblxuXHRhb2xmIDpiICAgIG5cdGFvbGYgOmEgICAgblw6eGVscG1vQyBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IGIgLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dNzQwMC4wWzoieXAiLF05Wzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWIueiAsYS56KHRuaXJwblwpYiAsYSh4ZWxwbW9DID0gem5cblxuXGIgPSBiLmZsZXMgICAgICAgIG5cYSA9IGEuZmxlcyAgICAgICAgblw6KWIgLGEgLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnhlbHBtb0Mgc3NhbGNuXG5cblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IGIgLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},533:{x:"Read a complex number with real and imaginary components.",in:"Decimals a, b for a + bi.",out:"Print the fields in input order.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
`,real:1e-6,t:[["Zero","0 0","0 0"],["Imaginary","0 -2","0 -2"],["Mixed parts","1.5 3","1.5 3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 3.5a",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzUwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCliLnogLGEueih0bmlycG5cKWF0YWQoZGFlci54ZWxwbW9DID0gem5cblxuXCkpXTI6W3Nkcm93ICx0YW9sZihwYW0qKHNsYyBucnV0ZXIgICAgICAgIG5cdHVwbmkgZWh0IGZvIHNkcm93IGVodCBtb3JmIHRjZWpibyBlaHQgZWthbSAjICAgIDopc2Ryb3cgLHNsYyhkYWVyIGZlZCAgICBuXGRvaHRlbXNzYWxjQCAgICBuXG5cYiA9IGIuZmxlcyAgICAgICAgblxhID0gYS5mbGVzICAgICAgICBuXDopYiAsYSAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6eGVscG1vQyBzc2FsY25cblxuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgc2RhZXIgdGFodCBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},534:{x:"Write a complex number with real and imaginary components.",in:"Decimals a, b for a + bi.",out:"Print the fields in input order.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b = map(float, data[:2])
`,real:1e-6,t:[["Zero","0 0","0 0"],["Imaginary","0 -2","0 -2"],["Mixed parts","1.5 3","1.5 3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTQwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpYiAsYSh4ZWxwbW9DKHRuaXJwblxuXG5cIlx9Yi5mbGVzeyB9YS5mbGVzeyJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cYiA9IGIuZmxlcyAgICAgICAgblxhID0gYS5mbGVzICAgICAgICBuXDopYiAsYSAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6eGVscG1vQyBzc2FsY25cblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0gYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},535:{x:"Find the sum of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
`,real:1e-6,t:[["The second value is zero","1 2 0 0","1 2"],["Imaginary units","0 1 0 1","0 2"],["Conjugates","3 -2 3 2","6 0"],["Both zero","0 0 0 0","0 0"],["The first value is zero","0 0 1 0","1 0"],["The second value is zero","1 0 0 0","1 0"],["Conjugates","1 1 1 -1","2 0"],["Real only","-1 0 2 0","1 0"],["Imaginary only","0 2 0 -2","0 0"],["Equal pair","1 1 1 1","2 2"],["Small components","0.01 0.01 1 0","1.01 0.01"],["Bounds","-1000 1000 1 1","-999 1001"],["General pair","3 4 1 -2","4 2"],["Negative values","-7.5 -3 -12.25 -1","-19.75 -4","neg"],["Largest allowed values","1000 1000 1000 1000","2000 2000","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","-2000 -2000","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","2000 -2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","-2000 2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.02 0.02","min"],["One value on each line",`1
2
0
0`,"1 2","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"1 2","layout"],["Text where a number should be","1 2 0 abc",0,"bad"],["Almost a number","1 2 1.2.3 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClkICsgYiAsYyArIGEodG5pcnBuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3RyYXAgZWh0IGRkQSI6InQie1s6InRzaWwiew=="},536:{x:"Find the difference of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
`,real:1e-6,t:[["The second value is zero","1 2 0 0","1 2"],["Imaginary units","0 1 0 1","0 0"],["Conjugates","3 -2 3 2","0 -4"],["Both zero","0 0 0 0","0 0"],["The first value is zero","0 0 1 0","-1 0"],["The second value is zero","1 0 0 0","1 0"],["Conjugates","1 1 1 -1","0 2"],["Real only","-1 0 2 0","-3 0"],["Imaginary only","0 2 0 -2","0 4"],["Equal pair","1 1 1 1","0 0"],["Small components","0.01 0.01 1 0","-0.99 0.01"],["Bounds","-1000 1000 1 1","-1001 999"],["General pair","3 4 1 -2","2 6"],["Negative values","-7.5 -3 -12.25 -1","4.75 -2","neg"],["Largest allowed values","1000 1000 1000 1000","0 0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0 0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0 0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0 0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0 0","min"],["One value on each line",`1
2
0
0`,"1 2","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"1 2","layout"],["Text where a number should be","1 2 0 x",0,"bad"],["Almost a number","1 2 2,5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClkIC0gYiAsYyAtIGEodG5pcnBuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3RyYXAgZWh0IHRjYXJ0YnVTIjoidCJ7WzoidHNpbCJ7"},537:{x:"Find the product of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
`,real:1e-6,t:[["The second value is zero","1 2 0 0","0 0"],["Imaginary units","0 1 0 1","-1 0"],["Conjugates","3 -2 3 2","13 0"],["Both zero","0 0 0 0","0 0"],["The first value is zero","0 0 1 0","0 0"],["The second value is zero","1 0 0 0","0 0"],["Conjugates","1 1 1 -1","2 0"],["Real only","-1 0 2 0","-2 0"],["Imaginary only","0 2 0 -2","4 0"],["Equal pair","1 1 1 1","0 2"],["Small components","0.01 0.01 1 0","0.01 0.01"],["Bounds","-1000 1000 1 1","-2000 0"],["General pair","3 4 1 -2","11 -2"],["Negative values","-7.5 -3 -12.25 -1","88.875 44.25","neg"],["Largest allowed values","1000 1000 1000 1000","0 2000000","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0 2000000","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0 -2000000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0 -2000000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0 0.0002","min"],["One value on each line",`1
2
0
0`,"0 0","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"0 0","layout"],["Text where a number should be","1 2 0 two",0,"bad"],["Almost a number","1 2 4..5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXDEtIHNpIGkgc2VtaXQgaSAjICAgKWMgKiBiICsgZCAqIGEgLGQgKiBiIC0gYyAqIGEodG5pcnBuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHVvIHlscGl0bHVNIjoidCJ7WzoidHNpbCJ7"},538:{x:"Find the quotient of the first and second complex numbers.",in:"Decimals a, b, c, d for a + bi and c + di.",out:"Print real then imaginary part. Print `UNDEFINED` for division by zero.",lim:"Each component v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
a, b, c, d = map(float, data[:4])
`,real:1e-6,t:[["The second value is zero","1 2 0 0","UNDEFINED"],["Imaginary units","0 1 0 1","1 0"],["Conjugates","3 -2 3 2","0.384615 -0.923077"],["Both zero","0 0 0 0","UNDEFINED"],["The first value is zero","0 0 1 0","0 0"],["The second value is zero","1 0 0 0","UNDEFINED"],["Conjugates","1 1 1 -1","0 1"],["Real only","-1 0 2 0","-0.5 0"],["Imaginary only","0 2 0 -2","-1 0"],["Equal pair","1 1 1 1","1 0"],["Small components","0.01 0.01 1 0","0.01 0.01"],["Bounds","-1000 1000 1 1","0 1000"],["General pair","3 4 1 -2","-1 2"],["Negative values","-7.5 -3 -12.25 -1","0.628051 0.193628","neg"],["Largest allowed values","1000 1000 1000 1000","1 0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","1 0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","1 0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","1 0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","1 0","min"],["One value on each line",`1
2
0
0`,"UNDEFINED","layout"],["Extra spaces and blank lines",`
1   2   0   0
`,"UNDEFINED","layout"],["Text where a number should be","1 2 0 hello",0,"bad"],["Almost a number","1 2 --1.5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTIwMC4wWzoieXAiLF02Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCllemlzIC8gKWQgKiBhIC0gYyAqIGIoICxlemlzIC8gKWQgKiBiICsgYyAqIGEoKHRuaXJwICAgIG5caWQgLSBjIHliIHdvbGViIGRuYSBldm9iYSB5bHBpdGx1bSAjICAgICAgICAgICAgICAgICAgICAgICAgOmVzbGVuXCkiXERFTklGRUROVSJcKHRuaXJwICAgIG5cOjAgPT0gZXppcyBmaW5cKWlkIC0gYygpaWQgKyBjKCAjICAgICAgICAgZCAqIGQgKyBjICogYyA9IGV6aXNuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSBkICxjICxiICxhblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXRhZ3Vqbm9jIGVodCB5YiB5bHBpdGx1TSI6InQie1s6InRzaWwiew=="},539:{x:"Evaluate (a + bi)ⁿ.",in:"Integers a, b, n.",out:"Print real then imaginary part.",lim:"−10 ≤ a, b ≤ 10, 0 ≤ n ≤ 50. Exclude 0⁰.",rd:`import sys

data = sys.stdin.read().split()
a, b, n = map(int, data[:3])
`,t:[["Exponent zero","2 3 0","1 0"],["Imaginary unit","0 1 4","1 0"],["Mixed parts","1 1 3","-2 2"],["The base is zero","0 0 1","0 0"],["Power zero","0 1 0","1 0"],["Imaginary square","0 1 2","-1 0"],["Negative imaginary","0 -1 3","0 1"],["Even power","-1 0 2","1 0"],["Odd power","-1 0 3","-1 0"],["Mixed square","2 3 2","-5 12"],["Upper bounds","-10 10 50","0 -3355443200000000000000000000000000000000000000000000000000"],["Multiple of four","1 -1 4","-4 0"],["Negative values","-7 -3 3","-154 -414","neg"],["Largest allowed values","10 10 50","0 3355443200000000000000000000000000000000000000000000000000","max"],["Smallest allowed values","-10 -10 0","1 0","min"],["Largest and smallest values in turn","10 -10 50","0 -3355443200000000000000000000000000000000000000000000000000","max"],["Smallest and largest values in turn","-10 10 0","1 0","neg"],["One value on each line",`2
3
0`,"1 0","layout"],["Extra spaces and blank lines",`
2   3   0
`,"1 0","layout"],["Text where a number should be","2 3 ?",0,"bad"],["Almost a number","2 5a 0",0,"bad"]],s:"fTAxOiJ0c2V0IiwxOiJmZXIiLF19XTU1MDAuMFs6InlwIixdNzJbOiJzcGV0cyIsIi5oY2FlIHNub2l0YWNpbHBpdGx1bSBvd3QgdHNvbSB0YSBodGl3ICwwNSA9IG4gcm9mIHNkbnVvciA2IDpuIGZvIHRpZ2lkIHlyYW5pYiBoY2FlIHJvZiBkbnVvciBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiBnb2woTyI6ImVtaXQiLCJuXCl5ICx4KHRuaXJwblwyID0vLyBuICAgIG5cYiAqIGEgKiAyICxiICogYiAtIGEgKiBhID0gYiAsYSAgICBuXGEgKiB5ICsgYiAqIHggLGIgKiB5IC0gYSAqIHggPSB5ICx4ICAgICAgICBuXG4gZm8gdHJhcCBzaSBvd3QgZm8gcmV3b3Agc2lodCAjICAgICAgICAgICA6MSA9PSAyICUgbiBmaSAgICBuXDowID4gbiBlbGlod25caXkgKyB4ICxyYWYgb3MgdGx1c2VyIGVodCAjICAgICAgICAgICAgICAgICAgMCAsMSA9IHkgLHhuXG5cKV0zOlthdGFkICx0bmkocGFtID0gbiAsYiAsYW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5pYWdhIGRuYSBuaWFnYSBlcmF1cVMiOiJ0InssfV0yMTEwLjBbOiJ5cCIsXTYwMVs6InNwZXRzIiwiLmVyZWggc3RpZ2lkIDg1IG90IHB1ICx0Y2F4ZSB5YXRzIHNyZWJtdW4gZWxvaFcgLjA1IHRzb20gdGEgLHNyZWJtdW4geGVscG1vYyBmbyBzbm9pdGFjaWxwaXRsdW0gbiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpeSAseCh0bmlycG5cYSAqIHkgKyBiICogeCAsYiAqIHkgLSBhICogeCA9IHkgLHggICAgblw6KW4oZWduYXIgbmkgXyByb2ZuXGl5ICsgeCAscmFmIG9zIHRsdXNlciBlaHQgIyAgICAgICAgICAgICAgICAgIDAgLDEgPSB5ICx4blxuXCldMzpbYXRhZCAsdG5pKHBhbSA9IG4gLGIgLGFuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZW1pdCBuIHlscGl0bHVNIjoidCJ7WzoidHNpbCJ7"},540:{x:"Define and read a plane point using the specified fields.",in:"Decimal coordinates x, y.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 -3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTcxLjBbOiJ5cCIsXTQzMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnkgICAgblx0YW9sZiA6eCAgICBuXDp0bmlvUCBzc2FsY25cd29sZWIgc2RsZWlmIGVodCBtb3JmIF9fdGluaV9fIHNldGlydyAjICAgICAgICAgICAgICAgICAgIHNzYWxjYXRhZEBuXG5cblwpXTI6W2F0YWQgLHRhb2xmKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3NhbGNhdGFkIHRyb3BtaSBzZXNzYWxjYXRhZCBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNzYWxjYXRhZCBBIjoidCJ7LH1dOTcwMC4wWzoieXAiLF05Wzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkudG5pb3AgLHgudG5pb3AodG5pcnBuXCl5ICx4KHRuaW9QID0gdG5pb3BuXG5cblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOil5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDp0bmlvUCBzc2FsY25cblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},541:{x:"Read a plane point using the specified fields.",in:"Decimal coordinates x, y.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 -3"],["Positive pair","1 1","1 1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","3.5 2.75"],["Negative values","-7.5 -3","-7.5 -3","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 1.2.3",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjgwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpYXRhZChkYWVyLnRuaW9QID0gdG5pb3BuXG5cblwpKV0yOltzZHJvdyAsdGFvbGYocGFtKihzbGMgbnJ1dGVyICAgICAgICBuXHR1cG5pIGVodCBmbyBzZHJvdyBlaHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImZsZXN0aSBzZGFlciB0YWh0IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},542:{x:"Format a plane point using the specified fields.",in:"Decimal coordinates x, y.",out:"Print `(x, y)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","(0, 0)"],["On an axis","-2 0","(-2, 0)"],["At least one coordinate is fractional","1.5 -3","(1.5, -3)"],["Positive pair","1 1","(1, 1)"],["Negative first","-1 1","(-1, 1)"],["Both negative","-1 -1","(-1, -1)"],["Negative second","1 -1","(1, -1)"],["Vertical axis","0 4","(0, 4)"],["Horizontal axis","5 0","(5, 0)"],["Hundredths","0.01 -0.01","(0.01, -0.01)"],["Boundary coordinates","-1000 1000","(-1000, 1000)","neg"],["Decimal pair","3.5 2.75","(3.5, 2.75)"],["Negative values","-7.5 -3","(-7.5, -3)","neg"],["Largest allowed values","1000 1000","(1000, 1000)","max"],["Smallest allowed values","-1000 -1000","(-1000, -1000)","min"],["Largest and smallest values in turn","1000 -1000","(1000, -1000)","max"],["Values very close to zero","0.01 0.01","(0.01, 0.01)","min"],["One value on each line",`0
0`,"(0, 0)","layout"],["Extra spaces and blank lines",`
0   0
`,"(0, 0)","layout"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 2,5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDgwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpeSAseCh0bmlvUCh0bmlycG5cblxuXCJcKX0peS5mbGVzKHdvaHN7ICx9KXguZmxlcyh3b2hzeygiXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},543:{x:"Find the Euclidean distance between the points.",in:"Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = map(float, data[:4])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0","0"],["Vertical","-3 1 -3 4","3"],["Diagonal","1 2 4 6","5"],["First point at (1, 1)","1 1 0 0","1.414214"],["First point at (-1, 1)","-1 1 0 0","1.414214"],["First point at (-1, -1)","-1 -1 1 1","2.828427"],["First point at (1, -1)","1 -1 1 1","2"],["First point at (0, 4)","0 4 1 1","3.162278"],["First point at (5, 0)","5 0 -1 1","6.082763"],["First point at (0.01, -0.01)","0.01 -0.01 -1 1","1.428356"],["First point at (-1000, 1000)","-1000 1000 -1 1","1412.799349"],["First point at (3.5, 2.75)","3.5 2.75 -1 -1","5.857687"],["Negative values","-7.5 -3 -12.25 -1","5.153882","neg"],["Largest allowed values","1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 two",0,"bad"],["Almost a number","0 0 4..5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHlkICogeWQgKyB4ZCAqIHhkIGZvIHRvb3IgZXJhdXFzIGVodCAjICAgKSkyeSAtIDF5ICwyeCAtIDF4KHRvcHloLmh0YW0odG5pcnBuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSAyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJtZXJvZWh0ICdzYXJvZ2FodHlQIjoidCJ7WzoidHNpbCJ7"},544:{x:"Find the absolute separation along the x-axis between the points.",in:"Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = map(float, data[:4])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0","0"],["Vertical","-3 1 -3 4","0"],["Diagonal","1 2 4 6","3"],["First point at (1, 1)","1 1 0 0","1"],["First point at (-1, 1)","-1 1 0 0","1"],["First point at (-1, -1)","-1 -1 1 1","2"],["First point at (1, -1)","1 -1 1 1","0"],["First point at (0, 4)","0 4 1 1","1"],["First point at (5, 0)","5 0 -1 1","6"],["First point at (0.01, -0.01)","0.01 -0.01 -1 1","1.01"],["First point at (-1000, 1000)","-1000 1000 -1 1","999"],["First point at (3.5, 2.75)","3.5 2.75 -1 -1","4.5"],["Negative values","-7.5 -3 -12.25 -1","4.75","neg"],["Largest allowed values","1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 hello",0,"bad"],["Almost a number","0 0 --1.5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpMnggLSAxeChzYmEodG5pcnBuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSAyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV1bGF2IGV0dWxvc2JhIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},545:{x:"Find the absolute separation along the y-axis between the points.",in:"Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2 = map(float, data[:4])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0","0"],["Vertical","-3 1 -3 4","3"],["Diagonal","1 2 4 6","4"],["First point at (1, 1)","1 1 0 0","1"],["First point at (-1, 1)","-1 1 0 0","1"],["First point at (-1, -1)","-1 -1 1 1","2"],["First point at (1, -1)","1 -1 1 1","2"],["First point at (0, 4)","0 4 1 1","3"],["First point at (5, 0)","5 0 -1 1","1"],["First point at (0.01, -0.01)","0.01 -0.01 -1 1","1.01"],["First point at (-1000, 1000)","-1000 1000 -1 1","999"],["First point at (3.5, 2.75)","3.5 2.75 -1 -1","3.75"],["Negative values","-7.5 -3 -12.25 -1","2","neg"],["Largest allowed values","1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 ?",0,"bad"],["Almost a number","0 0 3.5a 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKSkyeSAtIDF5KHNiYSh0bmlycG5cblwpXTQ6W2F0YWQgLHRhb2xmKHBhbSA9IDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},546:{x:"Reflect the point through the origin.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","2 0"],["At least one coordinate is fractional","1.5 -3","-1.5 3"],["Positive pair","1 1","-1 -1"],["Negative first","-1 1","1 -1"],["Both negative","-1 -1","1 1"],["Negative second","1 -1","-1 1"],["Vertical axis","0 4","0 -4"],["Horizontal axis","5 0","-5 0"],["Hundredths","0.01 -0.01","-0.01 0.01"],["Boundary coordinates","-1000 1000","1000 -1000","neg"],["Decimal pair","3.5 2.75","-3.5 -2.75"],["Negative values","-7.5 -3","7.5 3","neg"],["Largest allowed values","1000 1000","-1000 -1000","max"],["Smallest allowed values","-1000 -1000","1000 1000","min"],["Largest and smallest values in turn","1000 -1000","-1000 1000","max"],["Values very close to zero","0.01 0.01","-0.01 -0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi4wIHJvZiAwLjAtIGduaXRuaXJwIHNkaW92YSB4LSBmbyBkYWV0c25pIHggLSAwIGduaXRpclcgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeSAtIDAgLHggLSAwKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},547:{x:"Reflect the point through the x-axis.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","-2 0"],["At least one coordinate is fractional","1.5 -3","1.5 3"],["Positive pair","1 1","1 -1"],["Negative first","-1 1","-1 -1"],["Both negative","-1 -1","-1 1"],["Negative second","1 -1","1 1"],["Vertical axis","0 4","0 -4"],["Horizontal axis","5 0","5 0"],["Hundredths","0.01 -0.01","0.01 0.01"],["Boundary coordinates","-1000 1000","-1000 -1000","neg"],["Decimal pair","3.5 2.75","3.5 -2.75"],["Negative values","-7.5 -3","-7.5 3","neg"],["Largest allowed values","1000 1000","1000 -1000","max"],["Smallest allowed values","-1000 -1000","-1000 1000","min"],["Largest and smallest values in turn","1000 -1000","1000 1000","max"],["Values very close to zero","0.01 0.01","0.01 -0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 abc",0,"bad"],["Almost a number","0 1.2.3",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi4wIHJvZiAwLjAtIGduaXRuaXJwIHNkaW92YSB4LSBmbyBkYWV0c25pIHggLSAwIGduaXRpclcgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeSAtIDAgLHgodG5pcnBuXG5cKV0yOlthdGFkICx0YW9sZihwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVnbmFoQyI6InQie1s6InRzaWwiew=="},548:{x:"Reflect the point through the y-axis.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","2 0"],["At least one coordinate is fractional","1.5 -3","-1.5 -3"],["Positive pair","1 1","-1 1"],["Negative first","-1 1","1 1"],["Both negative","-1 -1","1 -1"],["Negative second","1 -1","-1 -1"],["Vertical axis","0 4","0 4"],["Horizontal axis","5 0","-5 0"],["Hundredths","0.01 -0.01","-0.01 -0.01"],["Boundary coordinates","-1000 1000","1000 1000","neg"],["Decimal pair","3.5 2.75","-3.5 2.75"],["Negative values","-7.5 -3","7.5 -3","neg"],["Largest allowed values","1000 1000","-1000 1000","max"],["Smallest allowed values","-1000 -1000","1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","-1000 -1000","max"],["Values very close to zero","0.01 0.01","-0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 2,5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXkgLHggLSAwKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},549:{x:"Reflect the point through the line y = x.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","0 -2"],["At least one coordinate is fractional","1.5 -3","-3 1.5"],["Positive pair","1 1","1 1"],["Negative first","-1 1","1 -1"],["Both negative","-1 -1","-1 -1"],["Negative second","1 -1","-1 1"],["Vertical axis","0 4","4 0"],["Horizontal axis","5 0","0 5"],["Hundredths","0.01 -0.01","-0.01 0.01"],["Boundary coordinates","-1000 1000","1000 -1000","neg"],["Decimal pair","3.5 2.75","2.75 3.5"],["Negative values","-7.5 -3","-3 -7.5","neg"],["Largest allowed values","1000 1000","1000 1000","max"],["Smallest allowed values","-1000 -1000","-1000 -1000","min"],["Largest and smallest values in turn","1000 -1000","-1000 1000","max"],["Values very close to zero","0.01 0.01","0.01 0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 two",0,"bad"],["Almost a number","0 4..5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl4ICx5KHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNldGFuaWRyb29jIGVodCBlZ25haGN4RSI6InQie1s6InRzaWwiew=="},550:{x:"Reflect the point through the line y = −x.",in:"Decimal coordinates x, y.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["All input coordinates are zero","0 0","0 0"],["On an axis","-2 0","0 2"],["At least one coordinate is fractional","1.5 -3","3 -1.5"],["Positive pair","1 1","-1 -1"],["Negative first","-1 1","-1 1"],["Both negative","-1 -1","1 1"],["Negative second","1 -1","1 -1"],["Vertical axis","0 4","-4 0"],["Horizontal axis","5 0","0 -5"],["Hundredths","0.01 -0.01","0.01 -0.01"],["Boundary coordinates","-1000 1000","-1000 1000","neg"],["Decimal pair","3.5 2.75","-2.75 -3.5"],["Negative values","-7.5 -3","3 7.5","neg"],["Largest allowed values","1000 1000","-1000 -1000","max"],["Smallest allowed values","-1000 -1000","1000 1000","min"],["Largest and smallest values in turn","1000 -1000","1000 -1000","max"],["Values very close to zero","0.01 0.01","-0.01 -0.01","min"],["One value on each line",`0
0`,"0 0","layout"],["Extra spaces and blank lines",`
0   0
`,"0 0","layout"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --1.5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi4wIHJvZiAwLjAtIGduaXRuaXJwIHNkaW92YSB4LSBmbyBkYWV0c25pIHggLSAwIGduaXRpclcgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpeCAtIDAgLHkgLSAwKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haGMgZG5hIG1laHQgZWduYWhjeEUiOiJ0IntbOiJ0c2lsIns="},551:{x:"Does the point lie strictly inside quadrant 1 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["Axis","0 1","0"],["Inside","1 1","1"],["Opposite","-1 -1","0"],["All input coordinates are zero","0 0","0"],["Negative first","-1 1","0"],["Negative second","1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","0"],["Boundary coordinates","-1000 1000","0","neg"],["Decimal pair","3.5 2.75","1"],["Negative values","-7.5 -3","0","neg"],["Largest allowed values","1000 1000","1","max"],["Smallest allowed values","-1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000","0","max"],["Values very close to zero","0.01 0.01","1","min"],["One value on each line",`0
1`,"0","layout"],["Extra spaces and blank lines",`
0   1
`,"0","layout"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 3.5a",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cdG51b2MgdG9uIG9kIHNpeGEgbmEgbm8gc3RuaW9wICMgICApMCBlc2xlIDAgPiB5IGRuYSAwID4geCBmaSAxKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGh0b2IgdHNlVCI6InQie1s6InRzaWwiew=="},552:{x:"Does the point lie strictly inside quadrant 2 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["Axis","0 1","0"],["Inside","-1 1","1"],["Opposite","1 -1","0"],["All input coordinates are zero","0 0","0"],["Positive pair","1 1","0"],["Both negative","-1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","0"],["Boundary coordinates","-1000 1000","1","neg"],["Decimal pair","3.5 2.75","0"],["Negative values","-7.5 -3","0","neg"],["Largest allowed values","1000 1000","0","max"],["Smallest allowed values","-1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000","0","max"],["Values very close to zero","0.01 0.01","0","min"],["One value on each line",`0
1`,"0","layout"],["Extra spaces and blank lines",`
0   1
`,"0","layout"],["Text where a number should be","0 ten",0,"bad"],["Almost a number","0 0.5.",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cdG51b2MgdG9uIG9kIHNpeGEgbmEgbm8gc3RuaW9wICMgICApMCBlc2xlIDAgPiB5IGRuYSAwIDwgeCBmaSAxKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGh0b2IgdHNlVCI6InQie1s6InRzaWwiew=="},553:{x:"Does the point lie strictly inside quadrant 3 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["Axis","0 -1","0"],["Inside","-1 -1","1"],["Opposite","1 1","0"],["All input coordinates are zero","0 0","0"],["Negative first","-1 1","0"],["Negative second","1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","0"],["Boundary coordinates","-1000 1000","0","neg"],["Decimal pair","3.5 2.75","0"],["Negative values","-7.5 -3","1","neg"],["Largest allowed values","1000 1000","0","max"],["Smallest allowed values","-1000 -1000","1","min"],["Largest and smallest values in turn","1000 -1000","0","max"],["Values very close to zero","0.01 0.01","0","min"],["One value on each line",`1
1`,"0","layout"],["Extra spaces and blank lines",`
1   1
`,"0","layout"],["Text where a number should be","1 abc",0,"bad"],["Almost a number","1 1.2.3",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cdG51b2MgdG9uIG9kIHNpeGEgbmEgbm8gc3RuaW9wICMgICApMCBlc2xlIDAgPCB5IGRuYSAwIDwgeCBmaSAxKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGh0b2IgdHNlVCI6InQie1s6InRzaWwiew=="},554:{x:"Does the point lie strictly inside quadrant 4 of the Cartesian plane?",in:"Decimal coordinates x, y.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(float, data[:2])
`,real:1e-6,t:[["Axis","0 -1","0"],["Inside","1 -1","1"],["Opposite","-1 1","0"],["All input coordinates are zero","0 0","0"],["Positive pair","1 1","0"],["Both negative","-1 -1","0"],["Vertical axis","0 4","0"],["Horizontal axis","5 0","0"],["Hundredths","0.01 -0.01","1"],["Boundary coordinates","-1000 1000","0","neg"],["Decimal pair","3.5 2.75","0"],["Negative values","-7.5 -3","0","neg"],["Largest allowed values","1000 1000","0","max"],["Smallest allowed values","-1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000","1","max"],["Values very close to zero","0.01 0.01","0","min"],["One value on each line",`0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0
`,"0","layout"],["Text where a number should be","0 x",0,"bad"],["Almost a number","0 2,5",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMTAwLjBbOiJ5cCIsXTRbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cdG51b2MgdG9uIG9kIHNpeGEgbmEgbm8gc3RuaW9wICMgICApMCBlc2xlIDAgPCB5IGRuYSAwID4geCBmaSAxKHRuaXJwblxuXCldMjpbYXRhZCAsdGFvbGYocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGh0b2IgdHNlVCI6InQie1s6InRzaWwiew=="},555:{x:"Define and read a space point using the specified fields.",in:"Decimal coordinates x, y, z.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 2"],["Positive coordinates","1 1 1","1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 4..5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDgxLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6LnRuaW9wICx5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpeiAseSAseCh0bmlvUCA9IHRuaW9wblxuXG5cdGFvbGYgOnogICAgblx0YW9sZiA6eSAgICBuXHRhb2xmIDp4ICAgIG5cOnRuaW9QIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV01MDAuMFs6InlwIixdMDFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0Iiwiblwpei50bmlvcCAseS50bmlvcCAseC50bmlvcCh0bmlycG5cKXogLHkgLHgodG5pb1AgPSB0bmlvcG5cblxuXHogPSB6LmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopeiAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6dG5pb1Agc3NhbGNuXG5cblwpXTM6W2F0YWQgLHRhb2xmKHBhbSA9IHogLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3RpbmlfXyBodGl3IHNzYWxjIEEiOiJ0IntbOiJ0c2lsIns="},556:{x:"Read a space point using the specified fields.",in:"Decimal coordinates x, y, z.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 2"],["Positive coordinates","1 1 1","1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjUwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCl6LnRuaW9wICx5LnRuaW9wICx4LnRuaW9wKHRuaXJwblwpYXRhZChkYWVyLnRuaW9QID0gdG5pb3BuXG5cblwpKV0zOltzZHJvdyAsdGFvbGYocGFtKihzbGMgbnJ1dGVyICAgICAgICBuXHR1cG5pIGVodCBmbyBzZHJvdyBlaHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHogPSB6LmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopeiAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6dG5pb1Agc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},557:{x:"Format a space point using the specified fields.",in:"Decimal coordinates x, y, z.",out:"Print `(x, y, z)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","(0, 0, 0)"],["On a plane","-2 0 4","(-2, 0, 4)"],["At least one coordinate is fractional","1.5 -3 2","(1.5, -3, 2)"],["Positive coordinates","1 1 1","(1, 1, 1)"],["Negative z-axis","0 0 -1","(0, 0, -1)"],["On xy-plane","2 -1 0","(2, -1, 0)"],["On xz-plane","-1 0 1","(-1, 0, 1)"],["On yz-plane","0 -2 -3","(0, -2, -3)"],["Decimals","-1.5 1.5 0.25","(-1.5, 1.5, 0.25)"],["Bounds","-1000 1000 -1000","(-1000, 1000, -1000)","neg"],["Along x","1 0 0","(1, 0, 0)"],["Along y","0 1 0","(0, 1, 0)"],["Negative values","-7.5 -3 -12.25","(-7.5, -3, -12.25)","neg"],["Largest allowed values","1000 1000 1000","(1000, 1000, 1000)","max"],["Smallest allowed values","-1000 -1000 -1000","(-1000, -1000, -1000)","min"],["Largest and smallest values in turn","1000 -1000 1000","(1000, -1000, 1000)","max"],["Values very close to zero","0.01 0.01 0.01","(0.01, 0.01, 0.01)","min"],["One value on each line",`0
0
0`,"(0, 0, 0)","layout"],["Extra spaces and blank lines",`
0   0   0
`,"(0, 0, 0)","layout"],["Text where a number should be","0 0 ?",0,"bad"],["Almost a number","0 3.5a 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzUwMC4wWzoieXAiLF01MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpeiAseSAseCh0bmlvUCh0bmlycG5cblxuXCJcKX0pei5mbGVzKHdvaHN7ICx9KXkuZmxlcyh3b2hzeyAsfSl4LmZsZXMod29oc3soIlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOnRuaW9QIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},558:{x:"Find the Euclidean distance between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","8"],["All axes","1 2 3 3 5 9","7"],["First point at (1, 1, 1)","1 1 1 0 0 0","1.732051"],["First point at (0, 0, -1)","0 0 -1 0 0 0","1"],["First point at (2, -1, 0)","2 -1 0 1 1 1","2.44949"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","2.236068"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","5.09902"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","2.462214"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","1731.47365"],["First point at (1, 0, 0)","1 0 0 0 0 -1","1.414214"],["First point at (0, 1, 0)","0 1 0 2 -1 0","2.828427"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","12.392034","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","3464.101615","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","3464.101615","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 0 0 ten",0,"bad"],["Almost a number","0 0 0 0.5. 0 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpMiAqKiApMnogLSAxeiggKyAyICoqICkyeSAtIDF5KCArIDIgKiogKTJ4IC0gMXgoKHRycXMuaHRhbSh0bmlycG5cblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDJ6ICwyeSAsMnggLDF6ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwiZWNhcHMgbmkgbWVyb2VodCAnc2Fyb2dhaHR5UCI6InQie1s6InRzaWwiew=="},559:{x:"Find the absolute separation along the x-axis between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","0"],["All axes","1 2 3 3 5 9","2"],["First point at (1, 1, 1)","1 1 1 0 0 0","1"],["First point at (0, 0, -1)","0 0 -1 0 0 0","0"],["First point at (2, -1, 0)","2 -1 0 1 1 1","1"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","2"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","1"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","1.5"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","1000"],["First point at (1, 0, 0)","1 0 0 0 0 -1","1"],["First point at (0, 1, 0)","0 1 0 2 -1 0","2"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","6.5","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 0 0 abc",0,"bad"],["Almost a number","0 0 0 1.2.3 0 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzIwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpMnggLSAxeChzYmEodG5pcnBuXG5cKV02OlthdGFkICx0YW9sZihwYW0gPSAyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},560:{x:"Find the absolute separation along the y-axis between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","0"],["All axes","1 2 3 3 5 9","3"],["First point at (1, 1, 1)","1 1 1 0 0 0","1"],["First point at (0, 0, -1)","0 0 -1 0 0 0","0"],["First point at (2, -1, 0)","2 -1 0 1 1 1","2"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","1"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","3"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","1.5"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","1000"],["First point at (1, 0, 0)","1 0 0 0 0 -1","0"],["First point at (0, 1, 0)","0 1 0 2 -1 0","2"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","2.5","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 0 0 x",0,"bad"],["Almost a number","0 0 0 2,5 0 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpMnkgLSAxeShzYmEodG5pcnBuXG5cKV02OlthdGFkICx0YW9sZihwYW0gPSAyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},561:{x:"Find the absolute separation along the z-axis between the points.",in:"Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, x2, y2, z2 = map(float, data[:6])
`,real:1e-6,t:[["The two objects coincide","0 0 0 0 0 0","0"],["Along z","-3 1 4 -3 1 -4","8"],["All axes","1 2 3 3 5 9","6"],["First point at (1, 1, 1)","1 1 1 0 0 0","1"],["First point at (0, 0, -1)","0 0 -1 0 0 0","1"],["First point at (2, -1, 0)","2 -1 0 1 1 1","1"],["First point at (-1, 0, 1)","-1 0 1 1 1 1","0"],["First point at (0, -2, -3)","0 -2 -3 1 1 1","4"],["First point at (-1.5, 1.5, 0.25)","-1.5 1.5 0.25 0 0 -1","1.25"],["First point at (-1000, 1000, -1000)","-1000 1000 -1000 0 0 -1","999"],["First point at (1, 0, 0)","1 0 0 0 0 -1","1"],["First point at (0, 1, 0)","0 1 0 2 -1 0","0"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","10.25","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","2000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","2000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["One value on each line",`0
0
0
0
0
0`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   0   0
`,"0","layout"],["Text where a number should be","0 0 0 0 0 two",0,"bad"],["Almost a number","0 0 0 4..5 0 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpMnogLSAxeihzYmEodG5pcnBuXG5cKV02OlthdGFkICx0YW9sZihwYW0gPSAyeiAsMnkgLDJ4ICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXVsYXYgZXR1bG9zYmEgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},562:{x:"Reflect the point through the origin.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","2 0 -4"],["At least one coordinate is fractional","1.5 -3 2","-1.5 3 -2"],["Positive coordinates","1 1 1","-1 -1 -1"],["Negative z-axis","0 0 -1","0 0 1"],["On xy-plane","2 -1 0","-2 1 0"],["On xz-plane","-1 0 1","1 0 -1"],["On yz-plane","0 -2 -3","0 2 3"],["Decimals","-1.5 1.5 0.25","1.5 -1.5 -0.25"],["Bounds","-1000 1000 -1000","1000 -1000 1000","neg"],["Along x","1 0 0","-1 0 0"],["Along y","0 1 0","0 -1 0"],["Negative values","-7.5 -3 -12.25","7.5 3 12.25","neg"],["Largest allowed values","1000 1000 1000","-1000 -1000 -1000","max"],["Smallest allowed values","-1000 -1000 -1000","1000 1000 1000","min"],["Largest and smallest values in turn","1000 -1000 1000","-1000 1000 -1000","max"],["Values very close to zero","0.01 0.01 0.01","-0.01 -0.01 -0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXogLSAwICx5IC0gMCAseCAtIDAodG5pcnBuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSB6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic25naXMgZWh0IGVnbmFoQyI6InQie1s6InRzaWwiew=="},563:{x:"Reflect the point through the xy-plane.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 -4"],["At least one coordinate is fractional","1.5 -3 2","1.5 -3 -2"],["Positive coordinates","1 1 1","1 1 -1"],["Negative z-axis","0 0 -1","0 0 1"],["On xy-plane","2 -1 0","2 -1 0"],["On xz-plane","-1 0 1","-1 0 -1"],["On yz-plane","0 -2 -3","0 -2 3"],["Decimals","-1.5 1.5 0.25","-1.5 1.5 -0.25"],["Bounds","-1000 1000 -1000","-1000 1000 1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","-7.5 -3 12.25","neg"],["Largest allowed values","1000 1000 1000","1000 1000 -1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 -1000 1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 -1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 -0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 ?",0,"bad"],["Almost a number","0 3.5a 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXogLSAwICx5ICx4KHRuaXJwblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},564:{x:"Reflect the point through the xz-plane.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","-2 0 4"],["At least one coordinate is fractional","1.5 -3 2","1.5 3 2"],["Positive coordinates","1 1 1","1 -1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","2 1 0"],["On xz-plane","-1 0 1","-1 0 1"],["On yz-plane","0 -2 -3","0 2 -3"],["Decimals","-1.5 1.5 0.25","-1.5 -1.5 0.25"],["Bounds","-1000 1000 -1000","-1000 -1000 -1000","neg"],["Along x","1 0 0","1 0 0"],["Along y","0 1 0","0 -1 0"],["Negative values","-7.5 -3 -12.25","-7.5 3 -12.25","neg"],["Largest allowed values","1000 1000 1000","1000 -1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","-1000 1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","0.01 -0.01 0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 ten",0,"bad"],["Almost a number","0 0.5. 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDIwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXogLHkgLSAwICx4KHRuaXJwblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},565:{x:"Reflect the point through the yz-plane.",in:"Decimal coordinates x, y, z.",out:"Print the reflected coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z = map(float, data[:3])
`,real:1e-6,t:[["All input coordinates are zero","0 0 0","0 0 0"],["On a plane","-2 0 4","2 0 4"],["At least one coordinate is fractional","1.5 -3 2","-1.5 -3 2"],["Positive coordinates","1 1 1","-1 1 1"],["Negative z-axis","0 0 -1","0 0 -1"],["On xy-plane","2 -1 0","-2 -1 0"],["On xz-plane","-1 0 1","1 0 1"],["On yz-plane","0 -2 -3","0 -2 -3"],["Decimals","-1.5 1.5 0.25","1.5 1.5 0.25"],["Bounds","-1000 1000 -1000","1000 1000 -1000","neg"],["Along x","1 0 0","-1 0 0"],["Along y","0 1 0","0 1 0"],["Negative values","-7.5 -3 -12.25","7.5 -3 -12.25","neg"],["Largest allowed values","1000 1000 1000","-1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000","1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000","-1000 -1000 1000","max"],["Values very close to zero","0.01 0.01 0.01","-0.01 0.01 0.01","min"],["One value on each line",`0
0
0`,"0 0 0","layout"],["Extra spaces and blank lines",`
0   0   0
`,"0 0 0","layout"],["Text where a number should be","0 0 abc",0,"bad"],["Almost a number","0 1.2.3 0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTIwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuMCByb2YgMC4wLSBnbml0bmlycCBzZGlvdmEgeC0gZm8gZGFldHNuaSB4IC0gMCBnbml0aXJXIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXogLHkgLHggLSAwKHRuaXJwblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0geiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNuZ2lzIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},566:{x:"Define and read a circle using the specified fields.",in:"Decimals x, y, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","0 0 1"],["The center is away from the origin","-1 3 2","-1 3 2"],["The radius is less than one","1.5 -2 0.5","1.5 -2 0.5"],["Radius 0.01","0 0 0.01","0 0 0.01"],["Radius 1","1 1 1","1 1 1"],["Radius 2","-1 1 2","-1 1 2"],["Radius 3","-1 -1 3","-1 -1 3"],["Radius 4","1 -1 4","1 -1 4"],["Radius 1000","0 4 1000","0 4 1000"],["Radius 0.5","5 0 0.5","5 0 0.5"],["Radius 3.25","0.01 -0.01 3.25","0.01 -0.01 3.25"],["Radius 5","-1000 1000 5","-1000 1000 5"],["Radius 10","3.5 2.75 10","3.5 2.75 10"],["Negative values","-7.5 -3 3","-7.5 -3 3","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 0.01","-1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Smallest and largest values in turn","-1000 1000 0.01","-1000 1000 0.01","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 x",0,"bad"],["Almost a number","0 2,5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODkxLjBbOiJ5cCIsXTA5Mls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpciAseSAseChlbGNyaUMgPSBlbGNyaWNuXG5cblx0YW9sZiA6ciAgICBuXHRhb2xmIDp5ICAgIG5cdGFvbGYgOnggICAgblw6ZWxjcmlDIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0gciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV0zODAwLjBbOiJ5cCIsXTAxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXIuZWxjcmljICx5LmVsY3JpYyAseC5lbGNyaWModG5pcnBuXClyICx5ICx4KGVsY3JpQyA9IGVsY3JpY25cblxuXHIgPSByLmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopciAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWxjcmlDIHNzYWxjblxuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSByICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},567:{x:"Read a circle using the specified fields.",in:"Decimals x, y, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","0 0 1"],["The center is away from the origin","-1 3 2","-1 3 2"],["The radius is less than one","1.5 -2 0.5","1.5 -2 0.5"],["Radius 0.01","0 0 0.01","0 0 0.01"],["Radius 1","1 1 1","1 1 1"],["Radius 2","-1 1 2","-1 1 2"],["Radius 3","-1 -1 3","-1 -1 3"],["Radius 4","1 -1 4","1 -1 4"],["Radius 1000","0 4 1000","0 4 1000"],["Radius 0.5","5 0 0.5","5 0 0.5"],["Radius 3.25","0.01 -0.01 3.25","0.01 -0.01 3.25"],["Radius 5","-1000 1000 5","-1000 1000 5"],["Radius 10","3.5 2.75 10","3.5 2.75 10"],["Negative values","-7.5 -3 3","-7.5 -3 3","neg"],["Largest allowed values","1000 1000 1000","1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 0.01","-1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000","1000 -1000 1000","max"],["Smallest and largest values in turn","-1000 1000 0.01","-1000 1000 0.01","neg"],["Values very close to zero","0.01 0.01 0.01","0.01 0.01 0.01","min"],["One value on each line",`0
0
1`,"0 0 1","layout"],["Extra spaces and blank lines",`
0   0   1
`,"0 0 1","layout"],["Text where a number should be","0 0 two",0,"bad"],["Almost a number","0 4..5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODgwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVsY3JpYyAseS5lbGNyaWMgLHguZWxjcmljKHRuaXJwblwpYXRhZChkYWVyLmVsY3JpQyA9IGVsY3JpY25cblxuXCkpXTM6W3Nkcm93ICx0YW9sZihwYW0qKHNsYyBucnV0ZXIgICAgICAgIG5cdHVwbmkgZWh0IGZvIHNkcm93IGVodCBtb3JmIHRjZWpibyBlaHQgZWthbSAjICAgIDopc2Ryb3cgLHNsYyhkYWVyIGZlZCAgICBuXGRvaHRlbXNzYWxjQCAgICBuXG5cciA9IHIuZmxlcyAgICAgICAgblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOilyICx5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplbGNyaUMgc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},568:{x:"Format a circle using the specified fields.",in:"Decimals x, y, r for center and radius.",out:"Print `((x, y), r)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","((0, 0), 1)"],["The center is away from the origin","-1 3 2","((-1, 3), 2)"],["The radius is less than one","1.5 -2 0.5","((1.5, -2), 0.5)"],["Radius 0.01","0 0 0.01","((0, 0), 0.01)"],["Radius 1","1 1 1","((1, 1), 1)"],["Radius 2","-1 1 2","((-1, 1), 2)"],["Radius 3","-1 -1 3","((-1, -1), 3)"],["Radius 4","1 -1 4","((1, -1), 4)"],["Radius 1000","0 4 1000","((0, 4), 1000)"],["Radius 0.5","5 0 0.5","((5, 0), 0.5)"],["Radius 3.25","0.01 -0.01 3.25","((0.01, -0.01), 3.25)"],["Radius 5","-1000 1000 5","((-1000, 1000), 5)"],["Radius 10","3.5 2.75 10","((3.5, 2.75), 10)"],["Negative values","-7.5 -3 3","((-7.5, -3), 3)","neg"],["Largest allowed values","1000 1000 1000","((1000, 1000), 1000)","max"],["Smallest allowed values","-1000 -1000 0.01","((-1000, -1000), 0.01)","min"],["Largest and smallest values in turn","1000 -1000 1000","((1000, -1000), 1000)","max"],["Smallest and largest values in turn","-1000 1000 0.01","((-1000, 1000), 0.01)","neg"],["Values very close to zero","0.01 0.01 0.01","((0.01, 0.01), 0.01)","min"],["One value on each line",`0
0
1`,"((0, 0), 1)","layout"],["Extra spaces and blank lines",`
0   0   1
`,"((0, 0), 1)","layout"],["Text where a number should be","0 0 hello",0,"bad"],["Almost a number","0 --1.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTAwLjBbOiJ5cCIsXTUxWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKSlyICx5ICx4KGVsY3JpQyh0bmlycG5cblxuXCJcKX0pci5mbGVzKHdvaHN7ICwpfSl5LmZsZXMod29oc3sgLH0peC5mbGVzKHdvaHN7KCgiXGYgbnJ1dGVyICAgICAgICBuXHN3b2hzIHRuaXJwIHRhaHcgIyAgICAgICA6KWZsZXMoX19ydHNfXyBmZWQgICAgblxuXHIgPSByLmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopciAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZWxjcmlDIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCldMzpbYXRhZCAsdGFvbGYocGFtID0gciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},569:{x:"Find the circumference of the circle.",in:"Decimals x, y, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","6.283185"],["The center is away from the origin","-1 3 2","12.566371"],["The radius is less than one","1.5 -2 0.5","3.141593"],["Radius 0.01","0 0 0.01","0.062832"],["Radius 1","1 1 1","6.283185"],["Radius 2","-1 1 2","12.566371"],["Radius 3","-1 -1 3","18.849556"],["Radius 4","1 -1 4","25.132741"],["Radius 1000","0 4 1000","6283.185307"],["Radius 0.5","5 0 0.5","3.141593"],["Radius 3.25","0.01 -0.01 3.25","20.420352"],["Radius 5","-1000 1000 5","31.415927"],["Radius 10","3.5 2.75 10","62.831853"],["Negative values","-7.5 -3 3","18.849556","neg"],["Largest allowed values","1000 1000 1000","6283.185307","max"],["Smallest allowed values","-1000 -1000 0.01","0.062832","min"],["Largest and smallest values in turn","1000 -1000 1000","6283.185307","max"],["Smallest and largest values in turn","-1000 1000 0.01","0.062832","neg"],["Values very close to zero","0.01 0.01 0.01","0.062832","min"],["One value on each line",`0
0
1`,"6.283185","layout"],["Extra spaces and blank lines",`
0   0   1
`,"6.283185","layout"],["Text where a number should be","0 0 ?",0,"bad"],["Almost a number","0 3.5a 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICAgICAgIClyICogaXAuaHRhbSAqIDIodG5pcnBuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSByICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImFsdW1yb2YgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},570:{x:"Find the area of the disk.",in:"Decimals x, y, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r = map(float, data[:3])
`,real:1e-6,t:[["The radius is one","0 0 1","3.141593"],["The center is away from the origin","-1 3 2","12.566371"],["The radius is less than one","1.5 -2 0.5","0.785398"],["Radius 0.01","0 0 0.01","0.000314"],["Radius 1","1 1 1","3.141593"],["Radius 2","-1 1 2","12.566371"],["Radius 3","-1 -1 3","28.274334"],["Radius 4","1 -1 4","50.265482"],["Radius 1000","0 4 1000","3141592.65359"],["Radius 0.5","5 0 0.5","0.785398"],["Radius 3.25","0.01 -0.01 3.25","33.183072"],["Radius 5","-1000 1000 5","78.539816"],["Radius 10","3.5 2.75 10","314.159265"],["Negative values","-7.5 -3 3","28.274334","neg"],["Largest allowed values","1000 1000 1000","3141592.65359","max"],["Smallest allowed values","-1000 -1000 0.01","0.000314","min"],["Largest and smallest values in turn","1000 -1000 1000","3141592.65359","max"],["Smallest and largest values in turn","-1000 1000 0.01","0.000314","neg"],["Values very close to zero","0.01 0.01 0.01","0.000314","min"],["One value on each line",`0
0
1`,"3.141593","layout"],["Extra spaces and blank lines",`
0   0   1
`,"3.141593","layout"],["Text where a number should be","0 0 ten",0,"bad"],["Almost a number","0 0.5. 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICAgICAgIClyICogciAqIGlwLmh0YW0odG5pcnBuXG5cKV0zOlthdGFkICx0YW9sZihwYW0gPSByICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImFsdW1yb2YgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},571:{x:"How do the boundaries of the two circles meet?",in:"Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.",out:"Print `SAME` for coincident boundaries, `APART` for external separation, `INSIDE` for strict nesting, `TOUCH` for tangency, or `CROSS` otherwise.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, r1, x2, y2, r2 = map(float, data[:6])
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
0.01 0 0.01`,"CROSS","min"],["Everything on one line","0 0 2 0 0 2","SAME","layout"],["One value on each line",`0
0
2
0
0
2`,"SAME","layout"],["Text where a number should be",`0 0 2
0 0 abc`,0,"bad"],["Almost a number",`0 0 2
1.2.3 0 2`,0,"bad"]],s:"fTIyOiJ0c2V0IiwwOiJmZXIiLF19XTM3MjAuMFs6InlwIixdNzU1Wzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC50b29yIGVyYXVxcyBvbiBzZGVlbiBzZXJhdXFzIGduaXJhcG1vQyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkiXFNTT1JDIlwodG5pcnAgICAgblw6ZXNsZW5cKSJcSENVT1QiXCh0bmlycCAgICBuXDopMiAqKiApMnIgLSAxciggLDIgKiogKTJyICsgMXIoKCBuaSB0cmFwYSBmaWxlblwpIlxFRElTTkkiXCh0bmlycCAgICBuXDoyICoqICkyciAtIDFyKCA8IHRyYXBhIGZpbGVuXCkiXFRSQVBBIlwodG5pcnAgICAgblw6MiAqKiApMnIgKyAxciggPiB0cmFwYSBmaWxlblwpIlxFTUFTIlwodG5pcnAgICAgblw6MnIgPT0gMXIgZG5hIDAgPT0gdHJhcGEgZmluXGVjbmF0c2lkIGVodCBmbyBlcmF1cXMgZWh0ICMgICAgIDIgKiogKTJ5IC0gMXkoICsgMiAqKiApMnggLSAxeCggPSB0cmFwYW5cblwpXTY6W2F0YWQgLG5vaXRjYXJGKHBhbSA9IDJyICwyeSAsMnggLDFyICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsImlpZGFyIGVodCBodGl3IHNyZXRuZWMgZWh0IGZvIGVjbmF0c2lkIGVodCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},572:{x:"Is the given point strictly inside the circle? Boundary points are outside.",in:"Decimals x, y, r for center and radius. Line 2 gives the point in 2 dimensions.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, r, px, py = map(float, data[:5])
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
-4 -5`,"0","neg"],["Everything on one line","0 0 2 0 0","1","layout"],["One value on each line",`0
0
2
0
0`,"1","layout"],["Text where a number should be",`0 0 2
0 x`,0,"bad"],["Almost a number",`0 0 2,5
0 0`,0,"bad"]],s:"fTIxOiJ0c2V0IiwwOiJmZXIiLF19XTExMTAuMFs6InlwIixdNTE0Wzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC50b29yIGVyYXVxcyBvbiBzZGVlbiBzZXJhdXFzIGduaXJhcG1vQyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkwIGVzbGUgMiAqKiByIDwgMiAqKiApeSAtIHlwKCArIDIgKiogKXggLSB4cCggZmkgMSh0bmlycG5cblwpXTU6W2F0YWQgLG5vaXRjYXJGKHBhbSA9IHlwICx4cCAsciAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxub2l0Y2FyRiB0cm9wbWkgc25vaXRjYXJmIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic2VjbmF0c2lkIG93dCBmbyBzZXJhdXFzIGVodCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},573:{x:"Find the area covered by at least one disk. Count their overlap once.",in:"Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, r1, x2, y2, r2 = map(float, data[:6])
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
0.01 0 0.01`,"0.000505","min"],["Everything on one line","0 0 1 3 0 1","6.283185","layout"],["One value on each line",`0
0
1
3
0
1`,"6.283185","layout"],["Text where a number should be",`0 0 1
3 0 two`,0,"bad"],["Almost a number",`0 0 1
4..5 0 1`,0,"bad"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dODQwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmtzaWQgaGNhZSBtb3JmIGVubyAsZWxnbmFpcnQgYSBzdW5pbSByb3RjZXMgYSA6c3RuZW1nZXMgcmFsdWNyaWMgb3d0IGZvIGVkYW0gc2kgcGFscmV2byBlaFQgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpcGFscmV2byAtICkyciAqIDJyICsgMXIgKiAxciggKiBpcC5odGFtKHRuaXJwICAgIG5cKTIgLyApYiAqIDIobmlzLmh0YW0gLSBiKCAqIDJyICogMnIgKyApMiAvIClhICogMihuaXMuaHRhbSAtIGEoICogMXIgKiAxciA9IHBhbHJldm8gICAgblwpKTJyICogZCAqIDIoIC8gKTFyICogMXIgLSAyciAqIDJyICsgZCAqIGQoKHNvY2EuaHRhbSA9IGIgICAgblxlY2lscyB0c3JpZiBlaHQgZm8gZWxnbmEgZWh0IGZsYWggIyAgICAgKSkxciAqIGQgKiAyKCAvICkyciAqIDJyIC0gMXIgKiAxciArIGQgKiBkKChzb2NhLmh0YW0gPSBhICAgIG5cZHJvaGMgbm9tbW9jIGVodCB5YiBmZm8gdHVjICxrc2lkIGhjYWUgZm8gZWNpbHMgYSA6cGFscmV2byBlaHQgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpZWdyYWwgKiBlZ3JhbCAqIGlwLmh0YW0odG5pcnAgICAgblxyZWh0byBlaHQgc3Jldm9jIGtzaWQgZW5vICMgICAgIDpsbGFtcyAtIGVncmFsID08IGQgZmlsZW5cKSkyciAqIDJyICsgMXIgKiAxciggKiBpcC5odGFtKHRuaXJwICAgIG5ccGFscmV2byBvbiAjICAgICAgICAgICAgIDoyciArIDFyID0+IGQgZmluXCldMnIgLDFyWyhkZXRyb3MgPSBlZ3JhbCAsbGxhbXNuXHNyZXRuZWMgZWh0IG5lZXd0ZWIgZWNuYXRzaWQgZWh0ICMgICAgICAgICAgICkyeSAtIDF5ICwyeCAtIDF4KHRvcHloLmh0YW0gPSBkblxuXCldNjpbYXRhZCAsdGFvbGYocGFtID0gMnIgLDJ5ICwyeCAsMXIgLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJwYWxyZXZvIGVodCB0Y2FydGJ1UyI6InQie1s6InRzaWwiew=="},574:{x:"Define and read a sphere using the specified fields.",in:"Decimals x, y, z, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
`,real:1e-6,t:[["Unit sphere","0 0 0 1","0 0 0 1"],["The center is away from the origin","-1 3 2 2","-1 3 2 2"],["The radius is less than one","1.5 -2 0 0.5","1.5 -2 0 0.5"],["Radius 0.01","0 0 0 0.01","0 0 0 0.01"],["Radius 1","1 1 1 1","1 1 1 1"],["Radius 2","0 0 -1 2","0 0 -1 2"],["Radius 3","2 -1 0 3","2 -1 0 3"],["Radius 4","-1 0 1 4","-1 0 1 4"],["Radius 1000","0 -2 -3 1000","0 -2 -3 1000"],["Radius 0.5","-1.5 1.5 0.25 0.5","-1.5 1.5 0.25 0.5"],["Radius 3.25","-1000 1000 -1000 3.25","-1000 1000 -1000 3.25"],["Radius 5","1 0 0 5","1 0 0 5"],["Radius 10","0 1 0 10","0 1 0 10"],["Negative values","-7.5 -3 -12.25 3","-7.5 -3 -12.25 3","neg"],["Largest allowed values","1000 1000 1000 1000","1000 1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","-1000 -1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","1000 -1000 1000 0.01","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","-1000 1000 -1000 1000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.01 0.01 0.01 0.01","min"],["One value on each line",`0
0
0
1`,"0 0 0 1","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"0 0 0 1","layout"],["Text where a number should be","0 0 0 hello",0,"bad"],["Almost a number","0 0 --1.5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjAyLjBbOiJ5cCIsXTY0M1s6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVyZWhwcyAsei5lcmVocHMgLHkuZXJlaHBzICx4LmVyZWhwcyh0bmlycG5cKXIgLHogLHkgLHgoZXJlaHBTID0gZXJlaHBzblxuXG5cdGFvbGYgOnIgICAgblx0YW9sZiA6eiAgICBuXHRhb2xmIDp5ICAgIG5cdGFvbGYgOnggICAgblw6ZXJlaHBTIHNzYWxjblx3b2xlYiBzZGxlaWYgZWh0IG1vcmYgX190aW5pX18gc2V0aXJ3ICMgICAgICAgICAgICAgICAgICAgc3NhbGNhdGFkQG5cblxuXCldNDpbYXRhZCAsdGFvbGYocGFtID0gciAseiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzc2FsY2F0YWQgdHJvcG1pIHNlc3NhbGNhdGFkIG1vcmZuXHN5cyB0cm9wbWkiOiJjIiwic3NhbGNhdGFkIEEiOiJ0InssfV01NTAwLjBbOiJ5cCIsXTExWzoic3BldHMiLCIuZGxlaWYgaGNhZSByb2YgcGV0cyBlbm8gZWthdCB0aSBnbml0bmlycCBkbmEgdGNlamJvIGVodCBnbmlrYU0iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKXIuZXJlaHBzICx6LmVyZWhwcyAseS5lcmVocHMgLHguZXJlaHBzKHRuaXJwblwpciAseiAseSAseChlcmVocFMgPSBlcmVocHNuXG5cblxyID0gci5mbGVzICAgICAgICBuXHogPSB6LmZsZXMgICAgICAgIG5ceSA9IHkuZmxlcyAgICAgICAgblx4ID0geC5mbGVzICAgICAgICBuXDopciAseiAseSAseCAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblw6ZXJlaHBTIHNzYWxjblxuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSByICx6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiX190aW5pX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},575:{x:"Read a sphere using the specified fields.",in:"Decimals x, y, z, r for center and radius.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
`,real:1e-6,t:[["Unit sphere","0 0 0 1","0 0 0 1"],["The center is away from the origin","-1 3 2 2","-1 3 2 2"],["The radius is less than one","1.5 -2 0 0.5","1.5 -2 0 0.5"],["Radius 0.01","0 0 0 0.01","0 0 0 0.01"],["Radius 1","1 1 1 1","1 1 1 1"],["Radius 2","0 0 -1 2","0 0 -1 2"],["Radius 3","2 -1 0 3","2 -1 0 3"],["Radius 4","-1 0 1 4","-1 0 1 4"],["Radius 1000","0 -2 -3 1000","0 -2 -3 1000"],["Radius 0.5","-1.5 1.5 0.25 0.5","-1.5 1.5 0.25 0.5"],["Radius 3.25","-1000 1000 -1000 3.25","-1000 1000 -1000 3.25"],["Radius 5","1 0 0 5","1 0 0 5"],["Radius 10","0 1 0 10","0 1 0 10"],["Negative values","-7.5 -3 -12.25 3","-7.5 -3 -12.25 3","neg"],["Largest allowed values","1000 1000 1000 1000","1000 1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","-1000 -1000 -1000 0.01","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","1000 -1000 1000 0.01","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","-1000 1000 -1000 1000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.01 0.01 0.01 0.01","min"],["One value on each line",`0
0
0
1`,"0 0 0 1","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"0 0 0 1","layout"],["Text where a number should be","0 0 0 ?",0,"bad"],["Almost a number","0 0 3.5a 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF02MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClyLmVyZWhwcyAsei5lcmVocHMgLHkuZXJlaHBzICx4LmVyZWhwcyh0bmlycG5cKWF0YWQoZGFlci5lcmVocFMgPSBlcmVocHNuXG5cblwpKV00OltzZHJvdyAsdGFvbGYocGFtKihzbGMgbnJ1dGVyICAgICAgICBuXHR1cG5pIGVodCBmbyBzZHJvdyBlaHQgbW9yZiB0Y2VqYm8gZWh0IGVrYW0gIyAgICA6KXNkcm93ICxzbGMoZGFlciBmZWQgICAgblxkb2h0ZW1zc2FsY0AgICAgblxuXHIgPSByLmZsZXMgICAgICAgIG5ceiA9IHouZmxlcyAgICAgICAgblx5ID0geS5mbGVzICAgICAgICBuXHggPSB4LmZsZXMgICAgICAgIG5cOilyICx6ICx5ICx4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplcmVocFMgc3NhbGNuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHNkYWVyIHRhaHQgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},576:{x:"Format a sphere using the specified fields.",in:"Decimals x, y, z, r for center and radius.",out:"Print `((x, y, z), r)` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
`,real:1e-6,t:[["Unit sphere","0 0 0 1","((0, 0, 0), 1)"],["The center is away from the origin","-1 3 2 2","((-1, 3, 2), 2)"],["The radius is less than one","1.5 -2 0 0.5","((1.5, -2, 0), 0.5)"],["Radius 0.01","0 0 0 0.01","((0, 0, 0), 0.01)"],["Radius 1","1 1 1 1","((1, 1, 1), 1)"],["Radius 2","0 0 -1 2","((0, 0, -1), 2)"],["Radius 3","2 -1 0 3","((2, -1, 0), 3)"],["Radius 4","-1 0 1 4","((-1, 0, 1), 4)"],["Radius 1000","0 -2 -3 1000","((0, -2, -3), 1000)"],["Radius 0.5","-1.5 1.5 0.25 0.5","((-1.5, 1.5, 0.25), 0.5)"],["Radius 3.25","-1000 1000 -1000 3.25","((-1000, 1000, -1000), 3.25)"],["Radius 5","1 0 0 5","((1, 0, 0), 5)"],["Radius 10","0 1 0 10","((0, 1, 0), 10)"],["Negative values","-7.5 -3 -12.25 3","((-7.5, -3, -12.25), 3)","neg"],["Largest allowed values","1000 1000 1000 1000","((1000, 1000, 1000), 1000)","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","((-1000, -1000, -1000), 0.01)","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","((1000, -1000, 1000), 0.01)","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","((-1000, 1000, -1000), 1000)","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","((0.01, 0.01, 0.01), 0.01)","min"],["One value on each line",`0
0
0
1`,"((0, 0, 0), 1)","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"((0, 0, 0), 1)","layout"],["Text where a number should be","0 0 0 ten",0,"bad"],["Almost a number","0 0 0.5. 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTUwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpciAseiAseSAseChlcmVocFModG5pcnBuXG5cblwiXCl9KXIuZmxlcyh3b2hzeyAsKX0pei5mbGVzKHdvaHN7ICx9KXkuZmxlcyh3b2hzeyAsfSl4LmZsZXMod29oc3soKCJcZiBucnV0ZXIgICAgICAgIG5cc3dvaHMgdG5pcnAgdGFodyAjICAgICAgIDopZmxlcyhfX3J0c19fIGZlZCAgICBuXG5cciA9IHIuZmxlcyAgICAgICAgblx6ID0gei5mbGVzICAgICAgICBuXHkgPSB5LmZsZXMgICAgICAgIG5ceCA9IHguZmxlcyAgICAgICAgblw6KXIgLHogLHkgLHggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVyZWhwUyBzc2FsY25cblxuXCl2KHJ0cyBlc2xlICl2KHRuaSA9PSB2IGZpICkpdih0bmkocnRzIG5ydXRlciAgICBuXDUuMSA+LSA1LjEgdHViICwyID4tIDAuMiAjICAgICAgICAgICAgICAgICA6KXYod29ocyBmZWRuXG5cblwpXTQ6W2F0YWQgLHRhb2xmKHBhbSA9IHIgLHogLHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJfX3J0c19fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},577:{x:"Find the surface area of the sphere.",in:"Decimals x, y, z, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
`,real:1e-6,t:[["Unit sphere","0 0 0 1","12.566371"],["The center is away from the origin","-1 3 2 2","50.265482"],["The radius is less than one","1.5 -2 0 0.5","3.141593"],["Radius 0.01","0 0 0 0.01","0.001257"],["Radius 1","1 1 1 1","12.566371"],["Radius 2","0 0 -1 2","50.265482"],["Radius 3","2 -1 0 3","113.097336"],["Radius 4","-1 0 1 4","201.06193"],["Radius 1000","0 -2 -3 1000","12566370.614359"],["Radius 0.5","-1.5 1.5 0.25 0.5","3.141593"],["Radius 3.25","-1000 1000 -1000 3.25","132.73229"],["Radius 5","1 0 0 5","314.159265"],["Radius 10","0 1 0 10","1256.637061"],["Negative values","-7.5 -3 -12.25 3","113.097336","neg"],["Largest allowed values","1000 1000 1000 1000","12566370.614359","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","0.001257","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","0.001257","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","12566370.614359","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.001257","min"],["One value on each line",`0
0
0
1`,"12.566371","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"12.566371","layout"],["Text where a number should be","0 0 0 abc",0,"bad"],["Almost a number","0 0 1.2.3 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTEwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICApMiAqKiByICogaXAuaHRhbSAqIDQodG5pcnBuXG5cKV00OlthdGFkICx0YW9sZihwYW0gPSByICx6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImFsdW1yb2YgZWh0IGVzVSI6InQie1s6InRzaWwiew=="},578:{x:"Find the volume of the sphere.",in:"Decimals x, y, z, r for center and radius.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r = map(float, data[:4])
`,real:1e-6,t:[["Unit sphere","0 0 0 1","4.18879"],["The center is away from the origin","-1 3 2 2","33.510322"],["The radius is less than one","1.5 -2 0 0.5","0.523599"],["Radius 0.01","0 0 0 0.01","0.000004"],["Radius 1","1 1 1 1","4.18879"],["Radius 2","0 0 -1 2","33.510322"],["Radius 3","2 -1 0 3","113.097336"],["Radius 4","-1 0 1 4","268.082573"],["Radius 1000","0 -2 -3 1000","4188790204.786391"],["Radius 0.5","-1.5 1.5 0.25 0.5","0.523599"],["Radius 3.25","-1000 1000 -1000 3.25","143.793314"],["Radius 5","1 0 0 5","523.598776"],["Radius 10","0 1 0 10","4188.790205"],["Negative values","-7.5 -3 -12.25 3","113.097336","neg"],["Largest allowed values","1000 1000 1000 1000","4188790204.78639","max"],["Smallest allowed values","-1000 -1000 -1000 0.01","0.000004","min"],["Largest and smallest values in turn","1000 -1000 1000 0.01","0.000004","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000","4188790204.78639","neg"],["Values very close to zero","0.01 0.01 0.01 0.01","0.000004","min"],["One value on each line",`0
0
0
1`,"4.18879","layout"],["Extra spaces and blank lines",`
0   0   0   1
`,"4.18879","layout"],["Text where a number should be","0 0 0 x",0,"bad"],["Almost a number","0 0 2,5 1",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjIwMC4wWzoieXAiLF01Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHJldHRhbSB0b24gc2VvZCByZXRuZWMgZWh0ICMgICApMyAqKiByICogaXAuaHRhbSAqIDMgLyA0KHRuaXJwblxuXCldNDpbYXRhZCAsdGFvbGYocGFtID0gciAseiAseSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJhbHVtcm9mIGVodCBlc1UiOiJ0IntbOiJ0c2lsIns="},579:{x:"How do the boundaries of the two spheres meet?",in:"Decimals x, y, z, r for center and radius. Line 2 gives the second center and radius in the same order.",out:"Print `SAME` for coincident boundaries, `APART` for external separation, `INSIDE` for strict nesting, `TOUCH` for tangency, or `CROSS` otherwise.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, z1, r1, x2, y2, z2, r2 = map(float, data[:8])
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
0.01 0 0 0.01`,"CROSS","min"],["Everything on one line","0 0 0 1 3 0 0 1","APART","layout"],["One value on each line",`0
0
0
1
3
0
0
1`,"APART","layout"],["Text where a number should be",`0 0 0 1
3 0 0 two`,0,"bad"],["Almost a number",`0 0 0 1
4..5 0 0 1`,0,"bad"]],s:"fTIxOiJ0c2V0IiwwOiJmZXIiLF19XTQxMjAuMFs6InlwIixdNzY2Wzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC50b29yIGVyYXVxcyBvbiBzZGVlbiBzZXJhdXFzIGduaXJhcG1vQyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkiXFNTT1JDIlwodG5pcnAgICAgblw6ZXNsZW5cKSJcSENVT1QiXCh0bmlycCAgICBuXDopMiAqKiApMnIgLSAxciggLDIgKiogKTJyICsgMXIoKCBuaSB0cmFwYSBmaWxlblwpIlxFRElTTkkiXCh0bmlycCAgICBuXDoyICoqICkyciAtIDFyKCA8IHRyYXBhIGZpbGVuXCkiXFRSQVBBIlwodG5pcnAgICAgblw6MiAqKiApMnIgKyAxciggPiB0cmFwYSBmaWxlblwpIlxFTUFTIlwodG5pcnAgICAgblw6MnIgPT0gMXIgZG5hIDAgPT0gdHJhcGEgZmluXGVjbmF0c2lkIGVodCBmbyBlcmF1cXMgZWh0ICMgICAgIDIgKiogKTJ6IC0gMXooICsgMiAqKiApMnkgLSAxeSggKyAyICoqICkyeCAtIDF4KCA9IHRyYXBhblxuXCldODpbYXRhZCAsbm9pdGNhckYocGFtID0gMnIgLDJ6ICwyeSAsMnggLDFyICwxeiAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJpaWRhciBlaHQgaHRpdyBzcmV0bmVjIGVodCBmbyBlY25hdHNpZCBlaHQgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},580:{x:"Is the point strictly inside the sphere? Exclude points on the surface.",in:"Decimals x, y, z, r for center and radius. Line 2 gives the point in 3 dimensions.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. Each radius r satisfies 0 < r ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x, y, z, r, px, py, pz = map(float, data[:7])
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
-2 -3 -3`,"0","neg"],["Everything on one line","0 0 0 2 0 0 0","1","layout"],["One value on each line",`0
0
0
2
0
0
0`,"1","layout"],["Text where a number should be",`0 0 0 2
0 0 hello`,0,"bad"],["Almost a number",`0 0 0 --1.5
0 0 0`,0,"bad"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTU1MTAuMFs6InlwIixdMjI1Wzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC50b29yIGVyYXVxcyBvbiBzZGVlbiBzZXJhdXFzIGduaXJhcG1vQyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkwIGVzbGUgMiAqKiByIDwgMiAqKiApeiAtIHpwKCArIDIgKiogKXkgLSB5cCggKyAyICoqICl4IC0geHAoIGZpIDEodG5pcnBuXG5cKV03OlthdGFkICxub2l0Y2FyRihwYW0gPSB6cCAseXAgLHhwICxyICx6ICx5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzZWNuYXRzaWQgb3d0IGZvIHNlcmF1cXMgZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},581:{x:"Define and read a triangle using the specified fields.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","0 0 3 0 0 4"],["Right isosceles","0 0 1 0 0 1","0 0 1 0 0 1"],["Isosceles","-2 0 2 0 0 3","-2 0 2 0 0 3"],["Reversed orientation","0 0 0 1 1 0","0 0 0 1 1 0"],["No vertex is at the origin","1 1 4 1 1 5","1 1 4 1 1 5"],["Vertical base","-1 -2 -1 2 3 1","-1 -2 -1 2 3 1"],["Isosceles","0 0 2 0 1 3","0 0 2 0 1 3"],["Smallest grid step","0 0 0.01 0 0 0.01","0 0 0.01 0 0 0.01"],["Coordinate bounds","-1000 0 0 1000 1000 0","-1000 0 0 1000 1000 0"],["Almost collinear","0 0 1 1 2 2.01","0 0 1 1 2 2.01"],["Equal base heights","2 1 3 5 4 1","2 1 3 5 4 1"],["Mixed signs","1 -4 3 2 5 6","1 -4 3 2 5 6"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-7.5 -3 -12.25 -1 -5.5 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 1000 -1000 1000 1000 -1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0 0 0.01 0 0 0.02","min"],["One value on each line",`0
0
3
0
0
4`,"0 0 3 0 0 4","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"0 0 3 0 0 4","layout"],["Text where a number should be","0 0 3 0 0 ?",0,"bad"],["Almost a number","0 0 3 3.5a 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODMyLjBbOiJ5cCIsXTg1NFs6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkzeS50ICwzeC50ICwyeS50ICwyeC50ICwxeS50ICwxeC50KHRuaXJwblwpM3kgLDN4ICwyeSAsMnggLDF5ICwxeChlbGduYWlyVCA9IHRuXG5cblx0YW9sZiA6M3kgICAgblx0YW9sZiA6M3ggICAgblx0YW9sZiA6MnkgICAgblx0YW9sZiA6MnggICAgblx0YW9sZiA6MXkgICAgblx0YW9sZiA6MXggICAgblw6ZWxnbmFpclQgc3NhbGNuXHdvbGViIHNkbGVpZiBlaHQgbW9yZiBfX3RpbmlfXyBzZXRpcncgIyAgICAgICAgICAgICAgICAgICBzc2FsY2F0YWRAblxuXG5cKV02OlthdGFkICx0YW9sZihwYW0gPSAzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHNzYWxjYXRhZCB0cm9wbWkgc2Vzc2FsY2F0YWQgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJzc2FsY2F0YWQgQSI6InQieyx9XTI2MDAuMFs6InlwIixdMzFbOiJzcGV0cyIsIi5kbGVpZiBoY2FlIHJvZiBwZXRzIGVubyBla2F0IHRpIGduaXRuaXJwIGRuYSB0Y2VqYm8gZWh0IGduaWthTSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpM3kudCAsM3gudCAsMnkudCAsMngudCAsMXkudCAsMXgudCh0bmlycG5cKTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXgoZWxnbmFpclQgPSB0blxuXG5cM3kgPSAzeS5mbGVzICAgICAgICBuXDN4ID0gM3guZmxlcyAgICAgICAgblwyeSA9IDJ5LmZsZXMgICAgICAgIG5cMnggPSAyeC5mbGVzICAgICAgICBuXDF5ID0gMXkuZmxlcyAgICAgICAgblwxeCA9IDF4LmZsZXMgICAgICAgIG5cOikzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplbGduYWlyVCBzc2FsY25cblxuXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fdGluaV9fIGh0aXcgc3NhbGMgQSI6InQie1s6InRzaWwiew=="},582:{x:"Read a triangle using the specified fields.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the fields in input order.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","0 0 3 0 0 4"],["Right isosceles","0 0 1 0 0 1","0 0 1 0 0 1"],["Isosceles","-2 0 2 0 0 3","-2 0 2 0 0 3"],["Reversed orientation","0 0 0 1 1 0","0 0 0 1 1 0"],["No vertex is at the origin","1 1 4 1 1 5","1 1 4 1 1 5"],["Vertical base","-1 -2 -1 2 3 1","-1 -2 -1 2 3 1"],["Isosceles","0 0 2 0 1 3","0 0 2 0 1 3"],["Smallest grid step","0 0 0.01 0 0 0.01","0 0 0.01 0 0 0.01"],["Coordinate bounds","-1000 0 0 1000 1000 0","-1000 0 0 1000 1000 0"],["Almost collinear","0 0 1 1 2 2.01","0 0 1 1 2 2.01"],["Equal base heights","2 1 3 5 4 1","2 1 3 5 4 1"],["Mixed signs","1 -4 3 2 5 6","1 -4 3 2 5 6"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","-7.5 -3 -12.25 -1 -5.5 -2","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","1000 1000 1000 1000 1000 1000","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","-1000 -1000 -1000 -1000 -1000 -1000","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","1000 -1000 1000 -1000 1000 -1000","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","-1000 1000 -1000 1000 -1000 1000","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0.01 0.01 0.01 0.01 0.01 0.01","min"],["One value on each line",`0
0
3
0
0
4`,"0 0 3 0 0 4","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"0 0 3 0 0 4","layout"],["Text where a number should be","0 0 3 0 0 ten",0,"bad"],["Almost a number","0 0 3 0.5. 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjYwMC4wWzoieXAiLF0wMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkzeS50ICwzeC50ICwyeS50ICwyeC50ICwxeS50ICwxeC50KHRuaXJwblwpYXRhZChkYWVyLmVsZ25haXJUID0gdG5cblxuXCkpXTY6W3Nkcm93ICx0YW9sZihwYW0qKHNsYyBucnV0ZXIgICAgICAgIG5cdHVwbmkgZWh0IGZvIHNkcm93IGVodCBtb3JmIHRjZWpibyBlaHQgZWthbSAjICAgIDopc2Ryb3cgLHNsYyhkYWVyIGZlZCAgICBuXGRvaHRlbXNzYWxjQCAgICBuXG5cM3kgPSAzeS5mbGVzICAgICAgICBuXDN4ID0gM3guZmxlcyAgICAgICAgblwyeSA9IDJ5LmZsZXMgICAgICAgIG5cMnggPSAyeC5mbGVzICAgICAgICBuXDF5ID0gMXkuZmxlcyAgICAgICAgblwxeCA9IDF4LmZsZXMgICAgICAgIG5cOikzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4ICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXDplbGduYWlyVCBzc2FsY25cblxuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJmbGVzdGkgc2RhZXIgdGFodCBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},583:{x:"Format a triangle using the specified fields.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print `((x1, y1), (x2, y2), (x3, y3))` with the indicated punctuation.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","((0, 0), (3, 0), (0, 4))"],["Right isosceles","0 0 1 0 0 1","((0, 0), (1, 0), (0, 1))"],["Isosceles","-2 0 2 0 0 3","((-2, 0), (2, 0), (0, 3))"],["Reversed orientation","0 0 0 1 1 0","((0, 0), (0, 1), (1, 0))"],["No vertex is at the origin","1 1 4 1 1 5","((1, 1), (4, 1), (1, 5))"],["Vertical base","-1 -2 -1 2 3 1","((-1, -2), (-1, 2), (3, 1))"],["Isosceles","0 0 2 0 1 3","((0, 0), (2, 0), (1, 3))"],["Smallest grid step","0 0 0.01 0 0 0.01","((0, 0), (0.01, 0), (0, 0.01))"],["Coordinate bounds","-1000 0 0 1000 1000 0","((-1000, 0), (0, 1000), (1000, 0))"],["Almost collinear","0 0 1 1 2 2.01","((0, 0), (1, 1), (2, 2.01))"],["Equal base heights","2 1 3 5 4 1","((2, 1), (3, 5), (4, 1))"],["Mixed signs","1 -4 3 2 5 6","((1, -4), (3, 2), (5, 6))"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","((-7.5, -3), (-12.25, -1), (-5.5, -2))","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","((1000, 1000), (1000, 1000), (1000, 1000))","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","((-1000, -1000), (-1000, -1000), (-1000, -1000))","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","((1000, -1000), (1000, -1000), (1000, -1000))","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","((-1000, 1000), (-1000, 1000), (-1000, 1000))","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","((0.01, 0.01), (0.01, 0.01), (0.01, 0.01))","min"],["One value on each line",`0
0
3
0
0
4`,"((0, 0), (3, 0), (0, 4))","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"((0, 0), (3, 0), (0, 4))","layout"],["Text where a number should be","0 0 3 0 0 abc",0,"bad"],["Almost a number","0 0 3 1.2.3 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMzYwMC4wWzoieXAiLF0xMls6InNwZXRzIiwiLmRsZWlmIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25pdG5pcnAgZG5hIHRjZWpibyBlaHQgZ25pa2FNIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkpM3kgLDN4ICwyeSAsMnggLDF5ICwxeChlbGduYWlyVCh0bmlycG5cblxuXCJcKSl9KTN5LmZsZXMod29oc3sgLH0pM3guZmxlcyh3b2hzeyggLCl9KTJ5LmZsZXMod29oc3sgLH0pMnguZmxlcyh3b2hzeyggLCl9KTF5LmZsZXMod29oc3sgLH0pMXguZmxlcyh3b2hzeygoIlxmIG5ydXRlciAgICAgICAgblxzd29ocyB0bmlycCB0YWh3ICMgICAgICAgOilmbGVzKF9fcnRzX18gZmVkICAgIG5cblwzeSA9IDN5LmZsZXMgICAgICAgIG5cM3ggPSAzeC5mbGVzICAgICAgICBuXDJ5ID0gMnkuZmxlcyAgICAgICAgblwyeCA9IDJ4LmZsZXMgICAgICAgIG5cMXkgPSAxeS5mbGVzICAgICAgICBuXDF4ID0gMXguZmxlcyAgICAgICAgblw6KTN5ICwzeCAsMnkgLDJ4ICwxeSAsMXggLGZsZXMoX190aW5pX18gZmVkICAgIG5cOmVsZ25haXJUIHNzYWxjblxuXG5cKXYocnRzIGVzbGUgKXYodG5pID09IHYgZmkgKSl2KHRuaShydHMgbnJ1dGVyICAgIG5cNS4xID4tIDUuMSB0dWIgLDIgPi0gMC4yICMgICAgICAgICAgICAgICAgIDopdih3b2hzIGZlZG5cblxuXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIl9fcnRzX18gaHRpdyBzc2FsYyBBIjoidCJ7WzoidHNpbCJ7"},584:{x:"Do the points form a triangle with nonzero area?",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,t:[["Repeated","0 0 0 0 1 1","0"],["Collinear","0 0 1 1 2 2","0"],["Valid","0 0 0 1 2 3","1"],["Right angle","0 0 1 0 0 1","1"],["Reversed orientation","0 0 0 1 1 0","1"],["No vertex is at the origin","1 1 4 1 1 5","1"],["Vertical base","-1 -2 -1 2 3 1","1"],["Isosceles","0 0 2 0 1 3","1"],["Smallest grid step","0 0 0.01 0 0 0.01","1"],["Coordinate bounds","-1000 0 0 1000 1000 0","1"],["Almost collinear","0 0 1 1 2 2.01","1"],["Equal base heights","2 1 3 5 4 1","1"],["Mixed signs","1 -4 3 2 5 6","1"],["Negative values","-7.5 -3 -12.25 -1 -5.5 -2","1","neg"],["Largest allowed values","1000 1000 1000 1000 1000 1000","0","max"],["Smallest allowed values","-1000 -1000 -1000 -1000 -1000 -1000","0","min"],["Largest and smallest values in turn","1000 -1000 1000 -1000 1000 -1000","0","max"],["Smallest and largest values in turn","-1000 1000 -1000 1000 -1000 1000","0","neg"],["Values very close to zero","0.01 0.01 0.01 0.01 0.01 0.01","0","min"],["Decimals that a float cannot hold exactly","0.1 0.3 0.2 0.6 0.3 0.9","0","min"],["Three negative points on a line","-1 -1 -2 -3 -4 -7","0","neg"],["One value on each line",`0
0
0
0
1
1`,"0","layout"],["Extra spaces and blank lines",`
0   0   0   0   1   1
`,"0","layout"],["Text where a number should be","0 0 0 0 1 x",0,"bad"],["Almost a number","0 0 0 2,5 1 1",0,"bad"]],s:"fTMxOiJ0c2V0IiwwOiJmZXIiLF19XTcxMjAuMFs6InlwIixdNDc0Wzoic3BldHMiLCIucmV3c25hIGdub3J3IGVodCBldmlnIGRsdW9jIHN0YW9sZiBnbmlyYXBtb2Mgb3MgLHlsdGNheGUgdGkgZGxvaCB0b25uYWMgdGFvbGYgQSAuaHRuZXQgZW5vIHlsdGNheGUgc2EgMS4wIHNkYWVyIG5vaXRjYXJGIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKTAgZXNsZSAwID0hIHNzb3JjIGZpIDEodG5pcnBuXCkxeSAtIDJ5KCAqICkxeCAtIDN4KCAtICkxeSAtIDN5KCAqICkxeCAtIDJ4KCA9IHNzb3JjblwuZW5pbCBlbm8gbm8gZWlsIHN0bmlvcCBlaHQgbmVodyB5bHRjYXhlIDAgc2kgdEkgLm5naXMgYSBodGl3ICxlbGduYWlydCBlaHQgZm8gYWVyYSBlaHQgZWNpd1QgI25cblwpXTY6W2F0YWQgLG5vaXRjYXJGKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsIjAgZWIgdG9uIHRzdW0gdGN1ZG9ycCBzc29yYyBlaFQiOiJ0IntbOiJ0c2lsIns="},585:{x:"Find the perimeter of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","12"],["Right isosceles","0 0 1 0 0 1","3.414214"],["Isosceles","-2 0 2 0 0 3","11.211103"],["Reversed orientation","0 0 0 1 1 0","3.414214"],["No vertex is at the origin","1 1 4 1 1 5","12"],["Vertical base","-1 -2 -1 2 3 1","13.123106"],["Isosceles","0 0 2 0 1 3","8.324555"],["Smallest grid step","0 0 0.01 0 0 0.01","0.034142"],["Coordinate bounds","-1000 0 0 1000 1000 0","4828.427125"],["Almost collinear","0 0 1 1 2 2.01","5.671023"],["Equal base heights","2 1 3 5 4 1","10.246211"],["Mixed signs","1 -4 3 2 5 6","21.567021"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","14.213622","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","6828.427125","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.052361","min"],["One value on each line",`0
0
3
0
0
4`,"12","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"12","layout"],["Text where a number should be","0 0 3 0 0 two",0,"bad"],["Almost a number","0 0 3 4..5 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjMwMC4wWzoieXAiLF04Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCljICsgYiArIGEodG5pcnBuXCkyeSAtIDF5ICwyeCAtIDF4KHRvcHloLmh0YW0gPSBjblwpM3kgLSAxeSAsM3ggLSAxeCh0b3B5aC5odGFtID0gYm5cQSBldGlzb3BwbyBlZGlzIGVodCAjICAgICAgICkzeSAtIDJ5ICwzeCAtIDJ4KHRvcHloLmh0YW0gPSBhblxuXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJzZWRpcyBlZXJodCBlaHQgZGRBIjoidCJ7WzoidHNpbCJ7"},586:{x:"Find the area of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","6"],["Right isosceles","0 0 1 0 0 1","0.5"],["Isosceles","-2 0 2 0 0 3","6"],["Reversed orientation","0 0 0 1 1 0","0.5"],["No vertex is at the origin","1 1 4 1 1 5","6"],["Vertical base","-1 -2 -1 2 3 1","8"],["Isosceles","0 0 2 0 1 3","3"],["Smallest grid step","0 0 0.01 0 0 0.01","0.00005"],["Coordinate bounds","-1000 0 0 1000 1000 0","1000000"],["Almost collinear","0 0 1 1 2 2.01","0.005"],["Equal base heights","2 1 3 5 4 1","4"],["Mixed signs","1 -4 3 2 5 6","2"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","4.375","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","2000000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.0001","min"],["One value on each line",`0
0
3
0
0
4`,"6","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"6","layout"],["Text where a number should be","0 0 3 0 0 hello",0,"bad"],["Almost a number","0 0 3 --1.5 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzIwMC4wWzoieXAiLF01Wzoic3BldHMiLCIudG9uIHNlb2QgYWx1bXJvZiBzJ25vcmVIIGVyZWh3ICxzZWxnbmFpcnQgbmlodCByb2YgZXRhcnVjY2Egc3lhdHMgdGkgb3MgLHRvb3IgZXJhdXFzIG9uIHNkZWVuIHRJIC5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cKWFlcmEodG5pcnBuXDIgLyApKTF5IC0gMnkoICogKTF4IC0gM3goIC0gKTF5IC0gM3koICogKTF4IC0gMngoKHNiYSA9IGFlcmFuXG5cKV02OlthdGFkICx0YW9sZihwYW0gPSAzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGN1ZG9ycCBzc29yYyBlaHQgZm8gZmxhSCI6InQie1s6InRzaWwiew=="},587:{x:"Find the centroid of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print the two centroid coordinates.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","1 1.333333"],["Right isosceles","0 0 1 0 0 1","0.333333 0.333333"],["Isosceles","-2 0 2 0 0 3","0 1"],["Reversed orientation","0 0 0 1 1 0","0.333333 0.333333"],["No vertex is at the origin","1 1 4 1 1 5","2 2.333333"],["Vertical base","-1 -2 -1 2 3 1","0.333333 0.333333"],["Isosceles","0 0 2 0 1 3","1 1"],["Smallest grid step","0 0 0.01 0 0 0.01","0.003333 0.003333"],["Coordinate bounds","-1000 0 0 1000 1000 0","0 333.333333"],["Almost collinear","0 0 1 1 2 2.01","1 1.003333"],["Equal base heights","2 1 3 5 4 1","3 2.333333"],["Mixed signs","1 -4 3 2 5 6","3 1.333333"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-8.416667 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","333.333333 333.333333","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.003333 0.006667","min"],["One value on each line",`0
0
3
0
0
4`,"1 1.333333","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"1 1.333333","layout"],["Text where a number should be","0 0 3 0 0 ?",0,"bad"],["Almost a number","0 0 3 3.5a 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTEwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXCkzIC8gKTN5ICsgMnkgKyAxeSggLDMgLyApM3ggKyAyeCArIDF4KCh0bmlycG5cblwpXTY6W2F0YWQgLHRhb2xmKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZXRhbmlkcm9vYyBlaHQgZWdhcmV2QSI6InQie1s6InRzaWwiew=="},588:{x:"Find the vertex with the greatest x-coordinate of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print both coordinates. Use the first vertex in a tie.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Tied x","0 0 3 0 3 4","3 0"],["Second vertex","0 0 1 0 0 1","1 0"],["Tied base height","-2 0 2 0 0 3","2 0"],["Reversed orientation","0 0 0 1 1 0","1 0"],["No vertex is at the origin","1 1 4 1 1 5","4 1"],["Vertical base","-1 -2 -1 2 3 1","3 1"],["Isosceles","0 0 2 0 1 3","2 0"],["Smallest grid step","0 0 0.01 0 0 0.01","0.01 0"],["Coordinate bounds","-1000 0 0 1000 1000 0","1000 0"],["Almost collinear","0 0 1 1 2 2.01","2 2.01"],["Equal base heights","2 1 3 5 4 1","4 1"],["Mixed signs","1 -4 3 2 5 6","5 6"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-5.5 -2","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0.01 0","min"],["Two vertices share the greatest x-coordinate","0 0 3 1 3 -4","3 1","other"],["One value on each line",`0
0
3
0
3
4`,"3 0","layout"],["Extra spaces and blank lines",`
0   0   3   0   3   4
`,"3 0","layout"],["Text where a number should be","0 0 3 0 3 ten",0,"bad"],["Almost a number","0 0 3 0.5. 3 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTEwMC4wWzoieXAiLF04Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXHNldWxhdiBsYXVxZSBmbyB0c3JpZiBlaHQgc3BlZWsgeGFtICMgICApKV0wW3AgOnAgYWRibWFsPXllayAsc3JlbnJvYyh4YW0qKHRuaXJwblxdKTN5ICwzeCggLCkyeSAsMngoICwpMXkgLDF4KFsgPSBzcmVucm9jblxuXCldNjpbYXRhZCAsdGFvbGYocGFtID0gM3kgLDN4ICwyeSAsMnggLDF5ICwxeG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNldGFuaWRyb29jLXggZWh0IGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},589:{x:"Find the vertex with the least y-coordinate of the triangle.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print both coordinates. Use the first vertex in a tie.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,real:1e-6,t:[["Right triangle","0 0 3 0 0 4","0 0"],["Right isosceles","0 0 1 0 0 1","0 0"],["Isosceles","-2 0 2 0 0 3","-2 0"],["Reversed orientation","0 0 0 1 1 0","0 0"],["No vertex is at the origin","1 1 4 1 1 5","1 1"],["Vertical base","-1 -2 -1 2 3 1","-1 -2"],["Isosceles","0 0 2 0 1 3","0 0"],["Smallest grid step","0 0 0.01 0 0 0.01","0 0"],["Coordinate bounds","-1000 0 0 1000 1000 0","-1000 0"],["Almost collinear","0 0 1 1 2 2.01","0 0"],["Equal base heights","2 1 3 5 4 1","2 1"],["Mixed signs","1 -4 3 2 5 6","1 -4"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","-7.5 -3","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","1000 -1000","max"],["A very small triangle","0 0 0.01 0 0 0.02","0 0","min"],["Two vertices share the least y-coordinate","0 5 3 -1 -3 -1","3 -1","other"],["One value on each line",`0
0
3
0
0
4`,"0 0","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"0 0","layout"],["Text where a number should be","0 0 3 0 0 abc",0,"bad"],["Almost a number","0 0 3 1.2.3 0 4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dMjAwLjBbOiJ5cCIsXThbOiJzcGV0cyIsIi5lcmEgc3JlYm11biBlaHQgcmV2ZXRhaHcgLHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIEEiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpMShPIjoiZW1pdCIsIm5cc2V1bGF2IGxhdXFlIGZvIHRzcmlmIGVodCBzcGVlayBuaW0gIyAgICkpXTFbcCA6cCBhZGJtYWw9eWVrICxzcmVucm9jKG5pbSoodG5pcnBuXF0pM3kgLDN4KCAsKTJ5ICwyeCggLCkxeSAsMXgoWyA9IHNyZW5yb2NuXG5cKV02OlthdGFkICx0YW9sZihwYW0gPSAzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2V0YW5pZHJvb2MteSBlaHQgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},590:{x:"Find the sum of the distances from P to the vertices.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.",out:"Print the value.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3, px, py = map(float, data[:8])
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
0.01 0.01`,"0.038284","min"],["Everything on one line","0 0 3 0 0 4 1 1","6.812559","layout"],["One value on each line",`0
0
3
0
0
4
1
1`,"6.812559","layout"],["Text where a number should be",`0 0 3 0 0 4
1 x`,0,"bad"],["Almost a number",`0 0 3 0 2,5 4
1 1`,0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNjIwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpKXNyZW5yb2MgbmkgeSAseCByb2YgKXkgLSB5cCAseCAtIHhwKHRvcHloLmh0YW0obXVzKHRuaXJwblxdKTN5ICwzeCggLCkyeSAsMngoICwpMXkgLDF4KFsgPSBzcmVucm9jblxuXCldODpbYXRhZCAsdGFvbGYocGFtID0geXAgLHhwICwzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsInNlY25hdHNpZCBlZXJodCBkZEEiOiJ0IntbOiJ0c2lsIns="},591:{x:"Is P inside the triangle or on its boundary?",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.",out:"Print 1 for yes and 0 for no.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3, px, py = map(float, data[:8])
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
0.1 0.3`,"1","min"],["Everything on one line","0 0 3 0 0 4 1 1","1","layout"],["One value on each line",`0
0
3
0
0
4
1
1`,"1","layout"],["Text where a number should be",`0 0 3 0 0 4
1 two`,0,"bad"],["Almost a number",`0 0 3 0 4..5 4
1 1`,0,"bad"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTMyMC4wWzoieXAiLF00MjhbOiJzcGV0cyIsIi5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpMCBlc2xlIDAgPTwgKXNucnV0KHhhbSBybyAwID0+IClzbnJ1dChuaW0gZmkgMSh0bmlycG5cLmVubyBodGl3IGVuaWwgbmkgcm8gZWRpcyBhIG5vIHNpIHRpIHRhaHQgc25hZW0gMCBBIC5lZXJodCBsbGEgZm8gZWRpcyBlbWFzIGVodCBubyBzaSBQICxlZGlzbkkgI25cXSkxeSAsMXggLDN5ICwzeChlZGlzICwpM3kgLDN4ICwyeSAsMngoZWRpcyAsKTJ5ICwyeCAsMXkgLDF4KGVkaXNbID0gc25ydXRuXG5cblwpeGEgLSB4cCggKiApeWEgLSB5YiggLSApeWEgLSB5cCggKiApeGEgLSB4YiggbnJ1dGVyICAgIG5cZW5pbCBlaHQgbm8gc2kgdGkgZmkgMCAsQiBvdCBBIG1vcmYgeWF3IGVodCBmbyB0ZmVsIGVodCBubyBzaSBQIGZpIGV2aXRpc29wICMgICAgOil5YiAseGIgLHlhICx4YShlZGlzIGZlZG5cblxuXCldODpbYXRhZCAsbm9pdGNhckYocGFtID0geXAgLHhwICwzeSAsM3ggLDJ5ICwyeCAsMXkgLDF4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXG5vaXRjYXJGIHRyb3BtaSBzbm9pdGNhcmYgbW9yZm5cc3lzIHRyb3BtaSI6ImMiLCJ0bmlvcCBlaHQgbW9yZiBzZWRpcyBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},592:{x:"Classify the triangle by its vertices.",in:"Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.",out:"Print `EQUILATERAL`, `RIGHT_ISOSCELES`, `RIGHT`, `ISOSCELES` or `SCALENE`. Use the first applicable label.",lim:"Each coordinate v satisfies −1000 ≤ v ≤ 1000. The vertices are noncollinear.",rd:`import sys

data = sys.stdin.read().split()
x1, y1, x2, y2, x3, y3 = map(float, data[:6])
`,t:[["A right angle with unequal legs","0 0 3 0 0 4","RIGHT"],["Two classifications apply to the same triangle","0 0 1 0 0 1","RIGHT_ISOSCELES"],["Two equal sides without a right angle","-2 0 2 0 0 3","ISOSCELES"],["Reversed orientation","0 0 0 1 1 0","RIGHT_ISOSCELES"],["No vertex is at the origin","1 1 4 1 1 5","RIGHT"],["Vertical base","-1 -2 -1 2 3 1","SCALENE"],["Isosceles","0 0 2 0 1 3","ISOSCELES"],["Smallest grid step","0 0 0.01 0 0 0.01","RIGHT_ISOSCELES"],["Coordinate bounds","-1000 0 0 1000 1000 0","RIGHT_ISOSCELES"],["Almost collinear","0 0 1 1 2 2.01","SCALENE"],["Equal base heights","2 1 3 5 4 1","ISOSCELES"],["Mixed signs","1 -4 3 2 5 6","SCALENE"],["Every coordinate is negative","-7.5 -3 -12.25 -1 -5.5 -2","SCALENE","neg"],["Coordinates at the limits","1000 1000 -1000 1000 1000 -1000","RIGHT_ISOSCELES","max"],["A very small triangle","0 0 0.01 0 0 0.02","RIGHT","min"],["Decimals that a float cannot hold exactly","0.1 0.1 0.4 0.2 0 0.4","RIGHT_ISOSCELES","min"],["Isosceles, with the equal sides longer than the third","0 0 1 5 2 0","ISOSCELES","other"],["Isosceles, with the equal sides shorter than the third","0 0 3 1 6 0","ISOSCELES","other"],["One value on each line",`0
0
3
0
0
4`,"RIGHT","layout"],["Extra spaces and blank lines",`
0   0   3   0   0   4
`,"RIGHT","layout"],["Text where a number should be","0 0 3 0 0 hello",0,"bad"],["Almost a number","0 0 3 --1.5 0 4",0,"bad"]],s:"fTIxOiJ0c2V0IiwwOiJmZXIiLF19XTk5MTAuMFs6InlwIixdNjM2Wzoic3BldHMiLCIuc2xhdXFlIGxhbWljZWQgb24gaGNpaHcgLDOaiOIgc2RlZW4gZWxnbmFpcnQgYSBoY3VzIGZvIHRoZ2llaCBlaHQgOnB1IHNlbW9jIHJldmVuIExBUkVUQUxJVVFFICxzZXRhbmlkcm9vYyB0Y2F4ZSBodGlXIC5yZXdzbmEgZ25vcncgZWh0IGV2aWcgZGx1b2Mgc3Rhb2xmIGduaXJhcG1vYyBvcyAseWx0Y2F4ZSB0aSBkbG9oIHRvbm5hYyB0YW9sZiBBIC5odG5ldCBlbm8geWx0Y2F4ZSBzYSAxLjAgc2RhZXIgbm9pdGNhckYgLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpIlxFTkVMQUNTIlwodG5pcnAgICAgblw6ZXNsZW5cKSJcU0VMRUNTT1NJIlwodG5pcnAgICAgblw6YyA9PSBiIHJvIGIgPT0gYSBmaWxlblwpIlxUSEdJUiJcKHRuaXJwICAgIG5cOnRoZ2lyIGZpbGVuXCkiXFNFTEVDU09TSV9USEdJUiJcKHRuaXJwICAgIG5cOmIgPT0gYSBkbmEgdGhnaXIgZmlsZW5cKSJcTEFSRVRBTElVUUUiXCh0bmlycCAgICBuXGxhdXFlIGVyYSB0c2Vnbm9sIGVodCBkbmEgdHNldHJvaHMgZWh0ICMgICAgICAgICAgICAgICAgICAgOmMgPT0gYSBmaW5cbWVyb2VodCAnc2Fyb2dhaHR5UCAjICAgICAgICAgICBjID09IGIgKyBhID0gdGhnaXJuXCldMiAqKiApMXkgLSAzeSggKyAyICoqICkxeCAtIDN4KCAgICAgICAgICAgICAgICAgIG5cLDIgKiogKTN5IC0gMnkoICsgMiAqKiApM3ggLSAyeCggICAgICAgICAgICAgICAgICBuXHRzYWwgdHNlZ25vbCBlaHQgLHNlZGlzIGVodCBmbyBzZXJhdXFzIGVodCAjICAgICAsMiAqKiApMnkgLSAxeSggKyAyICoqICkyeCAtIDF4KFsoZGV0cm9zID0gYyAsYiAsYW5cblwpXTY6W2F0YWQgLG5vaXRjYXJGKHBhbSA9IDN5ICwzeCAsMnkgLDJ4ICwxeSAsMXhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cbm9pdGNhckYgdHJvcG1pIHNub2l0Y2FyZiBtb3JmblxzeXMgdHJvcG1pIjoiYyIsInNlZGlzIGVodCBmbyBzZXJhdXFzIGVodCBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"}};
