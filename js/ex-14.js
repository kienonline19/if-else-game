EX_BODY[14]={F01:{x:"Read a text file and display it unchanged.",in:"The entire input is the file content.",out:"Print its contents. Print `EMPTY` for an empty file.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","EMPTY"],["The text has one line","Red Fox","Red Fox"],["Two lines",`Ab 3
xY!`,`Ab 3
xY!`],["One uppercase","Z","Z"],["One lowercase","z","z"],["The only character is a digit","9","9"],["Punctuation","!","!"],["Space","A B","A B"],["Uppercase and lowercase letters","abc ABC","abc ABC"],["Hyphen and digits","Mixed-Case 42","Mixed-Case 42"],["The text reads the same in both directions","aba","aba"],["Two spaces occur in a row","a  b","a  b"],["Letters and digits","aZ09","aZ09"],["There is an empty line between two lines of text",`a

b`,`a

b`],["Several lines",`a
A!
7`,`a
A!
7`],["Only punctuation and digits",`?!
42 - 17.
;;`,`?!
42 - 17.
;;`,"other"],["Spaces and blank lines inside",`a  b


  c`,`a  b


  c`,"other"],["A single line break between two letters",`a
B`,`a
B`,"one"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV00MDkwLjAsNjc0MC4wLDQ2MjAuMFs6InlwIixdOTk3LDkwNCw0MTJbOiJzcGV0cyIsIi55YXd5bmEgeXJvbWVtIG5pIHNpIHR1cG5pIGVodCBlcmVIIC5zZWxpZiBlZ3JhbCByb2Ygc3JldHRhbSBoY2lodyAsZW1pdCBhIHRhIHlyb21lbSBuaSBlbmlsIGVubyB5bG5vIHNwZWVrIGVuaWwgeWIgZW5pbCBlbGlmIGEgaGd1b3JodCBnbmlvRyAuMDAwLDAxIHRzb20gdGEgLHNyZXRjYXJhaGMgZm8gcmVibXVuIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCkiXCJcIGVzbGUgeXRwbWUgZmkgIlxZVFBNRSJcKHRuaXJwblxlc2xhRiA9IHl0cG1lICAgICAgICBuXCkiXCJcPWRuZSAsZW5pbCh0bmlycCAgICAgICAgblxrYWVyYiBlbmlsIHN0aSBzYWggbGxpdHMgZW5pbCBoY2FlICMgICAgICAgICAgICAgICAgICAgICA6ZiBuaSBlbmlsIHJvZiAgICBuXGtjb2xiIGVodCBmbyBkbmUgZWh0IHRhIGZsZXN0aSB5YiBzZXNvbGMgZWxpZiBlaHQgIyAgICAgICAgICAgIDpmIHNhICkiXHR4dC5hdGFkIlwobmVwbyBodGl3blxldXJUID0geXRwbWVuXG5cKXR4ZXQoZXRpcncuZiAgICBuXGVsaWYgYSBuaSB0dXBuaSBlaHQgZXJvdHMgdHNyaWYgIyAgICAgICA6ZiBzYSApIlx3IlwgLCJcdHh0LmF0YWQiXChuZXBvIGh0aXduXG5cKSJcZ25vbCBvb3Qgc2kgdGkgcm8gLHR4ZXQgSUlDU0EgdG9uIHNpIHNpaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpKGVsYmF0bmlycHNpLikiXCJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBkbmEgKShpaWNzYXNpLnR4ZXQgZG5hIDAwMDAxID08ICl0eGV0KG5lbCggdG9uIGZpblxkbmUgeXJldiBlaHQgdGEga2FlcmIgZW5pbCBlaHQgdHVvaHRpdyAjICAgICAgKSJcblxcIlwocGlydHNyLnR4ZXQgPSB0eGV0blwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzeXMgdHJvcG1pIjoiYyIsImVuaWwgeWIgZW5pbCB0aSBkYWVSIjoidCJ7LH1dNTcxMC4wLDI5MDAuMCw1MDAuMFs6InlwIixdNSw1LDVbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCB0eGV0IGVoVCAucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIgLjAwMCwwMSB0c29tIHRhICxzcmV0Y2FyYWhjIGZvIHJlYm11biBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlxZVFBNRSJcIHJvIHR4ZXQodG5pcnBuXG5cKSJcZ25vbCBvb3Qgc2kgdGkgcm8gLHR4ZXQgSUlDU0EgdG9uIHNpIHNpaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpKGVsYmF0bmlycHNpLikiXCJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBkbmEgKShpaWNzYXNpLnR4ZXQgZG5hIDAwMDAxID08ICl0eGV0KG5lbCggdG9uIGZpblxkbmUgeXJldiBlaHQgdGEga2FlcmIgZW5pbCBlaHQgdHVvaHRpdyAjICAgICAgKSJcblxcIlwocGlydHNyLnR4ZXQgPSB0eGV0blwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzeXMgdHJvcG1pIjoiYyIsImVsb2h3IGEgc2EgdGkgZGFlUiI6InQie1s6InRzaWwiew=="},F02:{x:"Copy the entire source into an initially empty destination.",in:"The entire input is the file content.",out:"Print the destination contents. Print `EMPTY` for an empty file.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","EMPTY"],["The text has one line","Red Fox","Red Fox"],["Two lines",`Ab 3
xY!`,`Ab 3
xY!`],["One uppercase","Z","Z"],["One lowercase","z","z"],["The only character is a digit","9","9"],["Punctuation","!","!"],["Space","A B","A B"],["Uppercase and lowercase letters","abc ABC","abc ABC"],["Hyphen and digits","Mixed-Case 42","Mixed-Case 42"],["The text reads the same in both directions","aba","aba"],["Two spaces occur in a row","a  b","a  b"],["Letters and digits","aZ09","aZ09"],["There is an empty line between two lines of text",`a

b`,`a

b`],["Several lines",`a
A!
7`,`a
A!
7`],["Only punctuation and digits",`?!
42 - 17.
;;`,`?!
42 - 17.
;;`,"other"],["Spaces and blank lines inside",`a  b


  c`,`a  b


  c`,"other"],["A single line break between two letters",`a
B`,`a
B`,"one"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV01NjYwLjAsNzYzMC4wLDYxMjAuMFs6InlwIixdNjM1LDY3Miw2NDFbOiJzcGV0cyIsIi5oY2FlIHNyZXRjYXJhaGMgTCBkbG9oIGVsaWYgZWh0IGRuYSB5cm9tZW0gbmkgdHhldCBlaFQgLnNlbWl0IGZvIHJlYm11biBkZXhpZiBhIHR4ZXQgZWh0IGhndW9yaHQgc2VvZyB0SSAuMDAwLDAxIHRzb20gdGEgLHNyZXRjYXJhaGMgZm8gcmVibXVuIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCkiXFlUUE1FIlwgcm8gKShkYWVyLmYodG5pcnAgICAgblw6ZiBzYSApIlx0eHQueXBvYyJcKG5lcG8gaHRpd25cblwpZW5pbChldGlydy55cG9jICAgICAgICBuXDplY3J1b3MgbmkgZW5pbCByb2YgICAgblw6eXBvYyBzYSApIlx3IlwgLCJcdHh0Lnlwb2MiXChuZXBvICxlY3J1b3Mgc2EgKSJcdHh0LmVjcnVvcyJcKG5lcG8gaHRpd25cblwpdHhldChldGlydy5mICAgIG5cZWxpZiBhIG5pIHR1cG5pIGVodCBlcm90cyB0c3JpZiAjICAgICA6ZiBzYSApIlx3IlwgLCJcdHh0LmVjcnVvcyJcKG5lcG8gaHRpd25cblwpIlxnbm9sIG9vdCBzaSB0aSBybyAsdHhldCBJSUNTQSB0b24gc2kgc2lodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkoZWxiYXRuaXJwc2kuKSJcIlwgLCJcblxcIlwoZWNhbHBlci50eGV0IGRuYSApKGlpY3Nhc2kudHhldCBkbmEgMDAwMDEgPTwgKXR4ZXQobmVsKCB0b24gZmluXGRuZSB5cmV2IGVodCB0YSBrYWVyYiBlbmlsIGVodCB0dW9odGl3ICMgICAgICApIlxuXFwiXChwaXJ0c3IudHhldCA9IHR4ZXRuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwiZW5pbCB5YiBlbmlsIHlwb0MiOiJ0IntbOiJ0c2lsIns="},F03:{x:"Replace every lowercase English letter in a file by its uppercase form.",in:"The entire input is the file content.",out:"Print the updated content. Print `EMPTY` for an empty file.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","EMPTY"],["The text has one line","Red Fox","RED FOX"],["Two lines",`Ab 3
xY!`,`AB 3
XY!`],["One uppercase","Z","Z"],["One lowercase","z","Z"],["The only character is a digit","9","9"],["Punctuation","!","!"],["Space","A B","A B"],["Uppercase and lowercase letters","abc ABC","ABC ABC"],["Hyphen and digits","Mixed-Case 42","MIXED-CASE 42"],["The text reads the same in both directions","aba","ABA"],["Two spaces occur in a row","a  b","A  B"],["Letters and digits","aZ09","AZ09"],["There is an empty line between two lines of text",`a

b`,`A

B`],["Several lines",`a
A!
7`,`A
A!
7`],["Only punctuation and digits",`?!
42 - 17.
;;`,`?!
42 - 17.
;;`,"other"],["Spaces and blank lines inside",`a  b


  c`,`A  B


  C`,"other"],["A single line break between two letters",`a
B`,`A
B`,"one"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV04NTMwLjAsNDAyMC4wLDQzMTAuMFs6InlwIixdMjEsMjEsMjFbOiJzcGV0cyIsIi5oY2FlIHNyZXRjYXJhaGMgTCBkbG9oIGVsaWYgZWh0IGRuYSB5cm9tZW0gbmkgdHhldCBlaFQgLnNlbWl0IGZvIHJlYm11biBkZXhpZiBhIHR4ZXQgZWh0IGhndW9yaHQgc2VvZyB0SSAuMDAwLDAxIHRzb20gdGEgLHNyZXRjYXJhaGMgZm8gcmVibXVuIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCkiXFlUUE1FIlwgcm8gKShkYWVyLmYodG5pcnAgICAgblw6ZiBzYSApIlx0eHQuYXRhZCJcKG5lcG8gaHRpd25cblxzcmV0dGVsIHlsbm8gc2VnbmFoYyApKHJlcHB1ICMgICAgICAgICAgICkpKHJlcHB1LnRuZXRub2MoZXRpcncuZiAgICBuXGduaXRpcncgZXJvZmViIGVsaWYgZWh0IHNlaXRwbWUgIlx3IlwgIyAgICAgICA6ZiBzYSApIlx3IlwgLCJcdHh0LmF0YWQiXChuZXBvIGh0aXduXCkoZGFlci5mID0gdG5ldG5vYyAgICBuXDpmIHNhICkiXHR4dC5hdGFkIlwobmVwbyBodGl3blxuXCl0eGV0KGV0aXJ3LmYgICAgblxlbGlmIGEgbmkgdHVwbmkgZWh0IGVyb3RzIHRzcmlmICMgICAgIDpmIHNhICkiXHciXCAsIlx0eHQuYXRhZCJcKG5lcG8gaHRpd25cblwpIlxnbm9sIG9vdCBzaSB0aSBybyAsdHhldCBJSUNTQSB0b24gc2kgc2lodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkoZWxiYXRuaXJwc2kuKSJcIlwgLCJcblxcIlwoZWNhbHBlci50eGV0IGRuYSApKGlpY3Nhc2kudHhldCBkbmEgMDAwMDEgPTwgKXR4ZXQobmVsKCB0b24gZmluXGRuZSB5cmV2IGVodCB0YSBrYWVyYiBlbmlsIGVodCB0dW9odGl3ICMgICAgICApIlxuXFwiXChwaXJ0c3IudHhldCA9IHR4ZXRuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwia2NhYiBldGlydyAsZWduYWhjICxkYWVSIjoidCJ7WzoidHNpbCJ7"},F04:{x:"Display all letters in uppercase while keeping the input unchanged.",in:"The entire input is the file content.",out:"Print the converted content. Print `EMPTY` for an empty file.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","EMPTY"],["The text has one line","Red Fox","RED FOX"],["Two lines",`Ab 3
xY!`,`AB 3
XY!`],["One uppercase","Z","Z"],["One lowercase","z","Z"],["The only character is a digit","9","9"],["Punctuation","!","!"],["Space","A B","A B"],["Uppercase and lowercase letters","abc ABC","ABC ABC"],["Hyphen and digits","Mixed-Case 42","MIXED-CASE 42"],["The text reads the same in both directions","aba","ABA"],["Two spaces occur in a row","a  b","A  B"],["Letters and digits","aZ09","AZ09"],["There is an empty line between two lines of text",`a

b`,`A

B`],["Several lines",`a
A!
7`,`A
A!
7`],["Only punctuation and digits",`?!
42 - 17.
;;`,`?!
42 - 17.
;;`,"other"],["Spaces and blank lines inside",`a  b


  c`,`A  B


  C`,"other"],["A single line break between two letters",`a
B`,`A
B`,"one"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV01NzIwLjAsMjUxMC4wLDQ5MDAuMFs6InlwIixdOCw4LDhbOiJzcGV0cyIsIi5oY2FlIHNyZXRjYXJhaGMgTCBkbG9oIGVsaWYgZWh0IGRuYSB5cm9tZW0gbmkgdHhldCBlaFQgLnNlbWl0IGZvIHJlYm11biBkZXhpZiBhIHR4ZXQgZWh0IGhndW9yaHQgc2VvZyB0SSAuMDAwLDAxIHRzb20gdGEgLHNyZXRjYXJhaGMgZm8gcmVibXVuIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCkiXFlUUE1FIlwgcm8gKShyZXBwdS4pKGRhZXIuZih0bmlycCAgICBuXGVnbmFoYyB0b25uYWMgZWxpZiBlaHQgb3MgLGduaWRhZXIgcm9mIGRlbmVwbyAjICAgICAgICAgICAgOmYgc2EgKSJcdHh0LmF0YWQiXChuZXBvIGh0aXduXG5cKXR4ZXQoZXRpcncuZiAgICBuXGVsaWYgYSBuaSB0dXBuaSBlaHQgZXJvdHMgdHNyaWYgIyAgICAgOmYgc2EgKSJcdyJcICwiXHR4dC5hdGFkIlwobmVwbyBodGl3blxuXCkiXGdub2wgb290IHNpIHRpIHJvICx0eGV0IElJQ1NBIHRvbiBzaSBzaWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKShlbGJhdG5pcnBzaS4pIlwiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgZG5hICkoaWljc2FzaS50eGV0IGRuYSAwMDAwMSA9PCApdHhldChuZWwoIHRvbiBmaW5cZG5lIHlyZXYgZWh0IHRhIGthZXJiIGVuaWwgZWh0IHR1b2h0aXcgIyAgICAgICkiXG5cXCJcKHBpcnRzci50eGV0ID0gdHhldG5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkZXRuaXJwIHNpIHRhaHcgeWxubyB0cmV2bm9DIjoidCJ7WzoidHNpbCJ7"},F05:{x:"Classify an input file as missing, empty or containing data.",in:"Line 1 contains `MISSING` or `PRESENT`. Only `PRESENT` may be followed by file contents.",out:"Print `MISSING`, `EMPTY` or `DATA`.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line. The limit excludes the status line.",rd:`import sys

text = sys.stdin.read()
status, _, content = text.rstrip("\\n").partition("\\n")   # line 1, and all the rest
if status not in ("MISSING", "PRESENT") or status == "MISSING" and content:
    raise ValueError("line 1 does not fit")
if not (len(content) <= 10000 and content.isascii() and content.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["Missing","MISSING","MISSING"],["Empty","PRESENT","EMPTY"],["Nonempty",`PRESENT
0`,"DATA"],["Uppercase",`PRESENT
A`,"DATA"],["Lowercase",`PRESENT
abc`,"DATA"],["The input contains one digit",`PRESENT
1`,"DATA"],["Two lines",`PRESENT
X
Y`,"DATA"],["Repeated lines",`PRESENT
abc
abc`,"DATA"],["There is an empty line between two nonempty lines",`PRESENT
y

abc`,"DATA"],["Symbols",`PRESENT
!!!`,"DATA"],["Two zero lines",`PRESENT
0
0`,"DATA"],["The file contains the word MISSING",`PRESENT
MISSING`,"DATA","other"],["The file contains the word EMPTY",`PRESENT
EMPTY`,"DATA","other"],["One character",`PRESENT
.`,"DATA","one"],["There is no such status",`UNKNOWN
abc`,0,"out"],["The status in small letters",`present
abc`,0,"out"],["A missing file with contents",`MISSING
abc`,0,"out"],["A letter that is not ASCII",`PRESENT
café`,0,"out"],["A tab, which is no printable character",`PRESENT
a	b`,0,"out"],["One character more than the limits allow",`PRESENT
⟦r,625,A line of text.
⟧x`,0,"out"],["No input at all","",0,"miss"],["The status is missing",`
abc`,0,"miss"]],big:{tpl:`PRESENT
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV01NzEwLjAsMjkwMC4wLDE1MDAuMFs6InlwIixdOSw5LDlbOiJzcGV0cyIsIi5zcGV0cyBmbyByZWJtdW4gZGV4aWYgYSBla2F0IHN0c2V0IGVlcmh0IGVoVCAucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IGVuaWwgdHNyaWYgZWh0IGZmbyBnbml0dGlscFMgLjAwMCwwMSB0c29tIHRhICxzcmV0Y2FyYWhjIGZvIHJlYm11biBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpIlxBVEFEIlwodG5pcnAgICAgblw6ZXNsZW5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDoiXCJcID09IHRuZXRub2MgZmlsZW5cKSJcR05JU1NJTSJcKHRuaXJwICAgIG5cOiJcR05JU1NJTSJcID09IHN1dGF0cyBmaW5cblwpIlxnbm9sIG9vdCBzaSB0aSBybyAsdHhldCBJSUNTQSB0b24gc2kgc2lodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkoZWxiYXRuaXJwc2kuKSJcIlwgLCJcblxcIlwoZWNhbHBlci50bmV0bm9jIGRuYSApKGlpY3Nhc2kudG5ldG5vYyBkbmEgMDAwMDEgPTwgKXRuZXRub2MobmVsKCB0b24gZmluXCkiXHRpZiB0b24gc2VvZCAxIGVuaWwiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOnRuZXRub2MgZG5hICJcR05JU1NJTSJcID09IHN1dGF0cyBybyApIlxUTkVTRVJQIlwgLCJcR05JU1NJTSJcKCBuaSB0b24gc3V0YXRzIGZpblx0c2VyIGVodCBsbGEgZG5hICwxIGVuaWwgIyAgICkiXG5cXCJcKG5vaXRpdHJhcC4pIlxuXFwiXChwaXJ0c3IudHhldCA9IHRuZXRub2MgLF8gLHN1dGF0c25cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c3JpZiBlbmlsIHN1dGF0cyBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="},F06:{x:"Read an integer array stored in a file.",in:"A file containing an integer array, possibly empty. Give n on line 1 and the entries on line 2 when n > 0.",out:"Print its entries in order, or `EMPTY`.",lim:"0 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (0 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if a and (min(a) < -10**6 or max(a) > 10**6):
    raise ValueError("a number is out of range")
`,t:[["Empty array","0","EMPTY"],["One entry",`1
5`,"5"],["Positive and negative values occur together",`3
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
⟦i,100001,0,9,740⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 -1`,0,"miss"],["A number with 31 digits",`3
2 -1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 -1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,740⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjUuNCw4MTMuMCw2MjMwLjBbOiJ5cCIsXTcwMDA4LDcwMDgsNzA4Wzoic3BldHMiLCIubGxhIG1laHQgc2Rsb2ggdHNpbCBlaFQgLnNlaXJ0bmUgbiBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGEoKih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0oIGRuYSBhIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAwKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlaXJ0bmUgZWh0IG5laHQgLHRudW9jIGVodCBkYWVSIjoidCJ7WzoidHNpbCJ7"},F07:{x:"Count English letters, ignoring digits, punctuation and whitespace.",in:"The entire input is the file content.",out:"Print the count.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","0"],["No letters","123!","0"],["Two lines",`Ab1
x Y`,"4"],["One uppercase","Z","1"],["One lowercase","z","1"],["The only character is a digit","9","0"],["Punctuation","!","0"],["Space","A B","2"],["Uppercase and lowercase letters","abc ABC","6"],["Hyphen and digits","Mixed-Case 42","9"],["The text reads the same in both directions","aba","3"],["Two spaces occur in a row","a  b","2"],["Letters and digits","aZ09","2"],["There is an empty line between two lines of text",`a

b`,"2"],["Several lines",`a
A!
7`,"2"],["Only punctuation and digits",`?!
42 - 17.
;;`,"0","other"],["Spaces and blank lines inside",`a  b


  c`,"3","other"],["A single line break between two letters",`a
B`,"2","one"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV0zMTcuMCw1NTMuMCw3NzEuMFs6InlwIixdNjQ3NDIsNjkzMjEsMTIyNls6InNwZXRzIiwiLnJldG51b2MgZWh0IHlsbm8gc3BlZWsgdGkgLHR4ZXQgZWh0IHNlZGlzZUIgLnJldGNhcmFoYyBoY2FlIHJvZiBwZXRzIGVuTyAuMDAwLDAxIHRzb20gdGEgLHNyZXRjYXJhaGMgZm8gcmVibXVuIGVodCBzaSBMIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKUwoTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6IlxaIlwgPTwgYyA9PCAiXEEiXCBybyAiXHoiXCA9PCBjID08ICJcYSJcIGZpICAgIG5cOnR4ZXQgbmkgYyByb2ZuXDAgPSB0bnVvY25cblwpIlxnbm9sIG9vdCBzaSB0aSBybyAsdHhldCBJSUNTQSB0b24gc2kgc2lodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkoZWxiYXRuaXJwc2kuKSJcIlwgLCJcblxcIlwoZWNhbHBlci50eGV0IGRuYSApKGlpY3Nhc2kudHhldCBkbmEgMDAwMDEgPTwgKXR4ZXQobmVsKCB0b24gZmluXGRuZSB5cmV2IGVodCB0YSBrYWVyYiBlbmlsIGVodCB0dW9odGl3ICMgICAgICApIlxuXFwiXChwaXJ0c3IudHhldCA9IHR4ZXRuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwicmV0Y2FyYWhjIHlyZXZlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},F08:{x:"Count all lines, including internal blank lines. An empty file has zero lines.",in:"The entire input is the file content.",out:"Print the count.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","0"],["One line","Hello","1"],["There is an empty line between two nonempty lines",`A

B`,"3"],["One uppercase","Z","1"],["One lowercase","z","1"],["The only character is a digit","9","1"],["Punctuation","!","1"],["Space","A B","1"],["Uppercase and lowercase letters","abc ABC","1"],["Hyphen and digits","Mixed-Case 42","1"],["The text reads the same in both directions","aba","1"],["Two spaces occur in a row","a  b","1"],["Letters and digits","aZ09","1"],["There is an empty line between two lines of text",`a

b`,"3"],["Several lines",`a
A!
7`,"3"],["Only punctuation and digits",`?!
42 - 17.
;;`,"3","other"],["Spaces and blank lines inside",`a  b


  c`,"4","other"],["A single line break between two letters",`a
B`,"2","one"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV01MDIwLjAsNzAxMC4wLDk1MDAuMFs6InlwIixdNSw1LDVbOiJzcGV0cyIsIi5yZXRudW9jIGVodCB5bG5vIHNwZWVrIHRpICx0eGV0IGVodCBzZWRpc2VCIC5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbk8gLjAwMCwwMSB0c29tIHRhICxzcmV0Y2FyYWhjIGZvIHJlYm11biBlaHQgc2kgTCI6InlodyIsIikxKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpMCBlc2xlIHR4ZXQgZmkgMSArICkiXG5cXCJcKHRudW9jLnR4ZXQodG5pcnBuXC5za2FlcmIgZW5pbCBuYWh0IGVyb20gZW5pbCBlbm8gc2kgZXJlaHQgb3MgLHRpIGRuaWhlYiBrYWVyYiBlbmlsIG9uIHNhaCBlbmlsIHRzYWwgZWhUICNuXG5cKSJcZ25vbCBvb3Qgc2kgdGkgcm8gLHR4ZXQgSUlDU0EgdG9uIHNpIHNpaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpKGVsYmF0bmlycHNpLikiXCJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBkbmEgKShpaWNzYXNpLnR4ZXQgZG5hIDAwMDAxID08ICl0eGV0KG5lbCggdG9uIGZpblxkbmUgeXJldiBlaHQgdGEga2FlcmIgZW5pbCBlaHQgdHVvaHRpdyAjICAgICAgKSJcblxcIlwocGlydHNyLnR4ZXQgPSB0eGV0blwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzeXMgdHJvcG1pIjoiYyIsInNrYWVyYiBlbmlsIGVodCB0bnVvQyI6InQie1s6InRzaWwiew=="},F09:{x:"Count words in the file. A word is a maximal run of English letters.",in:"The entire input is the file content.",out:"Print the count.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","0"],["No words","3,7!","0"],["Hyphen and newline",`go-go
Stop!`,"3"],["One uppercase","Z","1"],["One lowercase","z","1"],["The only character is a digit","9","0"],["Punctuation","!","0"],["Space","A B","2"],["Uppercase and lowercase letters","abc ABC","2"],["Hyphen and digits","Mixed-Case 42","2"],["The text reads the same in both directions","aba","1"],["Two spaces occur in a row","a  b","2"],["Letters and digits","aZ09","1"],["There is an empty line between two lines of text",`a

b`,"2"],["Several lines",`a
A!
7`,"2"],["Only punctuation and digits",`?!
42 - 17.
;;`,"0","other"],["Spaces and blank lines inside",`a  b


  c`,"3","other"],["A single line break between two letters",`a
B`,"2","one"],["Digits inside a word split it","ab1cd 2x","3","other"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMToiZmVyIixdfV01MS4wLDU3NzAuMCw4OTMwLjBbOiJ5cCIsXTA3NTEsMDk3LDAwNFs6InNwZXRzIiwiLnNyZXRjYXJhaGMgTCB0c29tIHRhIHNkbG9oIHNkcm93IGZvIHRzaWwgZWhUIC5yZXRjYXJhaGMgaGNhZSByb2YgcGV0cyBlbk8gLjAwMCwwMSB0c29tIHRhICxzcmV0Y2FyYWhjIGZvIHJlYm11biBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblxuYWMgdGkgc2Egc3JldHRlbCB5bmFtIHNhIHNla2F0ICsgIyAgICkpKXR4ZXQgLCJcK116LWFaLUFbIlwobGxhZG5pZi5lcihuZWwodG5pcnBuXG5cKSJcZ25vbCBvb3Qgc2kgdGkgcm8gLHR4ZXQgSUlDU0EgdG9uIHNpIHNpaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpKGVsYmF0bmlycHNpLikiXCJcICwiXG5cXCJcKGVjYWxwZXIudHhldCBkbmEgKShpaWNzYXNpLnR4ZXQgZG5hIDAwMDAxID08ICl0eGV0KG5lbCggdG9uIGZpblxkbmUgeXJldiBlaHQgdGEga2FlcmIgZW5pbCBlaHQgdHVvaHRpdyAjICAgICAgKSJcblxcIlwocGlydHNyLnR4ZXQgPSB0eGV0blwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzeXMgdHJvcG1pblxlciB0cm9wbWkiOiJjIiwibm9pc3NlcnB4ZSByYWx1Z2VyIGEgZXNVIjoidCJ7LH1dODAuMSw3MjUuMCw1NjIuMFs6InlwIixdNzYwOTMsNzY1OTEsNzE4OVs6InNwZXRzIiwiLnNldWxhdiBvd3QgeWxubyBzcGVlayB0aSAsdHhldCBlaHQgc2VkaXNlQiAucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5PIC4wMDAsMDEgdHNvbSB0YSAsc3JldGNhcmFoYyBmbyByZWJtdW4gZWh0IHNpIEwiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpTChPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblxyZXR0ZWwgPSBlZGlzbmkgICAgblxlcmVoIHNuaWdlYiBkcm93IGEgIyAgICAgICAgICAgMSA9KyB0bnVvYyAgICAgICAgblw6ZWRpc25pIHRvbiBkbmEgcmV0dGVsIGZpICAgIG5cIlxaIlwgPTwgYyA9PCAiXEEiXCBybyAiXHoiXCA9PCBjID08ICJcYSJcID0gcmV0dGVsICAgIG5cOnR4ZXQgbmkgYyByb2ZuXD9yZXR0ZWwgYSByZXRjYXJhaGMgdHNhbCBlaHQgc2F3ICMgICAgICAgICAgICAgICBlc2xhRiA9IGVkaXNuaW5cMCA9IHRudW9jblxuXCkiXGdub2wgb290IHNpIHRpIHJvICx0eGV0IElJQ1NBIHRvbiBzaSBzaWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKShlbGJhdG5pcnBzaS4pIlwiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgZG5hICkoaWljc2FzaS50eGV0IGRuYSAwMDAwMSA9PCApdHhldChuZWwoIHRvbiBmaW5cZG5lIHlyZXYgZWh0IHRhIGthZXJiIGVuaWwgZWh0IHR1b2h0aXcgIyAgICAgICkiXG5cXCJcKHBpcnRzci50eGV0ID0gdHhldG5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuaWdlYiBzZHJvdyBlcmVodyB0bnVvQyI6InQie1s6InRzaWwiew=="},F10:{x:"Count each word without regard to case. A word is a maximal run of English letters.",in:"The entire input is the file content.",out:"Print lowercase words in alphabetical order, one word and count per line, or `EMPTY`.",lim:"0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
text = text.rstrip("\\n")      # without the line break at the very end
if not (len(text) <= 10000 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["The file contains no characters","","EMPTY"],["Mixed case","Cat, cat!","cat 2"],["Repeated word",`Zoo
A-a`,`a 2
zoo 1`],["One uppercase","Z","z 1"],["One lowercase","z","z 1"],["The only character is a digit","9","EMPTY"],["Punctuation","!","EMPTY"],["Space","A B",`a 1
b 1`],["Uppercase and lowercase letters","abc ABC","abc 2"],["Hyphen and digits","Mixed-Case 42",`case 1
mixed 1`],["The text reads the same in both directions","aba","aba 1"],["Two spaces occur in a row","a  b",`a 1
b 1`],["Letters and digits","aZ09","az 1"],["There is an empty line between two lines of text",`a

b`,`a 1
b 1`],["Several lines",`a
A!
7`,"a 2"],["Punctuation splits words and case is ignored",`A1a.AB-ab
AB!a`,`a 3
ab 3`],["Only punctuation and digits",`?!
42 - 17.
;;`,"EMPTY","other"],["Spaces and blank lines inside",`a  b


  c`,`a 1
b 1
c 1`,"other"],["A single line break between two letters",`a
B`,`a 1
b 1`,"one"],["One word is the start of another","cats cat Cats a",`a 1
cat 1
cats 2`,"other"],["A letter that is not ASCII",`One café
Two`,0,"out"],["A tab, which is no printable character","One	two",0,"out"],["One character more than the limits allow",`⟦r,625,A line of text.
⟧x`,0,"out"]],big:{tpl:`Start
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧
The End`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV05MTMuMCw0NjEuMCw5NTgwLjBbOiJ5cCIsXTYyNzQsNjgzMiw2MTIxWzoic3BldHMiLCIuc3JldGNhcmFoYyBMIHRzb20gdGEgZGxvaCBzZHJvdyBlaFQgLnNub3NpcmFwbW9jIHcggoLiZ29sIHcgdHVvYmEgbWVodCBnbml0cm9zIGRuYSAscmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IHNkcm93IGVodCBnbmlkbmlGIC5zZHJvdyB0bmVyZWZmaWQgZm8gcmVibXVuIGVodCB3IGRuYSBzcmV0Y2FyYWhjIGZvIHJlYm11biBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIil3IGdvbCB3ICsgTChPIjoiZW1pdCIsIm5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDpzdG51b2MgdG9uIGZpblwpXWRyb3dbc3RudW9jICxkcm93KHRuaXJwICAgIG5cOilzdG51b2MoZGV0cm9zIG5pIGRyb3cgcm9mblwxICsgKTAgLGRyb3codGVnLnN0bnVvYyA9IF1kcm93W3N0bnVvYyAgICBuXDopKShyZXdvbC50eGV0ICwiXCtdei1hWyJcKGxsYWRuaWYuZXIgbmkgZHJvdyByb2ZuXH17ID0gc3RudW9jblxuXCkiXGdub2wgb290IHNpIHRpIHJvICx0eGV0IElJQ1NBIHRvbiBzaSBzaWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKShlbGJhdG5pcnBzaS4pIlwiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgZG5hICkoaWljc2FzaS50eGV0IGRuYSAwMDAwMSA9PCApdHhldChuZWwoIHRvbiBmaW5cZG5lIHlyZXYgZWh0IHRhIGthZXJiIGVuaWwgZWh0IHR1b2h0aXcgIyAgICAgICkiXG5cXCJcKHBpcnRzci50eGV0ID0gdHhldG5cKShkYWVyLm5pZHRzLnN5cyA9IHR4ZXRuXG5cc3lzIHRyb3BtaW5cZXIgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},F11:{x:"Copy only prime entries to the output in their original order.",in:"A file containing one integer array. Give n on line 1 and the entries on line 2.",out:"Print the values in input order, or `EMPTY`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["No prime appears in the input",`3
1 0 -2`,"EMPTY"],["One prime",`1
2`,"2"],["Repeated prime",`6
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
4 3 2 3 11 x`,0,"bad"],["Almost a number",`6
4 3 3.5 3 11 9`,0,"bad"],["A number just below the limits",`6
-1000001 3 2 3 11 9`,0,"out"],["A number just above the limits",`6
4 3 2 3 11 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,745⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`6
4 3 2 3 11`,0,"miss"],["A number with 31 digits",`6
4 3 2 3 11 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
4 3 2 3 11 9`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,745⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDE6ImZlciIsXX1dMy4zNCwzLjEyLDQuODFbOiJ5cCIsXTgxMDYwNiw5MzUyNiw3MDI4Wzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutoHiMDEgPSBWIHJvZiBub2lsbGltIDEuMiA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc2VtaXJwKCoodG5pcnBuXF0pdihlbWlycF9zaSBmaSBhIG5pIHYgcm9mIHZbID0gc2VtaXJwblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKWEoeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNDEyLDIuOTEsMzUuMVs6InlwIixdMTM4MzEzNyw5NjMxMDcsMzA2MjdbOiJzcGV0cyIsIi5zZWlydG5lIG4gdHNvbSB0YSBzZGxvaCBzZGxpdWIgdGkgdHNpbCBlaFQgLraB4jAxID0gViByb2YgMDAwLDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpVpqI4m4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc2VtaXJwKCoodG5pcnBuXF0pdihlbWlycF9zaSBmaSBhIG5pIHYgcm9mIHZbID0gc2VtaXJwblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},F12:{x:"Find two entries from different positions with the smallest absolute difference.",in:"A file containing one integer array. Give n on line 1 and the entries on line 2.",out:"Print the lexicographically smallest sorted value pair, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Too short",`1
7`,"NONE"],["Duplicate",`3
3 3 1`,"3 3"],["Tied distances",`4
1 3 5 7`,"1 3"],["One positive entry",`1
1`,"NONE"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-6 -4"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1"],["Decreasing",`4
9 8 7 6`,"6 7"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 2"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2"],["Zero",`1
0`,"NONE","zero"],["Increasing",`2
1 2`,"1 2"],["Decreasing",`2
2 1`,"1 2"],["Tie",`2
4 4`,"4 4"],["Equal gaps",`3
1 3 5`,"1 3"],["Positive and negative values occur together",`3
2 -4 3`,"2 3"],["Repeated entry",`3
7 0 7`,"7 7"],["Zero total",`3
0 -1 1`,"-1 0"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-3 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 -1000000","max"],["A single value",`1
-1000000`,"NONE","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-6 -4","neg"],["Only zeros",`4
0 0 0 0`,"0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 0","zero"],["Everything on one line","4 1 3 5 7","1 3","layout"],["One value on each line",`4
1
3
5
7`,"1 3","layout"],["The same numbers, written in unusual ways",`+4
001 +03 +5 007`,"1 3","odd"],["Text where a number should be",`4
1 3 5 two`,0,"bad"],["Almost a number",`4
1 1O 5 7`,0,"bad"],["A number just below the limits",`4
-1000001 3 5 7`,0,"out"],["A number just above the limits",`4
1 3 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,746⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
1 3 5`,0,"miss"],["A number with 31 digits",`4
1 3 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
1 3 5 7`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,746⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMy4xNCw1Ny4yLDU5MS4wWzoieXAiLF04MDAwMDUsODAwMDUsODAwNVs6InNwZXRzIiwiLnNlY2FscCBhcnR4ZSAyL24gZXN1IHlhbSB0cm9zIHMnbm9odHlQIC5ub2lsbGliIDUgZWthdCBkbHVvdyBzZWlydG5lIG93dCB5cmV2ZSBnbmlyYXBtb2MgO7WB4jAxID0gbiByb2Ygbm9pbGxpbSA3LjEgLHNub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuKE8iOiJlbWl0IiwiblwpXTEgKyBpW2EgLF1pW2EodG5pcnAgICAgblxzbml3IGkgcmVsbGFtcyBlaHQgLHNwYWcgbGF1cWUgcm9mICMgICAgKSkxIC0gbihlZ25hciBuaSBpIHJvZiApaSAsXWlbYSAtIF0xICsgaVthKChuaW0gPSBpICxwYWcgICAgblxlZGlzIHliIGVkaXMgZG5hdHMgc2V1bGF2IHRzZXNvbGMgZWh0ICxyZWRybyBkZXRyb3MgbmkgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpIlxFTk9OIlwodG5pcnAgICAgblw6MiA8IG4gZmluXCkodHJvcy5hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gZXJhcG1vYyBuZWh0ICx0cm9TIjoidCJ7WzoidHNpbCJ7"},F13:{x:"Find the first line containing the pattern as a case-sensitive substring.",in:"A pattern on line 1, then the file text starting on line 2.",out:"Print the file line number and starting column, or `NONE`. Count both from 1.",lim:"Pattern length 1 to 100. 0 to 10000 printable ASCII characters, including internal line breaks. No final blank line.",rd:`import sys

text = sys.stdin.read()
pattern, *lines = text.rstrip("\\n").split("\\n")
if not 1 <= len(pattern) <= 100:
    raise ValueError("the pattern is empty or too long")
if not (len(text) <= 10101 and text.isascii() and text.replace("\\n", "").isprintable()):
    raise ValueError("this is not ASCII text, or it is too long")
`,txt:1,t:[["Case mismatch",`ab
AB`,"NONE"],["First occurrence",`ana
banana`,"1 2"],["Blank first line",`x

x x`,"2 1"],["Uppercase",`a
A`,"NONE"],["Lowercase",`a
abc`,"1 1"],["The input contains one digit",`a
1`,"NONE"],["Two lines",`a
X
Y`,"NONE"],["Repeated lines",`a
abc
abc`,"1 1"],["There is an empty line between two nonempty lines",`a
y

abc`,"3 1"],["Symbols",`a
!!!`,"NONE"],["Two zero lines",`a
0
0`,"NONE"],["A partial line precedes a full match",`aaaaab
aaaaa
aaaaab`,"2 1"],["Pattern followed by an empty file","abc","NONE"],["A pattern with a space",`b c
b
a b c`,"2 3","other"],["The pattern is a whole line",`fox
fo
x
fox`,"3 1","other"],["The match would cross a line break",`ab
a
b`,"NONE","other"],["A long pattern that almost matches",`aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab`,"2 2","max"],["A letter that is not ASCII",`é
café`,0,"out"],["A tab, which is no printable character",`a
a	b`,0,"out"],["A pattern with 101 characters",`⟦r,101,a⟧
aaa`,0,"out"],["A text of more than 10,000 characters",`x
⟦r,637,A line of text. ⟧`,0,"out"],["No input at all","",0,"miss"],["The pattern is missing",`
abc`,0,"miss"]],big:{tpl:`lazy cat
⟦r,{n},Red fox-42, jumps over 7 lazy dogs!
⟧A lazy cat`,n:260},s:"fV0wNjIsMDMxLDU2WzoibiIsMDoiZmVyIixdfV0xNzQwLjAsNDQyMC4wLDIzMTAuMFs6InlwIixdMjk3LDIwNCw3MDJbOiJzcGV0cyIsIi5zcmV0Y2FyYWhjIEwgc2Rsb2ggc2VuaWwgZm8gdHNpbCBlaFQgLnNwZXRzIEwgdHVvYmEgc2VrYXQgdGkgbmVodCBkbmEgLHJlZmZpZCB5ZGFlcmxhIHNyZXRjYXJhaGMgdHNyaWYgZWh0IHlsbGF1c3UgdHViICxucmV0dGFwIGVsb2h3IGVodCBodGl3IGRlcmFwbW9jIHNpIG5vaXRpc29wIHlyZXZlICx0c3JvdyB0QSAuMDAxIHRzb20gdGEgLG5yZXR0YXAgZWh0IGZvIGh0Z25lbCBlaHQgc2kgbSAuMDAwLDAxIHRzb20gdGEgLHNyZXRjYXJhaGMgZm8gcmVibXVuIGVodCBzaSBMIjoieWh3IiwiKUwoTyI6ImVjYXBzIiwiKW0gt8IgTChPIjoiZW1pdCIsIm5cKXJld3NuYSh0bmlycG5ca2FlcmIgICAgICAgIG5cIlx9MSArIGVjYWxweyB9cmVibXVueyJcZiA9IHJld3NuYSAgICAgICAgblw6MCA9PiBlY2FscCBmaSAgICBuXDAgbW9yZiBzdG51b2MgdGkgZXNpd3JlaHRvIDtlcmVodCB0b24gc2kgdGkgZmkgMS0gIyAgICAgICAgICAgICAgICAgKW5yZXR0YXAoZG5pZi5lbmlsID0gZWNhbHAgICAgblwxIHRhIHRyYXRzIHNyZWJtdW4gZW5pbCAjICAgICAgIDopMSAsc2VuaWwoZXRhcmVtdW5lIG5pIGVuaWwgLHJlYm11biByb2ZuXCJcRU5PTiJcID0gcmV3c25hblxuXCkiXGdub2wgb290IHNpIHRpIHJvICx0eGV0IElJQ1NBIHRvbiBzaSBzaWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKShlbGJhdG5pcnBzaS4pIlwiXCAsIlxuXFwiXChlY2FscGVyLnR4ZXQgZG5hICkoaWljc2FzaS50eGV0IGRuYSAxMDEwMSA9PCApdHhldChuZWwoIHRvbiBmaW5cKSJcZ25vbCBvb3Qgcm8geXRwbWUgc2kgbnJldHRhcCBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjAwMSA9PCApbnJldHRhcChuZWwgPTwgMSB0b24gZmluXCkiXG5cXCJcKHRpbHBzLikiXG5cXCJcKHBpcnRzci50eGV0ID0gc2VuaWwqICxucmV0dGFwblwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzeXMgdHJvcG1pIjoiYyIsImVuaWwgeWIgZW5pbCBoY3JhZVMiOiJ0IntbOiJ0c2lsIns="},F14:{x:"Find the smallest strictly positive entry.",in:"A file containing one decimal array. Give n on line 1 and the entries on line 2.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No entry is zero or positive",`1
-3`,"NONE"],["The maximum occurs more than once",`4
-1 0 1.5 1.5`,"1.5"],["Decimal entries",`3
0.1 0.2 -0.3`,"0.1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"NONE"],["Two zero values",`2
0 0`,"NONE"],["Negative, zero and positive entries",`3
1 -1 0`,"1"],["All entries are negative and even",`3
-4 -2 -6`,"NONE"],["All entries are copies of the same odd number",`3
5 5 5`,"5"],["Increasing from zero",`4
0 1 2 3`,"1"],["Decreasing",`4
9 8 7 6`,"6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2"],["Both value limits occur",`2
-10000 10000`,"10000"],["Two equal decimal entries",`4
-3.75 0 0.5 0.5`,"0.5"],["Zero",`1
0`,"NONE","zero"],["Increasing",`2
1 2`,"1"],["Decreasing",`2
2 1`,"1"],["Tie",`2
4 4`,"4"],["Equal gaps",`3
1 3 5`,"1"],["Positive and negative values occur together",`3
2 -4 3`,"2"],["Repeated entry",`3
7 0 7`,"7"],["Zero total",`3
0 -1 1`,"1"],["Every value is negative",`5
-7.5 -3 -12.25 -1 -3`,"NONE","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2.5 2.5 -5`,"2.5","neg"],["Every value is the largest allowed",`4
10000 10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000`,"NONE","min"],["Largest and smallest values in turn",`5
10000 -10000 10000 -10000 10000`,"10000","max"],["Values very close to zero",`5
0.01 -0.01 0 0.02 -0.02`,"0.01","min"],["A single value",`1
-10000`,"NONE","one"],["One negative value among positive ones",`4
4.5 9.5 -2.5 6.5`,"4.5","neg"],["One positive value among negative ones",`4
-4.5 -9.5 2.5 -6.5`,"2.5","neg"],["Only zeros",`4
0 0 0 0`,"NONE","zero"],["Zeros and negative values",`4
0 -3.5 0 -4.5`,"NONE","zero"],["Zeros and positive values",`4
0 3.5 0 5.5`,"3.5","zero"],["Everything on one line","4 -1 0 1.5 1.5","1.5","layout"],["One value on each line",`4
-1
0
1.5
1.5`,"1.5","layout"],["The same numbers, written in unusual ways",`+4
-1. 0. +1.5 1.50`,"1.5","odd"],["Text where a number should be",`4
-1 0 1.5 ?`,0,"bad"],["Almost a number",`4
-1 3.5a 1.5 1.5`,0,"bad"],["A number just below the limits",`4
-10000.01 0 1.5 1.5`,0,"out"],["A number just above the limits",`4
-1 0 1.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,748⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-1 0 1.5`,0,"miss"],["A number too large for a float",`4
-1 0 1.5 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-1 0 1.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 0 1.5 1.5`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,748⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dOS4xMyw1OS4yLDMyMi4wWzoieXAiLF0zMjAwMDUsNzEwMDUsNTEwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPiB2IGZpICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB5cnRuZSBldml0aXNvcCB0c2VsbGFtcyBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},F15:{x:"Find the greatest entry.",in:"A file containing one decimal array. Give n on line 1 and the entries on line 2.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No entry is zero or positive",`1
-3`,"-3"],["The maximum occurs more than once",`4
-1 0 1.5 1.5`,"1.5"],["Decimal entries",`3
0.1 0.2 -0.3`,"0.2"],["One positive entry",`1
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
-3.75 0 0.5 0.5`,"0.5"],["Zero",`1
0`,"0","zero"],["Increasing",`2
1 2`,"2"],["Decreasing",`2
2 1`,"2"],["Tie",`2
4 4`,"4"],["Equal gaps",`3
1 3 5`,"5"],["Positive and negative values occur together",`3
2 -4 3`,"3"],["Repeated entry",`3
7 0 7`,"7"],["Zero total",`3
0 -1 1`,"1"],["Every value is negative",`5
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
0 3.5 0 5.5`,"5.5","zero"],["Everything on one line","4 -1 0 1.5 1.5","1.5","layout"],["One value on each line",`4
-1
0
1.5
1.5`,"1.5","layout"],["The same numbers, written in unusual ways",`+4
-1. 0. +1.5 1.50`,"1.5","odd"],["Text where a number should be",`4
-1 0 1.5 ten`,0,"bad"],["Almost a number",`4
-1 0.5. 1.5 1.5`,0,"bad"],["A number just below the limits",`4
-10000.01 0 1.5 1.5`,0,"out"],["A number just above the limits",`4
-1 0 1.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,749⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-1 0 1.5`,0,"miss"],["A number too large for a float",`4
-1 0 1.5 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-1 0 1.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 0 1.5 1.5`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,749⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMS44MiwxNC4yLDQwMi4wWzoieXAiLF0xMzAwMDUsNzIwMDUsMjIwNVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCl0c2ViKHRuaXJwblx2ID0gdHNlYiAgICAgICAgblw6dHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViIGZpICAgIG5cOmEgbmkgdiByb2ZuXGVub04gPSB0c2ViblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KWEgbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB0c2VncmFsIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},F16:{x:"Sum all values in the file.",in:"A file containing one decimal array. Give n on line 1 and the entries on line 2.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁴ ≤ aᵢ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(float, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if not all(-10**4 <= v <= 10**4 for v in a):
    raise ValueError("a number is out of range")
`,real:1e-6,t:[["No entry is zero or positive",`1
-3`,"-3"],["The maximum occurs more than once",`4
-1 0 1.5 1.5`,"2"],["Decimal entries",`3
0.1 0.2 -0.3`,"0"],["One positive entry",`1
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
-3.75 0 0.5 0.5`,"-2.75"],["Zero",`1
0`,"0","zero"],["Increasing",`2
1 2`,"3"],["Decreasing",`2
2 1`,"3"],["Tie",`2
4 4`,"8"],["Equal gaps",`3
1 3 5`,"9"],["Positive and negative values occur together",`3
2 -4 3`,"1"],["Repeated entry",`3
7 0 7`,"14"],["Zero total",`3
0 -1 1`,"0"],["Every value is negative",`5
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
0 3.5 0 5.5`,"9","zero"],["Everything on one line","4 -1 0 1.5 1.5","2","layout"],["One value on each line",`4
-1
0
1.5
1.5`,"2","layout"],["The same numbers, written in unusual ways",`+4
-1. 0. +1.5 1.50`,"2","odd"],["Text where a number should be",`4
-1 0 1.5 abc`,0,"bad"],["Almost a number",`4
-1 1.2.3 1.5 1.5`,0,"bad"],["A number just below the limits",`4
-10000.01 0 1.5 1.5`,0,"out"],["A number just above the limits",`4
-1 0 1.5 10000.01`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,750⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`4
-1 0 1.5`,0,"miss"],["A number too large for a float",`4
-1 0 1.5 1e400`,0,"over"],["nan, which stands for “not a number”",`4
-1 0 1.5 nan`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
-1 0 1.5 1.5`,0,"over"]],big:{tpl:`{n}
⟦d,{n},-10000,10000,750⟧`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dNi45Miw4Mi4yLDk5MS4wWzoieXAiLF05MDAwMDUsOTAwMDUsOTAwNVs6InNwZXRzIiwiLm11cyBlaHQgeWxubyBzcGVlayB0aSAseWFycmEgZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsc2VpcnRuZSBuIGVodCByZXZvIHNzYXAgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICBuXDphIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopYSBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgNSoqMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVodG8gZWh0IHJldGZhIHlydG5lIGVubyBkZEEiOiJ0IntbOiJ0c2lsIns="},F17:{x:"Write the first n primes to a file.",in:"One integer n.",out:"Print the resulting file in ascending order, or `EMPTY`.",lim:"0 ≤ n ≤ 10000.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 0 <= n <= 10000:
    raise ValueError("n is out of range")
`,t:[["None requested","0","EMPTY","zero"],["First prime","1","2"],["Several primes","7","2 3 5 7 11 13 17"],["First 2 values","2","2 3"],["First 3 values","3","2 3 5"],["First 4 values","4","2 3 5 7"],["First 5 values","5","2 3 5 7 11"],["First 6 values","6","2 3 5 7 11 13"],["First 8 values","8","2 3 5 7 11 13 17 19"],["First 9 values","9","2 3 5 7 11 13 17 19 23"],["First 10 values","10","2 3 5 7 11 13 17 19 23 29"],["First 20 values","20","2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71"],["Largest allowed value","10000",null,"max"],["Spaces around the number and blank lines after it",`   0   

`,"EMPTY","layout"],["The same numbers, written in unusual ways","-0","EMPTY","odd"],["Text where a number should be","x",0,"bad"],["Almost a number","3.5",0,"bad"],["Just below the smallest allowed value","-1",0,"out"],["Just above the largest allowed value","10001",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"10000"},s:"fV0iMDAwMDEiLCIwMDAxIiwiMDAxIls6InBuaSIsXTAwMDAxLDAwMDEsMDAxWzoibiIsMToiZmVyIixdfV03MC43LDQ2NS4wLDY3NzAuMFs6InlwIixdNTc2MzMxLDg1NjYxLDkzMTJbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFAgc2Rsb2ggdEkgLnNyZWJtdW4gUCBnb2wgZ29sIFAgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC5lcmVoIDA4OCwyMjEgdHNvbSB0YSAsZW1pcnAgaHQtbiBlaHQgZXZvYmEgdGltaWwgYSBzaSBQIjoieWh3IiwiKVAoTyI6ImVjYXBzIiwiKVAgZ29sIGdvbCBQKE8iOiJlbWl0IiwiblwpIlxZVFBNRSJcIHJvICkoZGFlci5mKHRuaXJwICAgIG5cOmYgc2EgKSJcdHh0LnNlbWlycCJcKG5lcG8gaHRpd25cKSkpc2VtaXJwICxydHMocGFtKG5pb2ouIlwgIlwoZXRpcncuZiAgICBuXDpmIHNhICkiXHciXCAsIlx0eHQuc2VtaXJwIlwobmVwbyBodGl3blxuXF1uOltdXXZbZXZlaXMgZmkgKTEgKyBwb3QoZWduYXIgbmkgdiByb2YgdlsgPSBzZW1pcnBuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblxzZWxwaXRsdW0gc3RpIHR1byBzc29yYyA6ZW1pcnAgc2kgZCAjICAgICAgICAgICAgIDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cMiA9KiBwb3QgICAgblxlbWlycCBodC1uIGVodCByb2YgdGltaWwgZWZhcyBhICMgICAgOikzICsgMTMuMiAqICkpbihydHMobmVsKCAqIG4gPCBwb3QgZG5hIDAzNzQwMSA8IHBvdCBlbGlod25cc2VtaXJwIDYgdHNyaWYgZWh0IHJvZiBoZ3VvbmUgZWdyYWwgIyAgICAgICAgICAgICAgICAgICAgIDUxID0gcG90blxuXCkiXGVnbmFyIGZvIHR1byBzaSBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDowMDAwMSA9PCBuID08IDAgdG9uIGZpblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VuZWh0c290YXJFIGZvIGV2ZWlTIjoidCJ7LH1dNy43OSw4OC4zLDM2MS4wWzoieXAiLF0yNzc1MTYyLDI5OTgxMSwxODU1Wzoic3BldHMiLCIuc2VtaXJwIG4gc2Rsb2ggdHNpbCBlaFQgLnlscmFlIGxpYWYgc3JlYm11biB0c29tIGRuYSAsdG9vciBzdGkgb3QgcHUgc2VtaXJwIHliIHlsbm8gZGVkaXZpZCBzaSBQIG90IHB1IHJlYm11biBoY2FFIC4wMDAsMDEgPSBuIHJvZiA5MjcsNDAxIDplbWlycCB0c2FsIGVodCBzaSBQIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKVCaiOJQKE8iOiJlbWl0IiwiblwpIlxZVFBNRSJcIHJvICkoZGFlci5mKHRuaXJwICAgIG5cOmYgc2EgKSJcdHh0LnNlbWlycCJcKG5lcG8gaHRpd25cKSkpc2VtaXJwICxydHMocGFtKG5pb2ouIlwgIlwoZXRpcncuZiAgICBuXDpmIHNhICkiXHciXCAsIlx0eHQuc2VtaXJwIlwobmVwbyBodGl3blxuXDEgPSsgdiAgICBuXCl2KGRuZXBwYS5zZW1pcnAgICAgICAgIG5cbGxhIHRhIGVtaXJwIHJlbGxhbXMgb24gOmthZXJiIHR1b2h0aXcgZGVkbmUgcG9vbCBlaHQgIyAgICAgICAgICAgICAgICAgICAgOmVzbGUgICAgblxrYWVyYiAgICAgICAgICAgIG5cOjAgPT0gcCAlIHYgZmkgICAgICAgIG5ca2FlcmIgICAgICAgICAgICBuXCl2KGRuZXBwYS5zZW1pcnAgICAgICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID4gcCAqIHAgZmkgICAgICAgIG5cOnNlbWlycCBuaSBwIHJvZiAgICBuXDpuIDwgKXNlbWlycChuZWwgZWxpaHduXDIgPSB2blxdWyA9IHNlbWlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAwMDEgPTwgbiA9PCAwIHRvbiBmaW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyBkbnVvZiBzZW1pcnAgZWh0IHliIGVkaXZpRCI6InQie1s6InRzaWwiew=="},F18:{x:"Read the student list and append each student’s average mark.",in:"Line 1 gives n. Each of the next n records contains a name, integer math mark and integer literature mark.",out:"Print each input record followed by the average as a fourth field. Preserve order. Use `EMPTY` if there are no students.",lim:"0 ≤ n ≤ 10⁴, names up to 30 characters, marks from 0 to 10.",rd:`import sys

text = sys.stdin.read()
fields = [f.strip() for f in text.replace("\\n", ";").split(";") if f.strip()]   # a new line separates fields, too
n = int(fields[0])
if not (0 <= n <= 10**4 and len(fields) == 1 + 3 * n):
    raise ValueError("the count is wrong")
rows = []
for i in range(n):           # the next 3 fields belong to one student
    name, math, literature = fields[1 + 3 * i:4 + 3 * i]
    math, literature = int(math), int(literature)
    if len(name) > 30:
        raise ValueError("a text is too long")
    if not (0 <= math <= 10 and 0 <= literature <= 10):
        raise ValueError("a number is out of range")
    rows.append((name, math, literature))
`,real:1e-6,txt:1,t:[["No students","0","EMPTY"],["The class has one student",`1
An;0;0`,"An;0;0;0","zero"],["Several students",`2
Bao;8;9
Minh Anh;10;10`,`Bao;8;9;8.5
Minh Anh;10;10;10`],["Math mark 1",`1
Bo;1;0`,"Bo;1;0;0.5"],["Math mark 2",`2
Cy;2;1
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2`,`Cy;2;1;1.5
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5`],["Math mark 3",`1
DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2`,"DDDDDDDDDDDDDDDDDDDDDDDDDDDDDD;3;2;2.5"],["Math mark 4",`2
E;4;3
Fin;5;4`,`E;4;3;3.5
Fin;5;4;4.5`],["Math mark 5",`1
Fin;5;4`,"Fin;5;4;4.5"],["Math mark 6",`2
G;6;5
Ho;7;6`,`G;6;5;5.5
Ho;7;6;6.5`],["Math mark 7",`1
Ho;7;6`,"Ho;7;6;6.5"],["Math mark 8",`2
Ina;8;7
J;9;8`,`Ina;8;7;7.5
J;9;8;8.5`],["A longer list with the longest names",`30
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
Nguyen Thi Minh Khai Ha Noi VN;10;9`,`Student 1;1;7;4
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
Nguyen Thi Minh Khai Ha Noi VN;10;9;9.5`,"max"],["One field on each line",`2
Bao
8
9
Minh Anh
10
10`,`Bao;8;9;8.5
Minh Anh;10;10;10`,"layout"],["Everything on one line","2;Bao;8;9;Minh Anh;10;10",`Bao;8;9;8.5
Minh Anh;10;10;10`,"layout"],["Spaces around the fields and blank lines",`
2

Bao ; 8 ; 9

Minh Anh ; 10 ; 10
`,`Bao;8;9;8.5
Minh Anh;10;10;10`,"layout"],["The same numbers, written in unusual ways",`2
Bao;8;9
Minh Anh;+010;0010`,`Bao;8;9;8.5
Minh Anh;10;10;10`,"odd"],["Text where a number should be",`2
Bao;eight;9
Minh Anh;10;10`,0,"bad"],["Almost a number",`2
Bao;8;9
Minh Anh;10;1O`,0,"bad"],["Text where the count should be",`two
Bao;8;9
Minh Anh;10;10`,0,"bad"],["name has 31 characters",`2
Bao;8;9
Abcdefghi Abcdefghi Abcdefghi z;10;10`,0,"out"],["math is just below its limits",`2
Bao;8;9
Minh Anh;-1;10`,0,"out"],["literature is just above its limits",`2
Bao;8;9
Minh Anh;10;11`,0,"out"],["literature is negative",`2
Bao;8;9
Minh Anh;10;-3`,0,"out"],["A negative count","-1",0,"out"],["The count is one too large",`3
Bao;8;9
Minh Anh;10;10`,0,"out"],["The count is one too small",`1
Bao;8;9
Minh Anh;10;10`,0,"out"],["One record more than the limits allow",`10001
⟦r,10001,Bao;8;9
⟧`,0,"out"],["No input at all","",0,"miss"],["The last field is missing",`2
Bao;8;9
Minh Anh;10`,0,"miss"],["A number with 31 digits",`2
Bao;8;9
Minh Anh;10;1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
Bao;8;9
Minh Anh;10;10`,0,"over"]],s:"fTExOiJ0c2V0IiwwOiJmZXIiLF19XTU0NDAuMFs6InlwIixdMjczWzoic3BldHMiLCIucmV0Y2FyYWhjIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgbWVodCBnbml0bmlycCBkbmEgc2RsZWlmIGVodCBnbmlyb3RzICx0aSBnbml0dGlscFMgLnR1cG5pIGVodCBmbyBodGduZWwgZWh0IHNpIEwiOiJ5aHciLCIpTChPIjoiZWNhcHMiLCIpTChPIjoiZW1pdCIsIm5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDowID09IG4gZmluXCkiXDsiXD1wZXMgLCkyIC8gKWVydXRhcmV0aWwgKyBodGFtKCh3b2hzICxlcnV0YXJldGlsICxodGFtICxlbWFuKHRuaXJwICAgIG5cOnN3b3IgbmkgZXJ1dGFyZXRpbCAsaHRhbSAsZW1hbiByb2ZuXG5cblwpdihydHMgZXNsZSApdih0bmkgPT0gdiBmaSApKXYodG5pKHJ0cyBucnV0ZXIgICAgblw1LjEgPi0gNS4xIHR1YiAsMiA+LSAwLjIgIyAgICAgICAgICAgICAgICAgOil2KHdvaHMgZmVkblxuXG5cKSllcnV0YXJldGlsICxodGFtICxlbWFuKChkbmVwcGEuc3dvciAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOikwMSA9PCBlcnV0YXJldGlsID08IDAgZG5hIDAxID08IGh0YW0gPTwgMCggdG9uIGZpICAgIG5cKSJcZ25vbCBvb3Qgc2kgdHhldCBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6MDMgPiApZW1hbihuZWwgZmkgICAgblwpZXJ1dGFyZXRpbCh0bmkgLClodGFtKHRuaSA9IGVydXRhcmV0aWwgLGh0YW0gICAgblxdaSAqIDMgKyA0OmkgKiAzICsgMVtzZGxlaWYgPSBlcnV0YXJldGlsICxodGFtICxlbWFuICAgIG5cdG5lZHV0cyBlbm8gb3QgZ25vbGViIHNkbGVpZiAzIHR4ZW4gZWh0ICMgICAgICAgICAgIDopbihlZ25hciBuaSBpIHJvZm5cXVsgPSBzd29yblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogMyArIDEgPT0gKXNkbGVpZihuZWwgZG5hIDQqKjAxID08IG4gPTwgMCggdG9uIGZpblwpXTBbc2RsZWlmKHRuaSA9IG5uXG9vdCAsc2RsZWlmIHNldGFyYXBlcyBlbmlsIHdlbiBhICMgICBdKShwaXJ0cy5mIGZpICkiXDsiXCh0aWxwcy4pIlw7IlwgLCJcblxcIlwoZWNhbHBlci50eGV0IG5pIGYgcm9mICkocGlydHMuZlsgPSBzZGxlaWZuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwidG5lZHV0cyBoY2FlIHJvZiBzZGxlaWYgZWVyaFQiOiJ0IntbOiJ0c2lsIns="}};
