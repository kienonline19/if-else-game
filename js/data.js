const TESTS={1:[{i:`5
`,s:1,o:"POSITIVE",y:"5 is greater than 0: POSITIVE.",yv:"5 lớn hơn 0: POSITIVE."},{i:`-3
`,s:1,o:"NEGATIVE",y:"-3 is less than 0: NEGATIVE.",yv:"-3 nhỏ hơn 0: NEGATIVE."},{i:`0
`,n:"zero",o:"ZERO",y:"The number is exactly 0. It is neither greater nor less than 0: ZERO.",yv:"Số này đúng bằng 0. Nó không lớn hơn cũng không nhỏ hơn 0: ZERO.",nv:"số 0"},{i:`1
`,n:"smallest positive",o:"POSITIVE",y:"1 is greater than 0: POSITIVE.",yv:"1 lớn hơn 0: POSITIVE.",nv:"số dương nhỏ nhất"},{i:`-1
`,n:"minus one",o:"NEGATIVE",y:"-1 is less than 0: NEGATIVE.",yv:"-1 nhỏ hơn 0: NEGATIVE.",nv:"trừ một"},{i:`1000000000
`,n:"biggest number",o:"POSITIVE",y:"1000000000 is greater than 0: POSITIVE.",yv:"1000000000 lớn hơn 0: POSITIVE.",nv:"số lớn nhất"},{i:`-1000000000
`,n:"smallest number",o:"NEGATIVE",y:"-1000000000 is less than 0: NEGATIVE.",yv:"-1000000000 nhỏ hơn 0: NEGATIVE.",nv:"số nhỏ nhất"},{i:`42
`,n:"ordinary number",o:"POSITIVE",y:"42 is greater than 0: POSITIVE.",yv:"42 lớn hơn 0: POSITIVE.",nv:"một số bình thường"},{i:` +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"POSITIVE",y:"5 is greater than 0: POSITIVE.",yv:"5 lớn hơn 0: POSITIVE."},{i:`abc
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"POSITIVE",y:"1000000000000000000000000000000 is greater than 0: POSITIVE.",yv:"1000000000000000000000000000000 lớn hơn 0: POSITIVE."},{i:`-1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NEGATIVE",y:"-1000000000000000000000000000000 is less than 0: NEGATIVE.",yv:"-1000000000000000000000000000000 nhỏ hơn 0: NEGATIVE."}],2:[{i:`4
`,s:1,o:"EVEN",y:"4 % 2 = 0, so 4 divides by 2 with nothing left: EVEN.",yv:"4 % 2 = 0, nên 4 chia hết cho 2, không dư gì: EVEN."},{i:`7
`,s:1,o:"ODD",y:"7 % 2 = 1, so 1 is left over when you divide 7 by 2: ODD.",yv:"7 % 2 = 1, nên chia 7 cho 2 còn dư 1: ODD."},{i:`0
`,n:"zero is even",o:"EVEN",y:"0 % 2 = 0, so 0 divides by 2 with nothing left: EVEN. Zero counts as even!",yv:"0 % 2 = 0, nên 0 chia hết cho 2, không dư gì: EVEN. Số 0 được tính là số chẵn!",nv:"số 0 là số chẵn"},{i:`-7
`,n:"negative odd",o:"ODD",y:"-7 % 2 = 1, so 1 is left over when you divide -7 by 2: ODD.",yv:"-7 % 2 = 1, nên chia -7 cho 2 còn dư 1: ODD.",nv:"số lẻ âm"},{i:`-4
`,n:"negative even",o:"EVEN",y:"-4 % 2 = 0, so -4 divides by 2 with nothing left: EVEN.",yv:"-4 % 2 = 0, nên -4 chia hết cho 2, không dư gì: EVEN.",nv:"số chẵn âm"},{i:`1000000000000000000
`,n:"huge even",o:"EVEN",y:"1000000000000000000 % 2 = 0, so 1000000000000000000 divides by 2 with nothing left: EVEN.",yv:"1000000000000000000 % 2 = 0, nên 1000000000000000000 chia hết cho 2, không dư gì: EVEN.",nv:"số chẵn khổng lồ"},{i:`999999999999999999
`,n:"huge odd",o:"ODD",y:"999999999999999999 % 2 = 1, so 1 is left over when you divide 999999999999999999 by 2: ODD.",yv:"999999999999999999 % 2 = 1, nên chia 999999999999999999 cho 2 còn dư 1: ODD.",nv:"số lẻ khổng lồ"},{i:`1
`,n:"one",o:"ODD",y:"1 % 2 = 1, so 1 is left over when you divide 1 by 2: ODD.",yv:"1 % 2 = 1, nên chia 1 cho 2 còn dư 1: ODD.",nv:"một"},{i:`-1
`,n:"minus one",o:"ODD",y:"-1 % 2 = 1, so 1 is left over when you divide -1 by 2: ODD.",yv:"-1 % 2 = 1, nên chia -1 cho 2 còn dư 1: ODD.",nv:"trừ một"},{i:` +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"EVEN",y:"4 % 2 = 0, so 4 divides by 2 with nothing left: EVEN.",yv:"4 % 2 = 0, nên 4 chia hết cho 2, không dư gì: EVEN."},{i:`3+4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"ODD",y:"1000000000000000000000000000001 % 2 = 1, so 1 is left over when you divide 1000000000000000000000000000001 by 2: ODD.",yv:"1000000000000000000000000000001 % 2 = 1, nên chia 1000000000000000000000000000001 cho 2 còn dư 1: ODD."},{i:`-1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"EVEN",y:"-1000000000000000000000000000000 % 2 = 0, so -1000000000000000000000000000000 divides by 2 with nothing left: EVEN.",yv:"-1000000000000000000000000000000 % 2 = 0, nên -1000000000000000000000000000000 chia hết cho 2, không dư gì: EVEN."}],3:[{i:`12
4
`,s:1,o:"YES",y:"12 % 4 = 0, because 12 = 4 × 3: YES.",yv:"12 % 4 = 0, vì 12 = 4 × 3: YES."},{i:`7
3
`,s:1,o:"NO",y:"7 % 3 = 1, not 0, so 7 is not divisible by 3: NO.",yv:"7 % 3 = 1, khác 0, nên 7 không chia hết cho 3: NO."},{i:`0
5
`,n:"zero divided by something",o:"YES",y:"0 % 5 = 0, because 0 = 5 × 0: YES.",yv:"0 % 5 = 0, vì 0 = 5 × 0: YES.",nv:"0 chia cho một số"},{i:`3
7
`,n:"a smaller than b",o:"NO",y:"3 % 7 = 3, not 0, so 3 is not divisible by 7: NO.",yv:"3 % 7 = 3, khác 0, nên 3 không chia hết cho 7: NO.",nv:"a nhỏ hơn b"},{i:`9
-3
`,n:"negative divisor",o:"YES",y:"9 % (-3) = 0, because 9 = (-3) × (-3): YES.",yv:"9 % (-3) = 0, vì 9 = (-3) × (-3): YES.",nv:"số chia âm"},{i:`-9
3
`,n:"negative number",o:"YES",y:"-9 % 3 = 0, because -9 = 3 × (-3): YES.",yv:"-9 % 3 = 0, vì -9 = 3 × (-3): YES.",nv:"số âm"},{i:`-10
-5
`,n:"both negative",o:"YES",y:"-10 % (-5) = 0, because -10 = (-5) × 2: YES.",yv:"-10 % (-5) = 0, vì -10 = (-5) × 2: YES.",nv:"cả hai đều âm"},{i:`5
5
`,n:"equal numbers",o:"YES",y:"5 % 5 = 0, because 5 = 5 × 1: YES.",yv:"5 % 5 = 0, vì 5 = 5 × 1: YES.",nv:"hai số bằng nhau"},{i:`1000000000
1
`,n:"divide by one",o:"YES",y:"1000000000 % 1 = 0, because 1000000000 = 1 × 1000000000: YES.",yv:"1000000000 % 1 = 0, vì 1000000000 = 1 × 1000000000: YES.",nv:"chia cho 1"},{i:`1000000000
-1000000000
`,n:"giant numbers",o:"YES",y:"1000000000 % (-1000000000) = 0, because 1000000000 = (-1000000000) × (-1): YES.",yv:"1000000000 % (-1000000000) = 0, vì 1000000000 = (-1000000000) × (-1): YES.",nv:"những số khổng lồ"},{i:`999999999
1000000000
`,n:"almost",o:"NO",y:"999999999 % 1000000000 = 999999999, not 0, so 999999999 is not divisible by 1000000000: NO.",yv:"999999999 % 1000000000 = 999999999, khác 0, nên 999999999 không chia hết cho 1000000000: NO.",nv:"suýt nữa"},{i:`-7
2
`,n:"negative odd",o:"NO",y:"-7 % 2 = 1, not 0, so -7 is not divisible by 2: NO.",yv:"-7 % 2 = 1, khác 0, nên -7 không chia hết cho 2: NO.",nv:"số lẻ âm"},{i:`17
1000000000
`,n:"small by big",o:"NO",y:"17 % 1000000000 = 17, not 0, so 17 is not divisible by 1000000000: NO.",yv:"17 % 1000000000 = 17, khác 0, nên 17 không chia hết cho 1000000000: NO.",nv:"số nhỏ chia cho số lớn"},{i:` +012
004 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"12 % 4 = 0, because 12 = 4 × 3: YES.",yv:"12 % 4 = 0, vì 12 = 4 × 3: YES."},{i:`one
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`12
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`12
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`12
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"b"},{i:`1000000000000000000000000000001
10000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"1000000000000000000000000000001 % 10000000001 = 0, because 1000000000000000000000000000001 = 10000000001 × 99999999990000000001: YES.",yv:"1000000000000000000000000000001 % 10000000001 = 0, vì 1000000000000000000000000000001 = 10000000001 × 99999999990000000001: YES."},{i:`1000000000000000000000000000000
3
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"1000000000000000000000000000000 % 3 = 1, not 0, so 1000000000000000000000000000000 is not divisible by 3: NO.",yv:"1000000000000000000000000000000 % 3 = 1, khác 0, nên 1000000000000000000000000000000 không chia hết cho 3: NO."}],4:[{i:`95
`,s:1,o:"A",y:"95 is at least 90, so the grade is A.",yv:"95 ít nhất là 90, nên xếp loại A."},{i:`72
`,s:1,o:"C",y:"72 is at least 65 but less than 80, so the grade is C.",yv:"72 ít nhất là 65 nhưng nhỏ hơn 80, nên xếp loại C."},{i:`100
`,n:"perfect score",o:"A",y:"100 is at least 90, so the grade is A.",yv:"100 ít nhất là 90, nên xếp loại A.",nv:"điểm tuyệt đối"},{i:`90
`,n:"exactly 90",o:"A",y:"90 is at least 90, so the grade is A.",yv:"90 ít nhất là 90, nên xếp loại A.",nv:"đúng 90"},{i:`89
`,n:"just below 90",o:"B",y:"89 is at least 80 but less than 90, so the grade is B.",yv:"89 ít nhất là 80 nhưng nhỏ hơn 90, nên xếp loại B.",nv:"ngay dưới 90"},{i:`80
`,n:"exactly 80",o:"B",y:"80 is at least 80 but less than 90, so the grade is B.",yv:"80 ít nhất là 80 nhưng nhỏ hơn 90, nên xếp loại B.",nv:"đúng 80"},{i:`79
`,n:"just below 80",o:"C",y:"79 is at least 65 but less than 80, so the grade is C.",yv:"79 ít nhất là 65 nhưng nhỏ hơn 80, nên xếp loại C.",nv:"ngay dưới 80"},{i:`65
`,n:"exactly 65",o:"C",y:"65 is at least 65 but less than 80, so the grade is C.",yv:"65 ít nhất là 65 nhưng nhỏ hơn 80, nên xếp loại C.",nv:"đúng 65"},{i:`64
`,n:"just below 65",o:"D",y:"64 is at least 50 but less than 65, so the grade is D.",yv:"64 ít nhất là 50 nhưng nhỏ hơn 65, nên xếp loại D.",nv:"ngay dưới 65"},{i:`50
`,n:"exactly 50",o:"D",y:"50 is at least 50 but less than 65, so the grade is D.",yv:"50 ít nhất là 50 nhưng nhỏ hơn 65, nên xếp loại D.",nv:"đúng 50"},{i:`49
`,n:"just below 50",o:"F",y:"49 is less than 50, so the grade is F.",yv:"49 nhỏ hơn 50, nên xếp loại F.",nv:"ngay dưới 50"},{i:`0
`,n:"zero",o:"F",y:"0 is less than 50, so the grade is F.",yv:"0 nhỏ hơn 50, nên xếp loại F.",nv:"điểm 0"},{i:`-5
`,n:"a negative score",o:"F",y:"-5 is less than 50, so the grade is F.",yv:"-5 nhỏ hơn 50, nên xếp loại F.",nv:"điểm âm"},{i:`-95
`,n:"95 points below zero",o:"F",y:"-95 is less than 50, so the grade is F.",yv:"-95 nhỏ hơn 50, nên xếp loại F.",nv:"95 điểm dưới 0"},{i:` +095
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"A",y:"95 is at least 90, so the grade is A.",yv:"95 ít nhất là 90, nên xếp loại A."},{i:`abc
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],5:[{i:`1234
`,s:1,o:"4",y:"1234 % 10 = 4, the last digit.",yv:"1234 % 10 = 4, chính là chữ số cuối."},{i:`-56
`,s:1,o:"6",y:"-56 ends with the digit 6. (Careful: in Python -56 % 10 is 4, so use abs() first.)",yv:"-56 kết thúc bằng chữ số 6. (Cẩn thận: trong Python -56 % 10 bằng 4, nên hãy dùng abs() trước.)"},{i:`0
`,n:"zero",o:"0",y:"0 % 10 = 0, the last digit.",yv:"0 % 10 = 0, chính là chữ số cuối.",nv:"số 0"},{i:`-10
`,n:"negative multiple of 10",o:"0",y:"-10 ends with the digit 0. (Careful: in Python -10 % 10 is 0, so use abs() first.)",yv:"-10 kết thúc bằng chữ số 0. (Cẩn thận: trong Python -10 % 10 bằng 0, nên hãy dùng abs() trước.)",nv:"bội số âm của 10"},{i:`-7
`,n:"negative single digit",o:"7",y:"-7 ends with the digit 7. (Careful: in Python -7 % 10 is 3, so use abs() first.)",yv:"-7 kết thúc bằng chữ số 7. (Cẩn thận: trong Python -7 % 10 bằng 3, nên hãy dùng abs() trước.)",nv:"số âm có một chữ số"},{i:`7
`,n:"single digit",o:"7",y:"7 % 10 = 7, the last digit.",yv:"7 % 10 = 7, chính là chữ số cuối.",nv:"số có một chữ số"},{i:`1000000000000000000
`,n:"huge",o:"0",y:"1000000000000000000 % 10 = 0, the last digit.",yv:"1000000000000000000 % 10 = 0, chính là chữ số cuối.",nv:"số khổng lồ"},{i:`-987654321
`,n:"big negative",o:"1",y:"-987654321 ends with the digit 1. (Careful: in Python -987654321 % 10 is 9, so use abs() first.)",yv:"-987654321 kết thúc bằng chữ số 1. (Cẩn thận: trong Python -987654321 % 10 bằng 9, nên hãy dùng abs() trước.)",nv:"số âm lớn"},{i:`987654321
`,n:"big positive",o:"1",y:"987654321 % 10 = 1, the last digit.",yv:"987654321 % 10 = 1, chính là chữ số cuối.",nv:"số dương lớn"},{i:`-1000000000000000000
`,n:"huge negative",o:"0",y:"-1000000000000000000 ends with the digit 0. (Careful: in Python -1000000000000000000 % 10 is 0, so use abs() first.)",yv:"-1000000000000000000 kết thúc bằng chữ số 0. (Cẩn thận: trong Python -1000000000000000000 % 10 bằng 0, nên hãy dùng abs() trước.)",nv:"số âm khổng lồ"},{i:`20
`,n:"ends with 0",o:"0",y:"20 % 10 = 0, the last digit.",yv:"20 % 10 = 0, chính là chữ số cuối.",nv:"tận cùng bằng 0"},{i:` +01234
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"1234 % 10 = 4, the last digit.",yv:"1234 % 10 = 4, chính là chữ số cuối."},{i:`-
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`123456789012345678901234567897
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"7",y:"123456789012345678901234567897 % 10 = 7, the last digit.",yv:"123456789012345678901234567897 % 10 = 7, chính là chữ số cuối."},{i:`-1000000000000000000000000000003
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"3",y:"-1000000000000000000000000000003 ends with the digit 3. (Careful: in Python -1000000000000000000000000000003 % 10 is 7, so use abs() first.)",yv:"-1000000000000000000000000000003 kết thúc bằng chữ số 3. (Cẩn thận: trong Python -1000000000000000000000000000003 % 10 bằng 7, nên hãy dùng abs() trước.)"}],6:[{i:`9
`,s:1,o:"Fizz",y:"9 is divisible by 3 but not by 5: Fizz.",yv:"9 chia hết cho 3 nhưng không chia hết cho 5: Fizz."},{i:`15
`,s:1,o:"FizzBuzz",y:"15 is divisible by 3 and by 5: FizzBuzz.",yv:"15 chia hết cho 3 và cho 5: FizzBuzz."},{i:`10
`,n:"Buzz",o:"Buzz",y:"10 is divisible by 5 but not by 3: Buzz.",yv:"10 chia hết cho 5 nhưng không chia hết cho 3: Buzz.",nv:"Buzz"},{i:`7
`,n:"neither",o:"7",y:"7 is divisible by neither 3 nor 5, so print the number itself.",yv:"7 không chia hết cho 3, cũng không chia hết cho 5, nên in ra chính số đó.",nv:"không chia hết cho số nào"},{i:`0
`,n:"zero",o:"FizzBuzz",y:"0 is divisible by 3 and by 5 (0 is divisible by every number): FizzBuzz.",yv:"0 chia hết cho 3 và cho 5 (0 chia hết cho mọi số): FizzBuzz.",nv:"số 0"},{i:`-15
`,n:"negative FizzBuzz",o:"FizzBuzz",y:"-15 is divisible by 3 and by 5: FizzBuzz.",yv:"-15 chia hết cho 3 và cho 5: FizzBuzz.",nv:"FizzBuzz âm"},{i:`-9
`,n:"negative Fizz",o:"Fizz",y:"-9 is divisible by 3 but not by 5: Fizz.",yv:"-9 chia hết cho 3 nhưng không chia hết cho 5: Fizz.",nv:"Fizz âm"},{i:`-10
`,n:"negative Buzz",o:"Buzz",y:"-10 is divisible by 5 but not by 3: Buzz.",yv:"-10 chia hết cho 5 nhưng không chia hết cho 3: Buzz.",nv:"Buzz âm"},{i:`-7
`,n:"negative, neither",o:"-7",y:"-7 is divisible by neither 3 nor 5, so print the number itself.",yv:"-7 không chia hết cho 3, cũng không chia hết cho 5, nên in ra chính số đó.",nv:"số âm, không chia hết cho số nào"},{i:`1
`,n:"one",o:"1",y:"1 is divisible by neither 3 nor 5, so print the number itself.",yv:"1 không chia hết cho 3, cũng không chia hết cho 5, nên in ra chính số đó.",nv:"một"},{i:`3
`,n:"three",o:"Fizz",y:"3 is divisible by 3 but not by 5: Fizz.",yv:"3 chia hết cho 3 nhưng không chia hết cho 5: Fizz.",nv:"ba"},{i:`5
`,n:"five",o:"Buzz",y:"5 is divisible by 5 but not by 3: Buzz.",yv:"5 chia hết cho 5 nhưng không chia hết cho 3: Buzz.",nv:"năm"},{i:`1000000000
`,n:"big Buzz",o:"Buzz",y:"1000000000 is divisible by 5 but not by 3: Buzz.",yv:"1000000000 chia hết cho 5 nhưng không chia hết cho 3: Buzz.",nv:"Buzz lớn"},{i:`999999999
`,n:"big Fizz",o:"Fizz",y:"999999999 is divisible by 3 but not by 5: Fizz.",yv:"999999999 chia hết cho 3 nhưng không chia hết cho 5: Fizz.",nv:"Fizz lớn"},{i:`999999990
`,n:"big FizzBuzz",o:"FizzBuzz",y:"999999990 is divisible by 3 and by 5: FizzBuzz.",yv:"999999990 chia hết cho 3 và cho 5: FizzBuzz.",nv:"FizzBuzz lớn"},{i:` +09
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"Fizz",y:"9 is divisible by 3 but not by 5: Fizz.",yv:"9 chia hết cho 3 nhưng không chia hết cho 5: Fizz."},{i:`ten
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1500000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"FizzBuzz",y:"1500000000000000000000000000000 is divisible by 3 and by 5: FizzBuzz.",yv:"1500000000000000000000000000000 chia hết cho 3 và cho 5: FizzBuzz."},{i:`1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000001",y:"1000000000000000000000000000001 is divisible by neither 3 nor 5, so print the number itself.",yv:"1000000000000000000000000000001 không chia hết cho 3, cũng không chia hết cho 5, nên in ra chính số đó."}],7:[{i:`2024
`,s:1,o:"YES",y:"2024 is divisible by 4 and not by 100: a leap year.",yv:"2024 chia hết cho 4 và không chia hết cho 100: năm nhuận."},{i:`2023
`,s:1,o:"NO",y:"2023 is not divisible by 4 (2023 % 4 = 3): not a leap year.",yv:"2023 không chia hết cho 4 (2023 % 4 = 3): không phải năm nhuận."},{i:`1900
`,n:"century year",o:"NO",y:"1900 is divisible by 100 but not by 400, so it is NOT a leap year.",yv:"1900 chia hết cho 100 nhưng không chia hết cho 400, nên đó KHÔNG phải năm nhuận.",nv:"năm tròn thế kỷ"},{i:`2000
`,n:"divisible by 400",o:"YES",y:"2000 is divisible by 400, so it is a leap year.",yv:"2000 chia hết cho 400, nên đó là năm nhuận.",nv:"chia hết cho 400"},{i:`2100
`,n:"another century",o:"NO",y:"2100 is divisible by 100 but not by 400, so it is NOT a leap year.",yv:"2100 chia hết cho 100 nhưng không chia hết cho 400, nên đó KHÔNG phải năm nhuận.",nv:"lại một năm tròn thế kỷ"},{i:`2400
`,n:"divisible by 400 again",o:"YES",y:"2400 is divisible by 400, so it is a leap year.",yv:"2400 chia hết cho 400, nên đó là năm nhuận.",nv:"lại chia hết cho 400"},{i:`4
`,n:"tiny year",o:"YES",y:"4 is divisible by 4 and not by 100: a leap year.",yv:"4 chia hết cho 4 và không chia hết cho 100: năm nhuận.",nv:"một năm rất nhỏ"},{i:`1
`,n:"year 1",o:"NO",y:"1 is not divisible by 4 (1 % 4 = 1): not a leap year.",yv:"1 không chia hết cho 4 (1 % 4 = 1): không phải năm nhuận.",nv:"năm 1"},{i:`100
`,n:"year 100",o:"NO",y:"100 is divisible by 100 but not by 400, so it is NOT a leap year.",yv:"100 chia hết cho 100 nhưng không chia hết cho 400, nên đó KHÔNG phải năm nhuận.",nv:"năm 100"},{i:`400
`,n:"year 400",o:"YES",y:"400 is divisible by 400, so it is a leap year.",yv:"400 chia hết cho 400, nên đó là năm nhuận.",nv:"năm 400"},{i:`1000000000
`,n:"huge year",o:"YES",y:"1000000000 is divisible by 400, so it is a leap year.",yv:"1000000000 chia hết cho 400, nên đó là năm nhuận.",nv:"một năm khổng lồ"},{i:`999999996
`,n:"huge leap year",o:"YES",y:"999999996 is divisible by 4 and not by 100: a leap year.",yv:"999999996 chia hết cho 4 và không chia hết cho 100: năm nhuận.",nv:"một năm nhuận khổng lồ"},{i:`2019
`,n:"odd year",o:"NO",y:"2019 is not divisible by 4 (2019 % 4 = 3): not a leap year.",yv:"2019 không chia hết cho 4 (2019 % 4 = 3): không phải năm nhuận.",nv:"một năm lẻ"},{i:`1996
`,n:"normal leap year",o:"YES",y:"1996 is divisible by 4 and not by 100: a leap year.",yv:"1996 chia hết cho 4 và không chia hết cho 100: năm nhuận.",nv:"một năm nhuận bình thường"},{i:`0
`,n:"year 0",o:"YES",y:"0 is divisible by 400, so it is a leap year.",yv:"0 chia hết cho 400, nên đó là năm nhuận.",nv:"năm 0"},{i:`-4
`,n:"a negative leap year",o:"YES",y:"-4 is divisible by 4 and not by 100: a leap year.",yv:"-4 chia hết cho 4 và không chia hết cho 100: năm nhuận.",nv:"năm nhuận âm"},{i:`-1
`,n:"the year before year 0",o:"NO",y:"-1 is not divisible by 4 (-1 % 4 = 3): not a leap year.",yv:"-1 không chia hết cho 4 (-1 % 4 = 3): không phải năm nhuận.",nv:"năm ngay trước năm 0"},{i:`-100
`,n:"a negative century",o:"NO",y:"-100 is divisible by 100 but not by 400, so it is NOT a leap year.",yv:"-100 chia hết cho 100 nhưng không chia hết cho 400, nên đó KHÔNG phải năm nhuận.",nv:"năm âm tròn thế kỷ"},{i:`-400
`,n:"negative, divisible by 400",o:"YES",y:"-400 is divisible by 400, so it is a leap year.",yv:"-400 chia hết cho 400, nên đó là năm nhuận.",nv:"số âm chia hết cho 400"},{i:` +02024
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"2024 is divisible by 4 and not by 100: a leap year.",yv:"2024 chia hết cho 4 và không chia hết cho 100: năm nhuận."},{i:`1,000
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"1000000000000000000000000000000 is divisible by 400, so it is a leap year.",yv:"1000000000000000000000000000000 chia hết cho 400, nên đó là năm nhuận."},{i:`1000000000000000000000000000100
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"1000000000000000000000000000100 is divisible by 100 but not by 400, so it is NOT a leap year.",yv:"1000000000000000000000000000100 chia hết cho 100 nhưng không chia hết cho 400, nên đó KHÔNG phải năm nhuận."}],8:[{i:`10
3
`,s:1,o:"4",y:"3 full camels carry 9 travelers, and the 1 left over need one more camel: 4.",yv:"3 con lạc đà đầy chở 9 lữ khách, và 1 người còn dư cần thêm một con nữa: 4."},{i:`12
4
`,s:1,o:"3",y:"12 travelers fill exactly 3 camels of 4.",yv:"12 lữ khách lấp đầy vừa đúng 3 con lạc đà, mỗi con 4 người."},{i:`0
5
`,n:"no travelers",o:"0",y:"There are no travelers, so no camels are needed.",yv:"Không có lữ khách nào, nên không cần con lạc đà nào.",nv:"không có lữ khách"},{i:`5
5
`,n:"exactly full",o:"1",y:"5 travelers fill exactly 1 camel of 5.",yv:"5 lữ khách lấp đầy vừa đúng 1 con lạc đà, mỗi con 5 người.",nv:"vừa đầy"},{i:`6
5
`,n:"one extra traveler",o:"2",y:"1 full camel carry 5 travelers, and the 1 left over need one more camel: 2.",yv:"1 con lạc đà đầy chở 5 lữ khách, và 1 người còn dư cần thêm một con nữa: 2.",nv:"dư một lữ khách"},{i:`3
10
`,n:"fewer than one camel",o:"1",y:"All 3 travelers fit on one camel that carries 10.",yv:"Cả 3 lữ khách vừa trên một con lạc đà chở được 10 người.",nv:"chưa đầy một con lạc đà"},{i:`7
1
`,n:"one per camel",o:"7",y:"7 travelers fill exactly 7 camels of 1.",yv:"7 lữ khách lấp đầy vừa đúng 7 con lạc đà, mỗi con 1 người.",nv:"mỗi con chở một người"},{i:`1000000000
1
`,n:"huge crowd, one each",o:"1000000000",y:"1000000000 travelers fill exactly 1000000000 camels of 1.",yv:"1000000000 lữ khách lấp đầy vừa đúng 1000000000 con lạc đà, mỗi con 1 người.",nv:"đám đông khổng lồ, mỗi con một người"},{i:`1000000000
1000000000
`,n:"one giant camel",o:"1",y:"1000000000 travelers fill exactly 1 camel of 1000000000.",yv:"1000000000 lữ khách lấp đầy vừa đúng 1 con lạc đà, mỗi con 1000000000 người.",nv:"một con lạc đà khổng lồ"},{i:`999999999
1000000000
`,n:"almost full",o:"1",y:"All 999999999 travelers fit on one camel that carries 1000000000.",yv:"Cả 999999999 lữ khách vừa trên một con lạc đà chở được 1000000000 người.",nv:"gần đầy"},{i:`1000000000
3
`,n:"big with leftovers",o:"333333334",y:"333333333 full camels carry 999999999 travelers, and the 1 left over need one more camel: 333333334.",yv:"333333333 con lạc đà đầy chở 999999999 lữ khách, và 1 người còn dư cần thêm một con nữa: 333333334.",nv:"số lớn, có người dư"},{i:`1
1
`,n:"one and one",o:"1",y:"1 travelers fill exactly 1 camel of 1.",yv:"1 lữ khách lấp đầy vừa đúng 1 con lạc đà, mỗi con 1 người.",nv:"một và một"},{i:` +010
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"3 full camels carry 9 travelers, and the 1 left over need one more camel: 4.",yv:"3 con lạc đà đầy chở 9 lữ khách, và 1 người còn dư cần thêm một con nữa: 4."},{i:`one
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`10
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`1000000000000000000000000000001
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"11",y:"10 full camels carry 1000000000000000000000000000000 travelers, and the 1 left over need one more camel: 11.",yv:"10 con lạc đà đầy chở 1000000000000000000000000000000 lữ khách, và 1 người còn dư cần thêm một con nữa: 11."}],9:[{i:`17
5
`,s:1,o:"20",y:"17 % 5 = 2, so walk 5 − 2 = 3 more kilometres: 17 + 3 = 20.",yv:"17 % 5 = 2, nên hãy đi thêm 5 − 2 = 3 ki-lô-mét: 17 + 3 = 20."},{i:`20
5
`,s:1,o:"20",y:"20 % 5 = 0, so you are already standing at an oasis.",yv:"20 % 5 = 0, nên bạn đang đứng ngay ở một ốc đảo."},{i:`0
7
`,n:"n is zero",o:"0",y:"0 % 7 = 0, so you are already standing at an oasis.",yv:"0 % 7 = 0, nên bạn đang đứng ngay ở một ốc đảo.",nv:"n bằng 0"},{i:`1
7
`,n:"n is one",o:"7",y:"1 % 7 = 1, so walk 7 − 1 = 6 more kilometres: 1 + 6 = 7.",yv:"1 % 7 = 1, nên hãy đi thêm 7 − 1 = 6 ki-lô-mét: 1 + 6 = 7.",nv:"n bằng 1"},{i:`7
7
`,n:"already a multiple",o:"7",y:"7 % 7 = 0, so you are already standing at an oasis.",yv:"7 % 7 = 0, nên bạn đang đứng ngay ở một ốc đảo.",nv:"đã là bội số"},{i:`8
7
`,n:"just past",o:"14",y:"8 % 7 = 1, so walk 7 − 1 = 6 more kilometres: 8 + 6 = 14.",yv:"8 % 7 = 1, nên hãy đi thêm 7 − 1 = 6 ki-lô-mét: 8 + 6 = 14.",nv:"vừa đi quá"},{i:`13
1
`,n:"k is one",o:"13",y:"13 % 1 = 0, so you are already standing at an oasis.",yv:"13 % 1 = 0, nên bạn đang đứng ngay ở một ốc đảo.",nv:"k bằng 1"},{i:`1000000000
7
`,n:"big",o:"1000000001",y:"1000000000 % 7 = 6, so walk 7 − 6 = 1 more kilometre: 1000000000 + 1 = 1000000001.",yv:"1000000000 % 7 = 6, nên hãy đi thêm 7 − 6 = 1 ki-lô-mét: 1000000000 + 1 = 1000000001.",nv:"số lớn"},{i:`999999999
1000000000
`,n:"huge k",o:"1000000000",y:"999999999 % 1000000000 = 999999999, so walk 1000000000 − 999999999 = 1 more kilometre: 999999999 + 1 = 1000000000.",yv:"999999999 % 1000000000 = 999999999, nên hãy đi thêm 1000000000 − 999999999 = 1 ki-lô-mét: 999999999 + 1 = 1000000000.",nv:"k khổng lồ"},{i:`1000000000
1000000000
`,n:"equal",o:"1000000000",y:"1000000000 % 1000000000 = 0, so you are already standing at an oasis.",yv:"1000000000 % 1000000000 = 0, nên bạn đang đứng ngay ở một ốc đảo.",nv:"bằng nhau"},{i:`5
10
`,n:"n smaller than k",o:"10",y:"5 % 10 = 5, so walk 10 − 5 = 5 more kilometres: 5 + 5 = 10.",yv:"5 % 10 = 5, nên hãy đi thêm 10 − 5 = 5 ki-lô-mét: 5 + 5 = 10.",nv:"n nhỏ hơn k"},{i:`123456789
1000
`,n:"round up",o:"123457000",y:"123456789 % 1000 = 789, so walk 1000 − 789 = 211 more kilometres: 123456789 + 211 = 123457000.",yv:"123456789 % 1000 = 789, nên hãy đi thêm 1000 − 789 = 211 ki-lô-mét: 123456789 + 211 = 123457000.",nv:"làm tròn lên"},{i:`1
1000000000
`,n:"far from the next multiple",o:"1000000000",y:"1 % 1000000000 = 1, so walk 1000000000 − 1 = 999999999 more kilometres: 1 + 999999999 = 1000000000.",yv:"1 % 1000000000 = 1, nên hãy đi thêm 1000000000 − 1 = 999999999 ki-lô-mét: 1 + 999999999 = 1000000000.",nv:"còn rất xa mới tới bội tiếp theo"},{i:`-17
5
`,n:"on the negative side",o:"-15",y:"-17 % 5 = 3, so walk 5 − 3 = 2 more kilometres: -17 + 2 = -15.",yv:"-17 % 5 = 3, nên hãy đi thêm 5 − 3 = 2 ki-lô-mét: -17 + 2 = -15.",nv:"ở phía số âm"},{i:`-20
5
`,n:"negative, already a multiple",o:"-20",y:"-20 % 5 = 0, so you are already standing at an oasis.",yv:"-20 % 5 = 0, nên bạn đang đứng ngay ở một ốc đảo.",nv:"số âm đã là bội số"},{i:`-3
7
`,n:"the next oasis is at 0",o:"0",y:"-3 % 7 = 4, so walk 7 − 4 = 3 more kilometres: -3 + 3 = 0.",yv:"-3 % 7 = 4, nên hãy đi thêm 7 − 4 = 3 ki-lô-mét: -3 + 3 = 0.",nv:"ốc đảo kế tiếp ở số 0"},{i:`-1000000000
999999999
`,n:"far on the negative side",o:"-999999999",y:"-1000000000 % 999999999 = 999999998, so walk 999999999 − 999999998 = 1 more kilometre: -1000000000 + 1 = -999999999.",yv:"-1000000000 % 999999999 = 999999998, nên hãy đi thêm 999999999 − 999999998 = 1 ki-lô-mét: -1000000000 + 1 = -999999999.",nv:"rất xa ở phía số âm"},{i:` +017
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"20",y:"17 % 5 = 2, so walk 5 − 2 = 3 more kilometres: 17 + 3 = 20.",yv:"17 % 5 = 2, nên hãy đi thêm 5 − 2 = 3 ki-lô-mét: 17 + 3 = 20."},{i:`12a
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`17
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`17
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`17
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`1000000000000000000000000000001
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1100000000000000000000000000000",y:"1000000000000000000000000000001 % 100000000000000000000000000000 = 1, so walk 100000000000000000000000000000 − 1 = 99999999999999999999999999999 more kilometres: 1000000000000000000000000000001 + 99999999999999999999999999999 = 1100000000000000000000000000000.",yv:"1000000000000000000000000000001 % 100000000000000000000000000000 = 1, nên hãy đi thêm 100000000000000000000000000000 − 1 = 99999999999999999999999999999 ki-lô-mét: 1000000000000000000000000000001 + 99999999999999999999999999999 = 1100000000000000000000000000000."}],10:[{i:`12
3
4
`,s:1,o:"BOTH",y:"12 is divisible by 3 and by 4: BOTH.",yv:"12 chia hết cho 3 và cho 4: BOTH."},{i:`9
3
4
`,s:1,o:"FIRST",y:"9 is divisible by 3 but not by 4: FIRST.",yv:"9 chia hết cho 3 nhưng không chia hết cho 4: FIRST."},{i:`8
3
4
`,n:"second only",o:"SECOND",y:"8 is divisible by 4 but not by 3: SECOND.",yv:"8 chia hết cho 4 nhưng không chia hết cho 3: SECOND.",nv:"chỉ số thứ hai"},{i:`7
3
4
`,n:"none",o:"NONE",y:"7 is divisible by neither 3 nor 4: NONE.",yv:"7 không chia hết cho 3, cũng không chia hết cho 4: NONE.",nv:"không số nào"},{i:`0
7
9
`,n:"zero",o:"BOTH",y:"0 is divisible by 7 and by 9: BOTH.",yv:"0 chia hết cho 7 và cho 9: BOTH.",nv:"số 0"},{i:`-12
3
4
`,n:"negative, both",o:"BOTH",y:"-12 is divisible by 3 and by 4: BOTH.",yv:"-12 chia hết cho 3 và cho 4: BOTH.",nv:"số âm, cả hai"},{i:`-9
3
4
`,n:"negative, first",o:"FIRST",y:"-9 is divisible by 3 but not by 4: FIRST.",yv:"-9 chia hết cho 3 nhưng không chia hết cho 4: FIRST.",nv:"số âm, số thứ nhất"},{i:`10
5
5
`,n:"a equals b",o:"BOTH",y:"10 is divisible by 5 and by 5: BOTH.",yv:"10 chia hết cho 5 và cho 5: BOTH.",nv:"a bằng b"},{i:`11
5
5
`,n:"a equals b, none",o:"NONE",y:"11 is divisible by neither 5 nor 5: NONE.",yv:"11 không chia hết cho 5, cũng không chia hết cho 5: NONE.",nv:"a bằng b, không số nào"},{i:`5
1
2
`,n:"a is one",o:"FIRST",y:"5 is divisible by 1 but not by 2: FIRST.",yv:"5 chia hết cho 1 nhưng không chia hết cho 2: FIRST.",nv:"a bằng 1"},{i:`6
2
1
`,n:"b is one",o:"BOTH",y:"6 is divisible by 2 and by 1: BOTH.",yv:"6 chia hết cho 2 và cho 1: BOTH.",nv:"b bằng 1"},{i:`1000000000
1000000000
7
`,n:"big, first",o:"FIRST",y:"1000000000 is divisible by 1000000000 but not by 7: FIRST.",yv:"1000000000 chia hết cho 1000000000 nhưng không chia hết cho 7: FIRST.",nv:"số lớn, số thứ nhất"},{i:`7
1000000000
7
`,n:"second only",o:"SECOND",y:"7 is divisible by 7 but not by 1000000000: SECOND.",yv:"7 chia hết cho 7 nhưng không chia hết cho 1000000000: SECOND.",nv:"chỉ số thứ hai"},{i:` +012
003 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"BOTH",y:"12 is divisible by 3 and by 4: BOTH.",yv:"12 chia hết cho 3 và cho 4: BOTH."},{i:`-
3
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`12
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`12
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`12
3
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"b"},{i:`1000000000000000000000000000000
100000000000000000000000000000
3
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"FIRST",y:"1000000000000000000000000000000 is divisible by 100000000000000000000000000000 but not by 3: FIRST.",yv:"1000000000000000000000000000000 chia hết cho 100000000000000000000000000000 nhưng không chia hết cho 3: FIRST."}],11:[{i:`1
`,s:1,o:"Monday",y:"(1 − 1) % 7 = 0, and remainder 0 means Monday.",yv:"(1 − 1) % 7 = 0, và số dư 0 nghĩa là Monday (Thứ Hai)."},{i:`10
`,s:1,o:"Wednesday",y:"(10 − 1) % 7 = 2, and remainder 2 means Wednesday, the same weekday as day 3.",yv:"(10 − 1) % 7 = 2, và số dư 2 nghĩa là Wednesday (Thứ Tư), cùng thứ với ngày 3."},{i:`2
`,n:"day two",o:"Tuesday",y:"(2 − 1) % 7 = 1, and remainder 1 means Tuesday.",yv:"(2 − 1) % 7 = 1, và số dư 1 nghĩa là Tuesday (Thứ Ba).",nv:"ngày 2"},{i:`4
`,n:"day four",o:"Thursday",y:"(4 − 1) % 7 = 3, and remainder 3 means Thursday.",yv:"(4 − 1) % 7 = 3, và số dư 3 nghĩa là Thursday (Thứ Năm).",nv:"ngày 4"},{i:`5
`,n:"day five",o:"Friday",y:"(5 − 1) % 7 = 4, and remainder 4 means Friday.",yv:"(5 − 1) % 7 = 4, và số dư 4 nghĩa là Friday (Thứ Sáu).",nv:"ngày 5"},{i:`6
`,n:"day six",o:"Saturday",y:"(6 − 1) % 7 = 5, and remainder 5 means Saturday.",yv:"(6 − 1) % 7 = 5, và số dư 5 nghĩa là Saturday (Thứ Bảy).",nv:"ngày 6"},{i:`7
`,n:"day seven",o:"Sunday",y:"(7 − 1) % 7 = 6, and remainder 6 means Sunday.",yv:"(7 − 1) % 7 = 6, và số dư 6 nghĩa là Sunday (Chủ Nhật).",nv:"ngày 7"},{i:`8
`,n:"next week",o:"Monday",y:"(8 − 1) % 7 = 0, and remainder 0 means Monday, the same weekday as day 1.",yv:"(8 − 1) % 7 = 0, và số dư 0 nghĩa là Monday (Thứ Hai), cùng thứ với ngày 1.",nv:"tuần sau"},{i:`14
`,n:"second week",o:"Sunday",y:"(14 − 1) % 7 = 6, and remainder 6 means Sunday, the same weekday as day 7.",yv:"(14 − 1) % 7 = 6, và số dư 6 nghĩa là Sunday (Chủ Nhật), cùng thứ với ngày 7.",nv:"tuần thứ hai"},{i:`365
`,n:"end of the year",o:"Monday",y:"(365 − 1) % 7 = 0, and remainder 0 means Monday, the same weekday as day 1.",yv:"(365 − 1) % 7 = 0, và số dư 0 nghĩa là Monday (Thứ Hai), cùng thứ với ngày 1.",nv:"cuối năm"},{i:`1000000000
`,n:"huge day",o:"Saturday",y:"(1000000000 − 1) % 7 = 5, and remainder 5 means Saturday, the same weekday as day 6.",yv:"(1000000000 − 1) % 7 = 5, và số dư 5 nghĩa là Saturday (Thứ Bảy), cùng thứ với ngày 6.",nv:"một ngày khổng lồ"},{i:`3
`,n:"day three",o:"Wednesday",y:"(3 − 1) % 7 = 2, and remainder 2 means Wednesday.",yv:"(3 − 1) % 7 = 2, và số dư 2 nghĩa là Wednesday (Thứ Tư).",nv:"ngày 3"},{i:`0
`,n:"the day before day 1",o:"Sunday",y:"(0 − 1) % 7 = 6, and remainder 6 means Sunday, the same weekday as day 7.",yv:"(0 − 1) % 7 = 6, và số dư 6 nghĩa là Sunday (Chủ Nhật), cùng thứ với ngày 7.",nv:"ngay trước ngày 1"},{i:`-1
`,n:"two days before day 1",o:"Saturday",y:"(-1 − 1) % 7 = 5, and remainder 5 means Saturday, the same weekday as day 6.",yv:"(-1 − 1) % 7 = 5, và số dư 5 nghĩa là Saturday (Thứ Bảy), cùng thứ với ngày 6.",nv:"hai ngày trước ngày 1"},{i:`-6
`,n:"one week before day 1",o:"Monday",y:"(-6 − 1) % 7 = 0, and remainder 0 means Monday, the same weekday as day 1.",yv:"(-6 − 1) % 7 = 0, và số dư 0 nghĩa là Monday (Thứ Hai), cùng thứ với ngày 1.",nv:"một tuần trước ngày 1"},{i:`-1000000000
`,n:"a huge step back",o:"Monday",y:"(-1000000000 − 1) % 7 = 0, and remainder 0 means Monday, the same weekday as day 1.",yv:"(-1000000000 − 1) % 7 = 0, và số dư 0 nghĩa là Monday (Thứ Hai), cùng thứ với ngày 1.",nv:"lùi lại rất xa"},{i:` +01
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"Monday",y:"(1 − 1) % 7 = 0, and remainder 0 means Monday.",yv:"(1 − 1) % 7 = 0, và số dư 0 nghĩa là Monday (Thứ Hai)."},{i:`abc
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000005
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"Saturday",y:"(1000000000000000000000000000005 − 1) % 7 = 5, and remainder 5 means Saturday, the same weekday as day 6.",yv:"(1000000000000000000000000000005 − 1) % 7 = 5, và số dư 5 nghĩa là Saturday (Thứ Bảy), cùng thứ với ngày 6."}],12:[{i:`754
`,s:1,o:"12:34",y:"754 minutes = 12 hours and 34 minutes, written 12:34.",yv:"754 phút = 12 giờ 34 phút, viết là 12:34."},{i:`65
`,s:1,o:"01:05",y:"65 minutes = 1 hours and 5 minutes, written 01:05.",yv:"65 phút = 1 giờ 5 phút, viết là 01:05."},{i:`0
`,n:"midnight",o:"00:00",y:"0 minutes = 0 hours and 0 minutes, written 00:00.",yv:"0 phút = 0 giờ 0 phút, viết là 00:00.",nv:"nửa đêm"},{i:`5
`,n:"single-digit minutes",o:"00:05",y:"5 minutes = 0 hours and 5 minutes, written 00:05.",yv:"5 phút = 0 giờ 5 phút, viết là 00:05.",nv:"số phút có một chữ số"},{i:`59
`,n:"end of the first hour",o:"00:59",y:"59 minutes = 0 hours and 59 minutes, written 00:59.",yv:"59 phút = 0 giờ 59 phút, viết là 00:59.",nv:"cuối giờ đầu tiên"},{i:`60
`,n:"exactly one hour",o:"01:00",y:"60 minutes = 1 hours and 0 minutes, written 01:00.",yv:"60 phút = 1 giờ 0 phút, viết là 01:00.",nv:"đúng một giờ"},{i:`600
`,n:"ten o'clock",o:"10:00",y:"600 minutes = 10 hours and 0 minutes, written 10:00.",yv:"600 phút = 10 giờ 0 phút, viết là 10:00.",nv:"mười giờ"},{i:`1439
`,n:"last minute of the day",o:"23:59",y:"1439 minutes = 23 hours and 59 minutes, written 23:59.",yv:"1439 phút = 23 giờ 59 phút, viết là 23:59.",nv:"phút cuối cùng của ngày"},{i:`1440
`,n:"next midnight",o:"00:00",y:"1440 % 1440 = 0 minutes into the day. 0 minutes = 0 hours and 0 minutes, written 00:00.",yv:"1440 % 1440 = 0 phút kể từ đầu ngày. 0 phút = 0 giờ 0 phút, viết là 00:00.",nv:"nửa đêm hôm sau"},{i:`1441
`,n:"just after midnight",o:"00:01",y:"1441 % 1440 = 1 minutes into the day. 1 minutes = 0 hours and 1 minutes, written 00:01.",yv:"1441 % 1440 = 1 phút kể từ đầu ngày. 1 phút = 0 giờ 1 phút, viết là 00:01.",nv:"ngay sau nửa đêm"},{i:`3000
`,n:"second day",o:"02:00",y:"3000 % 1440 = 120 minutes into the day. 120 minutes = 2 hours and 0 minutes, written 02:00.",yv:"3000 % 1440 = 120 phút kể từ đầu ngày. 120 phút = 2 giờ 0 phút, viết là 02:00.",nv:"ngày thứ hai"},{i:`1000000000
`,n:"huge",o:"10:40",y:"1000000000 % 1440 = 640 minutes into the day. 640 minutes = 10 hours and 40 minutes, written 10:40.",yv:"1000000000 % 1440 = 640 phút kể từ đầu ngày. 640 phút = 10 giờ 40 phút, viết là 10:40.",nv:"số khổng lồ"},{i:`719
`,n:"just before noon",o:"11:59",y:"719 minutes = 11 hours and 59 minutes, written 11:59.",yv:"719 phút = 11 giờ 59 phút, viết là 11:59.",nv:"ngay trước giữa trưa"},{i:`-1
`,n:"one minute before midnight",o:"23:59",y:"-1 % 1440 = 1439 minutes into the day. 1439 minutes = 23 hours and 59 minutes, written 23:59.",yv:"-1 % 1440 = 1439 phút kể từ đầu ngày. 1439 phút = 23 giờ 59 phút, viết là 23:59.",nv:"một phút trước nửa đêm"},{i:`-60
`,n:"one hour before midnight",o:"23:00",y:"-60 % 1440 = 1380 minutes into the day. 1380 minutes = 23 hours and 0 minutes, written 23:00.",yv:"-60 % 1440 = 1380 phút kể từ đầu ngày. 1380 phút = 23 giờ 0 phút, viết là 23:00.",nv:"một giờ trước nửa đêm"},{i:`-1440
`,n:"one day earlier",o:"00:00",y:"-1440 % 1440 = 0 minutes into the day. 0 minutes = 0 hours and 0 minutes, written 00:00.",yv:"-1440 % 1440 = 0 phút kể từ đầu ngày. 0 phút = 0 giờ 0 phút, viết là 00:00.",nv:"một ngày trước đó"},{i:`-1000000000
`,n:"huge and negative",o:"13:20",y:"-1000000000 % 1440 = 800 minutes into the day. 800 minutes = 13 hours and 20 minutes, written 13:20.",yv:"-1000000000 % 1440 = 800 phút kể từ đầu ngày. 800 phút = 13 giờ 20 phút, viết là 13:20.",nv:"số âm khổng lồ"},{i:` +0754
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"12:34",y:"754 minutes = 12 hours and 34 minutes, written 12:34.",yv:"754 phút = 12 giờ 34 phút, viết là 12:34."},{i:`3+4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"10:40",y:"1000000000000000000000000000000 % 1440 = 640 minutes into the day. 640 minutes = 10 hours and 40 minutes, written 10:40.",yv:"1000000000000000000000000000000 % 1440 = 640 phút kể từ đầu ngày. 640 phút = 10 giờ 40 phút, viết là 10:40."}],13:[{i:`1
3
5
`,s:1,o:"YES",y:"Both jumps are equal: 3 − 1 = 2 and 5 − 3 = 2: YES.",yv:"Hai bước nhảy bằng nhau: 3 − 1 = 2 và 5 − 3 = 2: YES."},{i:`1
2
4
`,s:1,o:"NO",y:"The jumps differ: 2 − 1 = 1 but 4 − 2 = 2: NO.",yv:"Hai bước nhảy khác nhau: 2 − 1 = 1 nhưng 4 − 2 = 2: NO."},{i:`5
3
1
`,n:"going down",o:"YES",y:"Both jumps are equal: 3 − 5 = -2 and 1 − 3 = -2: YES.",yv:"Hai bước nhảy bằng nhau: 3 − 5 = -2 và 1 − 3 = -2: YES.",nv:"đi xuống"},{i:`7
7
7
`,n:"all equal",o:"YES",y:"Both jumps are equal: 7 − 7 = 0 and 7 − 7 = 0: YES.",yv:"Hai bước nhảy bằng nhau: 7 − 7 = 0 và 7 − 7 = 0: YES.",nv:"tất cả bằng nhau"},{i:`1
3
2
`,n:"mixed order",o:"NO",y:"The jumps differ: 3 − 1 = 2 but 2 − 3 = -1: NO.",yv:"Hai bước nhảy khác nhau: 3 − 1 = 2 nhưng 2 − 3 = -1: NO.",nv:"thứ tự lộn xộn"},{i:`-1
-3
-5
`,n:"negatives",o:"YES",y:"Both jumps are equal: -3 − (-1) = -2 and -5 − (-3) = -2: YES.",yv:"Hai bước nhảy bằng nhau: -3 − (-1) = -2 và -5 − (-3) = -2: YES.",nv:"số âm"},{i:`0
0
1
`,n:"almost",o:"NO",y:"The jumps differ: 0 − 0 = 0 but 1 − 0 = 1: NO.",yv:"Hai bước nhảy khác nhau: 0 − 0 = 0 nhưng 1 − 0 = 1: NO.",nv:"suýt nữa"},{i:`-1000000000
0
1000000000
`,n:"giant",o:"YES",y:"Both jumps are equal: 0 − (-1000000000) = 1000000000 and 1000000000 − 0 = 1000000000: YES.",yv:"Hai bước nhảy bằng nhau: 0 − (-1000000000) = 1000000000 và 1000000000 − 0 = 1000000000: YES.",nv:"số khổng lồ"},{i:`1000000000
0
-1000000000
`,n:"giant going down",o:"YES",y:"Both jumps are equal: 0 − 1000000000 = -1000000000 and -1000000000 − 0 = -1000000000: YES.",yv:"Hai bước nhảy bằng nhau: 0 − 1000000000 = -1000000000 và -1000000000 − 0 = -1000000000: YES.",nv:"số khổng lồ đi xuống"},{i:`2
4
6
`,n:"even numbers",o:"YES",y:"Both jumps are equal: 4 − 2 = 2 and 6 − 4 = 2: YES.",yv:"Hai bước nhảy bằng nhau: 4 − 2 = 2 và 6 − 4 = 2: YES.",nv:"số chẵn"},{i:`0
5
10
`,n:"from zero",o:"YES",y:"Both jumps are equal: 5 − 0 = 5 and 10 − 5 = 5: YES.",yv:"Hai bước nhảy bằng nhau: 5 − 0 = 5 và 10 − 5 = 5: YES.",nv:"bắt đầu từ 0"},{i:`3
3
4
`,n:"two equal",o:"NO",y:"The jumps differ: 3 − 3 = 0 but 4 − 3 = 1: NO.",yv:"Hai bước nhảy khác nhau: 3 − 3 = 0 nhưng 4 − 3 = 1: NO.",nv:"hai số bằng nhau"},{i:`-5
0
4
`,n:"almost an AP",o:"NO",y:"The jumps differ: 0 − (-5) = 5 but 4 − 0 = 4: NO.",yv:"Hai bước nhảy khác nhau: 0 − (-5) = 5 nhưng 4 − 0 = 4: NO.",nv:"suýt là cấp số cộng"},{i:` +01
003 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"Both jumps are equal: 3 − 1 = 2 and 5 − 3 = 2: YES.",yv:"Hai bước nhảy bằng nhau: 3 − 1 = 2 và 5 − 3 = 2: YES."},{i:`-
3
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
500000000000000000000000000000
900000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"Both jumps are equal: 500000000000000000000000000000 − 100000000000000000000000000000 = 400000000000000000000000000000 and 900000000000000000000000000000 − 500000000000000000000000000000 = 400000000000000000000000000000: YES.",yv:"Hai bước nhảy bằng nhau: 500000000000000000000000000000 − 100000000000000000000000000000 = 400000000000000000000000000000 và 900000000000000000000000000000 − 500000000000000000000000000000 = 400000000000000000000000000000: YES."},{i:`100000000000000000000000000000
500000000000000000000000000000
900000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"The jumps differ: 500000000000000000000000000000 − 100000000000000000000000000000 = 400000000000000000000000000000 but 900000000000000000000000000001 − 500000000000000000000000000000 = 400000000000000000000000000001: NO.",yv:"Hai bước nhảy khác nhau: 500000000000000000000000000000 − 100000000000000000000000000000 = 400000000000000000000000000000 nhưng 900000000000000000000000000001 − 500000000000000000000000000000 = 400000000000000000000000000001: NO."}],14:[{i:`2
3
4
`,s:1,o:"11",y:"Stone 4 is 3 jumps after stone 1: 2 + 3 × 3 = 11.",yv:"Hòn đá 4 cách hòn đá 1 là 3 bước nhảy: 2 + 3 × 3 = 11."},{i:`10
-2
3
`,s:1,o:"6",y:"Stone 3 is 2 jumps after stone 1: 10 + 2 × (-2) = 6.",yv:"Hòn đá 3 cách hòn đá 1 là 2 bước nhảy: 10 + 2 × (-2) = 6."},{i:`5
7
1
`,n:"first stone",o:"5",y:"Stone 1 is 0 jumps after stone 1: 5 + 0 × 7 = 5.",yv:"Hòn đá 1 cách hòn đá 1 là 0 bước nhảy: 5 + 0 × 7 = 5.",nv:"hòn đá đầu tiên"},{i:`8
0
1000
`,n:"step is zero",o:"8",y:"Stone 1000 is 999 jumps after stone 1: 8 + 999 × 0 = 8.",yv:"Hòn đá 1000 cách hòn đá 1 là 999 bước nhảy: 8 + 999 × 0 = 8.",nv:"bước nhảy bằng 0"},{i:`-3
-3
5
`,n:"negative step",o:"-15",y:"Stone 5 is 4 jumps after stone 1: -3 + 4 × (-3) = -15.",yv:"Hòn đá 5 cách hòn đá 1 là 4 bước nhảy: -3 + 4 × (-3) = -15.",nv:"bước nhảy âm"},{i:`1000000000
1000000000
1000000000
`,n:"giant numbers",o:"1000000000000000000",y:"Stone 1000000000 is 999999999 jumps after stone 1: 1000000000 + 999999999 × 1000000000 = 1000000000000000000.",yv:"Hòn đá 1000000000 cách hòn đá 1 là 999999999 bước nhảy: 1000000000 + 999999999 × 1000000000 = 1000000000000000000.",nv:"những số khổng lồ"},{i:`-1000000000
-1000000000
1000000000
`,n:"giant negative",o:"-1000000000000000000",y:"Stone 1000000000 is 999999999 jumps after stone 1: -1000000000 + 999999999 × (-1000000000) = -1000000000000000000.",yv:"Hòn đá 1000000000 cách hòn đá 1 là 999999999 bước nhảy: -1000000000 + 999999999 × (-1000000000) = -1000000000000000000.",nv:"số âm khổng lồ"},{i:`0
1
1000000000
`,n:"counting up",o:"999999999",y:"Stone 1000000000 is 999999999 jumps after stone 1: 0 + 999999999 × 1 = 999999999.",yv:"Hòn đá 1000000000 cách hòn đá 1 là 999999999 bước nhảy: 0 + 999999999 × 1 = 999999999.",nv:"đếm tăng dần"},{i:`7
-1000000000
2
`,n:"big step down",o:"-999999993",y:"Stone 2 is 1 jump after stone 1: 7 + 1 × (-1000000000) = -999999993.",yv:"Hòn đá 2 cách hòn đá 1 là 1 bước nhảy: 7 + 1 × (-1000000000) = -999999993.",nv:"bước lớn đi xuống"},{i:`1
1
1
`,n:"tiny",o:"1",y:"Stone 1 is 0 jumps after stone 1: 1 + 0 × 1 = 1.",yv:"Hòn đá 1 cách hòn đá 1 là 0 bước nhảy: 1 + 0 × 1 = 1.",nv:"số tí hon"},{i:`-5
2
3
`,n:"negative start",o:"-1",y:"Stone 3 is 2 jumps after stone 1: -5 + 2 × 2 = -1.",yv:"Hòn đá 3 cách hòn đá 1 là 2 bước nhảy: -5 + 2 × 2 = -1.",nv:"bắt đầu bằng số âm"},{i:` +02
003 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"11",y:"Stone 4 is 3 jumps after stone 1: 2 + 3 × 3 = 11.",yv:"Hòn đá 4 cách hòn đá 1 là 3 bước nhảy: 2 + 3 × 3 = 11."},{i:`7x
3
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
-1000000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"-999999999999999999999999999998000000000000000000000000000000",y:"Stone 1000000000000000000000000000000 is 999999999999999999999999999999 jumps after stone 1: 1000000000000000000000000000000 + 999999999999999999999999999999 × (-1000000000000000000000000000000) = -999999999999999999999999999998000000000000000000000000000000.",yv:"Hòn đá 1000000000000000000000000000000 cách hòn đá 1 là 999999999999999999999999999999 bước nhảy: 1000000000000000000000000000000 + 999999999999999999999999999999 × (-1000000000000000000000000000000) = -999999999999999999999999999998000000000000000000000000000000."}],15:[{i:`1
5
`,s:1,o:"3",y:"1 + 5 = 6 is even, so the middle is 6 ÷ 2 = 3.",yv:"1 + 5 = 6 là số chẵn, nên số ở giữa là 6 ÷ 2 = 3."},{i:`1
4
`,s:1,o:"NO",y:"1 + 4 = 5 is odd, so the middle would be 2.5, which is not a whole number: NO.",yv:"1 + 4 = 5 là số lẻ, nên số ở giữa sẽ là 2,5, không phải số nguyên: NO."},{i:`-3
3
`,n:"zero in the middle",o:"0",y:"-3 + 3 = 0 is even, so the middle is 0 ÷ 2 = 0.",yv:"-3 + 3 = 0 là số chẵn, nên số ở giữa là 0 ÷ 2 = 0.",nv:"số 0 ở giữa"},{i:`-3
-7
`,n:"negatives",o:"-5",y:"-3 + (-7) = -10 is even, so the middle is -10 ÷ 2 = -5.",yv:"-3 + (-7) = -10 là số chẵn, nên số ở giữa là -10 ÷ 2 = -5.",nv:"số âm"},{i:`-4
-7
`,n:"odd negative sum",o:"NO",y:"-4 + (-7) = -11 is odd, so the middle would be -5.5, which is not a whole number: NO.",yv:"-4 + (-7) = -11 là số lẻ, nên số ở giữa sẽ là -5,5, không phải số nguyên: NO.",nv:"tổng âm và lẻ"},{i:`0
0
`,n:"zeros",o:"0",y:"0 + 0 = 0 is even, so the middle is 0 ÷ 2 = 0.",yv:"0 + 0 = 0 là số chẵn, nên số ở giữa là 0 ÷ 2 = 0.",nv:"toàn số 0"},{i:`7
7
`,n:"equal",o:"7",y:"7 + 7 = 14 is even, so the middle is 14 ÷ 2 = 7.",yv:"7 + 7 = 14 là số chẵn, nên số ở giữa là 14 ÷ 2 = 7.",nv:"bằng nhau"},{i:`1000000000
1000000000
`,n:"giant equal",o:"1000000000",y:"1000000000 + 1000000000 = 2000000000 is even, so the middle is 2000000000 ÷ 2 = 1000000000.",yv:"1000000000 + 1000000000 = 2000000000 là số chẵn, nên số ở giữa là 2000000000 ÷ 2 = 1000000000.",nv:"bằng nhau và khổng lồ"},{i:`-1000000000
1000000000
`,n:"giant opposites",o:"0",y:"-1000000000 + 1000000000 = 0 is even, so the middle is 0 ÷ 2 = 0.",yv:"-1000000000 + 1000000000 = 0 là số chẵn, nên số ở giữa là 0 ÷ 2 = 0.",nv:"hai số đối nhau khổng lồ"},{i:`2
-3
`,n:"mixed signs, odd",o:"NO",y:"2 + (-3) = -1 is odd, so the middle would be -0.5, which is not a whole number: NO.",yv:"2 + (-3) = -1 là số lẻ, nên số ở giữa sẽ là -0,5, không phải số nguyên: NO.",nv:"khác dấu, tổng lẻ"},{i:`10
2
`,n:"going down",o:"6",y:"10 + 2 = 12 is even, so the middle is 12 ÷ 2 = 6.",yv:"10 + 2 = 12 là số chẵn, nên số ở giữa là 12 ÷ 2 = 6.",nv:"đi xuống"},{i:`-1
0
`,n:"odd sum",o:"NO",y:"-1 + 0 = -1 is odd, so the middle would be -0.5, which is not a whole number: NO.",yv:"-1 + 0 = -1 là số lẻ, nên số ở giữa sẽ là -0,5, không phải số nguyên: NO.",nv:"tổng lẻ"},{i:`999999999
1000000000
`,n:"big odd sum",o:"NO",y:"999999999 + 1000000000 = 1999999999 is odd, so the middle would be 999999999.5, which is not a whole number: NO.",yv:"999999999 + 1000000000 = 1999999999 là số lẻ, nên số ở giữa sẽ là 999999999,5, không phải số nguyên: NO.",nv:"tổng lẻ lớn"},{i:` +01
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"1 + 5 = 6 is even, so the middle is 6 ÷ 2 = 3.",yv:"1 + 5 = 6 là số chẵn, nên số ở giữa là 6 ÷ 2 = 3."},{i:`12a
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1000000000000000000000000000002
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000001",y:"1000000000000000000000000000000 + 1000000000000000000000000000002 = 2000000000000000000000000000002 is even, so the middle is 2000000000000000000000000000002 ÷ 2 = 1000000000000000000000000000001.",yv:"1000000000000000000000000000000 + 1000000000000000000000000000002 = 2000000000000000000000000000002 là số chẵn, nên số ở giữa là 2000000000000000000000000000002 ÷ 2 = 1000000000000000000000000000001."},{i:`1000000000000000000000000000000
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"1000000000000000000000000000000 + 1000000000000000000000000000001 = 2000000000000000000000000000001 is odd, so the middle would be 1e+30, which is not a whole number: NO.",yv:"1000000000000000000000000000000 + 1000000000000000000000000000001 = 2000000000000000000000000000001 là số lẻ, nên số ở giữa sẽ là 1e+30, không phải số nguyên: NO."}],16:[{i:`5
1
3
`,s:1,o:"YES",y:"Put 3 in the middle: 1, 3, 5 has two equal jumps of 2: YES.",yv:"Đặt 3 vào giữa: 1, 3, 5 có hai bước nhảy bằng nhau, đều là 2: YES."},{i:`1
2
4
`,s:1,o:"NO",y:"None of 1, 2, 4 is exactly halfway between the other two, so no order has equal jumps: NO.",yv:"Không số nào trong 1, 2, 4 nằm đúng chính giữa hai số còn lại, nên không thứ tự nào có các bước nhảy bằng nhau: NO."},{i:`1
3
2
`,n:"middle at the end",o:"YES",y:"Put 2 in the middle: 1, 2, 3 has two equal jumps of 1: YES.",yv:"Đặt 2 vào giữa: 1, 2, 3 có hai bước nhảy bằng nhau, đều là 1: YES.",nv:"số ở giữa đứng cuối"},{i:`2
6
4
`,n:"even numbers",o:"YES",y:"Put 4 in the middle: 2, 4, 6 has two equal jumps of 2: YES.",yv:"Đặt 4 vào giữa: 2, 4, 6 có hai bước nhảy bằng nhau, đều là 2: YES.",nv:"số chẵn"},{i:`4
1
7
`,n:"middle first",o:"YES",y:"Put 4 in the middle: 1, 4, 7 has two equal jumps of 3: YES.",yv:"Đặt 4 vào giữa: 1, 4, 7 có hai bước nhảy bằng nhau, đều là 3: YES.",nv:"số ở giữa đứng đầu"},{i:`7
7
7
`,n:"all equal",o:"YES",y:"Put 7 in the middle: 7, 7, 7 has two equal jumps of 0: YES.",yv:"Đặt 7 vào giữa: 7, 7, 7 có hai bước nhảy bằng nhau, đều là 0: YES.",nv:"tất cả bằng nhau"},{i:`1
1
2
`,n:"two equal",o:"NO",y:"None of 1, 1, 2 is exactly halfway between the other two, so no order has equal jumps: NO.",yv:"Không số nào trong 1, 1, 2 nằm đúng chính giữa hai số còn lại, nên không thứ tự nào có các bước nhảy bằng nhau: NO.",nv:"hai số bằng nhau"},{i:`2
1
1
`,n:"two equal again",o:"NO",y:"None of 2, 1, 1 is exactly halfway between the other two, so no order has equal jumps: NO.",yv:"Không số nào trong 2, 1, 1 nằm đúng chính giữa hai số còn lại, nên không thứ tự nào có các bước nhảy bằng nhau: NO.",nv:"lại hai số bằng nhau"},{i:`-1
-5
-3
`,n:"negatives",o:"YES",y:"Put -3 in the middle: -5, -3, -1 has two equal jumps of 2: YES.",yv:"Đặt -3 vào giữa: -5, -3, -1 có hai bước nhảy bằng nhau, đều là 2: YES.",nv:"số âm"},{i:`10
-10
0
`,n:"zero in the middle",o:"YES",y:"Put 0 in the middle: -10, 0, 10 has two equal jumps of 10: YES.",yv:"Đặt 0 vào giữa: -10, 0, 10 có hai bước nhảy bằng nhau, đều là 10: YES.",nv:"số 0 ở giữa"},{i:`0
0
0
`,n:"zeros",o:"YES",y:"Put 0 in the middle: 0, 0, 0 has two equal jumps of 0: YES.",yv:"Đặt 0 vào giữa: 0, 0, 0 có hai bước nhảy bằng nhau, đều là 0: YES.",nv:"toàn số 0"},{i:`1000000000
-1000000000
0
`,n:"giant",o:"YES",y:"Put 0 in the middle: -1000000000, 0, 1000000000 has two equal jumps of 1000000000: YES.",yv:"Đặt 0 vào giữa: -1000000000, 0, 1000000000 có hai bước nhảy bằng nhau, đều là 1000000000: YES.",nv:"số khổng lồ"},{i:`7
7
8
`,n:"almost",o:"NO",y:"None of 7, 7, 8 is exactly halfway between the other two, so no order has equal jumps: NO.",yv:"Không số nào trong 7, 7, 8 nằm đúng chính giữa hai số còn lại, nên không thứ tự nào có các bước nhảy bằng nhau: NO.",nv:"suýt nữa"},{i:`1
2
3
`,n:"already sorted",o:"YES",y:"Put 2 in the middle: 1, 2, 3 has two equal jumps of 1: YES.",yv:"Đặt 2 vào giữa: 1, 2, 3 có hai bước nhảy bằng nhau, đều là 1: YES.",nv:"đã sắp xếp sẵn"},{i:`-3
9
3
`,n:"mixed signs",o:"YES",y:"Put 3 in the middle: -3, 3, 9 has two equal jumps of 6: YES.",yv:"Đặt 3 vào giữa: -3, 3, 9 có hai bước nhảy bằng nhau, đều là 6: YES.",nv:"khác dấu"},{i:` +05
001 
 +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"Put 3 in the middle: 1, 3, 5 has two equal jumps of 2: YES.",yv:"Đặt 3 vào giữa: 1, 3, 5 có hai bước nhảy bằng nhau, đều là 2: YES."},{i:`7x
1
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`900000000000000000000000000000
100000000000000000000000000000
500000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"Put 500000000000000000000000000000 in the middle: 100000000000000000000000000000, 500000000000000000000000000000, 900000000000000000000000000000 has two equal jumps of 400000000000000000000000000000: YES.",yv:"Đặt 500000000000000000000000000000 vào giữa: 100000000000000000000000000000, 500000000000000000000000000000, 900000000000000000000000000000 có hai bước nhảy bằng nhau, đều là 400000000000000000000000000000: YES."}],17:[{i:`2
3
11
`,s:1,o:"YES 4",y:"11 − 2 = 9, which is 3 jumps of 3. So 11 is stone 4.",yv:"11 − 2 = 9, tức là 3 bước nhảy 3. Vậy 11 là hòn đá thứ 4."},{i:`2
3
12
`,s:1,o:"NO",y:"12 − 2 = 10 is not a multiple of the step 3, so the path jumps over 12: NO.",yv:"12 − 2 = 10 không phải bội số của bước nhảy 3, nên con đường nhảy qua 12: NO."},{i:`2
3
2
`,n:"x is the first stone",o:"YES 1",y:"2 − 2 = 0, which is 0 jumps of 3. So 2 is stone 1.",yv:"2 − 2 = 0, tức là 0 bước nhảy 3. Vậy 2 là hòn đá thứ 1.",nv:"x là hòn đá đầu tiên"},{i:`2
3
-1
`,n:"x is before the start",o:"NO",y:"-1 would need -1 jumps, a negative number: it lies behind the start, not on the path. NO.",yv:"-1 sẽ cần -1 bước nhảy, một số âm: nó nằm phía sau điểm xuất phát, không ở trên đường. NO.",nv:"x nằm trước điểm xuất phát"},{i:`10
-2
4
`,n:"path going down",o:"YES 4",y:"4 − 10 = -6, which is 3 jumps of (-2). So 4 is stone 4.",yv:"4 − 10 = -6, tức là 3 bước nhảy (-2). Vậy 4 là hòn đá thứ 4.",nv:"con đường đi xuống"},{i:`10
-2
12
`,n:"behind a downward path",o:"NO",y:"12 would need -1 jumps, a negative number: it lies behind the start, not on the path. NO.",yv:"12 sẽ cần -1 bước nhảy, một số âm: nó nằm phía sau điểm xuất phát, không ở trên đường. NO.",nv:"nằm sau một con đường đi xuống"},{i:`10
-2
-100
`,n:"far down",o:"YES 56",y:"-100 − 10 = -110, which is 55 jumps of (-2). So -100 is stone 56.",yv:"-100 − 10 = -110, tức là 55 bước nhảy (-2). Vậy -100 là hòn đá thứ 56.",nv:"ở rất xa phía dưới"},{i:`5
0
5
`,n:"step zero, same number",o:"YES 1",y:"The step is 0, so every stone shows 5. The very first stone already shows 5.",yv:"Bước nhảy bằng 0, nên hòn đá nào cũng mang số 5. Ngay hòn đá đầu tiên đã mang số 5.",nv:"bước nhảy 0, cùng số"},{i:`5
0
6
`,n:"step zero, different number",o:"NO",y:"The step is 0, so every stone shows 5, never 6: NO.",yv:"Bước nhảy bằng 0, nên hòn đá nào cũng mang số 5, không bao giờ là 6: NO.",nv:"bước nhảy 0, khác số"},{i:`-5
5
0
`,n:"negative start",o:"YES 2",y:"0 − (-5) = 5, which is 1 jump of 5. So 0 is stone 2.",yv:"0 − (-5) = 5, tức là 1 bước nhảy 5. Vậy 0 là hòn đá thứ 2.",nv:"bắt đầu bằng số âm"},{i:`0
7
-7
`,n:"behind the start",o:"NO",y:"-7 would need -1 jumps, a negative number: it lies behind the start, not on the path. NO.",yv:"-7 sẽ cần -1 bước nhảy, một số âm: nó nằm phía sau điểm xuất phát, không ở trên đường. NO.",nv:"nằm sau điểm xuất phát"},{i:`1
1
1000000000
`,n:"very far away",o:"YES 1000000000",y:"1000000000 − 1 = 999999999, which is 999999999 jumps of 1. So 1000000000 is stone 1000000000.",yv:"1000000000 − 1 = 999999999, tức là 999999999 bước nhảy 1. Vậy 1000000000 là hòn đá thứ 1000000000.",nv:"ở rất rất xa"},{i:`-1000000000
1000000000
1000000000
`,n:"giant step",o:"YES 3",y:"1000000000 − (-1000000000) = 2000000000, which is 2 jumps of 1000000000. So 1000000000 is stone 3.",yv:"1000000000 − (-1000000000) = 2000000000, tức là 2 bước nhảy 1000000000. Vậy 1000000000 là hòn đá thứ 3.",nv:"bước nhảy khổng lồ"},{i:`1000000000
-1000000000
-1000000000
`,n:"giant step down",o:"YES 3",y:"-1000000000 − 1000000000 = -2000000000, which is 2 jumps of (-1000000000). So -1000000000 is stone 3.",yv:"-1000000000 − 1000000000 = -2000000000, tức là 2 bước nhảy (-1000000000). Vậy -1000000000 là hòn đá thứ 3.",nv:"bước nhảy khổng lồ đi xuống"},{i:`3
5
4
`,n:"between two stones",o:"NO",y:"4 − 3 = 1 is not a multiple of the step 5, so the path jumps over 4: NO.",yv:"4 − 3 = 1 không phải bội số của bước nhảy 5, nên con đường nhảy qua 4: NO.",nv:"nằm giữa hai hòn đá"},{i:` +02
003 
 +011
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES 4",y:"11 − 2 = 9, which is 3 jumps of 3. So 11 is stone 4.",yv:"11 − 2 = 9, tức là 3 bước nhảy 3. Vậy 11 là hòn đá thứ 4."},{i:`3+4
3
11
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
-100000000000000000000000000000
-1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES 21",y:"-1000000000000000000000000000000 − 1000000000000000000000000000000 = -2000000000000000000000000000000, which is 20 jumps of (-100000000000000000000000000000). So -1000000000000000000000000000000 is stone 21.",yv:"-1000000000000000000000000000000 − 1000000000000000000000000000000 = -2000000000000000000000000000000, tức là 20 bước nhảy (-100000000000000000000000000000). Vậy -1000000000000000000000000000000 là hòn đá thứ 21."},{i:`1
2
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"1000000000000000000000000000000 − 1 = 999999999999999999999999999999 is not a multiple of the step 2, so the path jumps over 1000000000000000000000000000000: NO.",yv:"1000000000000000000000000000000 − 1 = 999999999999999999999999999999 không phải bội số của bước nhảy 2, nên con đường nhảy qua 1000000000000000000000000000000: NO."}],18:[{i:`1
1
100
`,s:1,o:"5050",y:"The first term is 1 and term 100 is 100. Sum = 100 × (1 + 100) ÷ 2 = 5050.",yv:"Số hạng đầu là 1 và số hạng thứ 100 là 100. Tổng = 100 × (1 + 100) ÷ 2 = 5050."},{i:`2
3
4
`,s:1,o:"26",y:"The first term is 2 and term 4 is 11. Sum = 4 × (2 + 11) ÷ 2 = 26.",yv:"Số hạng đầu là 2 và số hạng thứ 4 là 11. Tổng = 4 × (2 + 11) ÷ 2 = 26."},{i:`7
2
1
`,n:"only one stone",o:"7",y:"The first term is 7 and term 1 is 7. Sum = 1 × (7 + 7) ÷ 2 = 7.",yv:"Số hạng đầu là 7 và số hạng thứ 1 là 7. Tổng = 1 × (7 + 7) ÷ 2 = 7.",nv:"chỉ một hòn đá"},{i:`5
0
7
`,n:"step zero",o:"35",y:"The first term is 5 and term 7 is 5. Sum = 7 × (5 + 5) ÷ 2 = 35.",yv:"Số hạng đầu là 5 và số hạng thứ 7 là 5. Tổng = 7 × (5 + 5) ÷ 2 = 35.",nv:"bước nhảy bằng 0"},{i:`10
-3
5
`,n:"going down",o:"20",y:"The first term is 10 and term 5 is -2. Sum = 5 × (10 + (-2)) ÷ 2 = 20.",yv:"Số hạng đầu là 10 và số hạng thứ 5 là -2. Tổng = 5 × (10 + (-2)) ÷ 2 = 20.",nv:"đi xuống"},{i:`1000000000
1000000000
1000000000
`,n:"gigantic",o:"500000000500000000000000000",y:"The first term is 1000000000 and term 1000000000 is 1000000000000000000. Sum = 1000000000 × (1000000000 + 1000000000000000000) ÷ 2 = 500000000500000000000000000.",yv:"Số hạng đầu là 1000000000 và số hạng thứ 1000000000 là 1000000000000000000. Tổng = 1000000000 × (1000000000 + 1000000000000000000) ÷ 2 = 500000000500000000000000000.",nv:"khổng lồ"},{i:`-1000000000
-1000000000
1000000000
`,n:"gigantic negative",o:"-500000000500000000000000000",y:"The first term is -1000000000 and term 1000000000 is -1000000000000000000. Sum = 1000000000 × (-1000000000 + (-1000000000000000000)) ÷ 2 = -500000000500000000000000000.",yv:"Số hạng đầu là -1000000000 và số hạng thứ 1000000000 là -1000000000000000000. Tổng = 1000000000 × (-1000000000 + (-1000000000000000000)) ÷ 2 = -500000000500000000000000000.",nv:"âm khổng lồ"},{i:`1
1
1000000000
`,n:"one to a billion",o:"500000000500000000",y:"The first term is 1 and term 1000000000 is 1000000000. Sum = 1000000000 × (1 + 1000000000) ÷ 2 = 500000000500000000.",yv:"Số hạng đầu là 1 và số hạng thứ 1000000000 là 1000000000. Tổng = 1000000000 × (1 + 1000000000) ÷ 2 = 500000000500000000.",nv:"từ một đến một tỉ"},{i:`0
0
1000000000
`,n:"all zeros",o:"0",y:"The first term is 0 and term 1000000000 is 0. Sum = 1000000000 × (0 + 0) ÷ 2 = 0.",yv:"Số hạng đầu là 0 và số hạng thứ 1000000000 là 0. Tổng = 1000000000 × (0 + 0) ÷ 2 = 0.",nv:"toàn số 0"},{i:`1000000000
-1
1000000000
`,n:"slowly down",o:"500000000500000000",y:"The first term is 1000000000 and term 1000000000 is 1. Sum = 1000000000 × (1000000000 + 1) ÷ 2 = 500000000500000000.",yv:"Số hạng đầu là 1000000000 và số hạng thứ 1000000000 là 1. Tổng = 1000000000 × (1000000000 + 1) ÷ 2 = 500000000500000000.",nv:"đi xuống từ từ"},{i:`-5
2
6
`,n:"crossing zero",o:"0",y:"The first term is -5 and term 6 is 5. Sum = 6 × (-5 + 5) ÷ 2 = 0.",yv:"Số hạng đầu là -5 và số hạng thứ 6 là 5. Tổng = 6 × (-5 + 5) ÷ 2 = 0.",nv:"đi qua số 0"},{i:`3
-1000000000
999999999
`,n:"big steps down",o:"-499999998499999998000000003",y:"The first term is 3 and term 999999999 is -999999997999999997. Sum = 999999999 × (3 + (-999999997999999997)) ÷ 2 = -499999998499999998000000003.",yv:"Số hạng đầu là 3 và số hạng thứ 999999999 là -999999997999999997. Tổng = 999999999 × (3 + (-999999997999999997)) ÷ 2 = -499999998499999998000000003.",nv:"những bước lớn đi xuống"},{i:` +01
001 
 +0100
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"5050",y:"The first term is 1 and term 100 is 100. Sum = 100 × (1 + 100) ÷ 2 = 5050.",yv:"Số hạng đầu là 1 và số hạng thứ 100 là 100. Tổng = 100 × (1 + 100) ÷ 2 = 5050."},{i:`1,000
1
100
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1000000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"500000000000000000000000000000500000000000000000000000000000000000000000000000000000000000",y:"The first term is 1000000000000000000000000000000 and term 1000000000000000000000000000000 is 1000000000000000000000000000000000000000000000000000000000000. Sum = 1000000000000000000000000000000 × (1000000000000000000000000000000 + 1000000000000000000000000000000000000000000000000000000000000) ÷ 2 = 500000000000000000000000000000500000000000000000000000000000000000000000000000000000000000.",yv:"Số hạng đầu là 1000000000000000000000000000000 và số hạng thứ 1000000000000000000000000000000 là 1000000000000000000000000000000000000000000000000000000000000. Tổng = 1000000000000000000000000000000 × (1000000000000000000000000000000 + 1000000000000000000000000000000000000000000000000000000000000) ÷ 2 = 500000000000000000000000000000500000000000000000000000000000000000000000000000000000000000."}],19:[{i:`1
2
4
`,s:1,o:"YES",y:"2 × 2 = 4 and 1 × 4 = 4 are equal, so the ratio stays the same: YES.",yv:"2 × 2 = 4 và 1 × 4 = 4 bằng nhau, nên công bội giữ nguyên: YES."},{i:`2
4
6
`,s:1,o:"NO",y:"4 × 4 = 16 but 2 × 6 = 12. They differ, so the ratio changes: NO.",yv:"4 × 4 = 16 nhưng 2 × 6 = 12. Hai số khác nhau, nên công bội thay đổi: NO."},{i:`4
2
1
`,n:"going down",o:"YES",y:"2 × 2 = 4 and 4 × 1 = 4 are equal, so the ratio stays the same: YES.",yv:"2 × 2 = 4 và 4 × 1 = 4 bằng nhau, nên công bội giữ nguyên: YES.",nv:"đi xuống"},{i:`4
6
9
`,n:"ratio is a fraction",o:"YES",y:"6 × 6 = 36 and 4 × 9 = 36 are equal, so the ratio stays the same: YES.",yv:"6 × 6 = 36 và 4 × 9 = 36 bằng nhau, nên công bội giữ nguyên: YES.",nv:"công bội là phân số"},{i:`2
3
5
`,n:"tricky almost",o:"NO",y:"3 × 3 = 9 but 2 × 5 = 10. They differ, so the ratio changes: NO.",yv:"3 × 3 = 9 nhưng 2 × 5 = 10. Hai số khác nhau, nên công bội thay đổi: NO.",nv:"suýt nữa, dễ nhầm"},{i:`1
-2
4
`,n:"negative ratio",o:"YES",y:"(-2) × (-2) = 4 and 1 × 4 = 4 are equal, so the ratio stays the same: YES.",yv:"(-2) × (-2) = 4 và 1 × 4 = 4 bằng nhau, nên công bội giữ nguyên: YES.",nv:"công bội âm"},{i:`-1
2
-4
`,n:"negative start",o:"YES",y:"2 × 2 = 4 and -1 × (-4) = 4 are equal, so the ratio stays the same: YES.",yv:"2 × 2 = 4 và -1 × (-4) = 4 bằng nhau, nên công bội giữ nguyên: YES.",nv:"bắt đầu bằng số âm"},{i:`1
2
-4
`,n:"sign trouble",o:"NO",y:"2 × 2 = 4 but 1 × (-4) = -4. They differ, so the ratio changes: NO.",yv:"2 × 2 = 4 nhưng 1 × (-4) = -4. Hai số khác nhau, nên công bội thay đổi: NO.",nv:"rắc rối về dấu"},{i:`3
3
3
`,n:"all equal",o:"YES",y:"3 × 3 = 9 and 3 × 3 = 9 are equal, so the ratio stays the same: YES.",yv:"3 × 3 = 9 và 3 × 3 = 9 bằng nhau, nên công bội giữ nguyên: YES.",nv:"tất cả bằng nhau"},{i:`5
5
6
`,n:"almost equal",o:"NO",y:"5 × 5 = 25 but 5 × 6 = 30. They differ, so the ratio changes: NO.",yv:"5 × 5 = 25 nhưng 5 × 6 = 30. Hai số khác nhau, nên công bội thay đổi: NO.",nv:"gần bằng nhau"},{i:`1000000000
1000000000
1000000000
`,n:"giant equal",o:"YES",y:"1000000000 × 1000000000 = 1000000000000000000 and 1000000000 × 1000000000 = 1000000000000000000 are equal, so the ratio stays the same: YES.",yv:"1000000000 × 1000000000 = 1000000000000000000 và 1000000000 × 1000000000 = 1000000000000000000 bằng nhau, nên công bội giữ nguyên: YES.",nv:"bằng nhau và khổng lồ"},{i:`1
1000
1000000
`,n:"big ratio",o:"YES",y:"1000 × 1000 = 1000000 and 1 × 1000000 = 1000000 are equal, so the ratio stays the same: YES.",yv:"1000 × 1000 = 1000000 và 1 × 1000000 = 1000000 bằng nhau, nên công bội giữ nguyên: YES.",nv:"công bội lớn"},{i:`1
1000
999999
`,n:"almost big ratio",o:"NO",y:"1000 × 1000 = 1000000 but 1 × 999999 = 999999. They differ, so the ratio changes: NO.",yv:"1000 × 1000 = 1000000 nhưng 1 × 999999 = 999999. Hai số khác nhau, nên công bội thay đổi: NO.",nv:"suýt có công bội lớn"},{i:`-2
-4
-8
`,n:"all negative",o:"YES",y:"(-4) × (-4) = 16 and -2 × (-8) = 16 are equal, so the ratio stays the same: YES.",yv:"(-4) × (-4) = 16 và -2 × (-8) = 16 bằng nhau, nên công bội giữ nguyên: YES.",nv:"toàn số âm"},{i:`9
6
4
`,n:"fraction going down",o:"YES",y:"6 × 6 = 36 and 9 × 4 = 36 are equal, so the ratio stays the same: YES.",yv:"6 × 6 = 36 và 9 × 4 = 36 bằng nhau, nên công bội giữ nguyên: YES.",nv:"phân số đi xuống"},{i:`-3
3
-3
`,n:"flip flop",o:"YES",y:"3 × 3 = 9 and -3 × (-3) = 9 are equal, so the ratio stays the same: YES.",yv:"3 × 3 = 9 và -3 × (-3) = 9 bằng nhau, nên công bội giữ nguyên: YES.",nv:"lật qua lật lại"},{i:`0
0
5
`,n:"zeros first",o:"NO",y:"There is a 0 among them. You cannot divide by 0, so they are not a geometric progression: NO.",yv:"Trong ba số có số 0. Không thể chia cho 0, nên chúng không phải cấp số nhân: NO.",nv:"bắt đầu bằng các số 0"},{i:`0
0
0
`,n:"all zeros",o:"NO",y:"There is a 0 among them. You cannot divide by 0, so they are not a geometric progression: NO.",yv:"Trong ba số có số 0. Không thể chia cho 0, nên chúng không phải cấp số nhân: NO.",nv:"toàn số 0"},{i:`-3
0
0
`,n:"zeros at the end",o:"NO",y:"There is a 0 among them. You cannot divide by 0, so they are not a geometric progression: NO.",yv:"Trong ba số có số 0. Không thể chia cho 0, nên chúng không phải cấp số nhân: NO.",nv:"các số 0 ở cuối"},{i:`0
3
9
`,n:"zero at the start",o:"NO",y:"There is a 0 among them. You cannot divide by 0, so they are not a geometric progression: NO.",yv:"Trong ba số có số 0. Không thể chia cho 0, nên chúng không phải cấp số nhân: NO.",nv:"số đầu tiên là 0"},{i:` +01
002 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"2 × 2 = 4 and 1 × 4 = 4 are equal, so the ratio stays the same: YES.",yv:"2 × 2 = 4 và 1 × 4 = 4 bằng nhau, nên công bội giữ nguyên: YES."},{i:`7x
2
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
-300000000000000000000000000000
900000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"(-300000000000000000000000000000) × (-300000000000000000000000000000) = 90000000000000000000000000000000000000000000000000000000000 and 100000000000000000000000000000 × 900000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 are equal, so the ratio stays the same: YES.",yv:"(-300000000000000000000000000000) × (-300000000000000000000000000000) = 90000000000000000000000000000000000000000000000000000000000 và 100000000000000000000000000000 × 900000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 bằng nhau, nên công bội giữ nguyên: YES."},{i:`100000000000000000000000000000
300000000000000000000000000000
900000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 but 100000000000000000000000000000 × 900000000000000000000000000001 = 90000000000000000000000000000100000000000000000000000000000. They differ, so the ratio changes: NO.",yv:"300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 nhưng 100000000000000000000000000000 × 900000000000000000000000000001 = 90000000000000000000000000000100000000000000000000000000000. Hai số khác nhau, nên công bội thay đổi: NO."}],20:[{i:`3
2
5
`,s:1,o:"48",y:"Stage 5 comes after 4 boosts: 3 × 2 ** 4 = 48.",yv:"Giai đoạn 5 đến sau 4 lần tăng tốc: 3 × 2 ** 4 = 48."},{i:`5
-1
4
`,s:1,o:"-5",y:"Stage 4 comes after 3 boosts: 5 × (-1) ** 3 = -5.",yv:"Giai đoạn 4 đến sau 3 lần tăng tốc: 5 × (-1) ** 3 = -5."},{i:`7
0
1
`,n:"ratio zero, first term",o:"7",y:"Stage 1 is the start, before any boost: 7.",yv:"Giai đoạn 1 là lúc xuất phát, trước mọi lần tăng tốc: 7.",nv:"công bội 0, số hạng đầu"},{i:`7
0
2
`,n:"ratio zero",o:"0",y:"Stage 2 comes after 1 boost: 7 × 0 ** 1 = 0.",yv:"Giai đoạn 2 đến sau 1 lần tăng tốc: 7 × 0 ** 1 = 0.",nv:"công bội 0"},{i:`9
1
30
`,n:"ratio one",o:"9",y:"Stage 30 comes after 29 boosts: 9 × 1 ** 29 = 9.",yv:"Giai đoạn 30 đến sau 29 lần tăng tốc: 9 × 1 ** 29 = 9.",nv:"công bội 1"},{i:`2
-2
5
`,n:"negative ratio",o:"32",y:"Stage 5 comes after 4 boosts: 2 × (-2) ** 4 = 32.",yv:"Giai đoạn 5 đến sau 4 lần tăng tốc: 2 × (-2) ** 4 = 32.",nv:"công bội âm"},{i:`-3
-3
4
`,n:"all negative",o:"81",y:"Stage 4 comes after 3 boosts: -3 × (-3) ** 3 = 81.",yv:"Giai đoạn 4 đến sau 3 lần tăng tốc: -3 × (-3) ** 3 = 81.",nv:"toàn số âm"},{i:`100
100
30
`,n:"gigantic",o:"1000000000000000000000000000000000000000000000000000000000000",y:"Stage 30 comes after 29 boosts: 100 × 100 ** 29 = 1000000000000000000000000000000000000000000000000000000000000.",yv:"Giai đoạn 30 đến sau 29 lần tăng tốc: 100 × 100 ** 29 = 1000000000000000000000000000000000000000000000000000000000000.",nv:"khổng lồ"},{i:`-100
-100
30
`,n:"gigantic negative",o:"1000000000000000000000000000000000000000000000000000000000000",y:"Stage 30 comes after 29 boosts: -100 × (-100) ** 29 = 1000000000000000000000000000000000000000000000000000000000000.",yv:"Giai đoạn 30 đến sau 29 lần tăng tốc: -100 × (-100) ** 29 = 1000000000000000000000000000000000000000000000000000000000000.",nv:"âm khổng lồ"},{i:`0
5
10
`,n:"starts at zero",o:"0",y:"Stage 10 comes after 9 boosts: 0 × 5 ** 9 = 0.",yv:"Giai đoạn 10 đến sau 9 lần tăng tốc: 0 × 5 ** 9 = 0.",nv:"bắt đầu từ 0"},{i:`1
10
19
`,n:"ten to the 18th",o:"1000000000000000000",y:"Stage 19 comes after 18 boosts: 1 × 10 ** 18 = 1000000000000000000.",yv:"Giai đoạn 19 đến sau 18 lần tăng tốc: 1 × 10 ** 18 = 1000000000000000000.",nv:"10 mũ 18"},{i:`-1
2
30
`,n:"negative big power",o:"-536870912",y:"Stage 30 comes after 29 boosts: -1 × 2 ** 29 = -536870912.",yv:"Giai đoạn 30 đến sau 29 lần tăng tốc: -1 × 2 ** 29 = -536870912.",nv:"lũy thừa lớn của số âm"},{i:`4
-1
1
`,n:"first term again",o:"4",y:"Stage 1 is the start, before any boost: 4.",yv:"Giai đoạn 1 là lúc xuất phát, trước mọi lần tăng tốc: 4.",nv:"lại là số hạng đầu"},{i:` +03
002 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"48",y:"Stage 5 comes after 4 boosts: 3 × 2 ** 4 = 48.",yv:"Giai đoạn 5 đến sau 4 lần tăng tốc: 3 × 2 ** 4 = 48."},{i:`ten
2
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`-1000000000000000000000000000000
10
30
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"-100000000000000000000000000000000000000000000000000000000000",y:"Stage 30 comes after 29 boosts: -1000000000000000000000000000000 × 10 ** 29 = -100000000000000000000000000000000000000000000000000000000000.",yv:"Giai đoạn 30 đến sau 29 lần tăng tốc: -1000000000000000000000000000000 × 10 ** 29 = -100000000000000000000000000000000000000000000000000000000000."}],21:[{i:`5
2
3
`,s:1,o:"35",y:"5 + 10 + 20 = 35.",yv:"5 + 10 + 20 = 35."},{i:`3
1
4
`,s:1,o:"12",y:"The ratio is 1, so all 4 terms equal 3: 3 × 4 = 12.",yv:"Công bội là 1, nên cả 4 số hạng đều bằng 3: 3 × 4 = 12."},{i:`4
0
5
`,n:"ratio zero",o:"4",y:"4 + 0 + 0 + 0 + 0 = 4.",yv:"4 + 0 + 0 + 0 + 0 = 4.",nv:"công bội 0"},{i:`6
-1
4
`,n:"ratio -1, even count",o:"0",y:"6 + (-6) + 6 + (-6) = 0.",yv:"6 + (-6) + 6 + (-6) = 0.",nv:"công bội −1, số số hạng chẵn"},{i:`6
-1
5
`,n:"ratio -1, odd count",o:"6",y:"6 + (-6) + 6 + (-6) + 6 = 6.",yv:"6 + (-6) + 6 + (-6) + 6 = 6.",nv:"công bội −1, số số hạng lẻ"},{i:`9
5
1
`,n:"one term",o:"9",y:"9 = 9.",yv:"9 = 9.",nv:"một số hạng"},{i:`0
7
10
`,n:"starts at zero",o:"0",y:"0 + 0 + 0 + … + 0 = 0.",yv:"0 + 0 + 0 + … + 0 = 0.",nv:"bắt đầu từ 0"},{i:`3
-2
4
`,n:"negative ratio",o:"-15",y:"3 + (-6) + 12 + (-24) = -15.",yv:"3 + (-6) + 12 + (-24) = -15.",nv:"công bội âm"},{i:`100
20
30
`,n:"gigantic",o:"5651272757894736842105263157894736842100",y:"100 + 2000 + 40000 + … + 5368709120000000000000000000000000000000 = 5651272757894736842105263157894736842100.",yv:"100 + 2000 + 40000 + … + 5368709120000000000000000000000000000000 = 5651272757894736842105263157894736842100.",nv:"khổng lồ"},{i:`-100
-20
29
`,n:"gigantic, negative ratio",o:"-255652815238095238095238095238095238100",y:"-100 + 2000 + (-40000) + … + (-268435456000000000000000000000000000000) = -255652815238095238095238095238095238100.",yv:"-100 + 2000 + (-40000) + … + (-268435456000000000000000000000000000000) = -255652815238095238095238095238095238100.",nv:"khổng lồ, công bội âm"},{i:`-7
1
30
`,n:"ratio one, negative",o:"-210",y:"The ratio is 1, so all 30 terms equal -7: -7 × 30 = -210.",yv:"Công bội là 1, nên cả 30 số hạng đều bằng -7: -7 × 30 = -210.",nv:"công bội 1, số âm"},{i:`1
2
30
`,n:"powers of two",o:"1073741823",y:"1 + 2 + 4 + … + 536870912 = 1073741823.",yv:"1 + 2 + 4 + … + 536870912 = 1073741823.",nv:"lũy thừa của 2"},{i:`2
10
18
`,n:"all twos",o:"222222222222222222",y:"2 + 20 + 200 + … + 200000000000000000 = 222222222222222222.",yv:"2 + 20 + 200 + … + 200000000000000000 = 222222222222222222.",nv:"toàn số 2"},{i:` +05
002 
 +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"35",y:"5 + 10 + 20 = 35.",yv:"5 + 10 + 20 = 35."},{i:`1,000
2
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
10
30
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"11111111111111111111111111111100000000000000000000000000000",y:"100000000000000000000000000000 + 1000000000000000000000000000000 + 10000000000000000000000000000000 + … + 10000000000000000000000000000000000000000000000000000000000 = 11111111111111111111111111111100000000000000000000000000000.",yv:"100000000000000000000000000000 + 1000000000000000000000000000000 + 10000000000000000000000000000000 + … + 10000000000000000000000000000000000000000000000000000000000 = 11111111111111111111111111111100000000000000000000000000000."}],22:[{i:`1
2
3
`,s:1,o:"AP",y:"Jumps: 1 and 1 (equal). GP check: 2 × 2 = 4, 1 × 3 = 3 (different). So the answer is AP.",yv:"Các bước nhảy: 1 và 1 (bằng nhau). Kiểm tra cấp số nhân: 2 × 2 = 4, 1 × 3 = 3 (khác nhau). Vậy đáp án là AP."},{i:`1
2
4
`,s:1,o:"GP",y:"Jumps: 1 and 2 (different). GP check: 2 × 2 = 4, 1 × 4 = 4 (equal). So the answer is GP.",yv:"Các bước nhảy: 1 và 2 (khác nhau). Kiểm tra cấp số nhân: 2 × 2 = 4, 1 × 4 = 4 (bằng nhau). Vậy đáp án là GP."},{i:`2
2
2
`,n:"constant",o:"BOTH",y:"Jumps: 0 and 0 (equal). GP check: 2 × 2 = 4, 2 × 2 = 4 (equal). So the answer is BOTH.",yv:"Các bước nhảy: 0 và 0 (bằng nhau). Kiểm tra cấp số nhân: 2 × 2 = 4, 2 × 2 = 4 (bằng nhau). Vậy đáp án là BOTH.",nv:"dãy hằng"},{i:`-3
-3
-3
`,n:"negative constant",o:"BOTH",y:"Jumps: 0 and 0 (equal). GP check: (-3) × (-3) = 9, -3 × (-3) = 9 (equal). So the answer is BOTH.",yv:"Các bước nhảy: 0 và 0 (bằng nhau). Kiểm tra cấp số nhân: (-3) × (-3) = 9, -3 × (-3) = 9 (bằng nhau). Vậy đáp án là BOTH.",nv:"dãy hằng âm"},{i:`1
2
5
`,n:"neither",o:"NONE",y:"Jumps: 1 and 3 (different). GP check: 2 × 2 = 4, 1 × 5 = 5 (different). So the answer is NONE.",yv:"Các bước nhảy: 1 và 3 (khác nhau). Kiểm tra cấp số nhân: 2 × 2 = 4, 1 × 5 = 5 (khác nhau). Vậy đáp án là NONE.",nv:"không phải cả hai"},{i:`4
6
9
`,n:"fraction ratio",o:"GP",y:"Jumps: 2 and 3 (different). GP check: 6 × 6 = 36, 4 × 9 = 36 (equal). So the answer is GP.",yv:"Các bước nhảy: 2 và 3 (khác nhau). Kiểm tra cấp số nhân: 6 × 6 = 36, 4 × 9 = 36 (bằng nhau). Vậy đáp án là GP.",nv:"công bội là phân số"},{i:`9
6
3
`,n:"AP going down",o:"AP",y:"Jumps: -3 and -3 (equal). GP check: 6 × 6 = 36, 9 × 3 = 27 (different). So the answer is AP.",yv:"Các bước nhảy: -3 và -3 (bằng nhau). Kiểm tra cấp số nhân: 6 × 6 = 36, 9 × 3 = 27 (khác nhau). Vậy đáp án là AP.",nv:"cấp số cộng đi xuống"},{i:`2
-2
2
`,n:"flip flop",o:"GP",y:"Jumps: -4 and 4 (different). GP check: (-2) × (-2) = 4, 2 × 2 = 4 (equal). So the answer is GP.",yv:"Các bước nhảy: -4 và 4 (khác nhau). Kiểm tra cấp số nhân: (-2) × (-2) = 4, 2 × 2 = 4 (bằng nhau). Vậy đáp án là GP.",nv:"lật qua lật lại"},{i:`-1
1
3
`,n:"AP through zero",o:"AP",y:"Jumps: 2 and 2 (equal). GP check: 1 × 1 = 1, -1 × 3 = -3 (different). So the answer is AP.",yv:"Các bước nhảy: 2 và 2 (bằng nhau). Kiểm tra cấp số nhân: 1 × 1 = 1, -1 × 3 = -3 (khác nhau). Vậy đáp án là AP.",nv:"cấp số cộng đi qua 0"},{i:`1
3
9
`,n:"GP times 3",o:"GP",y:"Jumps: 2 and 6 (different). GP check: 3 × 3 = 9, 1 × 9 = 9 (equal). So the answer is GP.",yv:"Các bước nhảy: 2 và 6 (khác nhau). Kiểm tra cấp số nhân: 3 × 3 = 9, 1 × 9 = 9 (bằng nhau). Vậy đáp án là GP.",nv:"cấp số nhân nhân 3"},{i:`5
5
6
`,n:"almost constant",o:"NONE",y:"Jumps: 0 and 1 (different). GP check: 5 × 5 = 25, 5 × 6 = 30 (different). So the answer is NONE.",yv:"Các bước nhảy: 0 và 1 (khác nhau). Kiểm tra cấp số nhân: 5 × 5 = 25, 5 × 6 = 30 (khác nhau). Vậy đáp án là NONE.",nv:"gần là dãy hằng"},{i:`1000000
1000000
1000000
`,n:"giant constant",o:"BOTH",y:"Jumps: 0 and 0 (equal). GP check: 1000000 × 1000000 = 1000000000000, 1000000 × 1000000 = 1000000000000 (equal). So the answer is BOTH.",yv:"Các bước nhảy: 0 và 0 (bằng nhau). Kiểm tra cấp số nhân: 1000000 × 1000000 = 1000000000000, 1000000 × 1000000 = 1000000000000 (bằng nhau). Vậy đáp án là BOTH.",nv:"dãy hằng khổng lồ"},{i:`4
2
1
`,n:"GP halving",o:"GP",y:"Jumps: -2 and -1 (different). GP check: 2 × 2 = 4, 4 × 1 = 4 (equal). So the answer is GP.",yv:"Các bước nhảy: -2 và -1 (khác nhau). Kiểm tra cấp số nhân: 2 × 2 = 4, 4 × 1 = 4 (bằng nhau). Vậy đáp án là GP.",nv:"cấp số nhân chia đôi"},{i:`1
-1
-3
`,n:"AP going down",o:"AP",y:"Jumps: -2 and -2 (equal). GP check: (-1) × (-1) = 1, 1 × (-3) = -3 (different). So the answer is AP.",yv:"Các bước nhảy: -2 và -2 (bằng nhau). Kiểm tra cấp số nhân: (-1) × (-1) = 1, 1 × (-3) = -3 (khác nhau). Vậy đáp án là AP.",nv:"cấp số cộng đi xuống"},{i:`2
3
5
`,n:"tricky neither",o:"NONE",y:"Jumps: 1 and 2 (different). GP check: 3 × 3 = 9, 2 × 5 = 10 (different). So the answer is NONE.",yv:"Các bước nhảy: 1 và 2 (khác nhau). Kiểm tra cấp số nhân: 3 × 3 = 9, 2 × 5 = 10 (khác nhau). Vậy đáp án là NONE.",nv:"không phải cả hai, dễ nhầm"},{i:`0
0
0
`,n:"all zeros",o:"AP",y:"Jumps: 0 and 0 (equal). There is a 0 among them, so they are not a GP. So the answer is AP.",yv:"Các bước nhảy: 0 và 0 (bằng nhau). Trong ba số có số 0, nên chúng không phải cấp số nhân. Vậy đáp án là AP.",nv:"toàn số 0"},{i:`-2
0
2
`,n:"zero in the middle",o:"AP",y:"Jumps: 2 and 2 (equal). There is a 0 among them, so they are not a GP. So the answer is AP.",yv:"Các bước nhảy: 2 và 2 (bằng nhau). Trong ba số có số 0, nên chúng không phải cấp số nhân. Vậy đáp án là AP.",nv:"số 0 ở giữa"},{i:`0
0
-5
`,n:"zeros first",o:"NONE",y:"Jumps: 0 and -5 (different). There is a 0 among them, so they are not a GP. So the answer is NONE.",yv:"Các bước nhảy: 0 và -5 (khác nhau). Trong ba số có số 0, nên chúng không phải cấp số nhân. Vậy đáp án là NONE.",nv:"bắt đầu bằng các số 0"},{i:`4
0
0
`,n:"zeros at the end",o:"NONE",y:"Jumps: -4 and 0 (different). There is a 0 among them, so they are not a GP. So the answer is NONE.",yv:"Các bước nhảy: -4 và 0 (khác nhau). Trong ba số có số 0, nên chúng không phải cấp số nhân. Vậy đáp án là NONE.",nv:"các số 0 ở cuối"},{i:` +01
002 
 +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"AP",y:"Jumps: 1 and 1 (equal). GP check: 2 × 2 = 4, 1 × 3 = 3 (different). So the answer is AP.",yv:"Các bước nhảy: 1 và 1 (bằng nhau). Kiểm tra cấp số nhân: 2 × 2 = 4, 1 × 3 = 3 (khác nhau). Vậy đáp án là AP."},{i:`abc
2
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
300000000000000000000000000000
500000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"AP",y:"Jumps: 200000000000000000000000000000 and 200000000000000000000000000000 (equal). GP check: 300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000, 100000000000000000000000000000 × 500000000000000000000000000000 = 50000000000000000000000000000000000000000000000000000000000 (different). So the answer is AP.",yv:"Các bước nhảy: 200000000000000000000000000000 và 200000000000000000000000000000 (bằng nhau). Kiểm tra cấp số nhân: 300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000, 100000000000000000000000000000 × 500000000000000000000000000000 = 50000000000000000000000000000000000000000000000000000000000 (khác nhau). Vậy đáp án là AP."},{i:`100000000000000000000000000000
300000000000000000000000000000
900000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"GP",y:"Jumps: 200000000000000000000000000000 and 600000000000000000000000000000 (different). GP check: 300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000, 100000000000000000000000000000 × 900000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 (equal). So the answer is GP.",yv:"Các bước nhảy: 200000000000000000000000000000 và 600000000000000000000000000000 (khác nhau). Kiểm tra cấp số nhân: 300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000, 100000000000000000000000000000 × 900000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 (bằng nhau). Vậy đáp án là GP."}],23:[{i:`2
8
`,s:1,o:"4",y:"b × b must equal 2 × 8 = 16, and 4 × 4 = 16. So b = 4.",yv:"b × b phải bằng 2 × 8 = 16, và 4 × 4 = 16. Vậy b = 4."},{i:`2
3
`,s:1,o:"NO",y:"b × b would have to be 2 × 3 = 6, but 2 × 2 = 4 is too small and 3 × 3 = 9 is too big: NO.",yv:"b × b sẽ phải bằng 2 × 3 = 6, nhưng 2 × 2 = 4 thì quá nhỏ còn 3 × 3 = 9 thì quá lớn: NO."},{i:`1
1
`,n:"ones",o:"1",y:"b × b must equal 1 × 1 = 1, and 1 × 1 = 1. So b = 1.",yv:"b × b phải bằng 1 × 1 = 1, và 1 × 1 = 1. Vậy b = 1.",nv:"toàn số 1"},{i:`1
4
`,n:"perfect square",o:"2",y:"b × b must equal 1 × 4 = 4, and 2 × 2 = 4. So b = 2.",yv:"b × b phải bằng 1 × 4 = 4, và 2 × 2 = 4. Vậy b = 2.",nv:"số chính phương"},{i:`4
1
`,n:"reversed",o:"2",y:"b × b must equal 4 × 1 = 4, and 2 × 2 = 4. So b = 2.",yv:"b × b phải bằng 4 × 1 = 4, và 2 × 2 = 4. Vậy b = 2.",nv:"đảo ngược"},{i:`3
12
`,n:"product is a square",o:"6",y:"b × b must equal 3 × 12 = 36, and 6 × 6 = 36. So b = 6.",yv:"b × b phải bằng 3 × 12 = 36, và 6 × 6 = 36. Vậy b = 6.",nv:"tích là số chính phương"},{i:`1000000
1000000
`,n:"giant equal",o:"1000000",y:"b × b must equal 1000000 × 1000000 = 1000000000000, and 1000000 × 1000000 = 1000000000000. So b = 1000000.",yv:"b × b phải bằng 1000000 × 1000000 = 1000000000000, và 1000000 × 1000000 = 1000000000000. Vậy b = 1000000.",nv:"bằng nhau và khổng lồ"},{i:`999999
1000000
`,n:"giant almost",o:"NO",y:"b × b would have to be 999999 × 1000000 = 999999000000, but 999999 × 999999 = 999998000001 is too small and 1000000 × 1000000 = 1000000000000 is too big: NO.",yv:"b × b sẽ phải bằng 999999 × 1000000 = 999999000000, nhưng 999999 × 999999 = 999998000001 thì quá nhỏ còn 1000000 × 1000000 = 1000000000000 thì quá lớn: NO.",nv:"suýt nữa, khổng lồ"},{i:`7
7
`,n:"equal",o:"7",y:"b × b must equal 7 × 7 = 49, and 7 × 7 = 49. So b = 7.",yv:"b × b phải bằng 7 × 7 = 49, và 7 × 7 = 49. Vậy b = 7.",nv:"bằng nhau"},{i:`1
2
`,n:"small no",o:"NO",y:"b × b would have to be 1 × 2 = 2, but 1 × 1 = 1 is too small and 2 × 2 = 4 is too big: NO.",yv:"b × b sẽ phải bằng 1 × 2 = 2, nhưng 1 × 1 = 1 thì quá nhỏ còn 2 × 2 = 4 thì quá lớn: NO.",nv:"số nhỏ, không có"},{i:`12
27
`,n:"mean 18",o:"18",y:"b × b must equal 12 × 27 = 324, and 18 × 18 = 324. So b = 18.",yv:"b × b phải bằng 12 × 27 = 324, và 18 × 18 = 324. Vậy b = 18.",nv:"trung bình nhân 18"},{i:`5
20
`,n:"mean 10",o:"10",y:"b × b must equal 5 × 20 = 100, and 10 × 10 = 100. So b = 10.",yv:"b × b phải bằng 5 × 20 = 100, và 10 × 10 = 100. Vậy b = 10.",nv:"trung bình nhân 10"},{i:`999983
999983
`,n:"big twins",o:"999983",y:"b × b must equal 999983 × 999983 = 999966000289, and 999983 × 999983 = 999966000289. So b = 999983.",yv:"b × b phải bằng 999983 × 999983 = 999966000289, và 999983 × 999983 = 999966000289. Vậy b = 999983.",nv:"cặp song sinh lớn"},{i:`1
999999
`,n:"almost a square",o:"NO",y:"b × b would have to be 1 × 999999 = 999999, but 999 × 999 = 998001 is too small and 1000 × 1000 = 1000000 is too big: NO.",yv:"b × b sẽ phải bằng 1 × 999999 = 999999, nhưng 999 × 999 = 998001 thì quá nhỏ còn 1000 × 1000 = 1000000 thì quá lớn: NO.",nv:"suýt là số chính phương"},{i:`2
18
`,n:"mean 6",o:"6",y:"b × b must equal 2 × 18 = 36, and 6 × 6 = 36. So b = 6.",yv:"b × b phải bằng 2 × 18 = 36, và 6 × 6 = 36. Vậy b = 6.",nv:"trung bình nhân 6"},{i:`-2
-8
`,n:"two negative ends",o:"4",y:"b × b must equal -2 × (-8) = 16, and 4 × 4 = 16. So b = 4.",yv:"b × b phải bằng -2 × (-8) = 16, và 4 × 4 = 16. Vậy b = 4.",nv:"hai đầu đều âm"},{i:`-2
8
`,n:"different signs",o:"NO",y:"b × b must equal -2 × 8 = -16, but a number times itself is never negative: NO.",yv:"b × b phải bằng -2 × 8 = -16, nhưng một số nhân với chính nó không bao giờ âm: NO.",nv:"khác dấu"},{i:`9
-4
`,n:"different signs again",o:"NO",y:"b × b must equal 9 × (-4) = -36, but a number times itself is never negative: NO.",yv:"b × b phải bằng 9 × (-4) = -36, nhưng một số nhân với chính nó không bao giờ âm: NO.",nv:"lại khác dấu"},{i:`0
5
`,n:"one end is 0",o:"NO",y:"b × b must equal 0 × 5 = 0, so b would be 0, and 0 is not positive: NO.",yv:"b × b phải bằng 0 × 5 = 0, nên b sẽ bằng 0, mà 0 không phải số dương: NO.",nv:"một đầu bằng 0"},{i:`0
0
`,n:"both ends are 0",o:"NO",y:"b × b must equal 0 × 0 = 0, so b would be 0, and 0 is not positive: NO.",yv:"b × b phải bằng 0 × 0 = 0, nên b sẽ bằng 0, mà 0 không phải số dương: NO.",nv:"hai đầu đều bằng 0"},{i:`-3
-5
`,n:"negative, no square",o:"NO",y:"b × b would have to be -3 × (-5) = 15, but 3 × 3 = 9 is too small and 4 × 4 = 16 is too big: NO.",yv:"b × b sẽ phải bằng -3 × (-5) = 15, nhưng 3 × 3 = 9 thì quá nhỏ còn 4 × 4 = 16 thì quá lớn: NO.",nv:"số âm, không có căn"},{i:` +02
008 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"b × b must equal 2 × 8 = 16, and 4 × 4 = 16. So b = 4.",yv:"b × b phải bằng 2 × 8 = 16, và 4 × 4 = 16. Vậy b = 4."},{i:`-
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],24:[{i:`5
3
1
2
4
`,s:1,o:"A",y:"Day 4: Plan A has 5 + 3 × 3 = 14 coins and Plan B has 1 × 2 ** 3 = 8 coins. Plan A has more: A.",yv:"Ngày 4: kế hoạch A có 5 + 3 × 3 = 14 đồng xu và kế hoạch B có 1 × 2 ** 3 = 8 đồng xu. Kế hoạch A có nhiều hơn: A."},{i:`1
1
1
2
3
`,s:1,o:"B",y:"Day 3: Plan A has 1 + 2 × 1 = 3 coins and Plan B has 1 × 2 ** 2 = 4 coins. Plan B has more: B.",yv:"Ngày 3: kế hoạch A có 1 + 2 × 1 = 3 đồng xu và kế hoạch B có 1 × 2 ** 2 = 4 đồng xu. Kế hoạch B có nhiều hơn: B."},{i:`5
3
1
2
1
`,n:"first day",o:"A",y:"Day 1: Plan A has 5 + 0 × 3 = 5 coins and Plan B has 1 × 2 ** 0 = 1 coins. Plan A has more: A.",yv:"Ngày 1: kế hoạch A có 5 + 0 × 3 = 5 đồng xu và kế hoạch B có 1 × 2 ** 0 = 1 đồng xu. Kế hoạch A có nhiều hơn: A.",nv:"ngày đầu tiên"},{i:`1
1
1
2
2
`,n:"tie",o:"TIE",y:"Day 2: Plan A has 1 + 1 × 1 = 2 coins and Plan B has 1 × 2 ** 1 = 2 coins. They are equal: TIE.",yv:"Ngày 2: kế hoạch A có 1 + 1 × 1 = 2 đồng xu và kế hoạch B có 1 × 2 ** 1 = 2 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"hòa"},{i:`10
0
10
1
50
`,n:"nothing changes",o:"TIE",y:"Day 50: Plan A has 10 + 49 × 0 = 10 coins and Plan B has 10 × 1 ** 49 = 10 coins. They are equal: TIE.",yv:"Ngày 50: kế hoạch A có 10 + 49 × 0 = 10 đồng xu và kế hoạch B có 10 × 1 ** 49 = 10 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"không có gì thay đổi"},{i:`7
3
2
2
4
`,n:"tie later",o:"TIE",y:"Day 4: Plan A has 7 + 3 × 3 = 16 coins and Plan B has 2 × 2 ** 3 = 16 coins. They are equal: TIE.",yv:"Ngày 4: kế hoạch A có 7 + 3 × 3 = 16 đồng xu và kế hoạch B có 2 × 2 ** 3 = 16 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"hòa về sau"},{i:`1000000000
1000000000
1
10
10
`,n:"A leads on day 10",o:"A",y:"Day 10: Plan A has 1000000000 + 9 × 1000000000 = 10000000000 coins and Plan B has 1 × 10 ** 9 = 1000000000 coins. Plan A has more: A.",yv:"Ngày 10: kế hoạch A có 1000000000 + 9 × 1000000000 = 10000000000 đồng xu và kế hoạch B có 1 × 10 ** 9 = 1000000000 đồng xu. Kế hoạch A có nhiều hơn: A.",nv:"A dẫn trước vào ngày 10"},{i:`1000000000
1000000000
1
10
11
`,n:"A still leads",o:"A",y:"Day 11: Plan A has 1000000000 + 10 × 1000000000 = 11000000000 coins and Plan B has 1 × 10 ** 10 = 10000000000 coins. Plan A has more: A.",yv:"Ngày 11: kế hoạch A có 1000000000 + 10 × 1000000000 = 11000000000 đồng xu và kế hoạch B có 1 × 10 ** 10 = 10000000000 đồng xu. Kế hoạch A có nhiều hơn: A.",nv:"A vẫn dẫn trước"},{i:`1000000000
1000000000
1
10
12
`,n:"B overtakes",o:"B",y:"Day 12: Plan A has 1000000000 + 11 × 1000000000 = 12000000000 coins and Plan B has 1 × 10 ** 11 = 100000000000 coins. Plan B has more: B.",yv:"Ngày 12: kế hoạch A có 1000000000 + 11 × 1000000000 = 12000000000 đồng xu và kế hoạch B có 1 × 10 ** 11 = 100000000000 đồng xu. Kế hoạch B có nhiều hơn: B.",nv:"B vượt lên"},{i:`1
0
1
10
60
`,n:"gigantic B",o:"B",y:"Day 60: Plan A has 1 + 59 × 0 = 1 coins and Plan B has 1 × 10 ** 59 = 100000000000000000000000000000000000000000000000000000000000 coins. Plan B has more: B.",yv:"Ngày 60: kế hoạch A có 1 + 59 × 0 = 1 đồng xu và kế hoạch B có 1 × 10 ** 59 = 100000000000000000000000000000000000000000000000000000000000 đồng xu. Kế hoạch B có nhiều hơn: B.",nv:"B khổng lồ"},{i:`1000000000
1000000000
1000000000
1
60
`,n:"B is stuck",o:"A",y:"Day 60: Plan A has 1000000000 + 59 × 1000000000 = 60000000000 coins and Plan B has 1000000000 × 1 ** 59 = 1000000000 coins. Plan A has more: A.",yv:"Ngày 60: kế hoạch A có 1000000000 + 59 × 1000000000 = 60000000000 đồng xu và kế hoạch B có 1000000000 × 1 ** 59 = 1000000000 đồng xu. Kế hoạch A có nhiều hơn: A.",nv:"B bị đứng yên"},{i:`3
2
1
3
3
`,n:"B wins",o:"B",y:"Day 3: Plan A has 3 + 2 × 2 = 7 coins and Plan B has 1 × 3 ** 2 = 9 coins. Plan B has more: B.",yv:"Ngày 3: kế hoạch A có 3 + 2 × 2 = 7 đồng xu và kế hoạch B có 1 × 3 ** 2 = 9 đồng xu. Kế hoạch B có nhiều hơn: B.",nv:"B thắng"},{i:`100
50
100
1
1
`,n:"equal start",o:"TIE",y:"Day 1: Plan A has 100 + 0 × 50 = 100 coins and Plan B has 100 × 1 ** 0 = 100 coins. They are equal: TIE.",yv:"Ngày 1: kế hoạch A có 100 + 0 × 50 = 100 đồng xu và kế hoạch B có 100 × 1 ** 0 = 100 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"xuất phát bằng nhau"},{i:`2
1
1
2
3
`,n:"tie on day 3",o:"TIE",y:"Day 3: Plan A has 2 + 2 × 1 = 4 coins and Plan B has 1 × 2 ** 2 = 4 coins. They are equal: TIE.",yv:"Ngày 3: kế hoạch A có 2 + 2 × 1 = 4 đồng xu và kế hoạch B có 1 × 2 ** 2 = 4 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"hòa vào ngày 3"},{i:`10
-2
1
2
4
`,n:"Plan A loses coins",o:"B",y:"Day 4: Plan A has 10 + 3 × (-2) = 4 coins and Plan B has 1 × 2 ** 3 = 8 coins. Plan B has more: B.",yv:"Ngày 4: kế hoạch A có 10 + 3 × (-2) = 4 đồng xu và kế hoạch B có 1 × 2 ** 3 = 8 đồng xu. Kế hoạch B có nhiều hơn: B.",nv:"kế hoạch A mất dần đồng xu"},{i:`-5
2
-1
3
3
`,n:"both start with a debt",o:"A",y:"Day 3: Plan A has -5 + 2 × 2 = -1 coins and Plan B has -1 × 3 ** 2 = -9 coins. Plan A has more: A.",yv:"Ngày 3: kế hoạch A có -5 + 2 × 2 = -1 đồng xu và kế hoạch B có -1 × 3 ** 2 = -9 đồng xu. Kế hoạch A có nhiều hơn: A.",nv:"cả hai đều bắt đầu bằng nợ"},{i:`0
0
0
5
10
`,n:"no coins at all",o:"TIE",y:"Day 10: Plan A has 0 + 9 × 0 = 0 coins and Plan B has 0 × 5 ** 9 = 0 coins. They are equal: TIE.",yv:"Ngày 10: kế hoạch A có 0 + 9 × 0 = 0 đồng xu và kế hoạch B có 0 × 5 ** 9 = 0 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"không có đồng xu nào"},{i:`-4
1
6
0
5
`,n:"a tie at 0",o:"TIE",y:"Day 5: Plan A has -4 + 4 × 1 = 0 coins and Plan B has 6 × 0 ** 4 = 0 coins. They are equal: TIE.",yv:"Ngày 5: kế hoạch A có -4 + 4 × 1 = 0 đồng xu và kế hoạch B có 6 × 0 ** 4 = 0 đồng xu. Hai kế hoạch bằng nhau: TIE.",nv:"hòa ở mức 0"},{i:`7
1
9
0
1
`,n:"times 0, but not yet on day 1",o:"B",y:"Day 1: Plan A has 7 + 0 × 1 = 7 coins and Plan B has 9 × 0 ** 0 = 9 coins. Plan B has more: B.",yv:"Ngày 1: kế hoạch A có 7 + 0 × 1 = 7 đồng xu và kế hoạch B có 9 × 0 ** 0 = 9 đồng xu. Kế hoạch B có nhiều hơn: B.",nv:"nhân với 0, nhưng ngày 1 thì chưa"},{i:` +05
003 
 +01
002 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"A",y:"Day 4: Plan A has 5 + 3 × 3 = 14 coins and Plan B has 1 × 2 ** 3 = 8 coins. Plan A has more: A.",yv:"Ngày 4: kế hoạch A có 5 + 3 × 3 = 14 đồng xu và kế hoạch B có 1 × 2 ** 3 = 8 đồng xu. Kế hoạch A có nhiều hơn: A."},{i:`one
3
1
2
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
3
1
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
3
1
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1000000000000000000000000000000
1000000000000000000000000000000
2
5
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"B",y:"Day 5: Plan A has 1000000000000000000000000000000 + 4 × 1000000000000000000000000000000 = 5000000000000000000000000000000 coins and Plan B has 1000000000000000000000000000000 × 2 ** 4 = 16000000000000000000000000000000 coins. Plan B has more: B.",yv:"Ngày 5: kế hoạch A có 1000000000000000000000000000000 + 4 × 1000000000000000000000000000000 = 5000000000000000000000000000000 đồng xu và kế hoạch B có 1000000000000000000000000000000 × 2 ** 4 = 16000000000000000000000000000000 đồng xu. Kế hoạch B có nhiều hơn: B."}],25:[{i:`18
`,s:1,o:"YES",y:"Digit sum: 1 + 8 = 9, and 18 = 9 × 2: YES.",yv:"Tổng các chữ số: 1 + 8 = 9, và 18 = 9 × 2: YES."},{i:`19
`,s:1,o:"NO",y:"Digit sum: 1 + 9 = 10, but 19 % 10 = 9, not 0: NO.",yv:"Tổng các chữ số: 1 + 9 = 10, nhưng 19 % 10 = 9, khác 0: NO."},{i:`1
`,n:"single digit",o:"YES",y:"The digit sum of 1 is 1 itself, and every number is divisible by itself: YES.",yv:"Tổng các chữ số của 1 chính là 1, và số nào cũng chia hết cho chính nó: YES.",nv:"một chữ số"},{i:`9
`,n:"nine",o:"YES",y:"The digit sum of 9 is 9 itself, and every number is divisible by itself: YES.",yv:"Tổng các chữ số của 9 chính là 9, và số nào cũng chia hết cho chính nó: YES.",nv:"chín"},{i:`10
`,n:"ten",o:"YES",y:"Digit sum: 1 + 0 = 1, and 10 = 1 × 10: YES.",yv:"Tổng các chữ số: 1 + 0 = 1, và 10 = 1 × 10: YES.",nv:"mười"},{i:`11
`,n:"eleven",o:"NO",y:"Digit sum: 1 + 1 = 2, but 11 % 2 = 1, not 0: NO.",yv:"Tổng các chữ số: 1 + 1 = 2, nhưng 11 % 2 = 1, khác 0: NO.",nv:"mười một"},{i:`100
`,n:"one hundred",o:"YES",y:"Digit sum: 1 + 0 + 0 = 1, and 100 = 1 × 100: YES.",yv:"Tổng các chữ số: 1 + 0 + 0 = 1, và 100 = 1 × 100: YES.",nv:"một trăm"},{i:`999
`,n:"biggest",o:"YES",y:"Digit sum: 9 + 9 + 9 = 27, and 999 = 27 × 37: YES.",yv:"Tổng các chữ số: 9 + 9 + 9 = 27, và 999 = 27 × 37: YES.",nv:"lớn nhất"},{i:`998
`,n:"almost biggest",o:"NO",y:"Digit sum: 9 + 9 + 8 = 26, but 998 % 26 = 10, not 0: NO.",yv:"Tổng các chữ số: 9 + 9 + 8 = 26, nhưng 998 % 26 = 10, khác 0: NO.",nv:"gần lớn nhất"},{i:`111
`,n:"all ones",o:"YES",y:"Digit sum: 1 + 1 + 1 = 3, and 111 = 3 × 37: YES.",yv:"Tổng các chữ số: 1 + 1 + 1 = 3, và 111 = 3 × 37: YES.",nv:"toàn số 1"},{i:`201
`,n:"two-oh-one",o:"YES",y:"Digit sum: 2 + 0 + 1 = 3, and 201 = 3 × 67: YES.",yv:"Tổng các chữ số: 2 + 0 + 1 = 3, và 201 = 3 × 67: YES.",nv:"hai trăm lẻ một"},{i:`202
`,n:"two-oh-two",o:"NO",y:"Digit sum: 2 + 0 + 2 = 4, but 202 % 4 = 2, not 0: NO.",yv:"Tổng các chữ số: 2 + 0 + 2 = 4, nhưng 202 % 4 = 2, khác 0: NO.",nv:"hai trăm lẻ hai"},{i:`12
`,n:"twelve",o:"YES",y:"Digit sum: 1 + 2 = 3, and 12 = 3 × 4: YES.",yv:"Tổng các chữ số: 1 + 2 = 3, và 12 = 3 × 4: YES.",nv:"mười hai"},{i:`13
`,n:"thirteen",o:"NO",y:"Digit sum: 1 + 3 = 4, but 13 % 4 = 1, not 0: NO.",yv:"Tổng các chữ số: 1 + 3 = 4, nhưng 13 % 4 = 1, khác 0: NO.",nv:"mười ba"},{i:`550
`,n:"digit sum 10",o:"YES",y:"Digit sum: 5 + 5 + 0 = 10, and 550 = 10 × 55: YES.",yv:"Tổng các chữ số: 5 + 5 + 0 = 10, và 550 = 10 × 55: YES.",nv:"tổng chữ số bằng 10"},{i:`777
`,n:"sevens",o:"YES",y:"Digit sum: 7 + 7 + 7 = 21, and 777 = 21 × 37: YES.",yv:"Tổng các chữ số: 7 + 7 + 7 = 21, và 777 = 21 × 37: YES.",nv:"toàn số 7"},{i:`0
`,n:"nothing divides by 0",o:"NO",y:"The digit sum of 0 is 0, and nothing can be divided by 0: NO.",yv:"Tổng các chữ số của 0 bằng 0, mà không có số nào chia được cho 0: NO.",nv:"không chia được cho 0"},{i:`-18
`,n:"a negative number",o:"YES",y:"Digit sum: 1 + 8 = 9, and -18 = 9 × (-2): YES.",yv:"Tổng các chữ số: 1 + 8 = 9, và -18 = 9 × (-2): YES.",nv:"một số âm"},{i:`-19
`,n:"negative, not divisible",o:"NO",y:"Digit sum: 1 + 9 = 10, but -19 % 10 = 1, not 0: NO.",yv:"Tổng các chữ số: 1 + 9 = 10, nhưng -19 % 10 = 1, khác 0: NO.",nv:"số âm, không chia hết"},{i:`-7
`,n:"one digit and a minus",o:"YES",y:"Without the minus sign, the digit sum is 7, and -7 = 7 × (-1): YES.",yv:"Bỏ qua dấu trừ, tổng các chữ số là 7, và -7 = 7 × (-1): YES.",nv:"một chữ số và dấu trừ"},{i:`-999
`,n:"the smallest",o:"YES",y:"Digit sum: 9 + 9 + 9 = 27, and -999 = 27 × (-37): YES.",yv:"Tổng các chữ số: 9 + 9 + 9 = 27, và -999 = 27 × (-37): YES.",nv:"nhỏ nhất"},{i:` +018
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"Digit sum: 1 + 8 = 9, and 18 = 9 × 2: YES.",yv:"Tổng các chữ số: 1 + 8 = 9, và 18 = 9 × 2: YES."},{i:`12a
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],26:[{i:`1
10
3
`,s:1,o:"3",y:"From 1 to 10 there are 10 // 3 = 3 multiples of 3. From 1 to 0 there are 0 // 3 = 0. So 3 − 0 = 3.",yv:"Từ 1 đến 10 có 10 // 3 = 3 bội số của 3. Từ 1 đến 0 có 0 // 3 = 0. Vậy 3 − 0 = 3."},{i:`6
12
3
`,s:1,o:"3",y:"From 1 to 12 there are 12 // 3 = 4 multiples of 3. From 1 to 5 there are 5 // 3 = 1. So 4 − 1 = 3.",yv:"Từ 1 đến 12 có 12 // 3 = 4 bội số của 3. Từ 1 đến 5 có 5 // 3 = 1. Vậy 4 − 1 = 3."},{i:`3
3
3
`,n:"single number, a multiple",o:"1",y:"From 1 to 3 there are 3 // 3 = 1 multiples of 3. From 1 to 2 there are 2 // 3 = 0. So 1 − 0 = 1.",yv:"Từ 1 đến 3 có 3 // 3 = 1 bội số của 3. Từ 1 đến 2 có 2 // 3 = 0. Vậy 1 − 0 = 1.",nv:"chỉ một số, là bội số"},{i:`4
5
3
`,n:"no multiples",o:"0",y:"From 1 to 5 there are 5 // 3 = 1 multiples of 3. From 1 to 3 there are 3 // 3 = 1. So 1 − 1 = 0.",yv:"Từ 1 đến 5 có 5 // 3 = 1 bội số của 3. Từ 1 đến 3 có 3 // 3 = 1. Vậy 1 − 1 = 0.",nv:"không có bội số nào"},{i:`1
1
1
`,n:"tiny",o:"1",y:"From 1 to 1 there are 1 // 1 = 1 multiples of 1. From 1 to 0 there are 0 // 1 = 0. So 1 − 0 = 1.",yv:"Từ 1 đến 1 có 1 // 1 = 1 bội số của 1. Từ 1 đến 0 có 0 // 1 = 0. Vậy 1 − 0 = 1.",nv:"tí hon"},{i:`7
11
3
`,n:"one inside",o:"1",y:"From 1 to 11 there are 11 // 3 = 3 multiples of 3. From 1 to 6 there are 6 // 3 = 2. So 3 − 2 = 1.",yv:"Từ 1 đến 11 có 11 // 3 = 3 bội số của 3. Từ 1 đến 6 có 6 // 3 = 2. Vậy 3 − 2 = 1.",nv:"một bội số ở bên trong"},{i:`1
1000000000000000000
1
`,n:"everything counts",o:"1000000000000000000",y:"From 1 to 1000000000000000000 there are 1000000000000000000 // 1 = 1000000000000000000 multiples of 1. From 1 to 0 there are 0 // 1 = 0. So 1000000000000000000 − 0 = 1000000000000000000.",yv:"Từ 1 đến 1000000000000000000 có 1000000000000000000 // 1 = 1000000000000000000 bội số của 1. Từ 1 đến 0 có 0 // 1 = 0. Vậy 1000000000000000000 − 0 = 1000000000000000000.",nv:"số nào cũng được tính"},{i:`1
1000000000000000000
2
`,n:"half of everything",o:"500000000000000000",y:"From 1 to 1000000000000000000 there are 1000000000000000000 // 2 = 500000000000000000 multiples of 2. From 1 to 0 there are 0 // 2 = 0. So 500000000000000000 − 0 = 500000000000000000.",yv:"Từ 1 đến 1000000000000000000 có 1000000000000000000 // 2 = 500000000000000000 bội số của 2. Từ 1 đến 0 có 0 // 2 = 0. Vậy 500000000000000000 − 0 = 500000000000000000.",nv:"một nửa số được tính"},{i:`1000000000000000000
1000000000000000000
1000000000000000000
`,n:"giant single",o:"1",y:"From 1 to 1000000000000000000 there are 1000000000000000000 // 1000000000000000000 = 1 multiples of 1000000000000000000. From 1 to 999999999999999999 there are 999999999999999999 // 1000000000000000000 = 0. So 1 − 0 = 1.",yv:"Từ 1 đến 1000000000000000000 có 1000000000000000000 // 1000000000000000000 = 1 bội số của 1000000000000000000. Từ 1 đến 999999999999999999 có 999999999999999999 // 1000000000000000000 = 0. Vậy 1 − 0 = 1.",nv:"một số khổng lồ duy nhất"},{i:`999999999999999999
1000000000000000000
1000000000000000000
`,n:"only the end",o:"1",y:"From 1 to 1000000000000000000 there are 1000000000000000000 // 1000000000000000000 = 1 multiples of 1000000000000000000. From 1 to 999999999999999998 there are 999999999999999998 // 1000000000000000000 = 0. So 1 − 0 = 1.",yv:"Từ 1 đến 1000000000000000000 có 1000000000000000000 // 1000000000000000000 = 1 bội số của 1000000000000000000. Từ 1 đến 999999999999999998 có 999999999999999998 // 1000000000000000000 = 0. Vậy 1 − 0 = 1.",nv:"chỉ số cuối"},{i:`5
9
10
`,n:"none, k is big",o:"0",y:"From 1 to 9 there are 9 // 10 = 0 multiples of 10. From 1 to 4 there are 4 // 10 = 0. So 0 − 0 = 0.",yv:"Từ 1 đến 9 có 9 // 10 = 0 bội số của 10. Từ 1 đến 4 có 4 // 10 = 0. Vậy 0 − 0 = 0.",nv:"không có, k lớn"},{i:`10
10
5
`,n:"L is a multiple",o:"1",y:"From 1 to 10 there are 10 // 5 = 2 multiples of 5. From 1 to 9 there are 9 // 5 = 1. So 2 − 1 = 1.",yv:"Từ 1 đến 10 có 10 // 5 = 2 bội số của 5. Từ 1 đến 9 có 9 // 5 = 1. Vậy 2 − 1 = 1.",nv:"L là bội số"},{i:`11
14
5
`,n:"in a gap",o:"0",y:"From 1 to 14 there are 14 // 5 = 2 multiples of 5. From 1 to 10 there are 10 // 5 = 2. So 2 − 2 = 0.",yv:"Từ 1 đến 14 có 14 // 5 = 2 bội số của 5. Từ 1 đến 10 có 10 // 5 = 2. Vậy 2 − 2 = 0.",nv:"nằm trong một khoảng trống"},{i:`123456789
987654321
1000
`,n:"medium range",o:"864198",y:"From 1 to 987654321 there are 987654321 // 1000 = 987654 multiples of 1000. From 1 to 123456788 there are 123456788 // 1000 = 123456. So 987654 − 123456 = 864198.",yv:"Từ 1 đến 987654321 có 987654321 // 1000 = 987654 bội số của 1000. Từ 1 đến 123456788 có 123456788 // 1000 = 123456. Vậy 987654 − 123456 = 864198.",nv:"khoảng vừa phải"},{i:`1
999999999999999999
1000000000000000000
`,n:"k bigger than R",o:"0",y:"From 1 to 999999999999999999 there are 999999999999999999 // 1000000000000000000 = 0 multiples of 1000000000000000000. From 1 to 0 there are 0 // 1000000000000000000 = 0. So 0 − 0 = 0.",yv:"Từ 1 đến 999999999999999999 có 999999999999999999 // 1000000000000000000 = 0 bội số của 1000000000000000000. Từ 1 đến 0 có 0 // 1000000000000000000 = 0. Vậy 0 − 0 = 0.",nv:"k lớn hơn R"},{i:`-10
10
3
`,n:"on both sides of 0",o:"7",y:"Number the multiples of 3: 0 is number 0, 3 is number 1 and -3 is number -1. The last one up to 10 is number 10 // 3 = 3, and the last one before -10 is number -11 // 3 = -4. So 3 − (-4) = 7.",yv:"Đánh số các bội của 3: 0 là bội số 0, 3 là bội số 1 và -3 là bội số -1. Bội cuối cùng không vượt quá 10 có số thứ tự 10 // 3 = 3, còn bội cuối cùng đứng trước -10 có số thứ tự -11 // 3 = -4. Vậy 3 − (-4) = 7.",nv:"ở hai phía số 0"},{i:`-7
-5
2
`,n:"all negative",o:"1",y:"Number the multiples of 2: 0 is number 0, 2 is number 1 and -2 is number -1. The last one up to -5 is number -5 // 2 = -3, and the last one before -7 is number -8 // 2 = -4. So -3 − (-4) = 1.",yv:"Đánh số các bội của 2: 0 là bội số 0, 2 là bội số 1 và -2 là bội số -1. Bội cuối cùng không vượt quá -5 có số thứ tự -5 // 2 = -3, còn bội cuối cùng đứng trước -7 có số thứ tự -8 // 2 = -4. Vậy -3 − (-4) = 1.",nv:"toàn số âm"},{i:`-5
-1
6
`,n:"negative, none inside",o:"0",y:"Number the multiples of 6: 0 is number 0, 6 is number 1 and -6 is number -1. The last one up to -1 is number -1 // 6 = -1, and the last one before -5 is number -6 // 6 = -1. So -1 − (-1) = 0.",yv:"Đánh số các bội của 6: 0 là bội số 0, 6 là bội số 1 và -6 là bội số -1. Bội cuối cùng không vượt quá -1 có số thứ tự -1 // 6 = -1, còn bội cuối cùng đứng trước -5 có số thứ tự -6 // 6 = -1. Vậy -1 − (-1) = 0.",nv:"số âm, không có bội nào"},{i:`0
0
5
`,n:"zero is a multiple",o:"1",y:"Number the multiples of 5: 0 is number 0, 5 is number 1 and -5 is number -1. The last one up to 0 is number 0 // 5 = 0, and the last one before 0 is number -1 // 5 = -1. So 0 − (-1) = 1.",yv:"Đánh số các bội của 5: 0 là bội số 0, 5 là bội số 1 và -5 là bội số -1. Bội cuối cùng không vượt quá 0 có số thứ tự 0 // 5 = 0, còn bội cuối cùng đứng trước 0 có số thứ tự -1 // 5 = -1. Vậy 0 − (-1) = 1.",nv:"số 0 là một bội số"},{i:`-9
0
3
`,n:"up to 0",o:"4",y:"Number the multiples of 3: 0 is number 0, 3 is number 1 and -3 is number -1. The last one up to 0 is number 0 // 3 = 0, and the last one before -9 is number -10 // 3 = -4. So 0 − (-4) = 4.",yv:"Đánh số các bội của 3: 0 là bội số 0, 3 là bội số 1 và -3 là bội số -1. Bội cuối cùng không vượt quá 0 có số thứ tự 0 // 3 = 0, còn bội cuối cùng đứng trước -9 có số thứ tự -10 // 3 = -4. Vậy 0 − (-4) = 4.",nv:"cho đến số 0"},{i:`-1000000000000000000
1000000000000000000
7
`,n:"the whole staircase",o:"285714285714285715",y:"Number the multiples of 7: 0 is number 0, 7 is number 1 and -7 is number -1. The last one up to 1000000000000000000 is number 1000000000000000000 // 7 = 142857142857142857, and the last one before -1000000000000000000 is number -1000000000000000001 // 7 = -142857142857142858. So 142857142857142857 − (-142857142857142858) = 285714285714285715.",yv:"Đánh số các bội của 7: 0 là bội số 0, 7 là bội số 1 và -7 là bội số -1. Bội cuối cùng không vượt quá 1000000000000000000 có số thứ tự 1000000000000000000 // 7 = 142857142857142857, còn bội cuối cùng đứng trước -1000000000000000000 có số thứ tự -1000000000000000001 // 7 = -142857142857142858. Vậy 142857142857142857 − (-142857142857142858) = 285714285714285715.",nv:"cả cầu thang"},{i:` +01
0010 
 +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"From 1 to 10 there are 10 // 3 = 3 multiples of 3. From 1 to 0 there are 0 // 3 = 0. So 3 − 0 = 3.",yv:"Từ 1 đến 10 có 10 // 3 = 3 bội số của 3. Từ 1 đến 0 có 0 // 3 = 0. Vậy 3 − 0 = 3."},{i:`one
10
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1
10
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`1
1000000000000000000000000000000
7
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"142857142857142857142857142857",y:"From 1 to 1000000000000000000000000000000 there are 1000000000000000000000000000000 // 7 = 142857142857142857142857142857 multiples of 7. From 1 to 0 there are 0 // 7 = 0. So 142857142857142857142857142857 − 0 = 142857142857142857142857142857.",yv:"Từ 1 đến 1000000000000000000000000000000 có 1000000000000000000000000000000 // 7 = 142857142857142857142857142857 bội số của 7. Từ 1 đến 0 có 0 // 7 = 0. Vậy 142857142857142857142857142857 − 0 = 142857142857142857142857142857."}],27:[{i:`4
5
`,s:1,o:"YES 2",y:"1 + 2 + 3 + 4 = 10 coins. 10 ÷ 5 = 2 exactly: YES 2.",yv:"1 + 2 + 3 + 4 = 10 đồng xu. 10 ÷ 5 = 2, vừa chia hết: YES 2."},{i:`4
3
`,s:1,o:"NO 1",y:"1 + 2 + 3 + 4 = 10 coins. 10 % 3 = 1 coins are left over: NO 1.",yv:"1 + 2 + 3 + 4 = 10 đồng xu. 10 % 3 = 1 đồng xu còn dư: NO 1."},{i:`1
1
`,n:"tiny",o:"YES 1",y:"1 = 1 coins. 1 ÷ 1 = 1 exactly: YES 1.",yv:"1 = 1 đồng xu. 1 ÷ 1 = 1, vừa chia hết: YES 1.",nv:"tí hon"},{i:`3
7
`,n:"more pirates than coins",o:"NO 6",y:"1 + 2 + 3 = 6 coins. 6 % 7 = 6 coins are left over: NO 6.",yv:"1 + 2 + 3 = 6 đồng xu. 6 % 7 = 6 đồng xu còn dư: NO 6.",nv:"số cướp biển nhiều hơn số đồng xu"},{i:`1000000000
1
`,n:"one pirate, giant pile",o:"YES 500000000500000000",y:"1 + 2 + … + 1000000000 = 1000000000 × 1000000001 ÷ 2 = 500000000500000000 coins. 500000000500000000 ÷ 1 = 500000000500000000 exactly: YES 500000000500000000.",yv:"1 + 2 + … + 1000000000 = 1000000000 × 1000000001 ÷ 2 = 500000000500000000 đồng xu. 500000000500000000 ÷ 1 = 500000000500000000, vừa chia hết: YES 500000000500000000.",nv:"một tên cướp biển, đống xu khổng lồ"},{i:`1000000000
1000000000
`,n:"giant",o:"NO 500000000",y:"1 + 2 + … + 1000000000 = 1000000000 × 1000000001 ÷ 2 = 500000000500000000 coins. 500000000500000000 % 1000000000 = 500000000 coins are left over: NO 500000000.",yv:"1 + 2 + … + 1000000000 = 1000000000 × 1000000001 ÷ 2 = 500000000500000000 đồng xu. 500000000500000000 % 1000000000 = 500000000 đồng xu còn dư: NO 500000000.",nv:"khổng lồ"},{i:`1000000000
7
`,n:"big leftover",o:"YES 71428571500000000",y:"1 + 2 + … + 1000000000 = 1000000000 × 1000000001 ÷ 2 = 500000000500000000 coins. 500000000500000000 ÷ 7 = 71428571500000000 exactly: YES 71428571500000000.",yv:"1 + 2 + … + 1000000000 = 1000000000 × 1000000001 ÷ 2 = 500000000500000000 đồng xu. 500000000500000000 ÷ 7 = 71428571500000000, vừa chia hết: YES 71428571500000000.",nv:"dư nhiều"},{i:`2
3
`,n:"exact",o:"YES 1",y:"1 + 2 = 3 coins. 3 ÷ 3 = 1 exactly: YES 1.",yv:"1 + 2 = 3 đồng xu. 3 ÷ 3 = 1, vừa chia hết: YES 1.",nv:"chia vừa đủ"},{i:`100
101
`,n:"one hundred rows",o:"YES 50",y:"1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5050 coins. 5050 ÷ 101 = 50 exactly: YES 50.",yv:"1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5050 đồng xu. 5050 ÷ 101 = 50, vừa chia hết: YES 50.",nv:"một trăm hàng"},{i:`99
2
`,n:"even split",o:"YES 2475",y:"1 + 2 + … + 99 = 99 × 100 ÷ 2 = 4950 coins. 4950 ÷ 2 = 2475 exactly: YES 2475.",yv:"1 + 2 + … + 99 = 99 × 100 ÷ 2 = 4950 đồng xu. 4950 ÷ 2 = 2475, vừa chia hết: YES 2475.",nv:"chia đều"},{i:`5
1000000000
`,n:"tiny pile, many pirates",o:"NO 15",y:"1 + 2 + … + 5 = 5 × 6 ÷ 2 = 15 coins. 15 % 1000000000 = 15 coins are left over: NO 15.",yv:"1 + 2 + … + 5 = 5 × 6 ÷ 2 = 15 đồng xu. 15 % 1000000000 = 15 đồng xu còn dư: NO 15.",nv:"đống xu tí hon, nhiều cướp biển"},{i:`999999999
1000000000
`,n:"almost giant",o:"NO 500000000",y:"1 + 2 + … + 999999999 = 999999999 × 1000000000 ÷ 2 = 499999999500000000 coins. 499999999500000000 % 1000000000 = 500000000 coins are left over: NO 500000000.",yv:"1 + 2 + … + 999999999 = 999999999 × 1000000000 ÷ 2 = 499999999500000000 đồng xu. 499999999500000000 % 1000000000 = 500000000 đồng xu còn dư: NO 500000000.",nv:"gần khổng lồ"},{i:`6
7
`,n:"21 coins",o:"YES 3",y:"1 + 2 + … + 6 = 6 × 7 ÷ 2 = 21 coins. 21 ÷ 7 = 3 exactly: YES 3.",yv:"1 + 2 + … + 6 = 6 × 7 ÷ 2 = 21 đồng xu. 21 ÷ 7 = 3, vừa chia hết: YES 3.",nv:"21 đồng xu"},{i:`999999998
1000000000
`,n:"tricky giant",o:"NO 500000001",y:"1 + 2 + … + 999999998 = 999999998 × 999999999 ÷ 2 = 499999998500000001 coins. 499999998500000001 % 1000000000 = 500000001 coins are left over: NO 500000001.",yv:"1 + 2 + … + 999999998 = 999999998 × 999999999 ÷ 2 = 499999998500000001 đồng xu. 499999998500000001 % 1000000000 = 500000001 đồng xu còn dư: NO 500000001.",nv:"khổng lồ và dễ nhầm"},{i:`999999997
3
`,n:"odd giant",o:"NO 1",y:"1 + 2 + … + 999999997 = 999999997 × 999999998 ÷ 2 = 499999997500000003 coins. 499999997500000003 % 3 = 1 coins are left over: NO 1.",yv:"1 + 2 + … + 999999997 = 999999997 × 999999998 ÷ 2 = 499999997500000003 đồng xu. 499999997500000003 % 3 = 1 đồng xu còn dư: NO 1.",nv:"khổng lồ và lẻ"},{i:`0
5
`,n:"no coins at all",o:"YES 0",y:"There are no coins, so each of the 5 pirates gets 0 and nothing is left over: YES 0.",yv:"Không có đồng xu nào, nên mỗi tên trong 5 tên cướp biển được 0 đồng và không còn dư gì: YES 0.",nv:"không có đồng xu nào"},{i:` +04
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES 2",y:"1 + 2 + 3 + 4 = 10 coins. 10 ÷ 5 = 2 exactly: YES 2.",yv:"1 + 2 + 3 + 4 = 10 đồng xu. 10 ÷ 5 = 2, vừa chia hết: YES 2."},{i:`-
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`4
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`4
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`4
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`1000000000000000000000000000000
7
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO 1",y:"1 + 2 + … + 1000000000000000000000000000000 = 1000000000000000000000000000000 × 1000000000000000000000000000001 ÷ 2 = 500000000000000000000000000000500000000000000000000000000000 coins. 500000000000000000000000000000500000000000000000000000000000 % 7 = 1 coins are left over: NO 1.",yv:"1 + 2 + … + 1000000000000000000000000000000 = 1000000000000000000000000000000 × 1000000000000000000000000000001 ÷ 2 = 500000000000000000000000000000500000000000000000000000000000 đồng xu. 500000000000000000000000000000500000000000000000000000000000 % 7 = 1 đồng xu còn dư: NO 1."}],28:[{i:`0
2
10
1
`,s:1,o:"10",y:"They meet when t × (2 − 1) = 10 − 0, so t = 10 ÷ 1 = 10. At minute 10 both stand on 20.",yv:"Họ gặp nhau khi t × (2 − 1) = 10 − 0, nên t = 10 ÷ 1 = 10. Ở phút 10, cả hai đứng ở 20."},{i:`0
1
10
2
`,s:1,o:"NEVER",y:"t would be 10 ÷ (-1) = -10, a negative minute. They are moving apart: NEVER.",yv:"t sẽ là 10 ÷ (-1) = -10, một phút âm. Họ đang đi xa nhau dần: NEVER."},{i:`5
3
5
3
`,n:"same start, same speed",o:"0",y:"Both start at 5 and move 3 a minute, so they are together from minute 0.",yv:"Cả hai xuất phát ở 5 và mỗi phút đi 3, nên họ ở cùng nhau ngay từ phút 0.",nv:"cùng điểm xuất phát, cùng tốc độ"},{i:`5
3
6
3
`,n:"same speed, different start",o:"NEVER",y:"Both move 3 a minute, so the gap of 1 between them never changes: NEVER.",yv:"Cả hai mỗi phút đều đi 3, nên khoảng cách 1 giữa họ không bao giờ thay đổi: NEVER.",nv:"cùng tốc độ, khác điểm xuất phát"},{i:`0
3
10
1
`,n:"meet at 5",o:"5",y:"They meet when t × (3 − 1) = 10 − 0, so t = 10 ÷ 2 = 5. At minute 5 both stand on 15.",yv:"Họ gặp nhau khi t × (3 − 1) = 10 − 0, nên t = 10 ÷ 2 = 5. Ở phút 5, cả hai đứng ở 15.",nv:"gặp nhau ở phút 5"},{i:`0
3
9
1
`,n:"never exactly",o:"NEVER",y:"t would be 9 ÷ 2, which is not a whole number. They pass each other between two minutes: NEVER.",yv:"t sẽ là 9 ÷ 2, không phải số nguyên. Họ đi lướt qua nhau giữa hai phút: NEVER.",nv:"không bao giờ gặp đúng"},{i:`10
-2
0
3
`,n:"moving toward each other",o:"2",y:"They meet when t × (-2 − 3) = 0 − 10, so t = -10 ÷ (-5) = 2. At minute 2 both stand on 6.",yv:"Họ gặp nhau khi t × (-2 − 3) = 0 − 10, nên t = -10 ÷ (-5) = 2. Ở phút 2, cả hai đứng ở 6.",nv:"đi về phía nhau"},{i:`-5
1
5
-1
`,n:"meet in the middle",o:"5",y:"They meet when t × (1 − (-1)) = 5 − (-5), so t = 10 ÷ 2 = 5. At minute 5 both stand on 0.",yv:"Họ gặp nhau khi t × (1 − (-1)) = 5 − (-5), nên t = 10 ÷ 2 = 5. Ở phút 5, cả hai đứng ở 0.",nv:"gặp nhau ở giữa"},{i:`7
0
7
5
`,n:"together at the start",o:"0",y:"They meet when t × (0 − 5) = 7 − 7, so t = 0 ÷ (-5) = 0. At minute 0 both stand on 7.",yv:"Họ gặp nhau khi t × (0 − 5) = 7 − 7, nên t = 0 ÷ (-5) = 0. Ở phút 0, cả hai đứng ở 7.",nv:"ở cùng nhau lúc xuất phát"},{i:`7
0
12
-5
`,n:"B walks to A",o:"1",y:"They meet when t × (0 − (-5)) = 12 − 7, so t = 5 ÷ 5 = 1. At minute 1 both stand on 7.",yv:"Họ gặp nhau khi t × (0 − (-5)) = 12 − 7, nên t = 5 ÷ 5 = 1. Ở phút 1, cả hai đứng ở 7.",nv:"B đi đến chỗ A"},{i:`1000000000
-1000000000
-1000000000
1000000000
`,n:"giant speeds",o:"1",y:"They meet when t × (-1000000000 − 1000000000) = -1000000000 − 1000000000, so t = -2000000000 ÷ (-2000000000) = 1. At minute 1 both stand on 0.",yv:"Họ gặp nhau khi t × (-1000000000 − 1000000000) = -1000000000 − 1000000000, nên t = -2000000000 ÷ (-2000000000) = 1. Ở phút 1, cả hai đứng ở 0.",nv:"tốc độ khổng lồ"},{i:`0
1000000000
1
0
`,n:"jumps over",o:"NEVER",y:"t would be 1 ÷ 1000000000, which is not a whole number. They pass each other between two minutes: NEVER.",yv:"t sẽ là 1 ÷ 1000000000, không phải số nguyên. Họ đi lướt qua nhau giữa hai phút: NEVER.",nv:"nhảy qua nhau"},{i:`0
1
1000000000
0
`,n:"a long chase",o:"1000000000",y:"They meet when t × (1 − 0) = 1000000000 − 0, so t = 1000000000 ÷ 1 = 1000000000. At minute 1000000000 both stand on 1000000000.",yv:"Họ gặp nhau khi t × (1 − 0) = 1000000000 − 0, nên t = 1000000000 ÷ 1 = 1000000000. Ở phút 1000000000, cả hai đứng ở 1000000000.",nv:"một cuộc rượt đuổi dài"},{i:`3
2
1
2
`,n:"parallel",o:"NEVER",y:"Both move 2 a minute, so the gap of -2 between them never changes: NEVER.",yv:"Cả hai mỗi phút đều đi 2, nên khoảng cách -2 giữa họ không bao giờ thay đổi: NEVER.",nv:"song song"},{i:`-1000000000
1
1000000000
-1
`,n:"long walk",o:"1000000000",y:"They meet when t × (1 − (-1)) = 1000000000 − (-1000000000), so t = 2000000000 ÷ 2 = 1000000000. At minute 1000000000 both stand on 0.",yv:"Họ gặp nhau khi t × (1 − (-1)) = 1000000000 − (-1000000000), nên t = 2000000000 ÷ 2 = 1000000000. Ở phút 1000000000, cả hai đứng ở 0.",nv:"một chuyến đi dài"},{i:` +00
002 
 +010
001 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"10",y:"They meet when t × (2 − 1) = 10 − 0, so t = 10 ÷ 1 = 10. At minute 10 both stand on 20.",yv:"Họ gặp nhau khi t × (2 − 1) = 10 − 0, nên t = 10 ÷ 1 = 10. Ở phút 10, cả hai đứng ở 20."},{i:`12a
2
10
1
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`0
2
10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`0
2
10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
2
2000000000000000000000000000000
1
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"2000000000000000000000000000000",y:"They meet when t × (2 − 1) = 2000000000000000000000000000000 − 0, so t = 2000000000000000000000000000000 ÷ 1 = 2000000000000000000000000000000. At minute 2000000000000000000000000000000 both stand on 4000000000000000000000000000000.",yv:"Họ gặp nhau khi t × (2 − 1) = 2000000000000000000000000000000 − 0, nên t = 2000000000000000000000000000000 ÷ 1 = 2000000000000000000000000000000. Ở phút 2000000000000000000000000000000, cả hai đứng ở 4000000000000000000000000000000."}],29:[{i:`8
`,s:1,o:"YES",y:"8 = 1 × 5 + 1 × 3: YES.",yv:"8 = 1 × 5 + 1 × 3: YES."},{i:`7
`,s:1,o:"NO",y:"7 is not a multiple of 3, and 7 − 5 = 2 is not either. No mix of 3s and 5s makes 7: NO.",yv:"7 không phải bội số của 3, và 7 − 5 = 2 cũng không phải. Không có cách ghép 3 và 5 nào tạo ra 7: NO."},{i:`0
`,n:"no toys",o:"YES",y:"Zero toys need zero boxes: YES.",yv:"Không có đồ chơi thì không cần hộp nào: YES.",nv:"không có đồ chơi"},{i:`1
`,n:"one toy",o:"NO",y:"1 is not a multiple of 3. No mix of 3s and 5s makes 1: NO.",yv:"1 không phải bội số của 3. Không có cách ghép 3 và 5 nào tạo ra 1: NO.",nv:"một món đồ chơi"},{i:`2
`,n:"two toys",o:"NO",y:"2 is not a multiple of 3. No mix of 3s and 5s makes 2: NO.",yv:"2 không phải bội số của 3. Không có cách ghép 3 và 5 nào tạo ra 2: NO.",nv:"hai món đồ chơi"},{i:`3
`,n:"one box of 3",o:"YES",y:"3 = 0 × 5 + 1 × 3: YES.",yv:"3 = 0 × 5 + 1 × 3: YES.",nv:"một hộp 3"},{i:`4
`,n:"four toys",o:"NO",y:"4 is not a multiple of 3. No mix of 3s and 5s makes 4: NO.",yv:"4 không phải bội số của 3. Không có cách ghép 3 và 5 nào tạo ra 4: NO.",nv:"bốn món đồ chơi"},{i:`5
`,n:"one box of 5",o:"YES",y:"5 = 1 × 5 + 0 × 3: YES.",yv:"5 = 1 × 5 + 0 × 3: YES.",nv:"một hộp 5"},{i:`6
`,n:"two boxes of 3",o:"YES",y:"6 = 0 × 5 + 2 × 3: YES.",yv:"6 = 0 × 5 + 2 × 3: YES.",nv:"hai hộp 3"},{i:`9
`,n:"nine",o:"YES",y:"9 = 0 × 5 + 3 × 3: YES.",yv:"9 = 0 × 5 + 3 × 3: YES.",nv:"chín"},{i:`10
`,n:"two boxes of 5",o:"YES",y:"10 = 2 × 5 + 0 × 3: YES.",yv:"10 = 2 × 5 + 0 × 3: YES.",nv:"hai hộp 5"},{i:`11
`,n:"eleven",o:"YES",y:"11 = 1 × 5 + 2 × 3: YES.",yv:"11 = 1 × 5 + 2 × 3: YES.",nv:"mười một"},{i:`13
`,n:"thirteen",o:"YES",y:"13 = 2 × 5 + 1 × 3: YES.",yv:"13 = 2 × 5 + 1 × 3: YES.",nv:"mười ba"},{i:`1000000000000000000
`,n:"huge",o:"YES",y:"1000000000000000000 = 2 × 5 + 333333333333333330 × 3: YES.",yv:"1000000000000000000 = 2 × 5 + 333333333333333330 × 3: YES.",nv:"khổng lồ"},{i:`999999999999999999
`,n:"huge minus one",o:"YES",y:"999999999999999999 = 0 × 5 + 333333333333333333 × 3: YES.",yv:"999999999999999999 = 0 × 5 + 333333333333333333 × 3: YES.",nv:"khổng lồ trừ một"},{i:`14
`,n:"fourteen",o:"YES",y:"14 = 1 × 5 + 3 × 3: YES.",yv:"14 = 1 × 5 + 3 × 3: YES.",nv:"mười bốn"},{i:`-3
`,n:"divisible by 3, but negative",o:"NO",y:"A number of toys is never negative, so -3 toys cannot be packed: NO.",yv:"Số đồ chơi không bao giờ âm, nên không thể đóng gói -3 món: NO.",nv:"chia hết cho 3, nhưng là số âm"},{i:`-5
`,n:"minus five",o:"NO",y:"A number of toys is never negative, so -5 toys cannot be packed: NO.",yv:"Số đồ chơi không bao giờ âm, nên không thể đóng gói -5 món: NO.",nv:"trừ năm"},{i:`-8
`,n:"minus eight",o:"NO",y:"A number of toys is never negative, so -8 toys cannot be packed: NO.",yv:"Số đồ chơi không bao giờ âm, nên không thể đóng gói -8 món: NO.",nv:"trừ tám"},{i:`-1000000000000000000
`,n:"huge and negative",o:"NO",y:"A number of toys is never negative, so -1000000000000000000 toys cannot be packed: NO.",yv:"Số đồ chơi không bao giờ âm, nên không thể đóng gói -1000000000000000000 món: NO.",nv:"số âm khổng lồ"},{i:` +08
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"8 = 1 × 5 + 1 × 3: YES.",yv:"8 = 1 × 5 + 1 × 3: YES."},{i:`7x
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"1000000000000000000000000000000 = 2 × 5 + 333333333333333333333333333330 × 3: YES.",yv:"1000000000000000000000000000000 = 2 × 5 + 333333333333333333333333333330 × 3: YES."}],30:[{i:`2
4
6
8
`,s:1,o:"AP",y:"Jumps: 2, 2, 2 (all equal). For a GP the ratio must be 4 ÷ 2 = 2, but 4 × 2 = 8, not 6. So the answer is AP.",yv:"Các bước nhảy: 2, 2, 2 (đều bằng nhau). Muốn là cấp số nhân thì công bội phải là 4 ÷ 2 = 2, nhưng 4 × 2 = 8, không phải 6. Vậy đáp án là AP."},{i:`3
6
12
24
`,s:1,o:"GP",y:"Jumps: 3, 6, 12 (not all equal). Every term is the one before times 2: a GP. So the answer is GP.",yv:"Các bước nhảy: 3, 6, 12 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 2: một cấp số nhân. Vậy đáp án là GP."},{i:`0
0
0
0
`,n:"all zeros",o:"BOTH",y:"Jumps: 0, 0, 0 (all equal). The first term is 0, and 0 × q is always 0, so a GP would need all zeros (it has them). So the answer is BOTH.",yv:"Các bước nhảy: 0, 0, 0 (đều bằng nhau). Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0 (dãy này đúng là như vậy). Vậy đáp án là BOTH.",nv:"toàn số 0"},{i:`5
5
5
5
`,n:"constant",o:"BOTH",y:"Jumps: 0, 0, 0 (all equal). Every term is the one before times 1: a GP. So the answer is BOTH.",yv:"Các bước nhảy: 0, 0, 0 (đều bằng nhau). Mỗi số hạng bằng số hạng trước nó nhân với 1: một cấp số nhân. Vậy đáp án là BOTH.",nv:"dãy hằng"},{i:`8
4
2
1
`,n:"halving",o:"GP",y:"Jumps: -4, -2, -1 (not all equal). Every term is the one before times 1/2: a GP. So the answer is GP.",yv:"Các bước nhảy: -4, -2, -1 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 1/2: một cấp số nhân. Vậy đáp án là GP.",nv:"chia đôi"},{i:`1
-2
4
-8
`,n:"flip flop",o:"GP",y:"Jumps: -3, 6, -12 (not all equal). Every term is the one before times -2: a GP. So the answer is GP.",yv:"Các bước nhảy: -3, 6, -12 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với -2: một cấp số nhân. Vậy đáp án là GP.",nv:"lật qua lật lại"},{i:`5
0
0
0
`,n:"ratio zero",o:"GP",y:"Jumps: -5, 0, 0 (not all equal). Every term is the one before times 0: a GP. So the answer is GP.",yv:"Các bước nhảy: -5, 0, 0 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 0: một cấp số nhân. Vậy đáp án là GP.",nv:"công bội 0"},{i:`0
0
0
5
`,n:"late surprise",o:"NONE",y:"Jumps: 0, 0, 5 (not all equal). The first term is 0, and 0 × q is always 0, so a GP would need all zeros (it does not). So the answer is NONE.",yv:"Các bước nhảy: 0, 0, 5 (không bằng nhau hết). Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0 (dãy này thì không). Vậy đáp án là NONE.",nv:"bất ngờ ở cuối"},{i:`0
5
10
15
`,n:"AP from zero",o:"AP",y:"Jumps: 5, 5, 5 (all equal). The first term is 0, and 0 × q is always 0, so a GP would need all zeros (it does not). So the answer is AP.",yv:"Các bước nhảy: 5, 5, 5 (đều bằng nhau). Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0 (dãy này thì không). Vậy đáp án là AP.",nv:"cấp số cộng từ 0"},{i:`1
2
4
7
`,n:"neither",o:"NONE",y:"Jumps: 1, 2, 3 (not all equal). For a GP the ratio must be 2, but 4 × 2 = 8, not 7. So the answer is NONE.",yv:"Các bước nhảy: 1, 2, 3 (không bằng nhau hết). Muốn là cấp số nhân thì công bội phải là 2, nhưng 4 × 2 = 8, không phải 7. Vậy đáp án là NONE.",nv:"không phải cả hai"},{i:`8
12
18
27
`,n:"fraction ratio",o:"GP",y:"Jumps: 4, 6, 9 (not all equal). Every term is the one before times 3/2: a GP. So the answer is GP.",yv:"Các bước nhảy: 4, 6, 9 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 3/2: một cấp số nhân. Vậy đáp án là GP.",nv:"công bội là phân số"},{i:`27
18
12
8
`,n:"fraction ratio going down",o:"GP",y:"Jumps: -9, -6, -4 (not all equal). Every term is the one before times 2/3: a GP. So the answer is GP.",yv:"Các bước nhảy: -9, -6, -4 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 2/3: một cấp số nhân. Vậy đáp án là GP.",nv:"công bội là phân số, đi xuống"},{i:`5
0
0
7
`,n:"zeros then seven",o:"NONE",y:"Jumps: -5, 0, 7 (not all equal). For a GP the ratio must be 0, but 0 × 0 = 0, not 7. So the answer is NONE.",yv:"Các bước nhảy: -5, 0, 7 (không bằng nhau hết). Muốn là cấp số nhân thì công bội phải là 0, nhưng 0 × 0 = 0, không phải 7. Vậy đáp án là NONE.",nv:"các số 0 rồi đến số 7"},{i:`4
2
0
-2
`,n:"AP through zero",o:"AP",y:"Jumps: -2, -2, -2 (all equal). For a GP the ratio must be 2 ÷ 4 = 1/2, but 2 × 1/2 = 1, not 0. So the answer is AP.",yv:"Các bước nhảy: -2, -2, -2 (đều bằng nhau). Muốn là cấp số nhân thì công bội phải là 2 ÷ 4 = 1/2, nhưng 2 × 1/2 = 1, không phải 0. Vậy đáp án là AP.",nv:"cấp số cộng đi qua 0"},{i:`1
1
1
2
`,n:"almost constant",o:"NONE",y:"Jumps: 0, 0, 1 (not all equal). For a GP the ratio must be 1, but 1 × 1 = 1, not 2. So the answer is NONE.",yv:"Các bước nhảy: 0, 0, 1 (không bằng nhau hết). Muốn là cấp số nhân thì công bội phải là 1, nhưng 1 × 1 = 1, không phải 2. Vậy đáp án là NONE.",nv:"gần là dãy hằng"},{i:`1
-1
1
-1
`,n:"alternating",o:"GP",y:"Jumps: -2, 2, -2 (not all equal). Every term is the one before times -1: a GP. So the answer is GP.",yv:"Các bước nhảy: -2, 2, -2 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với -1: một cấp số nhân. Vậy đáp án là GP.",nv:"xen kẽ"},{i:`-3
-3
-3
-3
`,n:"negative constant",o:"BOTH",y:"Jumps: 0, 0, 0 (all equal). Every term is the one before times 1: a GP. So the answer is BOTH.",yv:"Các bước nhảy: 0, 0, 0 (đều bằng nhau). Mỗi số hạng bằng số hạng trước nó nhân với 1: một cấp số nhân. Vậy đáp án là BOTH.",nv:"dãy hằng âm"},{i:`1000000
1000000
1000000
1000000
`,n:"giant constant",o:"BOTH",y:"Jumps: 0, 0, 0 (all equal). Every term is the one before times 1: a GP. So the answer is BOTH.",yv:"Các bước nhảy: 0, 0, 0 (đều bằng nhau). Mỗi số hạng bằng số hạng trước nó nhân với 1: một cấp số nhân. Vậy đáp án là BOTH.",nv:"dãy hằng khổng lồ"},{i:`1
100
10000
1000000
`,n:"GP times 100",o:"GP",y:"Jumps: 99, 9900, 990000 (not all equal). Every term is the one before times 100: a GP. So the answer is GP.",yv:"Các bước nhảy: 99, 9900, 990000 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 100: một cấp số nhân. Vậy đáp án là GP.",nv:"cấp số nhân nhân 100"},{i:`0
1
2
3
`,n:"counting",o:"AP",y:"Jumps: 1, 1, 1 (all equal). The first term is 0, and 0 × q is always 0, so a GP would need all zeros (it does not). So the answer is AP.",yv:"Các bước nhảy: 1, 1, 1 (đều bằng nhau). Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0 (dãy này thì không). Vậy đáp án là AP.",nv:"đếm số"},{i:`2
4
8
14
`,n:"starts like a GP",o:"NONE",y:"Jumps: 2, 4, 6 (not all equal). For a GP the ratio must be 2, but 8 × 2 = 16, not 14. So the answer is NONE.",yv:"Các bước nhảy: 2, 4, 6 (không bằng nhau hết). Muốn là cấp số nhân thì công bội phải là 2, nhưng 8 × 2 = 16, không phải 14. Vậy đáp án là NONE.",nv:"bắt đầu giống cấp số nhân"},{i:`0
0
5
10
`,n:"zeros then AP",o:"NONE",y:"Jumps: 0, 5, 5 (not all equal). The first term is 0, and 0 × q is always 0, so a GP would need all zeros (it does not). So the answer is NONE.",yv:"Các bước nhảy: 0, 5, 5 (không bằng nhau hết). Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0 (dãy này thì không). Vậy đáp án là NONE.",nv:"các số 0 rồi đến cấp số cộng"},{i:`0
0
0
-5
`,n:"zeros, then a negative number",o:"NONE",y:"Jumps: 0, 0, -5 (not all equal). The first term is 0, and 0 × q is always 0, so a GP would need all zeros (it does not). So the answer is NONE.",yv:"Các bước nhảy: 0, 0, -5 (không bằng nhau hết). Số hạng đầu là 0, và 0 × q luôn bằng 0, nên muốn là cấp số nhân thì phải toàn số 0 (dãy này thì không). Vậy đáp án là NONE.",nv:"các số 0 rồi đến một số âm"},{i:`-2
-6
-18
-54
`,n:"negative GP",o:"GP",y:"Jumps: -4, -12, -36 (not all equal). Every term is the one before times 3: a GP. So the answer is GP.",yv:"Các bước nhảy: -4, -12, -36 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 3: một cấp số nhân. Vậy đáp án là GP.",nv:"cấp số nhân toàn số âm"},{i:` +02
004 
 +06
008 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"AP",y:"Jumps: 2, 2, 2 (all equal). For a GP the ratio must be 4 ÷ 2 = 2, but 4 × 2 = 8, not 6. So the answer is AP.",yv:"Các bước nhảy: 2, 2, 2 (đều bằng nhau). Muốn là cấp số nhân thì công bội phải là 4 ÷ 2 = 2, nhưng 4 × 2 = 8, không phải 6. Vậy đáp án là AP."},{i:`ten
4
6
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
4
6
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
4
6
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
300000000000000000000000000000
500000000000000000000000000000
700000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"AP",y:"Jumps: 200000000000000000000000000000, 200000000000000000000000000000, 200000000000000000000000000000 (all equal). For a GP the ratio must be 300000000000000000000000000000 ÷ 100000000000000000000000000000 = 3, but 300000000000000000000000000000 × 3 = 900000000000000000000000000000, not 500000000000000000000000000000. So the answer is AP.",yv:"Các bước nhảy: 200000000000000000000000000000, 200000000000000000000000000000, 200000000000000000000000000000 (đều bằng nhau). Muốn là cấp số nhân thì công bội phải là 300000000000000000000000000000 ÷ 100000000000000000000000000000 = 3, nhưng 300000000000000000000000000000 × 3 = 900000000000000000000000000000, không phải 500000000000000000000000000000. Vậy đáp án là AP."},{i:`100000000000000000000000000000
300000000000000000000000000000
900000000000000000000000000000
2700000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"GP",y:"Jumps: 200000000000000000000000000000, 600000000000000000000000000000, 1800000000000000000000000000000 (not all equal). Every term is the one before times 3: a GP. So the answer is GP.",yv:"Các bước nhảy: 200000000000000000000000000000, 600000000000000000000000000000, 1800000000000000000000000000000 (không bằng nhau hết). Mỗi số hạng bằng số hạng trước nó nhân với 3: một cấp số nhân. Vậy đáp án là GP."}],a1:[{i:`4
`,s:1,o:"0",y:"Age 4 is under 5, so the ticket is free: 0 coins.",yv:"4 tuổi là dưới 5, nên được vào miễn phí: 0 xu."},{i:`30
`,s:1,o:"10",y:"Age 30 is from 13 to 59, so the ticket costs 10 coins.",yv:"30 tuổi nằm trong khoảng 13 đến 59, nên vé giá 10 xu."},{i:`5
`,n:"exactly 5",o:"5",y:"Age 5 is from 5 to 12, so the ticket costs 5 coins.",yv:"5 tuổi nằm trong khoảng 5 đến 12, nên vé giá 5 xu.",nv:"đúng 5 tuổi"},{i:`12
`,n:"exactly 12",o:"5",y:"Age 12 is from 5 to 12, so the ticket costs 5 coins.",yv:"12 tuổi nằm trong khoảng 5 đến 12, nên vé giá 5 xu.",nv:"đúng 12 tuổi"},{i:`13
`,n:"exactly 13",o:"10",y:"Age 13 is from 13 to 59, so the ticket costs 10 coins.",yv:"13 tuổi nằm trong khoảng 13 đến 59, nên vé giá 10 xu.",nv:"đúng 13 tuổi"},{i:`59
`,n:"exactly 59",o:"10",y:"Age 59 is from 13 to 59, so the ticket costs 10 coins.",yv:"59 tuổi nằm trong khoảng 13 đến 59, nên vé giá 10 xu.",nv:"đúng 59 tuổi"},{i:`60
`,n:"exactly 60",o:"6",y:"Age 60 is 60 or more, so the ticket costs 6 coins.",yv:"60 tuổi là từ 60 trở lên, nên vé giá 6 xu.",nv:"đúng 60 tuổi"},{i:`0
`,n:"a newborn baby",o:"0",y:"Age 0 is under 5, so the ticket is free: 0 coins.",yv:"0 tuổi là dưới 5, nên được vào miễn phí: 0 xu.",nv:"em bé sơ sinh"},{i:`95
`,n:"a great-grandma",o:"6",y:"Age 95 is 60 or more, so the ticket costs 6 coins.",yv:"95 tuổi là từ 60 trở lên, nên vé giá 6 xu.",nv:"cụ bà"},{i:`-1
`,n:"a baby who is not born yet",o:"0",y:"Age -1 is under 5, so the ticket is free: 0 coins.",yv:"-1 tuổi là dưới 5, nên được vào miễn phí: 0 xu.",nv:"em bé chưa chào đời"},{i:` +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"0",y:"Age 4 is under 5, so the ticket is free: 0 coins.",yv:"4 tuổi là dưới 5, nên được vào miễn phí: 0 xu."},{i:`ten
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],a2:[{i:`50
45
`,s:1,o:"OK",y:"45 is not above the limit 50: OK.",yv:"45 không vượt quá giới hạn 50: OK."},{i:`50
57
`,s:1,o:"WARNING",y:"57 is 7 above the limit 50. That is 10 or less: WARNING.",yv:"57 vượt giới hạn 50 là 7. Không quá 10: WARNING."},{i:`50
50
`,n:"exactly at the limit",o:"OK",y:"50 is not above the limit 50: OK.",yv:"50 không vượt quá giới hạn 50: OK.",nv:"đúng bằng giới hạn"},{i:`50
60
`,n:"exactly 10 over",o:"WARNING",y:"60 is 10 above the limit 50. That is 10 or less: WARNING.",yv:"60 vượt giới hạn 50 là 10. Không quá 10: WARNING.",nv:"vượt đúng 10"},{i:`50
61
`,n:"11 over",o:"FINE",y:"61 is 11 above the limit 50. That is more than 10: FINE.",yv:"61 vượt giới hạn 50 là 11. Hơn 10: FINE.",nv:"vượt 11"},{i:`30
100
`,n:"way too fast",o:"FINE",y:"100 is 70 above the limit 30. That is more than 10: FINE.",yv:"100 vượt giới hạn 30 là 70. Hơn 10: FINE.",nv:"quá nhanh"},{i:`80
81
`,n:"just 1 over",o:"WARNING",y:"81 is 1 above the limit 80. That is 10 or less: WARNING.",yv:"81 vượt giới hạn 80 là 1. Không quá 10: WARNING.",nv:"chỉ vượt 1"},{i:`100
1
`,n:"very slow",o:"OK",y:"1 is not above the limit 100: OK.",yv:"1 không vượt quá giới hạn 100: OK.",nv:"rất chậm"},{i:`50
0
`,n:"standing still",o:"OK",y:"0 is not above the limit 50: OK.",yv:"0 không vượt quá giới hạn 50: OK.",nv:"đứng yên"},{i:`50
-70
`,n:"fast, but backwards",o:"OK",y:"-70 is not above the limit 50: OK.",yv:"-70 không vượt quá giới hạn 50: OK.",nv:"nhanh, nhưng đi lùi"},{i:` +050
0045 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"OK",y:"45 is not above the limit 50: OK.",yv:"45 không vượt quá giới hạn 50: OK."},{i:`12a
45
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`50
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`50
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1000000000000000000000000000010
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"WARNING",y:"1000000000000000000000000000010 is 10 above the limit 1000000000000000000000000000000. That is 10 or less: WARNING.",yv:"1000000000000000000000000000010 vượt giới hạn 1000000000000000000000000000000 là 10. Không quá 10: WARNING."},{i:`1000000000000000000000000000000
1000000000000000000000000000011
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"FINE",y:"1000000000000000000000000000011 is 11 above the limit 1000000000000000000000000000000. That is more than 10: FINE.",yv:"1000000000000000000000000000011 vượt giới hạn 1000000000000000000000000000000 là 11. Hơn 10: FINE."}],a3:[{i:`90
104
`,s:1,o:"SECOND",y:"90 is 10 away from 100 and 104 is 4 away. 4 is smaller: SECOND.",yv:"90 cách 100 một khoảng 10, còn 104 cách 100 một khoảng 4. 4 nhỏ hơn: SECOND."},{i:`97
103
`,s:1,o:"TIE",y:"97 is 3 away from 100 and 103 is 3 away. Equally close: TIE.",yv:"97 cách 100 một khoảng 3, còn 103 cách 100 một khoảng 3. Gần như nhau: TIE."},{i:`100
0
`,n:"a bullseye",o:"FIRST",y:"100 is 0 away from 100 and 0 is 100 away. 0 is smaller: FIRST.",yv:"100 cách 100 một khoảng 0, còn 0 cách 100 một khoảng 100. 0 nhỏ hơn: FIRST.",nv:"trúng hồng tâm"},{i:`150
60
`,n:"both far away",o:"SECOND",y:"150 is 50 away from 100 and 60 is 40 away. 40 is smaller: SECOND.",yv:"150 cách 100 một khoảng 50, còn 60 cách 100 một khoảng 40. 40 nhỏ hơn: SECOND.",nv:"cả hai đều xa"},{i:`110
95
`,n:"different sides",o:"SECOND",y:"110 is 10 away from 100 and 95 is 5 away. 5 is smaller: SECOND.",yv:"110 cách 100 một khoảng 10, còn 95 cách 100 một khoảng 5. 5 nhỏ hơn: SECOND.",nv:"ở hai phía khác nhau"},{i:`99
102
`,n:"very close",o:"FIRST",y:"99 is 1 away from 100 and 102 is 2 away. 1 is smaller: FIRST.",yv:"99 cách 100 một khoảng 1, còn 102 cách 100 một khoảng 2. 1 nhỏ hơn: FIRST.",nv:"rất sát nhau"},{i:`100
100
`,n:"two bullseyes",o:"TIE",y:"100 is 0 away from 100 and 100 is 0 away. Equally close: TIE.",yv:"100 cách 100 một khoảng 0, còn 100 cách 100 một khoảng 0. Gần như nhau: TIE.",nv:"hai lần trúng hồng tâm"},{i:`0
200
`,n:"the same distance on both sides",o:"TIE",y:"0 is 100 away from 100 and 200 is 100 away. Equally close: TIE.",yv:"0 cách 100 một khoảng 100, còn 200 cách 100 một khoảng 100. Gần như nhau: TIE.",nv:"cách đều ở hai phía"},{i:`120
70
`,n:"first wins",o:"FIRST",y:"120 is 20 away from 100 and 70 is 30 away. 20 is smaller: FIRST.",yv:"120 cách 100 một khoảng 20, còn 70 cách 100 một khoảng 30. 20 nhỏ hơn: FIRST.",nv:"người thứ nhất thắng"},{i:`-50
30
`,n:"left of 0",o:"SECOND",y:"-50 is 150 away from 100 and 30 is 70 away. 70 is smaller: SECOND.",yv:"-50 cách 100 một khoảng 150, còn 30 cách 100 một khoảng 70. 70 nhỏ hơn: SECOND.",nv:"bên trái số 0"},{i:`-20
-90
`,n:"two negative numbers",o:"FIRST",y:"-20 is 120 away from 100 and -90 is 190 away. 120 is smaller: FIRST.",yv:"-20 cách 100 một khoảng 120, còn -90 cách 100 một khoảng 190. 120 nhỏ hơn: FIRST.",nv:"hai số âm"},{i:`-800
1000
`,n:"very far away",o:"TIE",y:"-800 is 900 away from 100 and 1000 is 900 away. Equally close: TIE.",yv:"-800 cách 100 một khoảng 900, còn 1000 cách 100 một khoảng 900. Gần như nhau: TIE.",nv:"rất xa"},{i:` +090
00104 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"SECOND",y:"90 is 10 away from 100 and 104 is 4 away. 4 is smaller: SECOND.",yv:"90 cách 100 một khoảng 10, còn 104 cách 100 một khoảng 4. 4 nhỏ hơn: SECOND."},{i:`-
104
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`90
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`90
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000002
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"SECOND",y:"1000000000000000000000000000002 is 999999999999999999999999999902 away from 100 and 1000000000000000000000000000001 is 999999999999999999999999999901 away. 999999999999999999999999999901 is smaller: SECOND.",yv:"1000000000000000000000000000002 cách 100 một khoảng 999999999999999999999999999902, còn 1000000000000000000000000000001 cách 100 một khoảng 999999999999999999999999999901. 999999999999999999999999999901 nhỏ hơn: SECOND."}],a4:[{i:`2
7
`,s:1,o:"UP 5",y:"Floor 7 is above floor 2: 7 − 2 = 5 floors up.",yv:"Tầng 7 cao hơn tầng 2: 7 − 2 = 5 tầng đi lên."},{i:`6
1
`,s:1,o:"DOWN 5",y:"Floor 1 is below floor 6: 6 − 1 = 5 floors down.",yv:"Tầng 1 thấp hơn tầng 6: 6 − 1 = 5 tầng đi xuống."},{i:`4
4
`,n:"same floor",o:"STAY",y:"The elevator is already on floor 4: STAY.",yv:"Thang máy đang ở tầng 4 rồi: STAY.",nv:"cùng tầng"},{i:`-2
3
`,n:"from underground",o:"UP 5",y:"Floor 3 is above floor -2: 3 − (-2) = 5 floors up.",yv:"Tầng 3 cao hơn tầng -2: 3 − (-2) = 5 tầng đi lên.",nv:"đi lên từ dưới lòng đất"},{i:`0
-3
`,n:"down to the basement",o:"DOWN 3",y:"Floor -3 is below floor 0: 0 − (-3) = 3 floors down.",yv:"Tầng -3 thấp hơn tầng 0: 0 − (-3) = 3 tầng đi xuống.",nv:"xuống tầng hầm"},{i:`10
9
`,n:"one floor down",o:"DOWN 1",y:"Floor 9 is below floor 10: 10 − 9 = 1 floors down.",yv:"Tầng 9 thấp hơn tầng 10: 10 − 9 = 1 tầng đi xuống.",nv:"xuống một tầng"},{i:`-10
100
`,n:"bottom to top",o:"UP 110",y:"Floor 100 is above floor -10: 100 − (-10) = 110 floors up.",yv:"Tầng 100 cao hơn tầng -10: 100 − (-10) = 110 tầng đi lên.",nv:"từ dưới cùng lên trên cùng"},{i:`-5
-1
`,n:"underground, going up",o:"UP 4",y:"Floor -1 is above floor -5: -1 − (-5) = 4 floors up.",yv:"Tầng -1 cao hơn tầng -5: -1 − (-5) = 4 tầng đi lên.",nv:"dưới lòng đất, đi lên"},{i:`5
0
`,n:"down to floor 0",o:"DOWN 5",y:"Floor 0 is below floor 5: 5 − 0 = 5 floors down.",yv:"Tầng 0 thấp hơn tầng 5: 5 − 0 = 5 tầng đi xuống.",nv:"xuống tầng 0"},{i:`-3
0
`,n:"up to floor 0",o:"UP 3",y:"Floor 0 is above floor -3: 0 − (-3) = 3 floors up.",yv:"Tầng 0 cao hơn tầng -3: 0 − (-3) = 3 tầng đi lên.",nv:"lên tầng 0"},{i:` +02
007 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"UP 5",y:"Floor 7 is above floor 2: 7 − 2 = 5 floors up.",yv:"Tầng 7 cao hơn tầng 2: 7 − 2 = 5 tầng đi lên."},{i:`1,000
7
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`-1000000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"UP 2000000000000000000000000000000",y:"Floor 1000000000000000000000000000000 is above floor -1000000000000000000000000000000: 1000000000000000000000000000000 − (-1000000000000000000000000000000) = 2000000000000000000000000000000 floors up.",yv:"Tầng 1000000000000000000000000000000 cao hơn tầng -1000000000000000000000000000000: 1000000000000000000000000000000 − (-1000000000000000000000000000000) = 2000000000000000000000000000000 tầng đi lên."}],a5:[{i:`4
`,s:1,o:"SPRING",y:"Month 4 is one of 3, 4, 5: SPRING.",yv:"Tháng 4 là một trong các tháng 3, 4, 5: SPRING."},{i:`12
`,s:1,o:"WINTER",y:"Month 12 is one of 12, 1, 2: WINTER. Winter wraps around the new year!",yv:"Tháng 12 là một trong các tháng 12, 1, 2: WINTER. Mùa đông vắt qua cả năm mới!"},{i:`1
`,n:"January",o:"WINTER",y:"Month 1 is one of 12, 1, 2: WINTER.",yv:"Tháng 1 là một trong các tháng 12, 1, 2: WINTER.",nv:"tháng Một"},{i:`2
`,n:"February",o:"WINTER",y:"Month 2 is one of 12, 1, 2: WINTER.",yv:"Tháng 2 là một trong các tháng 12, 1, 2: WINTER.",nv:"tháng Hai"},{i:`3
`,n:"March",o:"SPRING",y:"Month 3 is one of 3, 4, 5: SPRING.",yv:"Tháng 3 là một trong các tháng 3, 4, 5: SPRING.",nv:"tháng Ba"},{i:`5
`,n:"May",o:"SPRING",y:"Month 5 is one of 3, 4, 5: SPRING.",yv:"Tháng 5 là một trong các tháng 3, 4, 5: SPRING.",nv:"tháng Năm"},{i:`6
`,n:"June",o:"SUMMER",y:"Month 6 is one of 6, 7, 8: SUMMER.",yv:"Tháng 6 là một trong các tháng 6, 7, 8: SUMMER.",nv:"tháng Sáu"},{i:`8
`,n:"August",o:"SUMMER",y:"Month 8 is one of 6, 7, 8: SUMMER.",yv:"Tháng 8 là một trong các tháng 6, 7, 8: SUMMER.",nv:"tháng Tám"},{i:`9
`,n:"September",o:"AUTUMN",y:"Month 9 is one of 9, 10, 11: AUTUMN.",yv:"Tháng 9 là một trong các tháng 9, 10, 11: AUTUMN.",nv:"tháng Chín"},{i:`11
`,n:"November",o:"AUTUMN",y:"Month 11 is one of 9, 10, 11: AUTUMN.",yv:"Tháng 11 là một trong các tháng 9, 10, 11: AUTUMN.",nv:"tháng Mười Một"},{i:`0
`,n:"there is no month 0",o:"NONE",y:"There is no month 0, because the months go from 1 to 12: NONE.",yv:"Không có tháng 0, vì các tháng đi từ 1 đến 12: NONE.",nv:"không có tháng 0"},{i:`-1
`,n:"a negative number",o:"NONE",y:"There is no month -1, because the months go from 1 to 12: NONE.",yv:"Không có tháng -1, vì các tháng đi từ 1 đến 12: NONE.",nv:"một số âm"},{i:`13
`,n:"one month too many",o:"NONE",y:"There is no month 13, because the months go from 1 to 12: NONE.",yv:"Không có tháng 13, vì các tháng đi từ 1 đến 12: NONE.",nv:"thừa một tháng"},{i:`-12
`,n:"12 with a minus sign",o:"NONE",y:"There is no month -12, because the months go from 1 to 12: NONE.",yv:"Không có tháng -12, vì các tháng đi từ 1 đến 12: NONE.",nv:"12 có dấu trừ"},{i:` +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"SPRING",y:"Month 4 is one of 3, 4, 5: SPRING.",yv:"Tháng 4 là một trong các tháng 3, 4, 5: SPRING."},{i:`7x
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],a7:[{i:`5
1
9
`,s:1,o:"5",y:"From small to big the numbers are 1, 5, 9. The middle one is 5.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 5, 9. Số ở giữa là 5."},{i:`10
30
20
`,s:1,o:"20",y:"From small to big the numbers are 10, 20, 30. The middle one is 20.",yv:"Xếp từ nhỏ đến lớn, các số là 10, 20, 30. Số ở giữa là 20."},{i:`1
2
3
`,n:"already sorted",o:"2",y:"From small to big the numbers are 1, 2, 3. The middle one is 2.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 2, 3. Số ở giữa là 2.",nv:"đã xếp sẵn"},{i:`3
2
1
`,n:"backwards",o:"2",y:"From small to big the numbers are 1, 2, 3. The middle one is 2.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 2, 3. Số ở giữa là 2.",nv:"xếp ngược"},{i:`2
3
1
`,n:"middle first",o:"2",y:"From small to big the numbers are 1, 2, 3. The middle one is 2.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 2, 3. Số ở giữa là 2.",nv:"số ở giữa đứng đầu"},{i:`2
1
3
`,n:"middle first again",o:"2",y:"From small to big the numbers are 1, 2, 3. The middle one is 2.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 2, 3. Số ở giữa là 2.",nv:"lại là số ở giữa đứng đầu"},{i:`-5
0
5
`,n:"zero in the middle",o:"0",y:"From small to big the numbers are -5, 0, 5. The middle one is 0.",yv:"Xếp từ nhỏ đến lớn, các số là -5, 0, 5. Số ở giữa là 0.",nv:"số 0 ở giữa"},{i:`100
-100
7
`,n:"negative numbers",o:"7",y:"From small to big the numbers are -100, 7, 100. The middle one is 7.",yv:"Xếp từ nhỏ đến lớn, các số là -100, 7, 100. Số ở giữa là 7.",nv:"số âm"},{i:`8
9
1
`,n:"middle at the start",o:"8",y:"From small to big the numbers are 1, 8, 9. The middle one is 8.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 8, 9. Số ở giữa là 8.",nv:"số ở giữa đứng trước"},{i:`-7
-2
-9
`,n:"all three are negative",o:"-7",y:"From small to big the numbers are -9, -7, -2. The middle one is -7.",yv:"Xếp từ nhỏ đến lớn, các số là -9, -7, -2. Số ở giữa là -7.",nv:"cả ba đều âm"},{i:`0
-4
6
`,n:"zero at the start",o:"0",y:"From small to big the numbers are -4, 0, 6. The middle one is 0.",yv:"Xếp từ nhỏ đến lớn, các số là -4, 0, 6. Số ở giữa là 0.",nv:"số 0 đứng đầu"},{i:`3
8
0
`,n:"zero at the end",o:"3",y:"From small to big the numbers are 0, 3, 8. The middle one is 3.",yv:"Xếp từ nhỏ đến lớn, các số là 0, 3, 8. Số ở giữa là 3.",nv:"số 0 đứng cuối"},{i:` +05
001 
 +09
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"5",y:"From small to big the numbers are 1, 5, 9. The middle one is 5.",yv:"Xếp từ nhỏ đến lớn, các số là 1, 5, 9. Số ở giữa là 5."},{i:`ten
1
9
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
-1000000000000000000000000000000
999999999999999999999999999999
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"999999999999999999999999999999",y:"From small to big the numbers are -1000000000000000000000000000000, 999999999999999999999999999999, 1000000000000000000000000000000. The middle one is 999999999999999999999999999999.",yv:"Xếp từ nhỏ đến lớn, các số là -1000000000000000000000000000000, 999999999999999999999999999999, 1000000000000000000000000000000. Số ở giữa là 999999999999999999999999999999."}],a8:[{i:`1
3
`,s:1,o:"FIRST",y:"The first player’s rock beats scissors: FIRST.",yv:"Búa của người thứ nhất thắng kéo: FIRST."},{i:`1
2
`,s:1,o:"SECOND",y:"The second player’s paper beats rock: SECOND.",yv:"Bao của người thứ hai thắng búa: SECOND."},{i:`2
2
`,n:"a draw",o:"DRAW",y:"Both show paper: DRAW.",yv:"Cả hai đều ra bao: DRAW.",nv:"hòa"},{i:`3
2
`,n:"scissors and paper",o:"FIRST",y:"The first player’s scissors beats paper: FIRST.",yv:"Kéo của người thứ nhất thắng bao: FIRST.",nv:"kéo gặp bao"},{i:`2
1
`,n:"paper and rock",o:"FIRST",y:"The first player’s paper beats rock: FIRST.",yv:"Bao của người thứ nhất thắng búa: FIRST.",nv:"bao gặp búa"},{i:`3
1
`,n:"scissors and rock",o:"SECOND",y:"The second player’s rock beats scissors: SECOND.",yv:"Búa của người thứ hai thắng kéo: SECOND.",nv:"kéo gặp búa"},{i:`2
3
`,n:"paper and scissors",o:"SECOND",y:"The second player’s scissors beats paper: SECOND.",yv:"Kéo của người thứ hai thắng bao: SECOND.",nv:"bao gặp kéo"},{i:`1
1
`,n:"two rocks",o:"DRAW",y:"Both show rock: DRAW.",yv:"Cả hai đều ra búa: DRAW.",nv:"hai cái búa"},{i:`3
3
`,n:"two scissors",o:"DRAW",y:"Both show scissors: DRAW.",yv:"Cả hai đều ra kéo: DRAW.",nv:"hai cái kéo"},{i:` +01
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"FIRST",y:"The first player’s rock beats scissors: FIRST.",yv:"Búa của người thứ nhất thắng kéo: FIRST."},{i:`12a
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],a16:[{i:`1
1
`,s:1,o:"BLACK",y:"1 + 1 = 2 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.",yv:"1 + 1 = 2 là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK."},{i:`2
1
`,s:1,o:"WHITE",y:"2 + 1 = 3 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"2 + 1 = 3 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE."},{i:`8
8
`,n:"even and even",o:"BLACK",y:"8 + 8 = 16 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.",yv:"8 + 8 = 16 là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK.",nv:"chẵn và chẵn"},{i:`1
8
`,n:"far up",o:"WHITE",y:"1 + 8 = 9 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"1 + 8 = 9 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.",nv:"ở trên cao"},{i:`8
1
`,n:"far to the right",o:"WHITE",y:"8 + 1 = 9 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"8 + 1 = 9 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.",nv:"xa về bên phải"},{i:`4
5
`,n:"even and odd",o:"WHITE",y:"4 + 5 = 9 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"4 + 5 = 9 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.",nv:"chẵn và lẻ"},{i:`3
5
`,n:"odd and odd",o:"BLACK",y:"3 + 5 = 8 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.",yv:"3 + 5 = 8 là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK.",nv:"lẻ và lẻ"},{i:`5
2
`,n:"odd and even",o:"WHITE",y:"5 + 2 = 7 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"5 + 2 = 7 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.",nv:"lẻ và chẵn"},{i:`0
0
`,n:"column 0 and row 0",o:"BLACK",y:"0 + 0 = 0 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.",yv:"0 + 0 = 0 là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK.",nv:"cột 0 và hàng 0"},{i:`-3
2
`,n:"left of column 0",o:"WHITE",y:"-3 + 2 = -1 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"-3 + 2 = -1 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.",nv:"bên trái cột 0"},{i:`-5
-7
`,n:"two negative numbers",o:"BLACK",y:"-5 + (-7) = -12 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.",yv:"-5 + (-7) = -12 là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK.",nv:"hai số âm"},{i:`0
-1
`,n:"below row 0",o:"WHITE",y:"0 + (-1) = -1 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE.",yv:"0 + (-1) = -1 là số lẻ, khác với 1 + 1 = 2 của ô đen (1, 1): WHITE.",nv:"bên dưới hàng 0"},{i:` +01
001 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"BLACK",y:"1 + 1 = 2 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.",yv:"1 + 1 = 2 là số chẵn, giống 1 + 1 = 2 của ô đen (1, 1): BLACK."},{i:`3+4
1
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],a6:[{i:`9
5
`,s:1,o:"14 AFTERNOON",y:"9 + 5 = 14. Hour 14 is from 12 to 17: 14 AFTERNOON.",yv:"9 + 5 = 14. 14 giờ nằm trong khoảng từ 12 đến 17: 14 AFTERNOON."},{i:`20
6
`,s:1,o:"2 NIGHT",y:"20 + 6 = 26 goes past midnight: 26 % 24 = 2. Hour 2 is from 22 to 4: 2 NIGHT.",yv:"20 + 6 = 26 đã qua nửa đêm: 26 % 24 = 2. 2 giờ nằm trong khoảng từ 22 đến 4: 2 NIGHT."},{i:`0
0
`,n:"midnight",o:"0 NIGHT",y:"0 + 0 = 0. Hour 0 is from 22 to 4: 0 NIGHT.",yv:"0 + 0 = 0. 0 giờ nằm trong khoảng từ 22 đến 4: 0 NIGHT.",nv:"nửa đêm"},{i:`4
1
`,n:"exactly 5",o:"5 MORNING",y:"4 + 1 = 5. Hour 5 is from 5 to 11: 5 MORNING.",yv:"4 + 1 = 5. 5 giờ nằm trong khoảng từ 5 đến 11: 5 MORNING.",nv:"đúng 5 giờ"},{i:`11
1
`,n:"exactly noon",o:"12 AFTERNOON",y:"11 + 1 = 12. Hour 12 is from 12 to 17: 12 AFTERNOON.",yv:"11 + 1 = 12. 12 giờ nằm trong khoảng từ 12 đến 17: 12 AFTERNOON.",nv:"đúng giữa trưa"},{i:`17
1
`,n:"exactly 18",o:"18 EVENING",y:"17 + 1 = 18. Hour 18 is from 18 to 21: 18 EVENING.",yv:"17 + 1 = 18. 18 giờ nằm trong khoảng từ 18 đến 21: 18 EVENING.",nv:"đúng 18 giờ"},{i:`21
1
`,n:"exactly 22",o:"22 NIGHT",y:"21 + 1 = 22. Hour 22 is from 22 to 4: 22 NIGHT.",yv:"21 + 1 = 22. 22 giờ nằm trong khoảng từ 22 đến 4: 22 NIGHT.",nv:"đúng 22 giờ"},{i:`23
48
`,n:"two whole days later",o:"23 NIGHT",y:"23 + 48 = 71 goes past midnight: 71 % 24 = 23. Hour 23 is from 22 to 4: 23 NIGHT.",yv:"23 + 48 = 71 đã qua nửa đêm: 71 % 24 = 23. 23 giờ nằm trong khoảng từ 22 đến 4: 23 NIGHT.",nv:"tròn hai ngày sau"},{i:`10
30
`,n:"more than a day",o:"16 AFTERNOON",y:"10 + 30 = 40 goes past midnight: 40 % 24 = 16. Hour 16 is from 12 to 17: 16 AFTERNOON.",yv:"10 + 30 = 40 đã qua nửa đêm: 40 % 24 = 16. 16 giờ nằm trong khoảng từ 12 đến 17: 16 AFTERNOON.",nv:"hơn một ngày"},{i:`3
0
`,n:"no hours added",o:"3 NIGHT",y:"3 + 0 = 3. Hour 3 is from 22 to 4: 3 NIGHT.",yv:"3 + 0 = 3. 3 giờ nằm trong khoảng từ 22 đến 4: 3 NIGHT.",nv:"không cộng thêm giờ nào"},{i:`3
-5
`,n:"back before midnight",o:"22 NIGHT",y:"3 − 5 = -2 goes back before midnight: -2 % 24 = 22. Hour 22 is from 22 to 4: 22 NIGHT.",yv:"3 − 5 = -2 lùi về trước nửa đêm: -2 % 24 = 22. 22 giờ nằm trong khoảng từ 22 đến 4: 22 NIGHT.",nv:"lùi về trước nửa đêm"},{i:`12
-1
`,n:"one hour earlier",o:"11 MORNING",y:"12 − 1 = 11. Hour 11 is from 5 to 11: 11 MORNING.",yv:"12 − 1 = 11. 11 giờ nằm trong khoảng từ 5 đến 11: 11 MORNING.",nv:"một giờ trước"},{i:`0
-24
`,n:"exactly one day earlier",o:"0 NIGHT",y:"0 − 24 = -24 goes back before midnight: -24 % 24 = 0. Hour 0 is from 22 to 4: 0 NIGHT.",yv:"0 − 24 = -24 lùi về trước nửa đêm: -24 % 24 = 0. 0 giờ nằm trong khoảng từ 22 đến 4: 0 NIGHT.",nv:"đúng một ngày trước"},{i:`10
-50
`,n:"more than two days earlier",o:"8 MORNING",y:"10 − 50 = -40 goes back before midnight: -40 % 24 = 8. Hour 8 is from 5 to 11: 8 MORNING.",yv:"10 − 50 = -40 lùi về trước nửa đêm: -40 % 24 = 8. 8 giờ nằm trong khoảng từ 5 đến 11: 8 MORNING.",nv:"hơn hai ngày trước"},{i:` +09
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"14 AFTERNOON",y:"9 + 5 = 14. Hour 14 is from 12 to 17: 14 AFTERNOON.",yv:"9 + 5 = 14. 14 giờ nằm trong khoảng từ 12 đến 17: 14 AFTERNOON."},{i:`1,000
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`9
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`9
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],a11:[{i:`3
5
`,s:1,o:"1",y:"x = 3 is positive and y = 5 is positive: quadrant 1.",yv:"x = 3 là số dương và y = 5 là số dương: góc phần tư 1."},{i:`-2
-7
`,s:1,o:"3",y:"x = -2 is negative and y = -7 is negative: quadrant 3.",yv:"x = -2 là số âm và y = -7 là số âm: góc phần tư 3."},{i:`-4
6
`,n:"left and up",o:"2",y:"x = -4 is negative and y = 6 is positive: quadrant 2.",yv:"x = -4 là số âm và y = 6 là số dương: góc phần tư 2.",nv:"bên trái và phía trên"},{i:`8
-1
`,n:"right and down",o:"4",y:"x = 8 is positive and y = -1 is negative: quadrant 4.",yv:"x = 8 là số dương và y = -1 là số âm: góc phần tư 4.",nv:"bên phải và phía dưới"},{i:`0
5
`,n:"on the y-axis",o:"AXIS",y:"x = 0, so the treasure lies on the y-axis road: AXIS.",yv:"x = 0, nên kho báu nằm trên con đường trục y: AXIS.",nv:"trên trục y"},{i:`7
0
`,n:"on the x-axis",o:"AXIS",y:"y = 0, so the treasure lies on the x-axis road: AXIS.",yv:"y = 0, nên kho báu nằm trên con đường trục x: AXIS.",nv:"trên trục x"},{i:`0
0
`,n:"the crossroads",o:"AXIS",y:"x = 0 and y = 0: the treasure is right at the crossroads, on both roads: AXIS.",yv:"x = 0 và y = 0: kho báu nằm ngay ngã tư, trên cả hai con đường: AXIS.",nv:"ngay ngã tư"},{i:`-1
1
`,n:"close to the center",o:"2",y:"x = -1 is negative and y = 1 is positive: quadrant 2.",yv:"x = -1 là số âm và y = 1 là số dương: góc phần tư 2.",nv:"gần tâm"},{i:`1
-1
`,n:"close to the center again",o:"4",y:"x = 1 is positive and y = -1 is negative: quadrant 4.",yv:"x = 1 là số dương và y = -1 là số âm: góc phần tư 4.",nv:"lại gần tâm"},{i:` +03
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"1",y:"x = 3 is positive and y = 5 is positive: quadrant 1.",yv:"x = 3 là số dương và y = 5 là số dương: góc phần tư 1."},{i:`7x
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`-1000000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"2",y:"x = -1000000000000000000000000000000 is negative and y = 1000000000000000000000000000000 is positive: quadrant 2.",yv:"x = -1000000000000000000000000000000 là số âm và y = 1000000000000000000000000000000 là số dương: góc phần tư 2."}],a12:[{i:`10
6
3
2
`,s:1,o:"INSIDE",y:"0 < 3 < 10 and 0 < 2 < 6, so the seed is strictly inside: INSIDE.",yv:"0 < 3 < 10 và 0 < 2 < 6, nên hạt giống nằm hẳn bên trong: INSIDE."},{i:`10
6
10
4
`,s:1,o:"BORDER",y:"The seed is not outside, and x = 10 (right edge): BORDER.",yv:"Hạt giống không nằm ngoài, và x = 10 (mép phải): BORDER."},{i:`10
6
11
4
`,n:"just right of the bed",o:"OUTSIDE",y:"x = 11 is more than W = 10, so the seed is right of the bed: OUTSIDE.",yv:"x = 11 lớn hơn W = 10, nên hạt giống ở bên phải luống: OUTSIDE.",nv:"ngay bên phải luống"},{i:`10
6
0
0
`,n:"a corner",o:"BORDER",y:"The seed is not outside, and x = 0 (left edge) and y = 0 (bottom edge): BORDER.",yv:"Hạt giống không nằm ngoài, và x = 0 (mép trái) và y = 0 (mép dưới): BORDER.",nv:"một góc"},{i:`10
6
5
6
`,n:"the top edge",o:"BORDER",y:"The seed is not outside, and y = 6 (top edge): BORDER.",yv:"Hạt giống không nằm ngoài, và y = 6 (mép trên): BORDER.",nv:"mép trên"},{i:`10
6
-1
3
`,n:"left of the bed",o:"OUTSIDE",y:"x = -1 is less than 0, so the seed is left of the bed: OUTSIDE.",yv:"x = -1 nhỏ hơn 0, nên hạt giống ở bên trái luống: OUTSIDE.",nv:"bên trái luống"},{i:`10
6
5
7
`,n:"just above the bed",o:"OUTSIDE",y:"y = 7 is more than H = 6, so the seed is above the bed: OUTSIDE.",yv:"y = 7 lớn hơn H = 6, nên hạt giống ở phía trên luống: OUTSIDE.",nv:"ngay phía trên luống"},{i:`4
4
2
2
`,n:"the center",o:"INSIDE",y:"0 < 2 < 4 and 0 < 2 < 4, so the seed is strictly inside: INSIDE.",yv:"0 < 2 < 4 và 0 < 2 < 4, nên hạt giống nằm hẳn bên trong: INSIDE.",nv:"chính giữa"},{i:`10
6
12
-3
`,n:"far away",o:"OUTSIDE",y:"x = 12 is more than W = 10, so the seed is right of the bed: OUTSIDE.",yv:"x = 12 lớn hơn W = 10, nên hạt giống ở bên phải luống: OUTSIDE.",nv:"ở rất xa"},{i:`10
6
0
8
`,n:"in line with the left edge, but too high",o:"OUTSIDE",y:"y = 8 is more than H = 6, so the seed is above the bed: OUTSIDE.",yv:"y = 8 lớn hơn H = 6, nên hạt giống ở phía trên luống: OUTSIDE.",nv:"thẳng hàng với mép trái, nhưng quá cao"},{i:`10
6
0
3
`,n:"the left edge",o:"BORDER",y:"The seed is not outside, and x = 0 (left edge): BORDER.",yv:"Hạt giống không nằm ngoài, và x = 0 (mép trái): BORDER.",nv:"mép trái"},{i:`10
6
5
0
`,n:"the bottom edge",o:"BORDER",y:"The seed is not outside, and y = 0 (bottom edge): BORDER.",yv:"Hạt giống không nằm ngoài, và y = 0 (mép dưới): BORDER.",nv:"mép dưới"},{i:`10
6
4
-2
`,n:"below the bed",o:"OUTSIDE",y:"y = -2 is less than 0, so the seed is below the bed: OUTSIDE.",yv:"y = -2 nhỏ hơn 0, nên hạt giống ở phía dưới luống: OUTSIDE.",nv:"phía dưới luống"},{i:` +010
006 
 +03
002 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"INSIDE",y:"0 < 3 < 10 and 0 < 2 < 6, so the seed is strictly inside: INSIDE.",yv:"0 < 3 < 10 và 0 < 2 < 6, nên hạt giống nằm hẳn bên trong: INSIDE."},{i:`one
6
3
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
6
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
6
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1000000000000000000000000000000
999999999999999999999999999999
1
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"INSIDE",y:"0 < 999999999999999999999999999999 < 1000000000000000000000000000000 and 0 < 1 < 1000000000000000000000000000000, so the seed is strictly inside: INSIDE.",yv:"0 < 999999999999999999999999999999 < 1000000000000000000000000000000 và 0 < 1 < 1000000000000000000000000000000, nên hạt giống nằm hẳn bên trong: INSIDE."},{i:`1000000000000000000000000000000
1000000000000000000000000000000
1000000000000000000000000000000
5
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"BORDER",y:"The seed is not outside, and x = 1000000000000000000000000000000 (right edge): BORDER.",yv:"Hạt giống không nằm ngoài, và x = 1000000000000000000000000000000 (mép phải): BORDER."}],a9:[{i:`3
4
5
`,s:1,o:"YES",y:"Even the two shortest sticks, 3 + 4 = 7, are longer than the longest one, 5. Every check passes: YES.",yv:"Ngay cả hai que ngắn nhất, 3 + 4 = 7, cũng dài hơn que dài nhất là 5. Mọi phép kiểm tra đều đúng: YES."},{i:`1
2
5
`,s:1,o:"NO",y:"The two shorter sticks give only 1 + 2 = 3, less than the longest stick, 5. They can’t meet: NO.",yv:"Hai que ngắn hơn cộng lại chỉ được 1 + 2 = 3, ngắn hơn que dài nhất là 5. Chúng không chạm được vào nhau: NO."},{i:`1
2
3
`,n:"a flat triangle",o:"NO",y:"The two shorter sticks give 1 + 2 = 3, exactly the longest stick. The triangle would be flat: NO.",yv:"Hai que ngắn hơn cộng lại được 1 + 2 = 3, đúng bằng que dài nhất. Tam giác sẽ bị dẹt: NO.",nv:"tam giác dẹt"},{i:`5
5
5
`,n:"all equal",o:"YES",y:"Even the two shortest sticks, 5 + 5 = 10, are longer than the longest one, 5. Every check passes: YES.",yv:"Ngay cả hai que ngắn nhất, 5 + 5 = 10, cũng dài hơn que dài nhất là 5. Mọi phép kiểm tra đều đúng: YES.",nv:"cả ba bằng nhau"},{i:`10
1
1
`,n:"long first stick",o:"NO",y:"The two shorter sticks give only 1 + 1 = 2, less than the longest stick, 10. They can’t meet: NO.",yv:"Hai que ngắn hơn cộng lại chỉ được 1 + 1 = 2, ngắn hơn que dài nhất là 10. Chúng không chạm được vào nhau: NO.",nv:"que đầu dài"},{i:`1
10
1
`,n:"long middle stick",o:"NO",y:"The two shorter sticks give only 1 + 1 = 2, less than the longest stick, 10. They can’t meet: NO.",yv:"Hai que ngắn hơn cộng lại chỉ được 1 + 1 = 2, ngắn hơn que dài nhất là 10. Chúng không chạm được vào nhau: NO.",nv:"que giữa dài"},{i:`2
2
3
`,n:"two equal sticks",o:"YES",y:"Even the two shortest sticks, 2 + 2 = 4, are longer than the longest one, 3. Every check passes: YES.",yv:"Ngay cả hai que ngắn nhất, 2 + 2 = 4, cũng dài hơn que dài nhất là 3. Mọi phép kiểm tra đều đúng: YES.",nv:"hai que bằng nhau"},{i:`7
3
5
`,n:"mixed order",o:"YES",y:"Even the two shortest sticks, 3 + 5 = 8, are longer than the longest one, 7. Every check passes: YES.",yv:"Ngay cả hai que ngắn nhất, 3 + 5 = 8, cũng dài hơn que dài nhất là 7. Mọi phép kiểm tra đều đúng: YES.",nv:"thứ tự lộn xộn"},{i:`100
50
49
`,n:"just too short",o:"NO",y:"The two shorter sticks give only 49 + 50 = 99, less than the longest stick, 100. They can’t meet: NO.",yv:"Hai que ngắn hơn cộng lại chỉ được 49 + 50 = 99, ngắn hơn que dài nhất là 100. Chúng không chạm được vào nhau: NO.",nv:"thiếu một chút"},{i:`0
5
5
`,n:"a length of 0",o:"NO",y:"A stick is longer than 0, so 0 is no real length. The checks notice it: 0 + 5 = 5 is not more than 5. NO.",yv:"Que nào cũng phải dài hơn 0, nên 0 không phải là độ dài thật. Các phép kiểm tra nhận ra điều đó: 0 + 5 = 5, không lớn hơn 5. NO.",nv:"một độ dài bằng 0"},{i:`-3
4
5
`,n:"a negative length",o:"NO",y:"A stick is longer than 0, so -3 is no real length. The checks notice it: -3 + 4 = 1 is not more than 5. NO.",yv:"Que nào cũng phải dài hơn 0, nên -3 không phải là độ dài thật. Các phép kiểm tra nhận ra điều đó: -3 + 4 = 1, không lớn hơn 5. NO.",nv:"một độ dài âm"},{i:`0
0
0
`,n:"only zeros",o:"NO",y:"A stick is longer than 0, so 0 is no real length. The checks notice it: 0 + 0 = 0 is not more than 0. NO.",yv:"Que nào cũng phải dài hơn 0, nên 0 không phải là độ dài thật. Các phép kiểm tra nhận ra điều đó: 0 + 0 = 0, không lớn hơn 0. NO.",nv:"toàn số 0"},{i:`-4
-4
-4
`,n:"equal, but negative",o:"NO",y:"A stick is longer than 0, so -4 is no real length. The checks notice it: -4 + (-4) = -8 is not more than -4. NO.",yv:"Que nào cũng phải dài hơn 0, nên -4 không phải là độ dài thật. Các phép kiểm tra nhận ra điều đó: -4 + (-4) = -8, không lớn hơn -4. NO.",nv:"bằng nhau, nhưng là số âm"},{i:` +03
004 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"Even the two shortest sticks, 3 + 4 = 7, are longer than the longest one, 5. Every check passes: YES.",yv:"Ngay cả hai que ngắn nhất, 3 + 4 = 7, cũng dài hơn que dài nhất là 5. Mọi phép kiểm tra đều đúng: YES."},{i:`abc
4
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
4
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
4
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`500000000000000000000000000000
500000000000000000000000000001
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"Even the two shortest sticks, 500000000000000000000000000000 + 500000000000000000000000000001 = 1000000000000000000000000000001, are longer than the longest one, 1000000000000000000000000000000. Every check passes: YES.",yv:"Ngay cả hai que ngắn nhất, 500000000000000000000000000000 + 500000000000000000000000000001 = 1000000000000000000000000000001, cũng dài hơn que dài nhất là 1000000000000000000000000000000. Mọi phép kiểm tra đều đúng: YES."},{i:`500000000000000000000000000000
500000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"The two shorter sticks give 500000000000000000000000000000 + 500000000000000000000000000000 = 1000000000000000000000000000000, exactly the longest stick. The triangle would be flat: NO.",yv:"Hai que ngắn hơn cộng lại được 500000000000000000000000000000 + 500000000000000000000000000000 = 1000000000000000000000000000000, đúng bằng que dài nhất. Tam giác sẽ bị dẹt: NO."}],a10:[{i:`5
5
5
`,s:1,o:"EQUILATERAL",y:"All three sides are 5: EQUILATERAL.",yv:"Cả ba cạnh đều bằng 5: EQUILATERAL."},{i:`3
4
5
`,s:1,o:"SCALENE",y:"It is a real triangle (3 + 4 > 5), and all three sides are different: SCALENE.",yv:"Đây là một tam giác thật (3 + 4 > 5), và cả ba cạnh đều khác nhau: SCALENE."},{i:`5
5
8
`,n:"two equal sides",o:"ISOSCELES",y:"It is a real triangle (5 + 5 > 8), and exactly two sides are equal (5 and 5): ISOSCELES.",yv:"Đây là một tam giác thật (5 + 5 > 8), và có đúng hai cạnh bằng nhau (5 và 5): ISOSCELES.",nv:"hai cạnh bằng nhau"},{i:`8
5
5
`,n:"equal sides at the end",o:"ISOSCELES",y:"It is a real triangle (5 + 5 > 8), and exactly two sides are equal (5 and 5): ISOSCELES.",yv:"Đây là một tam giác thật (5 + 5 > 8), và có đúng hai cạnh bằng nhau (5 và 5): ISOSCELES.",nv:"hai cạnh bằng nhau ở cuối"},{i:`5
8
5
`,n:"equal sides apart",o:"ISOSCELES",y:"It is a real triangle (5 + 5 > 8), and exactly two sides are equal (5 and 5): ISOSCELES.",yv:"Đây là một tam giác thật (5 + 5 > 8), và có đúng hai cạnh bằng nhau (5 và 5): ISOSCELES.",nv:"hai cạnh bằng nhau nằm cách nhau"},{i:`2
2
4
`,n:"flat, with two equal sides",o:"NONE",y:"The two shorter sides give 2 + 2 = 4, which is not more than 4. No triangle: NONE.",yv:"Hai cạnh ngắn hơn cộng lại được 2 + 2 = 4, không lớn hơn 4. Không có tam giác: NONE.",nv:"dẹt, có hai cạnh bằng nhau"},{i:`1
2
10
`,n:"no triangle",o:"NONE",y:"The two shorter sides give 1 + 2 = 3, which is not more than 10. No triangle: NONE.",yv:"Hai cạnh ngắn hơn cộng lại được 1 + 2 = 3, không lớn hơn 10. Không có tam giác: NONE.",nv:"không phải tam giác"},{i:`6
7
8
`,n:"all different",o:"SCALENE",y:"It is a real triangle (6 + 7 > 8), and all three sides are different: SCALENE.",yv:"Đây là một tam giác thật (6 + 7 > 8), và cả ba cạnh đều khác nhau: SCALENE.",nv:"cả ba khác nhau"},{i:`10
10
1
`,n:"tall and thin",o:"ISOSCELES",y:"It is a real triangle (1 + 10 > 10), and exactly two sides are equal (10 and 10): ISOSCELES.",yv:"Đây là một tam giác thật (1 + 10 > 10), và có đúng hai cạnh bằng nhau (10 và 10): ISOSCELES.",nv:"cao và mảnh"},{i:`0
0
0
`,n:"equal, but all 0",o:"NONE",y:"A side is longer than 0, so 0 is no real length. No triangle: NONE.",yv:"Cạnh nào cũng phải dài hơn 0, nên 0 không phải là độ dài thật. Không có tam giác: NONE.",nv:"bằng nhau, nhưng đều là 0"},{i:`-5
-5
-5
`,n:"equal, but negative",o:"NONE",y:"A side is longer than 0, so -5 is no real length. No triangle: NONE.",yv:"Cạnh nào cũng phải dài hơn 0, nên -5 không phải là độ dài thật. Không có tam giác: NONE.",nv:"bằng nhau, nhưng là số âm"},{i:`0
7
7
`,n:"one side is 0",o:"NONE",y:"A side is longer than 0, so 0 is no real length. No triangle: NONE.",yv:"Cạnh nào cũng phải dài hơn 0, nên 0 không phải là độ dài thật. Không có tam giác: NONE.",nv:"một cạnh bằng 0"},{i:`-3
4
5
`,n:"a negative length",o:"NONE",y:"A side is longer than 0, so -3 is no real length. No triangle: NONE.",yv:"Cạnh nào cũng phải dài hơn 0, nên -3 không phải là độ dài thật. Không có tam giác: NONE.",nv:"một độ dài âm"},{i:` +05
005 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"EQUILATERAL",y:"All three sides are 5: EQUILATERAL.",yv:"Cả ba cạnh đều bằng 5: EQUILATERAL."},{i:`ten
5
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
5
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
5
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
999999999999999999999999999999
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"ISOSCELES",y:"It is a real triangle (999999999999999999999999999999 + 1000000000000000000000000000000 > 1000000000000000000000000000000), and exactly two sides are equal (1000000000000000000000000000000 and 1000000000000000000000000000000): ISOSCELES.",yv:"Đây là một tam giác thật (999999999999999999999999999999 + 1000000000000000000000000000000 > 1000000000000000000000000000000), và có đúng hai cạnh bằng nhau (1000000000000000000000000000000 và 1000000000000000000000000000000): ISOSCELES."}],a13:[{i:`70
60
50
`,s:1,o:"PASS",y:"Not honors (a score is below 90), but the total 70 + 60 + 50 = 180 is at least 150 and no score is below 30: PASS.",yv:"Không xuất sắc (có điểm dưới 90), nhưng tổng 70 + 60 + 50 = 180 ít nhất là 150 và không có điểm nào dưới 30: PASS."},{i:`95
92
90
`,s:1,o:"HONORS",y:"The lowest score is 90, so every score is at least 90: HONORS.",yv:"Điểm thấp nhất là 90, nên mọi điểm đều từ 90 trở lên: HONORS."},{i:`100
100
20
`,n:"one very low score",o:"FAIL",y:"One score, 20, is below 30. That is a FAIL, even though the total is 220.",yv:"Có một điểm, 20, dưới 30. Như vậy là FAIL, dù tổng điểm là 220.",nv:"một điểm rất thấp"},{i:`50
50
50
`,n:"total exactly 150",o:"PASS",y:"Not honors (a score is below 90), but the total 50 + 50 + 50 = 150 is at least 150 and no score is below 30: PASS.",yv:"Không xuất sắc (có điểm dưới 90), nhưng tổng 50 + 50 + 50 = 150 ít nhất là 150 và không có điểm nào dưới 30: PASS.",nv:"tổng đúng 150"},{i:`50
50
49
`,n:"total 149",o:"FAIL",y:"Not honors (a score is below 90), and the total 50 + 50 + 49 = 149 is less than 150: FAIL.",yv:"Không xuất sắc (có điểm dưới 90), và tổng 50 + 50 + 49 = 149 nhỏ hơn 150: FAIL.",nv:"tổng 149"},{i:`30
60
60
`,n:"lowest exactly 30",o:"PASS",y:"Not honors (a score is below 90), but the total 30 + 60 + 60 = 150 is at least 150 and no score is below 30: PASS.",yv:"Không xuất sắc (có điểm dưới 90), nhưng tổng 30 + 60 + 60 = 150 ít nhất là 150 và không có điểm nào dưới 30: PASS.",nv:"điểm thấp nhất đúng 30"},{i:`90
90
89
`,n:"almost honors",o:"PASS",y:"Not honors (a score is below 90), but the total 90 + 90 + 89 = 269 is at least 150 and no score is below 30: PASS.",yv:"Không xuất sắc (có điểm dưới 90), nhưng tổng 90 + 90 + 89 = 269 ít nhất là 150 và không có điểm nào dưới 30: PASS.",nv:"suýt xuất sắc"},{i:`29
100
100
`,n:"lowest 29",o:"FAIL",y:"One score, 29, is below 30. That is a FAIL, even though the total is 229.",yv:"Có một điểm, 29, dưới 30. Như vậy là FAIL, dù tổng điểm là 229.",nv:"điểm thấp nhất là 29"},{i:`90
90
90
`,n:"exactly 90s",o:"HONORS",y:"The lowest score is 90, so every score is at least 90: HONORS.",yv:"Điểm thấp nhất là 90, nên mọi điểm đều từ 90 trở lên: HONORS.",nv:"toàn điểm 90"},{i:`0
100
100
`,n:"a score of 0",o:"FAIL",y:"One score, 0, is below 30. That is a FAIL, even though the total is 200.",yv:"Có một điểm, 0, dưới 30. Như vậy là FAIL, dù tổng điểm là 200.",nv:"một điểm 0"},{i:`100
-10
100
`,n:"a negative score",o:"FAIL",y:"One score, -10, is below 30. That is a FAIL, even though the total is 190.",yv:"Có một điểm, -10, dưới 30. Như vậy là FAIL, dù tổng điểm là 190.",nv:"một điểm âm"},{i:`0
0
0
`,n:"only zeros",o:"FAIL",y:"One score, 0, is below 30. That is a FAIL.",yv:"Có một điểm, 0, dưới 30. Như vậy là FAIL.",nv:"toàn điểm 0"},{i:`-95
-90
-100
`,n:"all negative",o:"FAIL",y:"One score, -100, is below 30. That is a FAIL.",yv:"Có một điểm, -100, dưới 30. Như vậy là FAIL.",nv:"toàn điểm âm"},{i:` +070
0060 
 +050
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"PASS",y:"Not honors (a score is below 90), but the total 70 + 60 + 50 = 180 is at least 150 and no score is below 30: PASS.",yv:"Không xuất sắc (có điểm dưới 90), nhưng tổng 70 + 60 + 50 = 180 ít nhất là 150 và không có điểm nào dưới 30: PASS."},{i:`12a
60
50
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`70
60
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`70
60
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],a18:[{i:`5
14
`,s:1,o:"9",y:"5 km is 3 km more than 2: 3 + 2 × 3 = 9 coins. Hour 14 is daytime, so it stays 9.",yv:"5 km dài hơn 2 km là 3 km: 3 + 2 × 3 = 9 xu. 14 giờ là ban ngày, nên giữ nguyên 9."},{i:`1
23
`,s:1,o:"6",y:"1 km is within the first 2 km: 3 coins. Hour 23 is night, so it doubles: 6.",yv:"1 km nằm trong 2 km đầu tiên: 3 xu. 23 giờ là ban đêm, nên tính gấp đôi: 6."},{i:`2
12
`,n:"exactly 2 km",o:"3",y:"2 km is within the first 2 km: 3 coins. Hour 12 is daytime, so it stays 3.",yv:"2 km nằm trong 2 km đầu tiên: 3 xu. 12 giờ là ban ngày, nên giữ nguyên 3.",nv:"đúng 2 km"},{i:`3
6
`,n:"hour 6 is daytime",o:"5",y:"3 km is 1 km more than 2: 3 + 2 × 1 = 5 coins. Hour 6 is daytime, so it stays 5.",yv:"3 km dài hơn 2 km là 1 km: 3 + 2 × 1 = 5 xu. 6 giờ là ban ngày, nên giữ nguyên 5.",nv:"6 giờ là ban ngày"},{i:`3
5
`,n:"hour 5 is night",o:"10",y:"3 km is 1 km more than 2: 3 + 2 × 1 = 5 coins. Hour 5 is night, so it doubles: 10.",yv:"3 km dài hơn 2 km là 1 km: 3 + 2 × 1 = 5 xu. 5 giờ là ban đêm, nên tính gấp đôi: 10.",nv:"5 giờ là ban đêm"},{i:`10
22
`,n:"hour 22 is night",o:"38",y:"10 km is 8 km more than 2: 3 + 2 × 8 = 19 coins. Hour 22 is night, so it doubles: 38.",yv:"10 km dài hơn 2 km là 8 km: 3 + 2 × 8 = 19 xu. 22 giờ là ban đêm, nên tính gấp đôi: 38.",nv:"22 giờ là ban đêm"},{i:`10
21
`,n:"hour 21 is daytime",o:"19",y:"10 km is 8 km more than 2: 3 + 2 × 8 = 19 coins. Hour 21 is daytime, so it stays 19.",yv:"10 km dài hơn 2 km là 8 km: 3 + 2 × 8 = 19 xu. 21 giờ là ban ngày, nên giữ nguyên 19.",nv:"21 giờ là ban ngày"},{i:`1
0
`,n:"midnight",o:"6",y:"1 km is within the first 2 km: 3 coins. Hour 0 is night, so it doubles: 6.",yv:"1 km nằm trong 2 km đầu tiên: 3 xu. 0 giờ là ban đêm, nên tính gấp đôi: 6.",nv:"nửa đêm"},{i:`20
13
`,n:"a long ride",o:"39",y:"20 km is 18 km more than 2: 3 + 2 × 18 = 39 coins. Hour 13 is daytime, so it stays 39.",yv:"20 km dài hơn 2 km là 18 km: 3 + 2 × 18 = 39 xu. 13 giờ là ban ngày, nên giữ nguyên 39.",nv:"một cuốc xe dài"},{i:`0
12
`,n:"in and out again",o:"3",y:"0 km is within the first 2 km: 3 coins. Hour 12 is daytime, so it stays 3.",yv:"0 km nằm trong 2 km đầu tiên: 3 xu. 12 giờ là ban ngày, nên giữ nguyên 3.",nv:"lên xe rồi xuống luôn"},{i:`0
3
`,n:"in and out again, at night",o:"6",y:"0 km is within the first 2 km: 3 coins. Hour 3 is night, so it doubles: 6.",yv:"0 km nằm trong 2 km đầu tiên: 3 xu. 3 giờ là ban đêm, nên tính gấp đôi: 6.",nv:"lên xe rồi xuống luôn, ban đêm"},{i:` +05
0014 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"9",y:"5 km is 3 km more than 2: 3 + 2 × 3 = 9 coins. Hour 14 is daytime, so it stays 9.",yv:"5 km dài hơn 2 km là 3 km: 3 + 2 × 3 = 9 xu. 14 giờ là ban ngày, nên giữ nguyên 9."},{i:`3+4
14
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],a14:[{i:`4
4
4
`,s:1,o:"TRIPLE",y:"All three dice show 4: TRIPLE.",yv:"Cả ba viên đều ra 4: TRIPLE."},{i:`2
6
2
`,s:1,o:"PAIR",y:"Two dice show 2 and the third one is different: PAIR.",yv:"Hai viên ra 2 và viên thứ ba khác: PAIR."},{i:`3
5
4
`,n:"a shuffled straight",o:"STRAIGHT",y:"All different, and sorted they are 3, 4, 5: three numbers in a row. STRAIGHT!",yv:"Cả ba khác nhau, và khi sắp xếp lại là 3, 4, 5: ba số liên tiếp. STRAIGHT!",nv:"sảnh bị xáo trộn"},{i:`6
4
5
`,n:"a high straight",o:"STRAIGHT",y:"All different, and sorted they are 4, 5, 6: three numbers in a row. STRAIGHT!",yv:"Cả ba khác nhau, và khi sắp xếp lại là 4, 5, 6: ba số liên tiếp. STRAIGHT!",nv:"sảnh cao"},{i:`1
2
3
`,n:"a low straight",o:"STRAIGHT",y:"All different, and sorted they are 1, 2, 3: three numbers in a row. STRAIGHT!",yv:"Cả ba khác nhau, và khi sắp xếp lại là 1, 2, 3: ba số liên tiếp. STRAIGHT!",nv:"sảnh thấp"},{i:`1
3
5
`,n:"gaps of two",o:"NOTHING",y:"All different, but sorted they are 1, 3, 5, not three in a row (5 − 1 = 4, not 2): NOTHING.",yv:"Cả ba khác nhau, nhưng khi sắp xếp lại là 1, 3, 5, không phải ba số liên tiếp (5 − 1 = 4, không phải 2): NOTHING.",nv:"cách nhau hai"},{i:`6
1
2
`,n:"not in a row",o:"NOTHING",y:"All different, but sorted they are 1, 2, 6, not three in a row (6 − 1 = 5, not 2): NOTHING.",yv:"Cả ba khác nhau, nhưng khi sắp xếp lại là 1, 2, 6, không phải ba số liên tiếp (6 − 1 = 5, không phải 2): NOTHING.",nv:"không liên tiếp"},{i:`5
5
6
`,n:"a pair and a neighbour",o:"PAIR",y:"Two dice show 5 and the third one is different: PAIR.",yv:"Hai viên ra 5 và viên thứ ba khác: PAIR.",nv:"một đôi và một số kề bên"},{i:`1
6
1
`,n:"a pair far apart",o:"PAIR",y:"Two dice show 1 and the third one is different: PAIR.",yv:"Hai viên ra 1 và viên thứ ba khác: PAIR.",nv:"một đôi và một số ở xa"},{i:`2
4
6
`,n:"even numbers",o:"NOTHING",y:"All different, but sorted they are 2, 4, 6, not three in a row (6 − 2 = 4, not 2): NOTHING.",yv:"Cả ba khác nhau, nhưng khi sắp xếp lại là 2, 4, 6, không phải ba số liên tiếp (6 − 2 = 4, không phải 2): NOTHING.",nv:"toàn số chẵn"},{i:`0
-1
1
`,n:"a straight around 0",o:"STRAIGHT",y:"All different, and sorted they are -1, 0, 1: three numbers in a row. STRAIGHT!",yv:"Cả ba khác nhau, và khi sắp xếp lại là -1, 0, 1: ba số liên tiếp. STRAIGHT!",nv:"sảnh quanh số 0"},{i:`-5
-4
-6
`,n:"a negative straight",o:"STRAIGHT",y:"All different, and sorted they are -6, -5, -4: three numbers in a row. STRAIGHT!",yv:"Cả ba khác nhau, và khi sắp xếp lại là -6, -5, -4: ba số liên tiếp. STRAIGHT!",nv:"sảnh toàn số âm"},{i:`-3
3
-3
`,n:"a negative pair",o:"PAIR",y:"Two dice show -3 and the third one is different: PAIR.",yv:"Hai viên ra -3 và viên thứ ba khác: PAIR.",nv:"một đôi số âm"},{i:`2
-3
4
`,n:"in a row only without the minus",o:"NOTHING",y:"All different, but sorted they are -3, 2, 4, not three in a row (4 − (-3) = 7, not 2): NOTHING.",yv:"Cả ba khác nhau, nhưng khi sắp xếp lại là -3, 2, 4, không phải ba số liên tiếp (4 − (-3) = 7, không phải 2): NOTHING.",nv:"chỉ liên tiếp nếu bỏ dấu trừ"},{i:`0
0
0
`,n:"three zeros",o:"TRIPLE",y:"All three dice show 0: TRIPLE.",yv:"Cả ba viên đều ra 0: TRIPLE.",nv:"ba số 0"},{i:` +04
004 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"TRIPLE",y:"All three dice show 4: TRIPLE.",yv:"Cả ba viên đều ra 4: TRIPLE."},{i:`-
4
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`4
4
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`4
4
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],a17:[{i:`3
1
2
`,s:1,o:"1 2 3",y:"The smallest is 1, the largest is 3, and the one left over is 2: 1 2 3.",yv:"Số nhỏ nhất là 1, số lớn nhất là 3, và số còn lại là 2: 1 2 3."},{i:`5
5
1
`,s:1,o:"1 5 5",y:"The smallest is 1, the largest is 5, and the one left over is 5: 1 5 5.",yv:"Số nhỏ nhất là 1, số lớn nhất là 5, và số còn lại là 5: 1 5 5."},{i:`1
2
3
`,n:"already in order",o:"1 2 3",y:"The smallest is 1, the largest is 3, and the one left over is 2: 1 2 3.",yv:"Số nhỏ nhất là 1, số lớn nhất là 3, và số còn lại là 2: 1 2 3.",nv:"đã đúng thứ tự"},{i:`3
2
1
`,n:"backwards",o:"1 2 3",y:"The smallest is 1, the largest is 3, and the one left over is 2: 1 2 3.",yv:"Số nhỏ nhất là 1, số lớn nhất là 3, và số còn lại là 2: 1 2 3.",nv:"ngược thứ tự"},{i:`2
3
1
`,n:"mixed up",o:"1 2 3",y:"The smallest is 1, the largest is 3, and the one left over is 2: 1 2 3.",yv:"Số nhỏ nhất là 1, số lớn nhất là 3, và số còn lại là 2: 1 2 3.",nv:"lộn xộn"},{i:`7
7
7
`,n:"all the same",o:"7 7 7",y:"The smallest is 7, the largest is 7, and the one left over is 7: 7 7 7.",yv:"Số nhỏ nhất là 7, số lớn nhất là 7, và số còn lại là 7: 7 7 7.",nv:"cả ba giống nhau"},{i:`-1
10
-5
`,n:"negative numbers",o:"-5 -1 10",y:"The smallest is -5, the largest is 10, and the one left over is -1: -5 -1 10.",yv:"Số nhỏ nhất là -5, số lớn nhất là 10, và số còn lại là -1: -5 -1 10.",nv:"số âm"},{i:`4
9
4
`,n:"two equal",o:"4 4 9",y:"The smallest is 4, the largest is 9, and the one left over is 4: 4 4 9.",yv:"Số nhỏ nhất là 4, số lớn nhất là 9, và số còn lại là 4: 4 4 9.",nv:"hai số bằng nhau"},{i:`0
-2
9
`,n:"with a zero",o:"-2 0 9",y:"The smallest is -2, the largest is 9, and the one left over is 0: -2 0 9.",yv:"Số nhỏ nhất là -2, số lớn nhất là 9, và số còn lại là 0: -2 0 9.",nv:"có số 0"},{i:`-3
-8
-1
`,n:"all negative",o:"-8 -3 -1",y:"The smallest is -8, the largest is -1, and the one left over is -3: -8 -3 -1.",yv:"Số nhỏ nhất là -8, số lớn nhất là -1, và số còn lại là -3: -8 -3 -1.",nv:"toàn số âm"},{i:`5
0
-5
`,n:"zero in the middle",o:"-5 0 5",y:"The smallest is -5, the largest is 5, and the one left over is 0: -5 0 5.",yv:"Số nhỏ nhất là -5, số lớn nhất là 5, và số còn lại là 0: -5 0 5.",nv:"số 0 ở giữa"},{i:`4
-4
0
`,n:"zero at the end",o:"-4 0 4",y:"The smallest is -4, the largest is 4, and the one left over is 0: -4 0 4.",yv:"Số nhỏ nhất là -4, số lớn nhất là 4, và số còn lại là 0: -4 0 4.",nv:"số 0 ở cuối"},{i:` +03
001 
 +02
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"1 2 3",y:"The smallest is 1, the largest is 3, and the one left over is 2: 1 2 3.",yv:"Số nhỏ nhất là 1, số lớn nhất là 3, và số còn lại là 2: 1 2 3."},{i:`1,000
1
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
-1000000000000000000000000000000
999999999999999999999999999999
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"-1000000000000000000000000000000 999999999999999999999999999999 1000000000000000000000000000000",y:"The smallest is -1000000000000000000000000000000, the largest is 1000000000000000000000000000000, and the one left over is 999999999999999999999999999999: -1000000000000000000000000000000 999999999999999999999999999999 1000000000000000000000000000000.",yv:"Số nhỏ nhất là -1000000000000000000000000000000, số lớn nhất là 1000000000000000000000000000000, và số còn lại là 999999999999999999999999999999: -1000000000000000000000000000000 999999999999999999999999999999 1000000000000000000000000000000."}],a19:[{i:`10
10
10
`,s:1,o:"NONE",y:"All three coins weigh 10, so none of them is fake.",yv:"Cả ba đồng xu đều nặng 10, nên không có đồng nào là giả."},{i:`10
8
10
`,s:1,o:"2",y:"Coins 1 and 3 both weigh 10, so they are real. Coin 2 weighs only 8: it is the fake.",yv:"Đồng xu 1 và 3 đều nặng 10, nên chúng là thật. Đồng xu 2 chỉ nặng 8: đó là đồng giả."},{i:`7
9
9
`,n:"coin 1 is light",o:"1",y:"Coins 2 and 3 both weigh 9, so they are real. Coin 1 weighs only 7: it is the fake.",yv:"Đồng xu 2 và 3 đều nặng 9, nên chúng là thật. Đồng xu 1 chỉ nặng 7: đó là đồng giả.",nv:"đồng xu 1 nhẹ"},{i:`5
5
4
`,n:"coin 3 is light",o:"3",y:"Coins 1 and 2 both weigh 5, so they are real. Coin 3 weighs only 4: it is the fake.",yv:"Đồng xu 1 và 2 đều nặng 5, nên chúng là thật. Đồng xu 3 chỉ nặng 4: đó là đồng giả.",nv:"đồng xu 3 nhẹ"},{i:`50
49
50
`,n:"coin 2 is just a bit lighter",o:"2",y:"Coins 1 and 3 both weigh 50, so they are real. Coin 2 weighs only 49: it is the fake.",yv:"Đồng xu 1 và 3 đều nặng 50, nên chúng là thật. Đồng xu 2 chỉ nặng 49: đó là đồng giả.",nv:"đồng xu 2 chỉ nhẹ hơn một chút"},{i:`1
2
2
`,n:"a very light coin 1",o:"1",y:"Coins 2 and 3 both weigh 2, so they are real. Coin 1 weighs only 1: it is the fake.",yv:"Đồng xu 2 và 3 đều nặng 2, nên chúng là thật. Đồng xu 1 chỉ nặng 1: đó là đồng giả.",nv:"đồng xu 1 rất nhẹ"},{i:`100
100
99
`,n:"heavy coins",o:"3",y:"Coins 1 and 2 both weigh 100, so they are real. Coin 3 weighs only 99: it is the fake.",yv:"Đồng xu 1 và 2 đều nặng 100, nên chúng là thật. Đồng xu 3 chỉ nặng 99: đó là đồng giả.",nv:"những đồng xu nặng"},{i:`3
3
3
`,n:"no crow today",o:"NONE",y:"All three coins weigh 3, so none of them is fake.",yv:"Cả ba đồng xu đều nặng 3, nên không có đồng nào là giả.",nv:"hôm nay không có quạ"},{i:` +010
0010 
 +010
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"NONE",y:"All three coins weigh 10, so none of them is fake.",yv:"Cả ba đồng xu đều nặng 10, nên không có đồng nào là giả."},{i:`7x
10
10
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
999999999999999999999999999999
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"2",y:"Coins 1 and 3 both weigh 1000000000000000000000000000000, so they are real. Coin 2 weighs only 999999999999999999999999999999: it is the fake.",yv:"Đồng xu 1 và 3 đều nặng 1000000000000000000000000000000, nên chúng là thật. Đồng xu 2 chỉ nặng 999999999999999999999999999999: đó là đồng giả."}],a15:[{i:`6
2
3
7
`,s:1,o:"YES",y:"As it is, 6 is not less than 3. But turned: 6 < 7 and 2 < 3. The gift fits!",yv:"Đặt nguyên thì 6 không nhỏ hơn 3. Nhưng khi xoay lại: 6 < 7 và 2 < 3. Món quà vừa!"},{i:`4
4
3
9
`,s:1,o:"NO",y:"As it is, 4 is not less than 3. Turned, 4 is not less than 3. It does not fit either way: NO.",yv:"Đặt nguyên thì 4 không nhỏ hơn 3. Xoay lại thì 4 không nhỏ hơn 3. Cách nào cũng không vừa: NO."},{i:`2
3
4
5
`,n:"fits as it is",o:"YES",y:"As it is: 2 < 4 and 3 < 5. The gift fits!",yv:"Đặt nguyên: 2 < 4 và 3 < 5. Món quà vừa!",nv:"vừa khi đặt nguyên"},{i:`5
5
5
6
`,n:"equal sides do not fit",o:"NO",y:"As it is, 5 is not less than 5. Turned, 5 is not less than 5. It does not fit either way: NO.",yv:"Đặt nguyên thì 5 không nhỏ hơn 5. Xoay lại thì 5 không nhỏ hơn 5. Cách nào cũng không vừa: NO.",nv:"cạnh bằng nhau thì không vừa"},{i:`1
9
10
2
`,n:"fits when turned",o:"YES",y:"As it is, 9 is not less than 2. But turned: 1 < 2 and 9 < 10. The gift fits!",yv:"Đặt nguyên thì 9 không nhỏ hơn 2. Nhưng khi xoay lại: 1 < 2 và 9 < 10. Món quà vừa!",nv:"vừa khi xoay lại"},{i:`3
8
9
4
`,n:"fits when turned again",o:"YES",y:"As it is, 8 is not less than 4. But turned: 3 < 4 and 8 < 9. The gift fits!",yv:"Đặt nguyên thì 8 không nhỏ hơn 4. Nhưng khi xoay lại: 3 < 4 và 8 < 9. Món quà vừa!",nv:"lại vừa khi xoay lại"},{i:`7
1
6
8
`,n:"only the turn works",o:"YES",y:"As it is, 7 is not less than 6. But turned: 7 < 8 and 1 < 6. The gift fits!",yv:"Đặt nguyên thì 7 không nhỏ hơn 6. Nhưng khi xoay lại: 7 < 8 và 1 < 6. Món quà vừa!",nv:"chỉ xoay mới vừa"},{i:`10
10
9
20
`,n:"too wide",o:"NO",y:"As it is, 10 is not less than 9. Turned, 10 is not less than 9. It does not fit either way: NO.",yv:"Đặt nguyên thì 10 không nhỏ hơn 9. Xoay lại thì 10 không nhỏ hơn 9. Cách nào cũng không vừa: NO.",nv:"quá rộng"},{i:`2
9
8
8
`,n:"too long both ways",o:"NO",y:"As it is, 9 is not less than 8. Turned, 9 is not less than 8. It does not fit either way: NO.",yv:"Đặt nguyên thì 9 không nhỏ hơn 8. Xoay lại thì 9 không nhỏ hơn 8. Cách nào cũng không vừa: NO.",nv:"cách nào cũng quá dài"},{i:` +06
002 
 +03
007 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"As it is, 6 is not less than 3. But turned: 6 < 7 and 2 < 3. The gift fits!",yv:"Đặt nguyên thì 6 không nhỏ hơn 3. Nhưng khi xoay lại: 6 < 7 và 2 < 3. Món quà vừa!"},{i:`one
2
3
7
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`6
2
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`6
2
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
999999999999999999999999999999
1000000000000000000000000000000
100000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"As it is, 999999999999999999999999999999 is not less than 100000000000000000000000000001. But turned: 100000000000000000000000000000 < 100000000000000000000000000001 and 999999999999999999999999999999 < 1000000000000000000000000000000. The gift fits!",yv:"Đặt nguyên thì 999999999999999999999999999999 không nhỏ hơn 100000000000000000000000000001. Nhưng khi xoay lại: 100000000000000000000000000000 < 100000000000000000000000000001 và 999999999999999999999999999999 < 1000000000000000000000000000000. Món quà vừa!"}],a20:[{i:`1
2
1
3
`,s:1,o:"ANN",y:"Cut both pizzas into 2 × 3 = 6 slices: 1/2 = 3/6 and 1/3 = 2/6. 3 slices beat 2: ANN.",yv:"Cắt cả hai chiếc bánh thành 2 × 3 = 6 miếng: 1/2 = 3/6 và 1/3 = 2/6. 3 miếng nhiều hơn 2 miếng: ANN."},{i:`2
4
1
2
`,s:1,o:"SAME",y:"Cut both pizzas into 4 × 2 = 8 slices: 2/4 = 4/8 and 1/2 = 4/8. The same number of slices: SAME.",yv:"Cắt cả hai chiếc bánh thành 4 × 2 = 8 miếng: 2/4 = 4/8 và 1/2 = 4/8. Số miếng bằng nhau: SAME."},{i:`3
8
1
2
`,n:"Ben ate more",o:"BEN",y:"Cut both pizzas into 8 × 2 = 16 slices: 3/8 = 6/16 and 1/2 = 8/16. 8 slices beat 6: BEN.",yv:"Cắt cả hai chiếc bánh thành 8 × 2 = 16 miếng: 3/8 = 6/16 và 1/2 = 8/16. 8 miếng nhiều hơn 6 miếng: BEN.",nv:"Ben ăn nhiều hơn"},{i:`2
3
3
4
`,n:"a close call",o:"BEN",y:"Cut both pizzas into 3 × 4 = 12 slices: 2/3 = 8/12 and 3/4 = 9/12. 9 slices beat 8: BEN.",yv:"Cắt cả hai chiếc bánh thành 3 × 4 = 12 miếng: 2/3 = 8/12 và 3/4 = 9/12. 9 miếng nhiều hơn 8 miếng: BEN.",nv:"suýt soát"},{i:`5
6
4
5
`,n:"a very close call",o:"ANN",y:"Cut both pizzas into 6 × 5 = 30 slices: 5/6 = 25/30 and 4/5 = 24/30. 25 slices beat 24: ANN.",yv:"Cắt cả hai chiếc bánh thành 6 × 5 = 30 miếng: 5/6 = 25/30 và 4/5 = 24/30. 25 miếng nhiều hơn 24 miếng: ANN.",nv:"rất suýt soát"},{i:`3
9
1
3
`,n:"a third each",o:"SAME",y:"Cut both pizzas into 9 × 3 = 27 slices: 3/9 = 9/27 and 1/3 = 9/27. The same number of slices: SAME.",yv:"Cắt cả hai chiếc bánh thành 9 × 3 = 27 miếng: 3/9 = 9/27 và 1/3 = 9/27. Số miếng bằng nhau: SAME.",nv:"mỗi bạn một phần ba"},{i:`1
1
7
8
`,n:"a whole pizza",o:"ANN",y:"Cut both pizzas into 1 × 8 = 8 slices: 1/1 = 8/8 and 7/8 = 7/8. 8 slices beat 7: ANN.",yv:"Cắt cả hai chiếc bánh thành 1 × 8 = 8 miếng: 1/1 = 8/8 và 7/8 = 7/8. 8 miếng nhiều hơn 7 miếng: ANN.",nv:"nguyên một chiếc bánh"},{i:`1
100
1
99
`,n:"tiny pieces",o:"BEN",y:"Cut both pizzas into 100 × 99 = 9900 slices: 1/100 = 99/9900 and 1/99 = 100/9900. 100 slices beat 99: BEN.",yv:"Cắt cả hai chiếc bánh thành 100 × 99 = 9900 miếng: 1/100 = 99/9900 và 1/99 = 100/9900. 100 miếng nhiều hơn 99 miếng: BEN.",nv:"những miếng tí hon"},{i:`50
100
1
2
`,n:"half each",o:"SAME",y:"Cut both pizzas into 100 × 2 = 200 slices: 50/100 = 100/200 and 1/2 = 100/200. The same number of slices: SAME.",yv:"Cắt cả hai chiếc bánh thành 100 × 2 = 200 miếng: 50/100 = 100/200 và 1/2 = 100/200. Số miếng bằng nhau: SAME.",nv:"mỗi bạn một nửa"},{i:`0
5
1
9
`,n:"Ann ate nothing",o:"BEN",y:"Cut both pizzas into 5 × 9 = 45 slices: 0/5 = 0/45 and 1/9 = 5/45. 5 slices beat 0: BEN.",yv:"Cắt cả hai chiếc bánh thành 5 × 9 = 45 miếng: 0/5 = 0/45 và 1/9 = 5/45. 5 miếng nhiều hơn 0 miếng: BEN.",nv:"Ann không ăn gì"},{i:`1
4
0
2
`,n:"Ben ate nothing",o:"ANN",y:"Cut both pizzas into 4 × 2 = 8 slices: 1/4 = 2/8 and 0/2 = 0/8. 2 slices beat 0: ANN.",yv:"Cắt cả hai chiếc bánh thành 4 × 2 = 8 miếng: 1/4 = 2/8 và 0/2 = 0/8. 2 miếng nhiều hơn 0 miếng: ANN.",nv:"Ben không ăn gì"},{i:`0
3
0
7
`,n:"nobody was hungry",o:"SAME",y:"Cut both pizzas into 3 × 7 = 21 slices: 0/3 = 0/21 and 0/7 = 0/21. The same number of slices: SAME.",yv:"Cắt cả hai chiếc bánh thành 3 × 7 = 21 miếng: 0/3 = 0/21 và 0/7 = 0/21. Số miếng bằng nhau: SAME.",nv:"không ai đói cả"},{i:` +01
002 
 +01
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"ANN",y:"Cut both pizzas into 2 × 3 = 6 slices: 1/2 = 3/6 and 1/3 = 2/6. 3 slices beat 2: ANN.",yv:"Cắt cả hai chiếc bánh thành 2 × 3 = 6 miếng: 1/2 = 3/6 và 1/3 = 2/6. 3 miếng nhiều hơn 2 miếng: ANN."},{i:`abc
2
1
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
2
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
200000000000000000000000000000
300000000000000000000000000000
500000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"BEN",y:"Cut both pizzas into 200000000000000000000000000000 × 500000000000000000000000000000 = 100000000000000000000000000000000000000000000000000000000000 slices: 100000000000000000000000000000/200000000000000000000000000000 = 50000000000000000000000000000000000000000000000000000000000/100000000000000000000000000000000000000000000000000000000000 and 300000000000000000000000000000/500000000000000000000000000000 = 60000000000000000000000000000000000000000000000000000000000/100000000000000000000000000000000000000000000000000000000000. 60000000000000000000000000000000000000000000000000000000000 slices beat 50000000000000000000000000000000000000000000000000000000000: BEN.",yv:"Cắt cả hai chiếc bánh thành 200000000000000000000000000000 × 500000000000000000000000000000 = 100000000000000000000000000000000000000000000000000000000000 miếng: 100000000000000000000000000000/200000000000000000000000000000 = 50000000000000000000000000000000000000000000000000000000000/100000000000000000000000000000000000000000000000000000000000 và 300000000000000000000000000000/500000000000000000000000000000 = 60000000000000000000000000000000000000000000000000000000000/100000000000000000000000000000000000000000000000000000000000. 60000000000000000000000000000000000000000000000000000000000 miếng nhiều hơn 50000000000000000000000000000000000000000000000000000000000 miếng: BEN."}],b1:[{i:`17
5
`,s:1,o:"3 2",y:"17 ÷ 5 = 3 with 2 left over, because 5 × 3 = 15 and 17 − 15 = 2.",yv:"17 ÷ 5 = 3 dư 2, vì 5 × 3 = 15 và 17 − 15 = 2."},{i:`12
4
`,s:1,o:"3 0",y:"12 ÷ 4 = 3 with 0 left over, because 4 × 3 = 12 and 12 − 12 = 0.",yv:"12 ÷ 4 = 3 dư 0, vì 4 × 3 = 12 và 12 − 12 = 0."},{i:`3
5
`,n:"more drivers than dates",o:"0 3",y:"3 ÷ 5 = 0 with 3 left over, because 5 × 0 = 0 and 3 − 0 = 3.",yv:"3 ÷ 5 = 0 dư 3, vì 5 × 0 = 0 và 3 − 0 = 3.",nv:"số người nhiều hơn số quả"},{i:`0
7
`,n:"no dates at all",o:"0 0",y:"0 ÷ 7 = 0 with 0 left over, because 7 × 0 = 0 and 0 − 0 = 0.",yv:"0 ÷ 7 = 0 dư 0, vì 7 × 0 = 0 và 0 − 0 = 0.",nv:"không có quả nào"},{i:`100
1
`,n:"only one driver",o:"100 0",y:"100 ÷ 1 = 100 with 0 left over, because 1 × 100 = 100 and 100 − 100 = 0.",yv:"100 ÷ 1 = 100 dư 0, vì 1 × 100 = 100 và 100 − 100 = 0.",nv:"chỉ có một người"},{i:`99
10
`,n:"a big leftover",o:"9 9",y:"99 ÷ 10 = 9 with 9 left over, because 10 × 9 = 90 and 99 − 90 = 9.",yv:"99 ÷ 10 = 9 dư 9, vì 10 × 9 = 90 và 99 − 90 = 9.",nv:"dư nhiều"},{i:`7
7
`,n:"one each",o:"1 0",y:"7 ÷ 7 = 1 with 0 left over, because 7 × 1 = 7 and 7 − 7 = 0.",yv:"7 ÷ 7 = 1 dư 0, vì 7 × 1 = 7 và 7 − 7 = 0.",nv:"mỗi người một quả"},{i:`1000
3
`,n:"a big pile",o:"333 1",y:"1000 ÷ 3 = 333 with 1 left over, because 3 × 333 = 999 and 1000 − 999 = 1.",yv:"1000 ÷ 3 = 333 dư 1, vì 3 × 333 = 999 và 1000 − 999 = 1.",nv:"một đống lớn"},{i:` +017
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3 2",y:"17 ÷ 5 = 3 with 2 left over, because 5 × 3 = 15 and 17 − 15 = 2.",yv:"17 ÷ 5 = 3 dư 2, vì 5 × 3 = 15 và 17 − 15 = 2."},{i:`12a
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`17
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`17
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
100000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"9 99999999999999999999999999991",y:"1000000000000000000000000000000 ÷ 100000000000000000000000000001 = 9 with 99999999999999999999999999991 left over, because 100000000000000000000000000001 × 9 = 900000000000000000000000000009 and 1000000000000000000000000000000 − 900000000000000000000000000009 = 99999999999999999999999999991.",yv:"1000000000000000000000000000000 ÷ 100000000000000000000000000001 = 9 dư 99999999999999999999999999991, vì 100000000000000000000000000001 × 9 = 900000000000000000000000000009 và 1000000000000000000000000000000 − 900000000000000000000000000009 = 99999999999999999999999999991."}],b2:[{i:`0
3
`,s:1,o:"ON",y:"3 is odd: the presses cancel out in pairs, and the one left over flips OFF to ON.",yv:"3 là số lẻ: các lần bấm triệt tiêu nhau theo từng cặp, và lần bấm còn lại đổi OFF thành ON."},{i:`1
4
`,s:1,o:"ON",y:"4 is even, so the presses cancel out in pairs. The lamp stays ON.",yv:"4 là số chẵn, nên các lần bấm triệt tiêu nhau theo từng cặp. Đèn vẫn ON."},{i:`0
0
`,n:"no presses, off",o:"OFF",y:"0 is even, so the presses cancel out in pairs. The lamp stays OFF.",yv:"0 là số chẵn, nên các lần bấm triệt tiêu nhau theo từng cặp. Đèn vẫn OFF.",nv:"không bấm, đèn tắt"},{i:`1
0
`,n:"no presses, on",o:"ON",y:"0 is even, so the presses cancel out in pairs. The lamp stays ON.",yv:"0 là số chẵn, nên các lần bấm triệt tiêu nhau theo từng cặp. Đèn vẫn ON.",nv:"không bấm, đèn bật"},{i:`1
1
`,n:"one press",o:"OFF",y:"1 is odd: the presses cancel out in pairs, and the one left over flips ON to OFF.",yv:"1 là số lẻ: các lần bấm triệt tiêu nhau theo từng cặp, và lần bấm còn lại đổi ON thành OFF.",nv:"bấm một lần"},{i:`0
1000000000
`,n:"a billion presses",o:"OFF",y:"1000000000 is even, so the presses cancel out in pairs. The lamp stays OFF.",yv:"1000000000 là số chẵn, nên các lần bấm triệt tiêu nhau theo từng cặp. Đèn vẫn OFF.",nv:"bấm một tỉ lần"},{i:`1
999999999
`,n:"an odd billion",o:"OFF",y:"999999999 is odd: the presses cancel out in pairs, and the one left over flips ON to OFF.",yv:"999999999 là số lẻ: các lần bấm triệt tiêu nhau theo từng cặp, và lần bấm còn lại đổi ON thành OFF.",nv:"gần một tỉ, số lẻ"},{i:`0
2
`,n:"two presses",o:"OFF",y:"2 is even, so the presses cancel out in pairs. The lamp stays OFF.",yv:"2 là số chẵn, nên các lần bấm triệt tiêu nhau theo từng cặp. Đèn vẫn OFF.",nv:"bấm hai lần"},{i:` +00
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"ON",y:"3 is odd: the presses cancel out in pairs, and the one left over flips OFF to ON.",yv:"3 là số lẻ: các lần bấm triệt tiêu nhau theo từng cặp, và lần bấm còn lại đổi OFF thành ON."},{i:`3+4
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`0
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`0
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"ON",y:"1000000000000000000000000000001 is odd: the presses cancel out in pairs, and the one left over flips OFF to ON.",yv:"1000000000000000000000000000001 là số lẻ: các lần bấm triệt tiêu nhau theo từng cặp, và lần bấm còn lại đổi OFF thành ON."}],b3:[{i:`8
`,s:1,o:"YES",y:"8 = 2 + 6, and both parts are even: YES.",yv:"8 = 2 + 6, và cả hai phần đều chẵn: YES."},{i:`7
`,s:1,o:"NO",y:"7 is odd, but two even parts always add up to an even number: NO.",yv:"7 là số lẻ, nhưng hai phần chẵn cộng lại luôn ra số chẵn: NO."},{i:`2
`,n:"two kilos",o:"NO",y:"The only way to split 2 is 1 + 1, and 1 is odd: NO.",yv:"Cách duy nhất để chia 2 là 1 + 1, mà 1 là số lẻ: NO.",nv:"hai ký"},{i:`4
`,n:"four kilos",o:"YES",y:"4 = 2 + 2, and both parts are even: YES.",yv:"4 = 2 + 2, và cả hai phần đều chẵn: YES.",nv:"bốn ký"},{i:`1
`,n:"one kilo",o:"NO",y:"1 is odd, but two even parts always add up to an even number: NO.",yv:"1 là số lẻ, nhưng hai phần chẵn cộng lại luôn ra số chẵn: NO.",nv:"một ký"},{i:`100
`,n:"a giant melon",o:"YES",y:"100 = 2 + 98, and both parts are even: YES.",yv:"100 = 2 + 98, và cả hai phần đều chẵn: YES.",nv:"một quả dưa khổng lồ"},{i:`99
`,n:"odd and big",o:"NO",y:"99 is odd, but two even parts always add up to an even number: NO.",yv:"99 là số lẻ, nhưng hai phần chẵn cộng lại luôn ra số chẵn: NO.",nv:"lẻ và to"},{i:`6
`,n:"six kilos",o:"YES",y:"6 = 2 + 4, and both parts are even: YES.",yv:"6 = 2 + 4, và cả hai phần đều chẵn: YES.",nv:"sáu ký"},{i:`0
`,n:"nothing left of the melon",o:"NO",y:"0 is even, but each part must weigh more than 0, and there is nothing to cut: NO.",yv:"0 là số chẵn, nhưng mỗi phần phải nặng hơn 0, mà chẳng còn gì để cắt: NO.",nv:"quả dưa đã bị ăn hết"},{i:` +08
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"8 = 2 + 6, and both parts are even: YES.",yv:"8 = 2 + 6, và cả hai phần đều chẵn: YES."},{i:`-
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],b4:[{i:`43
`,s:1,o:"40",y:"43 ends in 3, which is less than 5: round down to 40.",yv:"43 tận cùng bằng 3, nhỏ hơn 5: làm tròn xuống thành 40."},{i:`67
`,s:1,o:"70",y:"67 ends in 7, which is 5 or more: round up to 70.",yv:"67 tận cùng bằng 7, từ 5 trở lên: làm tròn lên thành 70."},{i:`25
`,n:"ends in 5",o:"30",y:"25 ends in 5, which is 5 or more: round up to 30.",yv:"25 tận cùng bằng 5, từ 5 trở lên: làm tròn lên thành 30.",nv:"tận cùng bằng 5"},{i:`40
`,n:"already round",o:"40",y:"40 already ends in 0, so it stays 40.",yv:"40 đã tận cùng bằng 0, nên giữ nguyên 40.",nv:"đã tròn sẵn"},{i:`0
`,n:"zero",o:"0",y:"0 already ends in 0, so it stays 0.",yv:"0 đã tận cùng bằng 0, nên giữ nguyên 0.",nv:"số 0"},{i:`5
`,n:"just five",o:"10",y:"5 ends in 5, which is 5 or more: round up to 10.",yv:"5 tận cùng bằng 5, từ 5 trở lên: làm tròn lên thành 10.",nv:"chỉ là 5"},{i:`4
`,n:"just four",o:"0",y:"4 ends in 4, which is less than 5: round down to 0.",yv:"4 tận cùng bằng 4, nhỏ hơn 5: làm tròn xuống thành 0.",nv:"chỉ là 4"},{i:`9995
`,n:"rounds up to 10000",o:"10000",y:"9995 ends in 5, which is 5 or more: round up to 10000.",yv:"9995 tận cùng bằng 5, từ 5 trở lên: làm tròn lên thành 10000.",nv:"làm tròn lên thành 10000"},{i:`1234
`,n:"a big price",o:"1230",y:"1234 ends in 4, which is less than 5: round down to 1230.",yv:"1234 tận cùng bằng 4, nhỏ hơn 5: làm tròn xuống thành 1230.",nv:"một giá lớn"},{i:`-43
`,n:"a negative price",o:"-40",y:"-43 lies between -50 and -40. It is 7 above -50, which is 5 or more: round up to -40.",yv:"-43 nằm giữa -50 và -40. Nó lớn hơn -50 đúng 7, từ 5 trở lên: làm tròn lên thành -40.",nv:"một giá âm"},{i:`-67
`,n:"negative, rounded down",o:"-70",y:"-67 lies between -70 and -60. It is 3 above -70, which is less than 5: round down to -70.",yv:"-67 nằm giữa -70 và -60. Nó lớn hơn -70 đúng 3, nhỏ hơn 5: làm tròn xuống thành -70.",nv:"số âm, làm tròn xuống"},{i:`-25
`,n:"negative, ends in 5",o:"-20",y:"-25 lies between -30 and -20. It is 5 above -30, which is 5 or more: round up to -20.",yv:"-25 nằm giữa -30 và -20. Nó lớn hơn -30 đúng 5, từ 5 trở lên: làm tròn lên thành -20.",nv:"số âm, tận cùng bằng 5"},{i:`-5
`,n:"up to 0",o:"0",y:"-5 lies between -10 and 0. It is 5 above -10, which is 5 or more: round up to 0.",yv:"-5 nằm giữa -10 và 0. Nó lớn hơn -10 đúng 5, từ 5 trở lên: làm tròn lên thành 0.",nv:"làm tròn lên thành 0"},{i:`-40
`,n:"negative and already round",o:"-40",y:"-40 already ends in 0, so it stays -40.",yv:"-40 đã tận cùng bằng 0, nên giữ nguyên -40.",nv:"số âm đã tròn sẵn"},{i:` +043
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"40",y:"43 ends in 3, which is less than 5: round down to 40.",yv:"43 tận cùng bằng 3, nhỏ hơn 5: làm tròn xuống thành 40."},{i:`7x
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000045
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000050",y:"1000000000000000000000000000045 ends in 5, which is 5 or more: round up to 1000000000000000000000000000050.",yv:"1000000000000000000000000000045 tận cùng bằng 5, từ 5 trở lên: làm tròn lên thành 1000000000000000000000000000050."}],b6:[{i:`13
`,s:1,o:"4",y:"13 = 2 × 5 + 1 × 2 + 1 × 1, which is 4 coins.",yv:"13 = 2 × 5 + 1 × 2 + 1 × 1, tức là 4 đồng xu."},{i:`4
`,s:1,o:"2",y:"4 = 2 × 2, which is 2 coins.",yv:"4 = 2 × 2, tức là 2 đồng xu."},{i:`0
`,n:"nothing to pay",o:"0",y:"There is nothing to pay, so no coins are needed.",yv:"Không phải trả gì, nên không cần đồng xu nào.",nv:"không phải trả gì"},{i:`5
`,n:"one coin",o:"1",y:"5 = 1 × 5, which is 1 coin.",yv:"5 = 1 × 5, tức là 1 đồng xu.",nv:"vừa đúng một đồng xu"},{i:`1
`,n:"one cent",o:"1",y:"1 = 1 × 1, which is 1 coin.",yv:"1 = 1 × 1, tức là 1 đồng xu.",nv:"chỉ 1 xu"},{i:`9
`,n:"nine",o:"3",y:"9 = 1 × 5 + 2 × 2, which is 3 coins.",yv:"9 = 1 × 5 + 2 × 2, tức là 3 đồng xu.",nv:"chín"},{i:`1000000000
`,n:"a billion",o:"200000000",y:"1000000000 = 200000000 × 5, which is 200000000 coins.",yv:"1000000000 = 200000000 × 5, tức là 200000000 đồng xu.",nv:"một tỉ"},{i:`999999999
`,n:"a billion minus one",o:"200000001",y:"999999999 = 199999999 × 5 + 2 × 2, which is 200000001 coins.",yv:"999999999 = 199999999 × 5 + 2 × 2, tức là 200000001 đồng xu.",nv:"một tỉ trừ một"},{i:`7
`,n:"seven",o:"2",y:"7 = 1 × 5 + 1 × 2, which is 2 coins.",yv:"7 = 1 × 5 + 1 × 2, tức là 2 đồng xu.",nv:"bảy"},{i:` +013
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"13 = 2 × 5 + 1 × 2 + 1 × 1, which is 4 coins.",yv:"13 = 2 × 5 + 1 × 2 + 1 × 1, tức là 4 đồng xu."},{i:`abc
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000003
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"200000000000000000000000000002",y:"1000000000000000000000000000003 = 200000000000000000000000000000 × 5 + 1 × 2 + 1 × 1, which is 200000000000000000000000000002 coins.",yv:"1000000000000000000000000000003 = 200000000000000000000000000000 × 5 + 1 × 2 + 1 × 1, tức là 200000000000000000000000000002 đồng xu."}],b5:[{i:`123
`,s:1,o:"321",y:"The digits are 1, 2, 3. Backwards: 3 × 100 + 2 × 10 + 1 = 321.",yv:"Các chữ số là 1, 2, 3. Viết ngược: 3 × 100 + 2 × 10 + 1 = 321."},{i:`120
`,s:1,o:"21",y:"The digits are 1, 2, 0. Backwards: 0 × 100 + 2 × 10 + 1 = 21. The zero in front disappears.",yv:"Các chữ số là 1, 2, 0. Viết ngược: 0 × 100 + 2 × 10 + 1 = 21. Số 0 ở đầu biến mất."},{i:`100
`,n:"ends with two zeros",o:"1",y:"The digits are 1, 0, 0. Backwards: 0 × 100 + 0 × 10 + 1 = 1. The zero in front disappears.",yv:"Các chữ số là 1, 0, 0. Viết ngược: 0 × 100 + 0 × 10 + 1 = 1. Số 0 ở đầu biến mất.",nv:"tận cùng bằng hai số 0"},{i:`999
`,n:"all nines",o:"999",y:"The digits are 9, 9, 9. Backwards: 9 × 100 + 9 × 10 + 9 = 999.",yv:"Các chữ số là 9, 9, 9. Viết ngược: 9 × 100 + 9 × 10 + 9 = 999.",nv:"toàn số 9"},{i:`505
`,n:"the same both ways",o:"505",y:"The digits are 5, 0, 5. Backwards: 5 × 100 + 0 × 10 + 5 = 505.",yv:"Các chữ số là 5, 0, 5. Viết ngược: 5 × 100 + 0 × 10 + 5 = 505.",nv:"đọc xuôi ngược như nhau"},{i:`907
`,n:"a zero in the middle",o:"709",y:"The digits are 9, 0, 7. Backwards: 7 × 100 + 0 × 10 + 9 = 709.",yv:"Các chữ số là 9, 0, 7. Viết ngược: 7 × 100 + 0 × 10 + 9 = 709.",nv:"có số 0 ở giữa"},{i:`310
`,n:"ends with a zero",o:"13",y:"The digits are 3, 1, 0. Backwards: 0 × 100 + 1 × 10 + 3 = 13. The zero in front disappears.",yv:"Các chữ số là 3, 1, 0. Viết ngược: 0 × 100 + 1 × 10 + 3 = 13. Số 0 ở đầu biến mất.",nv:"tận cùng bằng số 0"},{i:`481
`,n:"mixed digits",o:"184",y:"The digits are 4, 8, 1. Backwards: 1 × 100 + 8 × 10 + 4 = 184.",yv:"Các chữ số là 4, 8, 1. Viết ngược: 1 × 100 + 8 × 10 + 4 = 184.",nv:"các chữ số lẫn lộn"},{i:`-123
`,n:"a negative number",o:"-321",y:"The digits are 1, 2, 3. Backwards: 3 × 100 + 2 × 10 + 1 = 321. The minus sign stays: -321.",yv:"Các chữ số là 1, 2, 3. Viết ngược: 3 × 100 + 2 × 10 + 1 = 321. Giữ lại dấu trừ: -321.",nv:"một số âm"},{i:`-120
`,n:"negative, ends with a zero",o:"-21",y:"The digits are 1, 2, 0. Backwards: 0 × 100 + 2 × 10 + 1 = 21. The zero in front disappears. The minus sign stays: -21.",yv:"Các chữ số là 1, 2, 0. Viết ngược: 0 × 100 + 2 × 10 + 1 = 21. Số 0 ở đầu biến mất. Giữ lại dấu trừ: -21.",nv:"số âm, tận cùng bằng số 0"},{i:`-505
`,n:"negative, the same both ways",o:"-505",y:"The digits are 5, 0, 5. Backwards: 5 × 100 + 0 × 10 + 5 = 505. The minus sign stays: -505.",yv:"Các chữ số là 5, 0, 5. Viết ngược: 5 × 100 + 0 × 10 + 5 = 505. Giữ lại dấu trừ: -505.",nv:"số âm, đọc xuôi ngược như nhau"},{i:`-100
`,n:"negative, two zeros",o:"-1",y:"The digits are 1, 0, 0. Backwards: 0 × 100 + 0 × 10 + 1 = 1. The zero in front disappears. The minus sign stays: -1.",yv:"Các chữ số là 1, 0, 0. Viết ngược: 0 × 100 + 0 × 10 + 1 = 1. Số 0 ở đầu biến mất. Giữ lại dấu trừ: -1.",nv:"số âm, hai số 0"},{i:` +0123
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"321",y:"The digits are 1, 2, 3. Backwards: 3 × 100 + 2 × 10 + 1 = 321.",yv:"Các chữ số là 1, 2, 3. Viết ngược: 3 × 100 + 2 × 10 + 1 = 321."},{i:`ten
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],b7:[{i:`10
3
1
`,s:1,o:"4",y:"10 cards = 3 full rounds of 3 plus 1 extra card. The extras go to players 1 to 1, so player 1 gets 3 + 1 = 4.",yv:"10 lá bài = 3 vòng đầy đủ, mỗi vòng 3 lá, cộng thêm 1 lá dư. Các lá dư được chia cho người chơi 1 đến 1, nên người chơi 1 nhận 3 + 1 = 4 lá."},{i:`10
3
2
`,s:1,o:"3",y:"10 cards = 3 full rounds of 3 plus 1 extra card. The extras go to players 1 to 1, not to player 2, who gets 3.",yv:"10 lá bài = 3 vòng đầy đủ, mỗi vòng 3 lá, cộng thêm 1 lá dư. Các lá dư được chia cho người chơi 1 đến 1, không đến lượt người chơi 2, nên người đó nhận 3 lá."},{i:`10
3
3
`,n:"the last player",o:"3",y:"10 cards = 3 full rounds of 3 plus 1 extra card. The extras go to players 1 to 1, not to player 3, who gets 3.",yv:"10 lá bài = 3 vòng đầy đủ, mỗi vòng 3 lá, cộng thêm 1 lá dư. Các lá dư được chia cho người chơi 1 đến 1, không đến lượt người chơi 3, nên người đó nhận 3 lá.",nv:"người chơi cuối cùng"},{i:`12
4
4
`,n:"an even deal",o:"3",y:"12 cards = 3 full rounds of 4 plus 0 extra cards. So every player gets 3.",yv:"12 lá bài = 3 vòng đầy đủ, mỗi vòng 4 lá, cộng thêm 0 lá dư. Vậy mỗi người chơi nhận 3 lá.",nv:"chia vừa đều"},{i:`0
5
2
`,n:"no cards",o:"0",y:"0 cards = 0 full rounds of 5 plus 0 extra cards. So every player gets 0.",yv:"0 lá bài = 0 vòng đầy đủ, mỗi vòng 5 lá, cộng thêm 0 lá dư. Vậy mỗi người chơi nhận 0 lá.",nv:"không có lá bài nào"},{i:`3
5
3
`,n:"fewer cards than players",o:"1",y:"3 cards = 0 full rounds of 5 plus 3 extra cards. The extras go to players 1 to 3, so player 3 gets 0 + 1 = 1.",yv:"3 lá bài = 0 vòng đầy đủ, mỗi vòng 5 lá, cộng thêm 3 lá dư. Các lá dư được chia cho người chơi 1 đến 3, nên người chơi 3 nhận 0 + 1 = 1 lá.",nv:"ít lá bài hơn số người chơi"},{i:`3
5
4
`,n:"too far back for a card",o:"0",y:"3 cards = 0 full rounds of 5 plus 3 extra cards. The extras go to players 1 to 3, not to player 4, who gets 0.",yv:"3 lá bài = 0 vòng đầy đủ, mỗi vòng 5 lá, cộng thêm 3 lá dư. Các lá dư được chia cho người chơi 1 đến 3, không đến lượt người chơi 4, nên người đó nhận 0 lá.",nv:"ngồi quá xa nên không được thêm lá"},{i:`52
4
1
`,n:"a full deck",o:"13",y:"52 cards = 13 full rounds of 4 plus 0 extra cards. So every player gets 13.",yv:"52 lá bài = 13 vòng đầy đủ, mỗi vòng 4 lá, cộng thêm 0 lá dư. Vậy mỗi người chơi nhận 13 lá.",nv:"cả bộ bài"},{i:`1000
7
6
`,n:"a big deck",o:"143",y:"1000 cards = 142 full rounds of 7 plus 6 extra cards. The extras go to players 1 to 6, so player 6 gets 142 + 1 = 143.",yv:"1000 lá bài = 142 vòng đầy đủ, mỗi vòng 7 lá, cộng thêm 6 lá dư. Các lá dư được chia cho người chơi 1 đến 6, nên người chơi 6 nhận 142 + 1 = 143 lá.",nv:"một bộ bài lớn"},{i:` +010
003 
 +01
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"10 cards = 3 full rounds of 3 plus 1 extra card. The extras go to players 1 to 1, so player 1 gets 3 + 1 = 4.",yv:"10 lá bài = 3 vòng đầy đủ, mỗi vòng 3 lá, cộng thêm 1 lá dư. Các lá dư được chia cho người chơi 1 đến 1, nên người chơi 1 nhận 3 + 1 = 4 lá."},{i:`3+4
3
1
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`10
0
1
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"p"},{i:`10
1000000000000000000000000000000
3
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1",y:"10 cards = 0 full rounds of 1000000000000000000000000000000 plus 10 extra cards. The extras go to players 1 to 10, so player 3 gets 0 + 1 = 1.",yv:"10 lá bài = 0 vòng đầy đủ, mỗi vòng 1000000000000000000000000000000 lá, cộng thêm 10 lá dư. Các lá dư được chia cho người chơi 1 đến 10, nên người chơi 3 nhận 0 + 1 = 1 lá."}],b8:[{i:`3
4
`,s:1,o:"1",y:"4 % 3 = 1: after the full rounds, candy 4 is number 1 in its round, so kid 1 gets it.",yv:"4 % 3 = 1: sau các vòng đầy đủ, viên kẹo 4 là viên thứ 1 trong vòng của nó, nên bạn 1 nhận được."},{i:`5
10
`,s:1,o:"5",y:"10 % 5 = 0: candy 10 is the last one of a full round, so it goes to the last kid, kid 5.",yv:"10 % 5 = 0: viên kẹo 10 là viên cuối của một vòng đầy đủ, nên nó đến tay bạn cuối cùng, bạn 5."},{i:`3
3
`,n:"the last kid",o:"3",y:"3 % 3 = 0: candy 3 is the last one of a full round, so it goes to the last kid, kid 3.",yv:"3 % 3 = 0: viên kẹo 3 là viên cuối của một vòng đầy đủ, nên nó đến tay bạn cuối cùng, bạn 3.",nv:"bạn cuối cùng"},{i:`3
1
`,n:"the first candy",o:"1",y:"1 % 3 = 1: after the full rounds, candy 1 is number 1 in its round, so kid 1 gets it.",yv:"1 % 3 = 1: sau các vòng đầy đủ, viên kẹo 1 là viên thứ 1 trong vòng của nó, nên bạn 1 nhận được.",nv:"viên kẹo đầu tiên"},{i:`1
100
`,n:"only one kid",o:"1",y:"100 % 1 = 0: candy 100 is the last one of a full round, so it goes to the last kid, kid 1.",yv:"100 % 1 = 0: viên kẹo 100 là viên cuối của một vòng đầy đủ, nên nó đến tay bạn cuối cùng, bạn 1.",nv:"chỉ có một bạn"},{i:`7
1000000000
`,n:"a billion candies",o:"6",y:"1000000000 % 7 = 6: after the full rounds, candy 1000000000 is number 6 in its round, so kid 6 gets it.",yv:"1000000000 % 7 = 6: sau các vòng đầy đủ, viên kẹo 1000000000 là viên thứ 6 trong vòng của nó, nên bạn 6 nhận được.",nv:"một tỉ viên kẹo"},{i:`1000
999
`,n:"a big circle",o:"999",y:"999 % 1000 = 999: after the full rounds, candy 999 is number 999 in its round, so kid 999 gets it.",yv:"999 % 1000 = 999: sau các vòng đầy đủ, viên kẹo 999 là viên thứ 999 trong vòng của nó, nên bạn 999 nhận được.",nv:"một vòng tròn lớn"},{i:`4
9
`,n:"the third round",o:"1",y:"9 % 4 = 1: after the full rounds, candy 9 is number 1 in its round, so kid 1 gets it.",yv:"9 % 4 = 1: sau các vòng đầy đủ, viên kẹo 9 là viên thứ 1 trong vòng của nó, nên bạn 1 nhận được.",nv:"vòng thứ ba"},{i:` +03
004 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"1",y:"4 % 3 = 1: after the full rounds, candy 4 is number 1 in its round, so kid 1 gets it.",yv:"4 % 3 = 1: sau các vòng đầy đủ, viên kẹo 4 là viên thứ 1 trong vòng của nó, nên bạn 1 nhận được."},{i:`1,000
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
4
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`7
1000000000000000000000000000004
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"5",y:"1000000000000000000000000000004 % 7 = 5: after the full rounds, candy 1000000000000000000000000000004 is number 5 in its round, so kid 5 gets it.",yv:"1000000000000000000000000000004 % 7 = 5: sau các vòng đầy đủ, viên kẹo 1000000000000000000000000000004 là viên thứ 5 trong vòng của nó, nên bạn 5 nhận được."}],b9:[{i:`10
23
`,s:1,o:"3 3",y:"Carriages 1 to 2 hold 2 × 10 = 20 seats. Seat 23 comes after them: carriage 3, seat 23 − 20 = 3.",yv:"Các toa 1 đến 2 có 2 × 10 = 20 ghế. Ghế 23 nằm sau đó: toa 3, ghế 23 − 20 = 3."},{i:`10
20
`,s:1,o:"2 10",y:"Carriages 1 to 1 hold 1 × 10 = 10 seats. Seat 20 comes after them: carriage 2, seat 20 − 10 = 10.",yv:"Toa 1 có 10 ghế. Ghế 20 nằm sau đó: toa 2, ghế 20 − 10 = 10."},{i:`10
1
`,n:"the very first seat",o:"1 1",y:"Seat 1 is among the first 10 seats, so it is in carriage 1, seat 1.",yv:"Ghế 1 nằm trong 10 ghế đầu tiên, nên nó ở toa 1, ghế 1.",nv:"ghế đầu tiên"},{i:`10
10
`,n:"the end of carriage 1",o:"1 10",y:"Seat 10 is among the first 10 seats, so it is in carriage 1, seat 10.",yv:"Ghế 10 nằm trong 10 ghế đầu tiên, nên nó ở toa 1, ghế 10.",nv:"cuối toa 1"},{i:`10
11
`,n:"the start of carriage 2",o:"2 1",y:"Carriages 1 to 1 hold 1 × 10 = 10 seats. Seat 11 comes after them: carriage 2, seat 11 − 10 = 1.",yv:"Toa 1 có 10 ghế. Ghế 11 nằm sau đó: toa 2, ghế 11 − 10 = 1.",nv:"đầu toa 2"},{i:`1
7
`,n:"one seat per carriage",o:"7 1",y:"Carriages 1 to 6 hold 6 × 1 = 6 seats. Seat 7 comes after them: carriage 7, seat 7 − 6 = 1.",yv:"Các toa 1 đến 6 có 6 × 1 = 6 ghế. Ghế 7 nằm sau đó: toa 7, ghế 7 − 6 = 1.",nv:"mỗi toa một ghế"},{i:`100
1000000
`,n:"a very long train",o:"10000 100",y:"Carriages 1 to 9999 hold 9999 × 100 = 999900 seats. Seat 1000000 comes after them: carriage 10000, seat 1000000 − 999900 = 100.",yv:"Các toa 1 đến 9999 có 9999 × 100 = 999900 ghế. Ghế 1000000 nằm sau đó: toa 10000, ghế 1000000 − 999900 = 100.",nv:"một đoàn tàu rất dài"},{i:`6
31
`,n:"the sixth carriage",o:"6 1",y:"Carriages 1 to 5 hold 5 × 6 = 30 seats. Seat 31 comes after them: carriage 6, seat 31 − 30 = 1.",yv:"Các toa 1 đến 5 có 5 × 6 = 30 ghế. Ghế 31 nằm sau đó: toa 6, ghế 31 − 30 = 1.",nv:"toa thứ sáu"},{i:` +010
0023 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3 3",y:"Carriages 1 to 2 hold 2 × 10 = 20 seats. Seat 23 comes after them: carriage 3, seat 23 − 20 = 3.",yv:"Các toa 1 đến 2 có 2 × 10 = 20 ghế. Ghế 23 nằm sau đó: toa 3, ghế 23 − 20 = 3."},{i:`7x
23
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
23
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"s"},{i:`100
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"10000000000000000000000000001 1",y:"Carriages 1 to 10000000000000000000000000000 hold 10000000000000000000000000000 × 100 = 1000000000000000000000000000000 seats. Seat 1000000000000000000000000000001 comes after them: carriage 10000000000000000000000000001, seat 1000000000000000000000000000001 − 1000000000000000000000000000000 = 1.",yv:"Các toa 1 đến 10000000000000000000000000000 có 10000000000000000000000000000 × 100 = 1000000000000000000000000000000 ghế. Ghế 1000000000000000000000000000001 nằm sau đó: toa 10000000000000000000000000001, ghế 1000000000000000000000000000001 − 1000000000000000000000000000000 = 1."}],b10:[{i:`10
`,s:1,o:"4 3 3",y:"10 = 3 × 3 + 1. Everyone gets 3, and the 1 leftover bar goes to the first brother.",yv:"10 = 3 × 3 + 1. Mỗi người được 3 thỏi, và 1 thỏi dư thuộc về người thứ nhất."},{i:`9
`,s:1,o:"3 3 3",y:"9 = 3 × 3, so everyone gets 3.",yv:"9 = 3 × 3, nên mỗi người được 3 thỏi."},{i:`11
`,n:"two bars left over",o:"4 4 3",y:"11 = 3 × 3 + 2. Everyone gets 3, and the 2 leftover bars go to the first two brothers.",yv:"11 = 3 × 3 + 2. Mỗi người được 3 thỏi, và 2 thỏi dư thuộc về hai người đầu tiên.",nv:"dư hai thỏi"},{i:`0
`,n:"no gold",o:"0 0 0",y:"0 = 3 × 0, so everyone gets 0.",yv:"0 = 3 × 0, nên mỗi người được 0 thỏi.",nv:"không có vàng"},{i:`1
`,n:"one bar",o:"1 0 0",y:"1 = 3 × 0 + 1. Everyone gets 0, and the 1 leftover bar goes to the first brother.",yv:"1 = 3 × 0 + 1. Mỗi người được 0 thỏi, và 1 thỏi dư thuộc về người thứ nhất.",nv:"một thỏi"},{i:`2
`,n:"two bars",o:"1 1 0",y:"2 = 3 × 0 + 2. Everyone gets 0, and the 2 leftover bars go to the first two brothers.",yv:"2 = 3 × 0 + 2. Mỗi người được 0 thỏi, và 2 thỏi dư thuộc về hai người đầu tiên.",nv:"hai thỏi"},{i:`1000000000
`,n:"a billion bars",o:"333333334 333333333 333333333",y:"1000000000 = 3 × 333333333 + 1. Everyone gets 333333333, and the 1 leftover bar goes to the first brother.",yv:"1000000000 = 3 × 333333333 + 1. Mỗi người được 333333333 thỏi, và 1 thỏi dư thuộc về người thứ nhất.",nv:"một tỉ thỏi"},{i:`100
`,n:"a hundred bars",o:"34 33 33",y:"100 = 3 × 33 + 1. Everyone gets 33, and the 1 leftover bar goes to the first brother.",yv:"100 = 3 × 33 + 1. Mỗi người được 33 thỏi, và 1 thỏi dư thuộc về người thứ nhất.",nv:"một trăm thỏi"},{i:` +010
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4 3 3",y:"10 = 3 × 3 + 1. Everyone gets 3, and the 1 leftover bar goes to the first brother.",yv:"10 = 3 × 3 + 1. Mỗi người được 3 thỏi, và 1 thỏi dư thuộc về người thứ nhất."},{i:`one
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"333333333333333333333333333334 333333333333333333333333333333 333333333333333333333333333333",y:"1000000000000000000000000000000 = 3 × 333333333333333333333333333333 + 1. Everyone gets 333333333333333333333333333333, and the 1 leftover bar goes to the first brother.",yv:"1000000000000000000000000000000 = 3 × 333333333333333333333333333333 + 1. Mỗi người được 333333333333333333333333333333 thỏi, và 1 thỏi dư thuộc về người thứ nhất."}],b11:[{i:`3
4
8
`,s:1,o:"YES",y:"8 = 2 full rows of 4 squares, so one break between rows does it: YES.",yv:"8 = 2 hàng đầy đủ, mỗi hàng 4 ô, nên một lần bẻ giữa hai hàng là được: YES."},{i:`3
4
5
`,s:1,o:"NO",y:"Full rows give a multiple of 4 squares and full columns a multiple of 3. 5 is neither: NO.",yv:"Các hàng đầy đủ cho một bội số của 4 ô, còn các cột đầy đủ cho một bội số của 3 ô. 5 không chia hết cho 4, cũng không chia hết cho 3: NO."},{i:`3
4
6
`,n:"two columns",o:"YES",y:"6 = 2 full columns of 3 squares, so one break between columns does it: YES.",yv:"6 = 2 cột đầy đủ, mỗi cột 3 ô, nên một lần bẻ giữa hai cột là được: YES.",nv:"hai cột"},{i:`3
4
9
`,n:"three columns",o:"YES",y:"9 = 3 full columns of 3 squares, so one break between columns does it: YES.",yv:"9 = 3 cột đầy đủ, mỗi cột 3 ô, nên một lần bẻ giữa hai cột là được: YES.",nv:"ba cột"},{i:`2
2
1
`,n:"one square of a tiny bar",o:"NO",y:"Full rows give a multiple of 2 squares and full columns a multiple of 2. 1 is neither: NO.",yv:"Các hàng đầy đủ cho một bội số của 2 ô, còn các cột đầy đủ cho một bội số của 2 ô. 1 không chia hết cho 2, cũng không chia hết cho 2: NO.",nv:"một ô của thanh tí hon"},{i:`2
2
2
`,n:"half a tiny bar",o:"YES",y:"2 = 1 full row of 2 squares, so one break between rows does it: YES.",yv:"2 = 1 hàng đầy đủ, mỗi hàng 2 ô, nên một lần bẻ giữa hai hàng là được: YES.",nv:"nửa thanh tí hon"},{i:`5
7
13
`,n:"no way",o:"NO",y:"Full rows give a multiple of 7 squares and full columns a multiple of 5. 13 is neither: NO.",yv:"Các hàng đầy đủ cho một bội số của 7 ô, còn các cột đầy đủ cho một bội số của 5 ô. 13 không chia hết cho 7, cũng không chia hết cho 5: NO.",nv:"không có cách nào"},{i:`1
10
7
`,n:"a single row",o:"YES",y:"7 = 7 full columns of 1 squares, so one break between columns does it: YES.",yv:"7 = 7 cột đầy đủ, mỗi cột 1 ô, nên một lần bẻ giữa hai cột là được: YES.",nv:"chỉ một hàng"},{i:`10
10
99
`,n:"almost the whole bar",o:"NO",y:"Full rows give a multiple of 10 squares and full columns a multiple of 10. 99 is neither: NO.",yv:"Các hàng đầy đủ cho một bội số của 10 ô, còn các cột đầy đủ cho một bội số của 10 ô. 99 không chia hết cho 10, cũng không chia hết cho 10: NO.",nv:"gần như cả thanh"},{i:` +03
004 
 +08
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"8 = 2 full rows of 4 squares, so one break between rows does it: YES.",yv:"8 = 2 hàng đầy đủ, mỗi hàng 4 ô, nên một lần bẻ giữa hai hàng là được: YES."},{i:`ten
4
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
4
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
4
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],b12:[{i:`5
2
3
`,s:1,o:"8",y:"In 3 jumps the frog goes forward 2 times and back 1 time: 2 × 5 − 1 × 2 = 8.",yv:"Trong 3 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 1 lần: 2 × 5 − 1 × 2 = 8."},{i:`1
10
4
`,s:1,o:"-18",y:"In 4 jumps the frog goes forward 2 times and back 2 times: 2 × 1 − 2 × 10 = -18.",yv:"Trong 4 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 2 lần: 2 × 1 − 2 × 10 = -18."},{i:`3
3
7
`,n:"equal jumps",o:"3",y:"In 7 jumps the frog goes forward 4 times and back 3 times: 4 × 3 − 3 × 3 = 3.",yv:"Trong 7 lần nhảy, chú ếch nhảy tới 4 lần và lùi lại 3 lần: 4 × 3 − 3 × 3 = 3.",nv:"nhảy tới và lùi lại bằng nhau"},{i:`7
1
1
`,n:"only one jump",o:"7",y:"In 1 jump the frog goes forward 1 time and back 0 times: 1 × 7 − 0 × 1 = 7.",yv:"Trong 1 lần nhảy, chú ếch nhảy tới 1 lần và lùi lại 0 lần: 1 × 7 − 0 × 1 = 7.",nv:"chỉ một lần nhảy"},{i:`7
1
2
`,n:"two jumps",o:"6",y:"In 2 jumps the frog goes forward 1 time and back 1 time: 1 × 7 − 1 × 1 = 6.",yv:"Trong 2 lần nhảy, chú ếch nhảy tới 1 lần và lùi lại 1 lần: 1 × 7 − 1 × 1 = 6.",nv:"hai lần nhảy"},{i:`1000000000
1
1000000000
`,n:"giant jumps",o:"499999999500000000",y:"In 1000000000 jumps the frog goes forward 500000000 times and back 500000000 times: 500000000 × 1000000000 − 500000000 × 1 = 499999999500000000.",yv:"Trong 1000000000 lần nhảy, chú ếch nhảy tới 500000000 lần và lùi lại 500000000 lần: 500000000 × 1000000000 − 500000000 × 1 = 499999999500000000.",nv:"những cú nhảy khổng lồ"},{i:`1
1000000000
999999999
`,n:"giant steps back",o:"-499999998500000000",y:"In 999999999 jumps the frog goes forward 500000000 times and back 499999999 times: 500000000 × 1 − 499999999 × 1000000000 = -499999998500000000.",yv:"Trong 999999999 lần nhảy, chú ếch nhảy tới 500000000 lần và lùi lại 499999999 lần: 500000000 × 1 − 499999999 × 1000000000 = -499999998500000000.",nv:"những bước lùi khổng lồ"},{i:`4
9
5
`,n:"drifting back",o:"-6",y:"In 5 jumps the frog goes forward 3 times and back 2 times: 3 × 4 − 2 × 9 = -6.",yv:"Trong 5 lần nhảy, chú ếch nhảy tới 3 lần và lùi lại 2 lần: 3 × 4 − 2 × 9 = -6.",nv:"trôi dần về phía sau"},{i:`-5
2
3
`,n:"a is negative",o:"-12",y:"In 3 jumps the frog goes forward 2 times and back 1 time: 2 × (-5) − 1 × 2 = -12.",yv:"Trong 3 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 1 lần: 2 × (-5) − 1 × 2 = -12.",nv:"a âm"},{i:`5
-2
3
`,n:"b is negative",o:"12",y:"In 3 jumps the frog goes forward 2 times and back 1 time: 2 × 5 − 1 × (-2) = 12.",yv:"Trong 3 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 1 lần: 2 × 5 − 1 × (-2) = 12.",nv:"b âm"},{i:`-4
-4
5
`,n:"both are negative",o:"-4",y:"In 5 jumps the frog goes forward 3 times and back 2 times: 3 × (-4) − 2 × (-4) = -4.",yv:"Trong 5 lần nhảy, chú ếch nhảy tới 3 lần và lùi lại 2 lần: 3 × (-4) − 2 × (-4) = -4.",nv:"cả hai đều âm"},{i:`0
7
4
`,n:"a is zero",o:"-14",y:"In 4 jumps the frog goes forward 2 times and back 2 times: 2 × 0 − 2 × 7 = -14.",yv:"Trong 4 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 2 lần: 2 × 0 − 2 × 7 = -14.",nv:"a bằng 0"},{i:`6
0
3
`,n:"b is zero",o:"12",y:"In 3 jumps the frog goes forward 2 times and back 1 time: 2 × 6 − 1 × 0 = 12.",yv:"Trong 3 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 1 lần: 2 × 6 − 1 × 0 = 12.",nv:"b bằng 0"},{i:`6
9
0
`,n:"no jumps at all",o:"0",y:"Without any jump, the frog stays at 0.",yv:"Không nhảy lần nào thì chú ếch vẫn ở số 0.",nv:"không nhảy lần nào"},{i:` +05
002 
 +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"8",y:"In 3 jumps the frog goes forward 2 times and back 1 time: 2 × 5 − 1 × 2 = 8.",yv:"Trong 3 lần nhảy, chú ếch nhảy tới 2 lần và lùi lại 1 lần: 2 × 5 − 1 × 2 = 8."},{i:`12a
2
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`5
2
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1500000000000000000000000000005",y:"In 1000000000000000000000000000001 jumps the frog goes forward 500000000000000000000000000001 times and back 500000000000000000000000000000 times: 500000000000000000000000000001 × 5 − 500000000000000000000000000000 × 2 = 1500000000000000000000000000005.",yv:"Trong 1000000000000000000000000000001 lần nhảy, chú ếch nhảy tới 500000000000000000000000000001 lần và lùi lại 500000000000000000000000000000 lần: 500000000000000000000000000001 × 5 − 500000000000000000000000000000 × 2 = 1500000000000000000000000000005."}],b13:[{i:`121
`,s:1,o:"YES",y:"121 backwards is 121, the same number: YES.",yv:"121 đọc ngược là 121, vẫn là số đó: YES."},{i:`123
`,s:1,o:"NO",y:"123 backwards is 321, a different number: NO.",yv:"123 đọc ngược là 321, một số khác: NO."},{i:`7
`,n:"one digit",o:"YES",y:"7 has only one digit, so it reads the same both ways: YES.",yv:"7 chỉ có một chữ số, nên đọc xuôi hay ngược đều như nhau: YES.",nv:"một chữ số"},{i:`44
`,n:"two equal digits",o:"YES",y:"44 backwards is 44, the same number: YES.",yv:"44 đọc ngược là 44, vẫn là số đó: YES.",nv:"hai chữ số giống nhau"},{i:`45
`,n:"two different digits",o:"NO",y:"45 backwards is 54, a different number: NO.",yv:"45 đọc ngược là 54, một số khác: NO.",nv:"hai chữ số khác nhau"},{i:`2332
`,n:"four digits",o:"YES",y:"2332 backwards is 2332, the same number: YES.",yv:"2332 đọc ngược là 2332, vẫn là số đó: YES.",nv:"bốn chữ số"},{i:`2323
`,n:"four digits, not mirrored",o:"NO",y:"2323 backwards is 3232, a different number: NO.",yv:"2323 đọc ngược là 3232, một số khác: NO.",nv:"bốn chữ số, không đối xứng"},{i:`1231
`,n:"the outer digits match, the inner ones do not",o:"NO",y:"1231 backwards is 1321, a different number: NO.",yv:"1231 đọc ngược là 1321, một số khác: NO.",nv:"hai chữ số ngoài khớp, hai chữ số trong thì không"},{i:`1001
`,n:"zeros inside",o:"YES",y:"1001 backwards is 1001, the same number: YES.",yv:"1001 đọc ngược là 1001, vẫn là số đó: YES.",nv:"có số 0 ở trong"},{i:`1000
`,n:"ends with zeros",o:"NO",y:"1000 backwards is 0001, a different number: NO.",yv:"1000 đọc ngược là 0001, một số khác: NO.",nv:"tận cùng bằng số 0"},{i:`9999
`,n:"all nines",o:"YES",y:"9999 backwards is 9999, the same number: YES.",yv:"9999 đọc ngược là 9999, vẫn là số đó: YES.",nv:"toàn số 9"},{i:`10
`,n:"ten",o:"NO",y:"10 backwards is 01, a different number: NO.",yv:"10 đọc ngược là 01, một số khác: NO.",nv:"số mười"},{i:`0
`,n:"zero has one digit",o:"YES",y:"0 has only one digit, so it reads the same both ways: YES.",yv:"0 chỉ có một chữ số, nên đọc xuôi hay ngược đều như nhau: YES.",nv:"số 0 có một chữ số"},{i:`-7
`,n:"one digit and a minus",o:"NO",y:"-7 backwards would be 7-, with the minus sign at the wrong end: NO.",yv:"-7 đọc ngược sẽ là 7-, dấu trừ bị đưa xuống cuối: NO.",nv:"một chữ số và dấu trừ"},{i:`-121
`,n:"a mirror only without the minus",o:"NO",y:"-121 backwards would be 121-, with the minus sign at the wrong end: NO.",yv:"-121 đọc ngược sẽ là 121-, dấu trừ bị đưa xuống cuối: NO.",nv:"chỉ đối xứng nếu bỏ dấu trừ"},{i:`-1231
`,n:"negative, four digits",o:"NO",y:"-1231 backwards would be 1321-, with the minus sign at the wrong end: NO.",yv:"-1231 đọc ngược sẽ là 1321-, dấu trừ bị đưa xuống cuối: NO.",nv:"số âm, bốn chữ số"},{i:` +0121
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"121 backwards is 121, the same number: YES.",yv:"121 đọc ngược là 121, vẫn là số đó: YES."},{i:`3+4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],b14:[{i:`329
`,s:1,o:"932",y:"The digits are 3, 2 and 9. Biggest first: 9, 3, 2, which makes 932.",yv:"Các chữ số là 3, 2 và 9. Xếp chữ số lớn nhất lên đầu: 9, 3, 2, thành 932."},{i:`901
`,s:1,o:"910",y:"The digits are 9, 0 and 1. Biggest first: 9, 1, 0, which makes 910.",yv:"Các chữ số là 9, 0 và 1. Xếp chữ số lớn nhất lên đầu: 9, 1, 0, thành 910."},{i:`100
`,n:"two zeros",o:"100",y:"The digits are 1, 0 and 0. Biggest first: 1, 0, 0, which makes 100.",yv:"Các chữ số là 1, 0 và 0. Xếp chữ số lớn nhất lên đầu: 1, 0, 0, thành 100.",nv:"hai số 0"},{i:`999
`,n:"all the same",o:"999",y:"The digits are 9, 9 and 9. Biggest first: 9, 9, 9, which makes 999.",yv:"Các chữ số là 9, 9 và 9. Xếp chữ số lớn nhất lên đầu: 9, 9, 9, thành 999.",nv:"cả ba giống nhau"},{i:`123
`,n:"counting up",o:"321",y:"The digits are 1, 2 and 3. Biggest first: 3, 2, 1, which makes 321.",yv:"Các chữ số là 1, 2 và 3. Xếp chữ số lớn nhất lên đầu: 3, 2, 1, thành 321.",nv:"tăng dần"},{i:`321
`,n:"already the biggest",o:"321",y:"The digits are 3, 2 and 1. Biggest first: 3, 2, 1, which makes 321.",yv:"Các chữ số là 3, 2 và 1. Xếp chữ số lớn nhất lên đầu: 3, 2, 1, thành 321.",nv:"đã lớn nhất sẵn"},{i:`505
`,n:"a zero in the middle",o:"550",y:"The digits are 5, 0 and 5. Biggest first: 5, 5, 0, which makes 550.",yv:"Các chữ số là 5, 0 và 5. Xếp chữ số lớn nhất lên đầu: 5, 5, 0, thành 550.",nv:"có số 0 ở giữa"},{i:`748
`,n:"mixed digits",o:"874",y:"The digits are 7, 4 and 8. Biggest first: 8, 7, 4, which makes 874.",yv:"Các chữ số là 7, 4 và 8. Xếp chữ số lớn nhất lên đầu: 8, 7, 4, thành 874.",nv:"các chữ số lẫn lộn"},{i:`-321
`,n:"a negative number",o:"-123",y:"The digits are 3, 2 and 1. The closer a negative number is to 0, the bigger it is, so the smallest digit goes first: 1, 2, 3, which makes -123.",yv:"Các chữ số là 3, 2 và 1. Số âm càng gần 0 thì càng lớn, nên xếp chữ số nhỏ nhất lên đầu: 1, 2, 3, thành -123.",nv:"một số âm"},{i:`-201
`,n:"negative, with a zero",o:"-12",y:"The digits are 2, 0 and 1. The closer a negative number is to 0, the bigger it is, so the smallest digit goes first: 0, 1, 2, which makes -12.",yv:"Các chữ số là 2, 0 và 1. Số âm càng gần 0 thì càng lớn, nên xếp chữ số nhỏ nhất lên đầu: 0, 1, 2, thành -12.",nv:"số âm có số 0"},{i:`-100
`,n:"negative, two zeros",o:"-1",y:"The digits are 1, 0 and 0. The closer a negative number is to 0, the bigger it is, so the smallest digit goes first: 0, 0, 1, which makes -1.",yv:"Các chữ số là 1, 0 và 0. Số âm càng gần 0 thì càng lớn, nên xếp chữ số nhỏ nhất lên đầu: 0, 0, 1, thành -1.",nv:"số âm, hai số 0"},{i:`-748
`,n:"negative, mixed digits",o:"-478",y:"The digits are 7, 4 and 8. The closer a negative number is to 0, the bigger it is, so the smallest digit goes first: 4, 7, 8, which makes -478.",yv:"Các chữ số là 7, 4 và 8. Số âm càng gần 0 thì càng lớn, nên xếp chữ số nhỏ nhất lên đầu: 4, 7, 8, thành -478.",nv:"số âm, các chữ số lẫn lộn"},{i:` +0329
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"932",y:"The digits are 3, 2 and 9. Biggest first: 9, 3, 2, which makes 932.",yv:"Các chữ số là 3, 2 và 9. Xếp chữ số lớn nhất lên đầu: 9, 3, 2, thành 932."},{i:`-
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],b15:[{i:`14
`,s:1,o:"4 4",y:"14 days = 2 full weeks (4 days off) + 0 extra days. No extra days, so it is always 4.",yv:"14 ngày = 2 tuần đầy đủ (4 ngày nghỉ) + 0 ngày dư. Không có ngày dư, nên luôn là 4."},{i:`2
`,s:1,o:"0 2",y:"2 days = 0 full weeks (0 days off) + 2 extra days. At best 2 of the extra days are off, at worst 0: from 0 to 2.",yv:"2 ngày = 0 tuần đầy đủ (0 ngày nghỉ) + 2 ngày dư. Tốt nhất thì 2 ngày dư là ngày nghỉ, tệ nhất thì 0: từ 0 đến 2."},{i:`1
`,n:"a one-day year",o:"0 1",y:"1 days = 0 full weeks (0 days off) + 1 extra day. At best 1 of the extra days is off, at worst 0: from 0 to 1.",yv:"1 ngày = 0 tuần đầy đủ (0 ngày nghỉ) + 1 ngày dư. Tốt nhất thì 1 ngày dư là ngày nghỉ, tệ nhất thì 0: từ 0 đến 1.",nv:"một năm chỉ có một ngày"},{i:`6
`,n:"six days",o:"1 2",y:"6 days = 0 full weeks (0 days off) + 6 extra days. At best 2 of the extra days are off, at worst 1: from 1 to 2.",yv:"6 ngày = 0 tuần đầy đủ (0 ngày nghỉ) + 6 ngày dư. Tốt nhất thì 2 ngày dư là ngày nghỉ, tệ nhất thì 1: từ 1 đến 2.",nv:"sáu ngày"},{i:`7
`,n:"one week",o:"2 2",y:"7 days = 1 full week (2 days off) + 0 extra days. No extra days, so it is always 2.",yv:"7 ngày = 1 tuần đầy đủ (2 ngày nghỉ) + 0 ngày dư. Không có ngày dư, nên luôn là 2.",nv:"một tuần"},{i:`8
`,n:"one week and a day",o:"2 3",y:"8 days = 1 full week (2 days off) + 1 extra day. At best 1 of the extra days is off, at worst 0: from 2 to 3.",yv:"8 ngày = 1 tuần đầy đủ (2 ngày nghỉ) + 1 ngày dư. Tốt nhất thì 1 ngày dư là ngày nghỉ, tệ nhất thì 0: từ 2 đến 3.",nv:"một tuần và một ngày"},{i:`13
`,n:"almost two weeks",o:"3 4",y:"13 days = 1 full week (2 days off) + 6 extra days. At best 2 of the extra days are off, at worst 1: from 3 to 4.",yv:"13 ngày = 1 tuần đầy đủ (2 ngày nghỉ) + 6 ngày dư. Tốt nhất thì 2 ngày dư là ngày nghỉ, tệ nhất thì 1: từ 3 đến 4.",nv:"gần hai tuần"},{i:`365
`,n:"an Earth-sized year",o:"104 105",y:"365 days = 52 full weeks (104 days off) + 1 extra day. At best 1 of the extra days is off, at worst 0: from 104 to 105.",yv:"365 ngày = 52 tuần đầy đủ (104 ngày nghỉ) + 1 ngày dư. Tốt nhất thì 1 ngày dư là ngày nghỉ, tệ nhất thì 0: từ 104 đến 105.",nv:"một năm dài như trên Trái Đất"},{i:`1000000
`,n:"a long year",o:"285714 285715",y:"1000000 days = 142857 full weeks (285714 days off) + 1 extra day. At best 1 of the extra days is off, at worst 0: from 285714 to 285715.",yv:"1000000 ngày = 142857 tuần đầy đủ (285714 ngày nghỉ) + 1 ngày dư. Tốt nhất thì 1 ngày dư là ngày nghỉ, tệ nhất thì 0: từ 285714 đến 285715.",nv:"một năm rất dài"},{i:`0
`,n:"a year without a single day",o:"0 0",y:"0 days = 0 full weeks (0 days off) + 0 extra days. No extra days, so it is always 0.",yv:"0 ngày = 0 tuần đầy đủ (0 ngày nghỉ) + 0 ngày dư. Không có ngày dư, nên luôn là 0.",nv:"một năm không có ngày nào"},{i:` +014
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4 4",y:"14 days = 2 full weeks (4 days off) + 0 extra days. No extra days, so it is always 4.",yv:"14 ngày = 2 tuần đầy đủ (4 ngày nghỉ) + 0 ngày dư. Không có ngày dư, nên luôn là 4."},{i:`1,000
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"285714285714285714285714285714 285714285714285714285714285715",y:"1000000000000000000000000000000 days = 142857142857142857142857142857 full weeks (285714285714285714285714285714 days off) + 1 extra day. At best 1 of the extra days is off, at worst 0: from 285714285714285714285714285714 to 285714285714285714285714285715.",yv:"1000000000000000000000000000000 ngày = 142857142857142857142857142857 tuần đầy đủ (285714285714285714285714285714 ngày nghỉ) + 1 ngày dư. Tốt nhất thì 1 ngày dư là ngày nghỉ, tệ nhất thì 0: từ 285714285714285714285714285714 đến 285714285714285714285714285715."}],b16:[{i:`13
`,s:1,o:"YES",y:"13 does not divide by 2, 3, 5 or 7, so it is prime: YES.",yv:"13 không chia hết cho 2, 3, 5 hay 7, nên nó là số nguyên tố: YES."},{i:`91
`,s:1,o:"NO",y:"91 = 7 × 13, so it divides by 7: NO.",yv:"91 = 7 × 13, nên nó chia hết cho 7: NO."},{i:`1
`,n:"one is not prime",o:"NO",y:"1 is not a prime number: a prime must be bigger than 1.",yv:"1 không phải số nguyên tố: số nguyên tố phải lớn hơn 1.",nv:"1 không phải số nguyên tố"},{i:`2
`,n:"the only even prime",o:"YES",y:"2 divides evenly only by 1 and 2: YES.",yv:"2 chỉ chia hết cho 1 và 2: YES.",nv:"số nguyên tố chẵn duy nhất"},{i:`7
`,n:"seven",o:"YES",y:"7 divides evenly only by 1 and 7: YES.",yv:"7 chỉ chia hết cho 1 và 7: YES.",nv:"số bảy"},{i:`49
`,n:"seven times seven",o:"NO",y:"49 = 7 × 7, so it divides by 7: NO.",yv:"49 = 7 × 7, nên nó chia hết cho 7: NO.",nv:"bảy nhân bảy"},{i:`97
`,n:"the biggest prime here",o:"YES",y:"97 does not divide by 2, 3, 5 or 7, so it is prime: YES.",yv:"97 không chia hết cho 2, 3, 5 hay 7, nên nó là số nguyên tố: YES.",nv:"số nguyên tố lớn nhất ở đây"},{i:`100
`,n:"one hundred",o:"NO",y:"100 = 2 × 50, so it divides by 2: NO.",yv:"100 = 2 × 50, nên nó chia hết cho 2: NO.",nv:"một trăm"},{i:`77
`,n:"seven times eleven",o:"NO",y:"77 = 7 × 11, so it divides by 7: NO.",yv:"77 = 7 × 11, nên nó chia hết cho 7: NO.",nv:"bảy nhân mười một"},{i:`11
`,n:"eleven",o:"YES",y:"11 does not divide by 2, 3, 5 or 7, so it is prime: YES.",yv:"11 không chia hết cho 2, 3, 5 hay 7, nên nó là số nguyên tố: YES.",nv:"mười một"},{i:`9
`,n:"nine",o:"NO",y:"9 = 3 × 3, so it divides by 3: NO.",yv:"9 = 3 × 3, nên nó chia hết cho 3: NO.",nv:"chín"},{i:`0
`,n:"zero is not prime",o:"NO",y:"0 is not a prime number: a prime must be bigger than 1.",yv:"0 không phải số nguyên tố: số nguyên tố phải lớn hơn 1.",nv:"số 0 không phải số nguyên tố"},{i:`-7
`,n:"seven with a minus",o:"NO",y:"-7 is not a prime number: a prime must be bigger than 1.",yv:"-7 không phải số nguyên tố: số nguyên tố phải lớn hơn 1.",nv:"số bảy có dấu trừ"},{i:`-1
`,n:"minus one",o:"NO",y:"-1 is not a prime number: a prime must be bigger than 1.",yv:"-1 không phải số nguyên tố: số nguyên tố phải lớn hơn 1.",nv:"trừ một"},{i:`-97
`,n:"a negative number",o:"NO",y:"-97 is not a prime number: a prime must be bigger than 1.",yv:"-97 không phải số nguyên tố: số nguyên tố phải lớn hơn 1.",nv:"một số âm"},{i:` +013
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"13 does not divide by 2, 3, 5 or 7, so it is prime: YES.",yv:"13 không chia hết cho 2, 3, 5 hay 7, nên nó là số nguyên tố: YES."},{i:`7x
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],b17:[{i:`2023
`,s:1,o:"2024",y:"The next multiple of 4 after 2023 is 2024. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 2023 là 2024. Nó không chia hết cho 100, nên là năm nhuận."},{i:`2024
`,s:1,o:"2028",y:"The next multiple of 4 after 2024 is 2028. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 2024 là 2028. Nó không chia hết cho 100, nên là năm nhuận."},{i:`1896
`,n:"skips 1900",o:"1904",y:"The next multiple of 4 after 1896 is 1900. But 1900 divides by 100 and not by 400, so it is not a leap year. The next one is 1904.",yv:"Bội số tiếp theo của 4 sau 1896 là 1900. Nhưng 1900 chia hết cho 100 mà không chia hết cho 400, nên không phải năm nhuận. Năm nhuận kế tiếp là 1904.",nv:"bỏ qua năm 1900"},{i:`2000
`,n:"right after 2000",o:"2004",y:"The next multiple of 4 after 2000 is 2004. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 2000 là 2004. Nó không chia hết cho 100, nên là năm nhuận.",nv:"ngay sau năm 2000"},{i:`1999
`,n:"just before 2000",o:"2000",y:"The next multiple of 4 after 1999 is 2000. It divides by 400, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 1999 là 2000. Nó chia hết cho 400, nên là năm nhuận.",nv:"ngay trước năm 2000"},{i:`2096
`,n:"skips 2100",o:"2104",y:"The next multiple of 4 after 2096 is 2100. But 2100 divides by 100 and not by 400, so it is not a leap year. The next one is 2104.",yv:"Bội số tiếp theo của 4 sau 2096 là 2100. Nhưng 2100 chia hết cho 100 mà không chia hết cho 400, nên không phải năm nhuận. Năm nhuận kế tiếp là 2104.",nv:"bỏ qua năm 2100"},{i:`1
`,n:"year 1",o:"4",y:"The next multiple of 4 after 1 is 4. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 1 là 4. Nó không chia hết cho 100, nên là năm nhuận.",nv:"năm 1"},{i:`399
`,n:"just before 400",o:"400",y:"The next multiple of 4 after 399 is 400. It divides by 400, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 399 là 400. Nó chia hết cho 400, nên là năm nhuận.",nv:"ngay trước năm 400"},{i:`999999
`,n:"the far future",o:"1000000",y:"The next multiple of 4 after 999999 is 1000000. It divides by 400, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 999999 là 1000000. Nó chia hết cho 400, nên là năm nhuận.",nv:"tương lai xa"},{i:`0
`,n:"right after year 0",o:"4",y:"The next multiple of 4 after 0 is 4. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 0 là 4. Nó không chia hết cho 100, nên là năm nhuận.",nv:"ngay sau năm 0"},{i:`-1
`,n:"just before year 0",o:"0",y:"The next multiple of 4 after -1 is 0. It divides by 400, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau -1 là 0. Nó chia hết cho 400, nên là năm nhuận.",nv:"ngay trước năm 0"},{i:`-5
`,n:"a negative year",o:"-4",y:"The next multiple of 4 after -5 is -4. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau -5 là -4. Nó không chia hết cho 100, nên là năm nhuận.",nv:"một năm âm"},{i:`-101
`,n:"skips −100",o:"-96",y:"The next multiple of 4 after -101 is -100. But -100 divides by 100 and not by 400, so it is not a leap year. The next one is -96.",yv:"Bội số tiếp theo của 4 sau -101 là -100. Nhưng -100 chia hết cho 100 mà không chia hết cho 400, nên không phải năm nhuận. Năm nhuận kế tiếp là -96.",nv:"bỏ qua năm −100"},{i:`-999998
`,n:"the far past",o:"-999996",y:"The next multiple of 4 after -999998 is -999996. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau -999998 là -999996. Nó không chia hết cho 100, nên là năm nhuận.",nv:"quá khứ xa"},{i:` +02023
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2024",y:"The next multiple of 4 after 2023 is 2024. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 2023 là 2024. Nó không chia hết cho 100, nên là năm nhuận."},{i:`one
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000004",y:"The next multiple of 4 after 1000000000000000000000000000000 is 1000000000000000000000000000004. It does not divide by 100, so it is a leap year.",yv:"Bội số tiếp theo của 4 sau 1000000000000000000000000000000 là 1000000000000000000000000000004. Nó không chia hết cho 100, nên là năm nhuận."}],b18:[{i:`4
`,s:1,o:"2",y:"The 4 numbers make 2 pairs like (−1 + 2), and each pair adds 1: 2.",yv:"4 số tạo thành 2 cặp như (−1 + 2), và mỗi cặp cộng thêm 1: 2."},{i:`5
`,s:1,o:"-3",y:"The first 4 numbers make 2 pairs worth 1 each, and −5 is left alone: 2 − 5 = -3.",yv:"4 số đầu tiên tạo thành 2 cặp, mỗi cặp bằng 1, và −5 còn lại một mình: 2 − 5 = -3."},{i:`1
`,n:"just −1",o:"-1",y:"There is only −1, so the total is −1.",yv:"Chỉ có −1, nên tổng là −1.",nv:"chỉ có −1"},{i:`2
`,n:"one pair",o:"1",y:"The 2 numbers make 1 pair like (−1 + 2), and each pair adds 1: 1.",yv:"2 số tạo thành 1 cặp như (−1 + 2), và mỗi cặp cộng thêm 1: 1.",nv:"một cặp"},{i:`1000000000
`,n:"a billion",o:"500000000",y:"The 1000000000 numbers make 500000000 pairs like (−1 + 2), and each pair adds 1: 500000000.",yv:"1000000000 số tạo thành 500000000 cặp như (−1 + 2), và mỗi cặp cộng thêm 1: 500000000.",nv:"một tỉ"},{i:`999999999
`,n:"an odd billion",o:"-500000000",y:"The first 999999998 numbers make 499999999 pairs worth 1 each, and −999999999 is left alone: 499999999 − 999999999 = -500000000.",yv:"999999998 số đầu tiên tạo thành 499999999 cặp, mỗi cặp bằng 1, và −999999999 còn lại một mình: 499999999 − 999999999 = -500000000.",nv:"gần một tỉ, số lẻ"},{i:`10
`,n:"ten",o:"5",y:"The 10 numbers make 5 pairs like (−1 + 2), and each pair adds 1: 5.",yv:"10 số tạo thành 5 cặp như (−1 + 2), và mỗi cặp cộng thêm 1: 5.",nv:"mười"},{i:`7
`,n:"seven",o:"-4",y:"The first 6 numbers make 3 pairs worth 1 each, and −7 is left alone: 3 − 7 = -4.",yv:"6 số đầu tiên tạo thành 3 cặp, mỗi cặp bằng 1, và −7 còn lại một mình: 3 − 7 = -4.",nv:"bảy"},{i:`0
`,n:"nobody sings",o:"0",y:"There is no number to add or subtract, so the total is 0.",yv:"Không có số nào để cộng hay trừ, nên tổng là 0.",nv:"không ai hát"},{i:` +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2",y:"The 4 numbers make 2 pairs like (−1 + 2), and each pair adds 1: 2.",yv:"4 số tạo thành 2 cặp như (−1 + 2), và mỗi cặp cộng thêm 1: 2."},{i:`abc
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"500000000000000000000000000000",y:"The 1000000000000000000000000000000 numbers make 500000000000000000000000000000 pairs like (−1 + 2), and each pair adds 1: 500000000000000000000000000000.",yv:"1000000000000000000000000000000 số tạo thành 500000000000000000000000000000 cặp như (−1 + 2), và mỗi cặp cộng thêm 1: 500000000000000000000000000000."},{i:`1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"-500000000000000000000000000001",y:"The first 1000000000000000000000000000000 numbers make 500000000000000000000000000000 pairs worth 1 each, and −1000000000000000000000000000001 is left alone: 500000000000000000000000000000 − 1000000000000000000000000000001 = -500000000000000000000000000001.",yv:"1000000000000000000000000000000 số đầu tiên tạo thành 500000000000000000000000000000 cặp, mỗi cặp bằng 1, và −1000000000000000000000000000001 còn lại một mình: 500000000000000000000000000000 − 1000000000000000000000000000001 = -500000000000000000000000000001."}],b19:[{i:`10
7
2
`,s:1,o:"16",y:"10 % 7 = 3, but we need 2. Counting up from 10, the remainder reaches 2 after 6 steps: 16 % 7 = 2.",yv:"10 % 7 = 3, nhưng ta cần 2. Đếm tăng dần từ 10, số dư đạt 2 sau 6 bước: 16 % 7 = 2."},{i:`9
7
2
`,s:1,o:"9",y:"9 % 7 = 2 already, so 9 itself is the answer.",yv:"9 % 7 = 2 rồi, nên chính 9 là đáp án."},{i:`0
5
0
`,n:"zero works",o:"0",y:"0 % 5 = 0 already, so 0 itself is the answer.",yv:"0 % 5 = 0 rồi, nên chính 0 là đáp án.",nv:"số 0 thỏa mãn luôn"},{i:`0
5
4
`,n:"starting from zero",o:"4",y:"0 % 5 = 0, but we need 4. Counting up from 0, the remainder reaches 4 after 4 steps: 4 % 5 = 4.",yv:"0 % 5 = 0, nhưng ta cần 4. Đếm tăng dần từ 0, số dư đạt 4 sau 4 bước: 4 % 5 = 4.",nv:"bắt đầu từ số 0"},{i:`100
10
9
`,n:"nearly a full lap",o:"109",y:"100 % 10 = 0, but we need 9. Counting up from 100, the remainder reaches 9 after 9 steps: 109 % 10 = 9.",yv:"100 % 10 = 0, nhưng ta cần 9. Đếm tăng dần từ 100, số dư đạt 9 sau 9 bước: 109 % 10 = 9.",nv:"gần trọn một vòng"},{i:`1000000000
1000
999
`,n:"a big number",o:"1000000999",y:"1000000000 % 1000 = 0, but we need 999. Counting up from 1000000000, the remainder reaches 999 after 999 steps: 1000000999 % 1000 = 999.",yv:"1000000000 % 1000 = 0, nhưng ta cần 999. Đếm tăng dần từ 1000000000, số dư đạt 999 sau 999 bước: 1000000999 % 1000 = 999.",nv:"một số lớn"},{i:`6
3
1
`,n:"the next one up",o:"7",y:"6 % 3 = 0, but we need 1. Counting up from 6, the remainder reaches 1 after 1 step: 7 % 3 = 1.",yv:"6 % 3 = 0, nhưng ta cần 1. Đếm tăng dần từ 6, số dư đạt 1 sau 1 bước: 7 % 3 = 1.",nv:"ngay số kế tiếp"},{i:`5
1
0
`,n:"k is one",o:"5",y:"5 % 1 = 0 already, so 5 itself is the answer.",yv:"5 % 1 = 0 rồi, nên chính 5 là đáp án.",nv:"k bằng 1"},{i:`-10
7
2
`,n:"a negative start",o:"-5",y:"-10 % 7 = 4, but we need 2. Counting up from -10, the remainder reaches 2 after 5 steps: -5 % 7 = 2.",yv:"-10 % 7 = 4, nhưng ta cần 2. Đếm tăng dần từ -10, số dư đạt 2 sau 5 bước: -5 % 7 = 2.",nv:"bắt đầu từ số âm"},{i:`-5
7
2
`,n:"negative, fits right away",o:"-5",y:"-5 % 7 = 2 already, so -5 itself is the answer.",yv:"-5 % 7 = 2 rồi, nên chính -5 là đáp án.",nv:"số âm thỏa mãn ngay"},{i:`-1
4
0
`,n:"up to zero",o:"0",y:"-1 % 4 = 3, but we need 0. Counting up from -1, the remainder reaches 0 after 1 step: 0 % 4 = 0.",yv:"-1 % 4 = 3, nhưng ta cần 0. Đếm tăng dần từ -1, số dư đạt 0 sau 1 bước: 0 % 4 = 0.",nv:"tăng đến số 0"},{i:`-1000000000
1000
999
`,n:"a big negative number",o:"-999999001",y:"-1000000000 % 1000 = 0, but we need 999. Counting up from -1000000000, the remainder reaches 999 after 999 steps: -999999001 % 1000 = 999.",yv:"-1000000000 % 1000 = 0, nhưng ta cần 999. Đếm tăng dần từ -1000000000, số dư đạt 999 sau 999 bước: -999999001 % 1000 = 999.",nv:"một số âm lớn"},{i:` +010
007 
 +02
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"16",y:"10 % 7 = 3, but we need 2. Counting up from 10, the remainder reaches 2 after 6 steps: 16 % 7 = 2.",yv:"10 % 7 = 3, nhưng ta cần 2. Đếm tăng dần từ 10, số dư đạt 2 sau 6 bước: 16 % 7 = 2."},{i:`ten
7
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
7
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
7
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`10
0
2
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`1000000000000000000000000000000
1000
7
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000007",y:"1000000000000000000000000000000 % 1000 = 0, but we need 7. Counting up from 1000000000000000000000000000000, the remainder reaches 7 after 7 steps: 1000000000000000000000000000007 % 1000 = 7.",yv:"1000000000000000000000000000000 % 1000 = 0, nhưng ta cần 7. Đếm tăng dần từ 1000000000000000000000000000000, số dư đạt 7 sau 7 bước: 1000000000000000000000000000007 % 1000 = 7."}],b20:[{i:`100
30
`,s:1,o:"4 4",y:"100 ÷ 30 rounded up is 4 days. Day 4 is a Thursday: (4 − 1) % 7 + 1 = 4.",yv:"100 ÷ 30 làm tròn lên là 4 ngày. Ngày 4 là Thứ Năm: (4 − 1) % 7 + 1 = 4."},{i:`70
10
`,s:1,o:"7 7",y:"70 ÷ 10 = 7 days exactly. Day 7 is a Sunday: (7 − 1) % 7 + 1 = 7.",yv:"70 ÷ 10 = 7 ngày, vừa tròn. Ngày 7 là Chủ Nhật: (7 − 1) % 7 + 1 = 7."},{i:`5
10
`,n:"a very short book",o:"1 1",y:"5 ÷ 10 rounded up is 1 day. Day 1 is a Monday: (1 − 1) % 7 + 1 = 1.",yv:"5 ÷ 10 làm tròn lên là 1 ngày. Ngày 1 là Thứ Hai: (1 − 1) % 7 + 1 = 1.",nv:"một cuốn sách rất ngắn"},{i:`80
10
`,n:"eight days",o:"8 1",y:"80 ÷ 10 = 8 days exactly. Day 8 is a Monday: (8 − 1) % 7 + 1 = 1.",yv:"80 ÷ 10 = 8 ngày, vừa tròn. Ngày 8 là Thứ Hai: (8 − 1) % 7 + 1 = 1.",nv:"tám ngày"},{i:`1
1
`,n:"one page",o:"1 1",y:"1 ÷ 1 = 1 day exactly. Day 1 is a Monday: (1 − 1) % 7 + 1 = 1.",yv:"1 ÷ 1 = 1 ngày, vừa tròn. Ngày 1 là Thứ Hai: (1 − 1) % 7 + 1 = 1.",nv:"một trang"},{i:`1000000
1
`,n:"a page a day",o:"1000000 1",y:"1000000 ÷ 1 = 1000000 days exactly. Day 1000000 is a Monday: (1000000 − 1) % 7 + 1 = 1.",yv:"1000000 ÷ 1 = 1000000 ngày, vừa tròn. Ngày 1000000 là Thứ Hai: (1000000 − 1) % 7 + 1 = 1.",nv:"mỗi ngày một trang"},{i:`140
10
`,n:"exactly two weeks",o:"14 7",y:"140 ÷ 10 = 14 days exactly. Day 14 is a Sunday: (14 − 1) % 7 + 1 = 7.",yv:"140 ÷ 10 = 14 ngày, vừa tròn. Ngày 14 là Chủ Nhật: (14 − 1) % 7 + 1 = 7.",nv:"đúng hai tuần"},{i:`141
10
`,n:"just over two weeks",o:"15 1",y:"141 ÷ 10 rounded up is 15 days. Day 15 is a Monday: (15 − 1) % 7 + 1 = 1.",yv:"141 ÷ 10 làm tròn lên là 15 ngày. Ngày 15 là Thứ Hai: (15 − 1) % 7 + 1 = 1.",nv:"hơn hai tuần một chút"},{i:` +0100
0030 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4 4",y:"100 ÷ 30 rounded up is 4 days. Day 4 is a Thursday: (4 − 1) % 7 + 1 = 4.",yv:"100 ÷ 30 làm tròn lên là 4 ngày. Ngày 4 là Thứ Năm: (4 − 1) % 7 + 1 = 4."},{i:`12a
30
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`100
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`100
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"p"},{i:`1000000000000000000000000000000
1000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000 6",y:"1000000000000000000000000000000 ÷ 1000 = 1000000000000000000000000000 days exactly. Day 1000000000000000000000000000 is a Saturday: (1000000000000000000000000000 − 1) % 7 + 1 = 6.",yv:"1000000000000000000000000000000 ÷ 1000 = 1000000000000000000000000000 ngày, vừa tròn. Ngày 1000000000000000000000000000 là Thứ Bảy: (1000000000000000000000000000 − 1) % 7 + 1 = 6."}],c1:[{i:`3
7
`,s:1,o:"11 15",y:"The jump is 7 − 3 = 4. Next: 7 + 4 = 11, then 11 + 4 = 15.",yv:"Bước nhảy là 7 − 3 = 4. Tiếp theo: 7 + 4 = 11, rồi 11 + 4 = 15."},{i:`10
8
`,s:1,o:"6 4",y:"The jump is 8 − 10 = -2. Next: 8 + (-2) = 6, then 6 + (-2) = 4.",yv:"Bước nhảy là 8 − 10 = -2. Tiếp theo: 8 + (-2) = 6, rồi 6 + (-2) = 4."},{i:`5
5
`,n:"no jump at all",o:"5 5",y:"The jump is 5 − 5 = 0. Next: 5 + 0 = 5, then 5 + 0 = 5.",yv:"Bước nhảy là 5 − 5 = 0. Tiếp theo: 5 + 0 = 5, rồi 5 + 0 = 5.",nv:"không nhảy chút nào"},{i:`0
1
`,n:"counting",o:"2 3",y:"The jump is 1 − 0 = 1. Next: 1 + 1 = 2, then 2 + 1 = 3.",yv:"Bước nhảy là 1 − 0 = 1. Tiếp theo: 1 + 1 = 2, rồi 2 + 1 = 3.",nv:"đếm số"},{i:`-4
-1
`,n:"a negative start",o:"2 5",y:"The jump is -1 − (-4) = 3. Next: -1 + 3 = 2, then 2 + 3 = 5.",yv:"Bước nhảy là -1 − (-4) = 3. Tiếp theo: -1 + 3 = 2, rồi 2 + 3 = 5.",nv:"bắt đầu từ số âm"},{i:`2
-3
`,n:"going down past zero",o:"-8 -13",y:"The jump is -3 − 2 = -5. Next: -3 + (-5) = -8, then -8 + (-5) = -13.",yv:"Bước nhảy là -3 − 2 = -5. Tiếp theo: -3 + (-5) = -8, rồi -8 + (-5) = -13.",nv:"đi xuống qua số 0"},{i:`1000
-1000
`,n:"a giant jump down",o:"-3000 -5000",y:"The jump is -1000 − 1000 = -2000. Next: -1000 + (-2000) = -3000, then -3000 + (-2000) = -5000.",yv:"Bước nhảy là -1000 − 1000 = -2000. Tiếp theo: -1000 + (-2000) = -3000, rồi -3000 + (-2000) = -5000.",nv:"một cú nhảy xuống khổng lồ"},{i:`-7
0
`,n:"up to zero",o:"7 14",y:"The jump is 0 − (-7) = 7. Next: 0 + 7 = 7, then 7 + 7 = 14.",yv:"Bước nhảy là 0 − (-7) = 7. Tiếp theo: 0 + 7 = 7, rồi 7 + 7 = 14.",nv:"đi lên đến số 0"},{i:` +03
007 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"11 15",y:"The jump is 7 − 3 = 4. Next: 7 + 4 = 11, then 11 + 4 = 15.",yv:"Bước nhảy là 7 − 3 = 4. Tiếp theo: 7 + 4 = 11, rồi 11 + 4 = 15."},{i:`1,000
7
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
-1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"-3000000000000000000000000000000 -5000000000000000000000000000000",y:"The jump is -1000000000000000000000000000000 − 1000000000000000000000000000000 = -2000000000000000000000000000000. Next: -1000000000000000000000000000000 + (-2000000000000000000000000000000) = -3000000000000000000000000000000, then -3000000000000000000000000000000 + (-2000000000000000000000000000000) = -5000000000000000000000000000000.",yv:"Bước nhảy là -1000000000000000000000000000000 − 1000000000000000000000000000000 = -2000000000000000000000000000000. Tiếp theo: -1000000000000000000000000000000 + (-2000000000000000000000000000000) = -3000000000000000000000000000000, rồi -3000000000000000000000000000000 + (-2000000000000000000000000000000) = -5000000000000000000000000000000."}],c2:[{i:`10
2
`,s:1,o:"6",y:"Posts at 0, 2, … , 10 make 5 + 1 = 6. The last of them is right at the end, 10: 6 posts.",yv:"Các cột ở 0, 2, … , 10 là 5 + 1 = 6 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 10: 6 cột."},{i:`10
3
`,s:1,o:"5",y:"Posts at 0, 3, … , 9 make 3 + 1 = 4. 10 is not a multiple of 3, so the end post at 10 is one more: 5.",yv:"Các cột ở 0, 3, … , 9 là 3 + 1 = 4 cột. 10 không phải bội số của 3, nên cột cuối ở 10 là thêm một cột nữa: 5."},{i:`5
5
`,n:"just two posts",o:"2",y:"Posts at 0 and 5 make 2. The last of them is right at the end, 5: 2 posts.",yv:"Các cột ở 0 và 5 là 2 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 5: 2 cột.",nv:"chỉ hai cột"},{i:`3
5
`,n:"a beach shorter than one step",o:"2",y:"Only the post at 0 fits before 3 m. 3 is not a multiple of 5, so the end post at 3 is one more: 2.",yv:"Trước mốc 3 m chỉ có cột ở 0. 3 không phải bội số của 5, nên cột cuối ở 3 là thêm một cột nữa: 2.",nv:"bãi biển ngắn hơn một bước"},{i:`1
1
`,n:"a tiny beach",o:"2",y:"Posts at 0 and 1 make 2. The last of them is right at the end, 1: 2 posts.",yv:"Các cột ở 0 và 1 là 2 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 1: 2 cột.",nv:"một bãi biển tí hon"},{i:`1000000000
1
`,n:"a post every metre",o:"1000000001",y:"Posts at 0, 1, … , 1000000000 make 1000000000 + 1 = 1000000001. The last of them is right at the end, 1000000000: 1000000001 posts.",yv:"Các cột ở 0, 1, … , 1000000000 là 1000000000 + 1 = 1000000001 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 1000000000: 1000000001 cột.",nv:"mỗi mét một cột"},{i:`1000000000
7
`,n:"a long beach",o:"142857144",y:"Posts at 0, 7, … , 999999994 make 142857142 + 1 = 142857143. 1000000000 is not a multiple of 7, so the end post at 1000000000 is one more: 142857144.",yv:"Các cột ở 0, 7, … , 999999994 là 142857142 + 1 = 142857143 cột. 1000000000 không phải bội số của 7, nên cột cuối ở 1000000000 là thêm một cột nữa: 142857144.",nv:"một bãi biển dài"},{i:`12
4
`,n:"it fits exactly",o:"4",y:"Posts at 0, 4, … , 12 make 3 + 1 = 4. The last of them is right at the end, 12: 4 posts.",yv:"Các cột ở 0, 4, … , 12 là 3 + 1 = 4 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 12: 4 cột.",nv:"vừa khít"},{i:`0
5
`,n:"the sea has covered the beach",o:"1",y:"The beach is 0 metres long, so the post at 0 is also the one at the end: just 1 post.",yv:"Bãi biển dài 0 mét, nên cột ở 0 cũng chính là cột ở điểm cuối: chỉ cần 1 cột.",nv:"biển đã che mất cả bãi"},{i:` +010
002 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"6",y:"Posts at 0, 2, … , 10 make 5 + 1 = 6. The last of them is right at the end, 10: 6 posts.",yv:"Các cột ở 0, 2, … , 10 là 5 + 1 = 6 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 10: 6 cột."},{i:`one
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`10
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"d"},{i:`1000000000000000000000000000000
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"11",y:"Posts at 0, 100000000000000000000000000000, … , 1000000000000000000000000000000 make 10 + 1 = 11. The last of them is right at the end, 1000000000000000000000000000000: 11 posts.",yv:"Các cột ở 0, 100000000000000000000000000000, … , 1000000000000000000000000000000 là 10 + 1 = 11 cột. Cột cuối cùng trong số đó nằm ngay điểm cuối, 1000000000000000000000000000000: 11 cột."}],c3:[{i:`1
2
5
`,s:1,o:"5",y:"With 5 turtles, the middle one is turtle 3. It wears 1 + 2 × 2 = 5.",yv:"Với 5 chú rùa, chú ở giữa là chú rùa thứ 3. Chú ấy mang số 1 + 2 × 2 = 5."},{i:`10
-3
3
`,s:1,o:"7",y:"With 3 turtles, the middle one is turtle 2. It wears 10 + 1 × (-3) = 7.",yv:"Với 3 chú rùa, chú ở giữa là chú rùa thứ 2. Chú ấy mang số 10 + 1 × (-3) = 7."},{i:`7
0
9
`,n:"everyone wears 7",o:"7",y:"With 9 turtles, the middle one is turtle 5. It wears 7 + 4 × 0 = 7.",yv:"Với 9 chú rùa, chú ở giữa là chú rùa thứ 5. Chú ấy mang số 7 + 4 × 0 = 7.",nv:"ai cũng mang số 7"},{i:`4
5
1
`,n:"a parade of one",o:"4",y:"A parade of one: that turtle is the middle, wearing 4.",yv:"Đoàn diễu hành chỉ có một chú rùa: chú ấy ở giữa, mang số 4.",nv:"đoàn diễu hành chỉ có một chú"},{i:`-10
1
21
`,n:"from −10 upwards",o:"0",y:"With 21 turtles, the middle one is turtle 11. It wears -10 + 10 × 1 = 0.",yv:"Với 21 chú rùa, chú ở giữa là chú rùa thứ 11. Chú ấy mang số -10 + 10 × 1 = 0.",nv:"từ −10 đi lên"},{i:`0
1000
999
`,n:"big jumps",o:"499000",y:"With 999 turtles, the middle one is turtle 500. It wears 0 + 499 × 1000 = 499000.",yv:"Với 999 chú rùa, chú ở giữa là chú rùa thứ 500. Chú ấy mang số 0 + 499 × 1000 = 499000.",nv:"những bước nhảy lớn"},{i:`100
-1
7
`,n:"counting down",o:"97",y:"With 7 turtles, the middle one is turtle 4. It wears 100 + 3 × (-1) = 97.",yv:"Với 7 chú rùa, chú ở giữa là chú rùa thứ 4. Chú ấy mang số 100 + 3 × (-1) = 97.",nv:"đếm ngược"},{i:`-1
-1
3
`,n:"negative everything",o:"-2",y:"With 3 turtles, the middle one is turtle 2. It wears -1 + 1 × (-1) = -2.",yv:"Với 3 chú rùa, chú ở giữa là chú rùa thứ 2. Chú ấy mang số -1 + 1 × (-1) = -2.",nv:"toàn số âm"},{i:` +01
002 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"5",y:"With 5 turtles, the middle one is turtle 3. It wears 1 + 2 × 2 = 5.",yv:"Với 5 chú rùa, chú ở giữa là chú rùa thứ 3. Chú ấy mang số 1 + 2 × 2 = 5."},{i:`abc
2
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
-100000000000000000000000000000
5
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"800000000000000000000000000000",y:"With 5 turtles, the middle one is turtle 3. It wears 1000000000000000000000000000000 + 2 × (-100000000000000000000000000000) = 800000000000000000000000000000.",yv:"Với 5 chú rùa, chú ở giữa là chú rùa thứ 3. Chú ấy mang số 1000000000000000000000000000000 + 2 × (-100000000000000000000000000000) = 800000000000000000000000000000."}],c4:[{i:`2
14
5
`,s:1,o:"3",y:"From stone 1 to stone 5 there are 4 jumps, climbing 14 − 2 = 12. Each jump: 12 ÷ 4 = 3.",yv:"Từ hòn đá 1 đến hòn đá 5 có 4 bước nhảy, leo được 14 − 2 = 12. Mỗi bước nhảy: 12 ÷ 4 = 3."},{i:`20
5
4
`,s:1,o:"-5",y:"From stone 1 to stone 4 there are 3 jumps, climbing 5 − 20 = -15. Each jump: -15 ÷ 3 = -5.",yv:"Từ hòn đá 1 đến hòn đá 4 có 3 bước nhảy, leo được 5 − 20 = -15. Mỗi bước nhảy: -15 ÷ 3 = -5."},{i:`7
7
10
`,n:"no climb",o:"0",y:"From stone 1 to stone 10 there are 9 jumps, climbing 7 − 7 = 0. Each jump: 0 ÷ 9 = 0.",yv:"Từ hòn đá 1 đến hòn đá 10 có 9 bước nhảy, leo được 7 − 7 = 0. Mỗi bước nhảy: 0 ÷ 9 = 0.",nv:"không leo chút nào"},{i:`0
999
1000
`,n:"one step at a time",o:"1",y:"From stone 1 to stone 1000 there are 999 jumps, climbing 999 − 0 = 999. Each jump: 999 ÷ 999 = 1.",yv:"Từ hòn đá 1 đến hòn đá 1000 có 999 bước nhảy, leo được 999 − 0 = 999. Mỗi bước nhảy: 999 ÷ 999 = 1.",nv:"mỗi lần một bước"},{i:`-5
5
3
`,n:"through zero",o:"5",y:"From stone 1 to stone 3 there are 2 jumps, climbing 5 − (-5) = 10. Each jump: 10 ÷ 2 = 5.",yv:"Từ hòn đá 1 đến hòn đá 3 có 2 bước nhảy, leo được 5 − (-5) = 10. Mỗi bước nhảy: 10 ÷ 2 = 5.",nv:"đi qua số 0"},{i:`1000000
-1000000
2
`,n:"one giant jump",o:"-2000000",y:"From stone 1 to stone 2 there are 1 jump, climbing -1000000 − 1000000 = -2000000. Each jump: -2000000 ÷ 1 = -2000000.",yv:"Từ hòn đá 1 đến hòn đá 2 có 1 bước nhảy, leo được -1000000 − 1000000 = -2000000. Mỗi bước nhảy: -2000000 ÷ 1 = -2000000.",nv:"một cú nhảy khổng lồ"},{i:`3
10
2
`,n:"just two stones",o:"7",y:"From stone 1 to stone 2 there are 1 jump, climbing 10 − 3 = 7. Each jump: 7 ÷ 1 = 7.",yv:"Từ hòn đá 1 đến hòn đá 2 có 1 bước nhảy, leo được 10 − 3 = 7. Mỗi bước nhảy: 7 ÷ 1 = 7.",nv:"chỉ hai hòn đá"},{i:`-100
-40
7
`,n:"negative numbers",o:"10",y:"From stone 1 to stone 7 there are 6 jumps, climbing -40 − (-100) = 60. Each jump: 60 ÷ 6 = 10.",yv:"Từ hòn đá 1 đến hòn đá 7 có 6 bước nhảy, leo được -40 − (-100) = 60. Mỗi bước nhảy: 60 ÷ 6 = 10.",nv:"số âm"},{i:`10
0
6
`,n:"down to 0",o:"-2",y:"From stone 1 to stone 6 there are 5 jumps, climbing 0 − 10 = -10. Each jump: -10 ÷ 5 = -2.",yv:"Từ hòn đá 1 đến hòn đá 6 có 5 bước nhảy, leo được 0 − 10 = -10. Mỗi bước nhảy: -10 ÷ 5 = -2.",nv:"đi xuống đến 0"},{i:`-12
0
4
`,n:"up to 0",o:"4",y:"From stone 1 to stone 4 there are 3 jumps, climbing 0 − (-12) = 12. Each jump: 12 ÷ 3 = 4.",yv:"Từ hòn đá 1 đến hòn đá 4 có 3 bước nhảy, leo được 0 − (-12) = 12. Mỗi bước nhảy: 12 ÷ 3 = 4.",nv:"đi lên đến 0"},{i:`0
-9
4
`,n:"from 0 down",o:"-3",y:"From stone 1 to stone 4 there are 3 jumps, climbing -9 − 0 = -9. Each jump: -9 ÷ 3 = -3.",yv:"Từ hòn đá 1 đến hòn đá 4 có 3 bước nhảy, leo được -9 − 0 = -9. Mỗi bước nhảy: -9 ÷ 3 = -3.",nv:"từ 0 đi xuống"},{i:` +02
0014 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"From stone 1 to stone 5 there are 4 jumps, climbing 14 − 2 = 12. Each jump: 12 ÷ 4 = 3.",yv:"Từ hòn đá 1 đến hòn đá 5 có 4 bước nhảy, leo được 14 − 2 = 12. Mỗi bước nhảy: 12 ÷ 4 = 3."},{i:`ten
14
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
14
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
14
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
1267650600228229401496703205376
5
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"316912650057057350374175801344",y:"From stone 1 to stone 5 there are 4 jumps, climbing 1267650600228229401496703205376 − 0 = 1267650600228229401496703205376. Each jump: 1267650600228229401496703205376 ÷ 4 = 316912650057057350374175801344.",yv:"Từ hòn đá 1 đến hòn đá 5 có 4 bước nhảy, leo được 1267650600228229401496703205376 − 0 = 1267650600228229401496703205376. Mỗi bước nhảy: 1267650600228229401496703205376 ÷ 4 = 316912650057057350374175801344."}],c5:[{i:`10
3
`,s:1,o:"4 1",y:"The countdown says 10, 7, 4, 1. That is 4 numbers, and the last one is 1.",yv:"Lần đếm ngược đọc 10, 7, 4, 1. Đó là 4 số, và số cuối cùng là 1."},{i:`12
4
`,s:1,o:"3 4",y:"The countdown says 12, 8, 4. That is 3 numbers, and the last one is 4.",yv:"Lần đếm ngược đọc 12, 8, 4. Đó là 3 số, và số cuối cùng là 4."},{i:`1
1
`,n:"just one number",o:"1 1",y:"The countdown says 1. That is 1 number, and the last one is 1.",yv:"Lần đếm ngược đọc 1. Đó là 1 số, và số cuối cùng là 1.",nv:"chỉ một số"},{i:`5
10
`,n:"a big step",o:"1 5",y:"The countdown says 5. That is 1 number, and the last one is 5.",yv:"Lần đếm ngược đọc 5. Đó là 1 số, và số cuối cùng là 5.",nv:"một bước lớn"},{i:`100
1
`,n:"a long countdown",o:"100 1",y:"The countdown says 100, 99, 98, 97, …, 1. That is 100 numbers, and the last one is 1.",yv:"Lần đếm ngược đọc 100, 99, 98, 97, …, 1. Đó là 100 số, và số cuối cùng là 1.",nv:"một lần đếm ngược dài"},{i:`1000000000
1
`,n:"a billion numbers",o:"1000000000 1",y:"The countdown says 1000000000, 999999999, 999999998, 999999997, …, 1. That is 1000000000 numbers, and the last one is 1.",yv:"Lần đếm ngược đọc 1000000000, 999999999, 999999998, 999999997, …, 1. Đó là 1000000000 số, và số cuối cùng là 1.",nv:"một tỉ số"},{i:`1000000000
999999999
`,n:"two numbers",o:"2 1",y:"The countdown says 1000000000, 1. That is 2 numbers, and the last one is 1.",yv:"Lần đếm ngược đọc 1000000000, 1. Đó là 2 số, và số cuối cùng là 1.",nv:"hai số"},{i:`9
3
`,n:"ends exactly at 3",o:"3 3",y:"The countdown says 9, 6, 3. That is 3 numbers, and the last one is 3.",yv:"Lần đếm ngược đọc 9, 6, 3. Đó là 3 số, và số cuối cùng là 3.",nv:"kết thúc đúng ở 3"},{i:` +010
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4 1",y:"The countdown says 10, 7, 4, 1. That is 4 numbers, and the last one is 1.",yv:"Lần đếm ngược đọc 10, 7, 4, 1. Đó là 4 số, và số cuối cùng là 1."},{i:`3+4
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`10
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"d"},{i:`1000000000000000000000000000001
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"11 1",y:"The countdown says 1000000000000000000000000000001, 900000000000000000000000000001, 800000000000000000000000000001, 700000000000000000000000000001, …, 1. That is 11 numbers, and the last one is 1.",yv:"Lần đếm ngược đọc 1000000000000000000000000000001, 900000000000000000000000000001, 800000000000000000000000000001, 700000000000000000000000000001, …, 1. Đó là 11 số, và số cuối cùng là 1."}],c6:[{i:`10
2
3
`,s:1,o:"14 36",y:"Row 3 has 10 + 2 × 2 = 14 seats. Total: (10 + 14) × 3 ÷ 2 = 36.",yv:"Hàng 3 có 10 + 2 × 2 = 14 ghế. Tổng: (10 + 14) × 3 ÷ 2 = 36."},{i:`5
0
4
`,s:1,o:"5 20",y:"Row 4 has 5 + 3 × 0 = 5 seats. Total: (5 + 5) × 4 ÷ 2 = 20.",yv:"Hàng 4 có 5 + 3 × 0 = 5 ghế. Tổng: (5 + 5) × 4 ÷ 2 = 20."},{i:`7
3
1
`,n:"only one row",o:"7 7",y:"There is only row 1, with 7 seats, so the total is 7 too.",yv:"Chỉ có hàng 1, với 7 ghế, nên tổng cũng là 7.",nv:"chỉ một hàng"},{i:`1
1
1000
`,n:"one more seat every row",o:"1000 500500",y:"Row 1000 has 1 + 999 × 1 = 1000 seats. Total: (1 + 1000) × 1000 ÷ 2 = 500500.",yv:"Hàng 1000 có 1 + 999 × 1 = 1000 ghế. Tổng: (1 + 1000) × 1000 ÷ 2 = 500500.",nv:"mỗi hàng thêm một ghế"},{i:`1000
1000
1000
`,n:"a giant theater",o:"1000000 500500000",y:"Row 1000 has 1000 + 999 × 1000 = 1000000 seats. Total: (1000 + 1000000) × 1000 ÷ 2 = 500500000.",yv:"Hàng 1000 có 1000 + 999 × 1000 = 1000000 ghế. Tổng: (1000 + 1000000) × 1000 ÷ 2 = 500500000.",nv:"một nhà hát khổng lồ"},{i:`3
5
2
`,n:"two rows",o:"8 11",y:"Row 2 has 3 + 1 × 5 = 8 seats. Total: (3 + 8) × 2 ÷ 2 = 11.",yv:"Hàng 2 có 3 + 1 × 5 = 8 ghế. Tổng: (3 + 8) × 2 ÷ 2 = 11.",nv:"hai hàng"},{i:`20
1
10
`,n:"ten rows",o:"29 245",y:"Row 10 has 20 + 9 × 1 = 29 seats. Total: (20 + 29) × 10 ÷ 2 = 245.",yv:"Hàng 10 có 20 + 9 × 1 = 29 ghế. Tổng: (20 + 29) × 10 ÷ 2 = 245.",nv:"mười hàng"},{i:`20
-3
5
`,n:"fewer seats in every row",o:"8 70",y:"Row 5 has 20 + 4 × (-3) = 8 seats. Total: (20 + 8) × 5 ÷ 2 = 70.",yv:"Hàng 5 có 20 + 4 × (-3) = 8 ghế. Tổng: (20 + 8) × 5 ÷ 2 = 70.",nv:"mỗi hàng ít ghế hơn"},{i:`1000
-1
1000
`,n:"down to a single seat",o:"1 500500",y:"Row 1000 has 1000 + 999 × (-1) = 1 seats. Total: (1000 + 1) × 1000 ÷ 2 = 500500.",yv:"Hàng 1000 có 1000 + 999 × (-1) = 1 ghế. Tổng: (1000 + 1) × 1000 ÷ 2 = 500500.",nv:"giảm dần đến một ghế"},{i:` +010
002 
 +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"14 36",y:"Row 3 has 10 + 2 × 2 = 14 seats. Total: (10 + 14) × 3 ÷ 2 = 36.",yv:"Hàng 3 có 10 + 2 × 2 = 14 ghế. Tổng: (10 + 14) × 3 ÷ 2 = 36."},{i:`-
2
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
100000000000000000000000000000
10
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1900000000000000000000000000000 14500000000000000000000000000000",y:"Row 10 has 1000000000000000000000000000000 + 9 × 100000000000000000000000000000 = 1900000000000000000000000000000 seats. Total: (1000000000000000000000000000000 + 1900000000000000000000000000000) × 10 ÷ 2 = 14500000000000000000000000000000.",yv:"Hàng 10 có 1000000000000000000000000000000 + 9 × 100000000000000000000000000000 = 1900000000000000000000000000000 ghế. Tổng: (1000000000000000000000000000000 + 1900000000000000000000000000000) × 10 ÷ 2 = 14500000000000000000000000000000."}],c7:[{i:`3
`,s:1,o:"9",y:"1 + 3 + 5 = 3 × 3 = 9. The first 3 odd numbers always add up to 3 squared.",yv:"1 + 3 + 5 = 3 × 3 = 9. 3 số lẻ đầu tiên luôn có tổng bằng 3 bình phương."},{i:`1
`,s:1,o:"1",y:"Just one row with 1 block: 1 = 1 × 1.",yv:"Chỉ có một hàng với 1 khối: 1 = 1 × 1."},{i:`2
`,n:"two rows",o:"4",y:"1 + 3 = 2 × 2 = 4. The first 2 odd numbers always add up to 2 squared.",yv:"1 + 3 = 2 × 2 = 4. 2 số lẻ đầu tiên luôn có tổng bằng 2 bình phương.",nv:"hai hàng"},{i:`4
`,n:"four rows",o:"16",y:"1 + 3 + 5 + 7 = 4 × 4 = 16. The first 4 odd numbers always add up to 4 squared.",yv:"1 + 3 + 5 + 7 = 4 × 4 = 16. 4 số lẻ đầu tiên luôn có tổng bằng 4 bình phương.",nv:"bốn hàng"},{i:`10
`,n:"ten rows",o:"100",y:"1 + 3 + 5 + … + 19 = 10 × 10 = 100. The first 10 odd numbers always add up to 10 squared.",yv:"1 + 3 + 5 + … + 19 = 10 × 10 = 100. 10 số lẻ đầu tiên luôn có tổng bằng 10 bình phương.",nv:"mười hàng"},{i:`1000
`,n:"a thousand rows",o:"1000000",y:"1 + 3 + 5 + … + 1999 = 1000 × 1000 = 1000000. The first 1000 odd numbers always add up to 1000 squared.",yv:"1 + 3 + 5 + … + 1999 = 1000 × 1000 = 1000000. 1000 số lẻ đầu tiên luôn có tổng bằng 1000 bình phương.",nv:"một nghìn hàng"},{i:`1000000000
`,n:"a billion rows",o:"1000000000000000000",y:"1 + 3 + 5 + … + 1999999999 = 1000000000 × 1000000000 = 1000000000000000000. The first 1000000000 odd numbers always add up to 1000000000 squared.",yv:"1 + 3 + 5 + … + 1999999999 = 1000000000 × 1000000000 = 1000000000000000000. 1000000000 số lẻ đầu tiên luôn có tổng bằng 1000000000 bình phương.",nv:"một tỉ hàng"},{i:`0
`,n:"no tower at all",o:"0",y:"No rows, so there are no blocks: 0.",yv:"Không có hàng nào, nên không có khối gỗ nào: 0.",nv:"chưa có tháp nào"},{i:` +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"9",y:"1 + 3 + 5 = 3 × 3 = 9. The first 3 odd numbers always add up to 3 squared.",yv:"1 + 3 + 5 = 3 × 3 = 9. 3 số lẻ đầu tiên luôn có tổng bằng 3 bình phương."},{i:`1,000
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000000000000000000000000000000000000",y:"1 + 3 + 5 + … + 1999999999999999999999999999999 = 1000000000000000000000000000000 × 1000000000000000000000000000000 = 1000000000000000000000000000000000000000000000000000000000000. The first 1000000000000000000000000000000 odd numbers always add up to 1000000000000000000000000000000 squared.",yv:"1 + 3 + 5 + … + 1999999999999999999999999999999 = 1000000000000000000000000000000 × 1000000000000000000000000000000 = 1000000000000000000000000000000000000000000000000000000000000. 1000000000000000000000000000000 số lẻ đầu tiên luôn có tổng bằng 1000000000000000000000000000000 bình phương."}],c8:[{i:`1
100
`,s:1,o:"5050",y:"There are 100 − 1 + 1 = 100 numbers, and each pair adds up to 1 + 100 = 101. Sum: 101 × 100 ÷ 2 = 5050.",yv:"Có 100 − 1 + 1 = 100 số, và mỗi cặp có tổng 1 + 100 = 101. Tổng: 101 × 100 ÷ 2 = 5050."},{i:`3
6
`,s:1,o:"18",y:"There are 6 − 3 + 1 = 4 numbers, and each pair adds up to 3 + 6 = 9. Sum: 9 × 4 ÷ 2 = 18.",yv:"Có 6 − 3 + 1 = 4 số, và mỗi cặp có tổng 3 + 6 = 9. Tổng: 9 × 4 ÷ 2 = 18."},{i:`5
5
`,n:"a single number",o:"5",y:"From 5 to 5 there is just one number: 5.",yv:"Từ 5 đến 5 chỉ có một số: 5.",nv:"chỉ một số"},{i:`-3
3
`,n:"negatives cancel out",o:"0",y:"There are 3 − (-3) + 1 = 7 numbers, and each pair adds up to -3 + 3 = 0. Sum: 0 × 7 ÷ 2 = 0.",yv:"Có 3 − (-3) + 1 = 7 số, và mỗi cặp có tổng -3 + 3 = 0. Tổng: 0 × 7 ÷ 2 = 0.",nv:"các số âm triệt tiêu nhau"},{i:`-10
-1
`,n:"all negative",o:"-55",y:"There are -1 − (-10) + 1 = 10 numbers, and each pair adds up to -10 + (-1) = -11. Sum: -11 × 10 ÷ 2 = -55.",yv:"Có -1 − (-10) + 1 = 10 số, và mỗi cặp có tổng -10 + (-1) = -11. Tổng: -11 × 10 ÷ 2 = -55.",nv:"toàn số âm"},{i:`0
1000000000
`,n:"zero to a billion",o:"500000000500000000",y:"There are 1000000000 − 0 + 1 = 1000000001 numbers, and each pair adds up to 0 + 1000000000 = 1000000000. Sum: 1000000000 × 1000000001 ÷ 2 = 500000000500000000.",yv:"Có 1000000000 − 0 + 1 = 1000000001 số, và mỗi cặp có tổng 0 + 1000000000 = 1000000000. Tổng: 1000000000 × 1000000001 ÷ 2 = 500000000500000000.",nv:"từ 0 đến một tỉ"},{i:`-1000000000
1000000000
`,n:"a giant range",o:"0",y:"There are 1000000000 − (-1000000000) + 1 = 2000000001 numbers, and each pair adds up to -1000000000 + 1000000000 = 0. Sum: 0 × 2000000001 ÷ 2 = 0.",yv:"Có 1000000000 − (-1000000000) + 1 = 2000000001 số, và mỗi cặp có tổng -1000000000 + 1000000000 = 0. Tổng: 0 × 2000000001 ÷ 2 = 0.",nv:"một khoảng khổng lồ"},{i:`7
8
`,n:"two numbers",o:"15",y:"There are 8 − 7 + 1 = 2 numbers, and each pair adds up to 7 + 8 = 15. Sum: 15 × 2 ÷ 2 = 15.",yv:"Có 8 − 7 + 1 = 2 số, và mỗi cặp có tổng 7 + 8 = 15. Tổng: 15 × 2 ÷ 2 = 15.",nv:"hai số"},{i:`-100
0
`,n:"negative numbers up to 0",o:"-5050",y:"There are 0 − (-100) + 1 = 101 numbers, and each pair adds up to -100 + 0 = -100. Sum: -100 × 101 ÷ 2 = -5050.",yv:"Có 0 − (-100) + 1 = 101 số, và mỗi cặp có tổng -100 + 0 = -100. Tổng: -100 × 101 ÷ 2 = -5050.",nv:"các số âm cho đến 0"},{i:`-7
4
`,n:"more negative than positive",o:"-18",y:"There are 4 − (-7) + 1 = 12 numbers, and each pair adds up to -7 + 4 = -3. Sum: -3 × 12 ÷ 2 = -18.",yv:"Có 4 − (-7) + 1 = 12 số, và mỗi cặp có tổng -7 + 4 = -3. Tổng: -3 × 12 ÷ 2 = -18.",nv:"nhiều số âm hơn số dương"},{i:`0
0
`,n:"only the number 0",o:"0",y:"From 0 to 0 there is just one number: 0.",yv:"Từ 0 đến 0 chỉ có một số: 0.",nv:"chỉ có số 0"},{i:` +01
00100 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"5050",y:"There are 100 − 1 + 1 = 100 numbers, and each pair adds up to 1 + 100 = 101. Sum: 101 × 100 ÷ 2 = 5050.",yv:"Có 100 − 1 + 1 = 100 số, và mỗi cặp có tổng 1 + 100 = 101. Tổng: 101 × 100 ÷ 2 = 5050."},{i:`one
100
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"500000000000000000000000000000500000000000000000000000000000",y:"There are 1000000000000000000000000000000 − 1 + 1 = 1000000000000000000000000000000 numbers, and each pair adds up to 1 + 1000000000000000000000000000000 = 1000000000000000000000000000001. Sum: 1000000000000000000000000000001 × 1000000000000000000000000000000 ÷ 2 = 500000000000000000000000000000500000000000000000000000000000.",yv:"Có 1000000000000000000000000000000 − 1 + 1 = 1000000000000000000000000000000 số, và mỗi cặp có tổng 1 + 1000000000000000000000000000000 = 1000000000000000000000000000001. Tổng: 1000000000000000000000000000001 × 1000000000000000000000000000000 ÷ 2 = 500000000000000000000000000000500000000000000000000000000000."}],c9:[{i:`100
10
150
`,s:1,o:"6",y:"The first cup takes 100 mm, leaving 150 − 100 = 50 mm. That fits 50 // 10 = 5 more cups: 6 in total (150 mm tall).",yv:"Cốc đầu tiên chiếm 100 mm, còn lại 150 − 100 = 50 mm. Chỗ đó đủ cho thêm 50 // 10 = 5 cốc: tổng cộng 6 cốc (cao 150 mm)."},{i:`80
5
50
`,s:1,o:"0",y:"One cup is 80 mm tall, more than the 50 mm under the shelf: 0 cups.",yv:"Một cốc cao 80 mm, hơn 50 mm dưới kệ: 0 cốc."},{i:`100
10
100
`,n:"exactly one cup",o:"1",y:"The first cup takes 100 mm, leaving 100 − 100 = 0 mm. That fits 0 // 10 = 0 more cups: 1 in total (100 mm tall).",yv:"Cốc đầu tiên chiếm 100 mm, còn lại 100 − 100 = 0 mm. Chỗ đó đủ cho thêm 0 // 10 = 0 cốc: tổng cộng 1 cốc (cao 100 mm).",nv:"đúng một cốc"},{i:`100
10
109
`,n:"almost two cups",o:"1",y:"The first cup takes 100 mm, leaving 109 − 100 = 9 mm. That fits 9 // 10 = 0 more cups: 1 in total (100 mm tall).",yv:"Cốc đầu tiên chiếm 100 mm, còn lại 109 − 100 = 9 mm. Chỗ đó đủ cho thêm 9 // 10 = 0 cốc: tổng cộng 1 cốc (cao 100 mm).",nv:"gần được hai cốc"},{i:`100
10
110
`,n:"exactly two cups",o:"2",y:"The first cup takes 100 mm, leaving 110 − 100 = 10 mm. That fits 10 // 10 = 1 more cup: 2 in total (110 mm tall).",yv:"Cốc đầu tiên chiếm 100 mm, còn lại 110 − 100 = 10 mm. Chỗ đó đủ cho thêm 10 // 10 = 1 cốc: tổng cộng 2 cốc (cao 110 mm).",nv:"đúng hai cốc"},{i:`7
7
1000000
`,n:"a very tall shelf",o:"142857",y:"The first cup takes 7 mm, leaving 1000000 − 7 = 999993 mm. That fits 999993 // 7 = 142856 more cups: 142857 in total (999999 mm tall).",yv:"Cốc đầu tiên chiếm 7 mm, còn lại 1000000 − 7 = 999993 mm. Chỗ đó đủ cho thêm 999993 // 7 = 142856 cốc: tổng cộng 142857 cốc (cao 999999 mm).",nv:"một cái kệ rất cao"},{i:`1000
1
1000000
`,n:"tall cups, thin rims",o:"999001",y:"The first cup takes 1000 mm, leaving 1000000 − 1000 = 999000 mm. That fits 999000 // 1 = 999000 more cups: 999001 in total (1000000 mm tall).",yv:"Cốc đầu tiên chiếm 1000 mm, còn lại 1000000 − 1000 = 999000 mm. Chỗ đó đủ cho thêm 999000 // 1 = 999000 cốc: tổng cộng 999001 cốc (cao 1000000 mm).",nv:"cốc cao, vành mỏng"},{i:`50
20
49
`,n:"one millimetre short",o:"0",y:"One cup is 50 mm tall, more than the 49 mm under the shelf: 0 cups.",yv:"Một cốc cao 50 mm, hơn 49 mm dưới kệ: 0 cốc.",nv:"thiếu một mi-li-mét"},{i:` +0100
0010 
 +0150
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"6",y:"The first cup takes 100 mm, leaving 150 − 100 = 50 mm. That fits 50 // 10 = 5 more cups: 6 in total (150 mm tall).",yv:"Cốc đầu tiên chiếm 100 mm, còn lại 150 − 100 = 50 mm. Chỗ đó đủ cho thêm 50 // 10 = 5 cốc: tổng cộng 6 cốc (cao 150 mm)."},{i:`abc
10
150
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`100
10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`100
10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
100000000000000000000000000000
2000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"11",y:"The first cup takes 1000000000000000000000000000000 mm, leaving 2000000000000000000000000000000 − 1000000000000000000000000000000 = 1000000000000000000000000000000 mm. That fits 1000000000000000000000000000000 // 100000000000000000000000000000 = 10 more cups: 11 in total (2000000000000000000000000000000 mm tall).",yv:"Cốc đầu tiên chiếm 1000000000000000000000000000000 mm, còn lại 2000000000000000000000000000000 − 1000000000000000000000000000000 = 1000000000000000000000000000000 mm. Chỗ đó đủ cho thêm 1000000000000000000000000000000 // 100000000000000000000000000000 = 10 cốc: tổng cộng 11 cốc (cao 2000000000000000000000000000000 mm)."}],c10:[{i:`10
3
`,s:1,o:"18",y:"There are 10 // 3 = 3 multiples: 3 + 6 + 9 = 3 × (1 + 2 + 3) = 3 × 6 = 18.",yv:"Có 10 // 3 = 3 bội số: 3 + 6 + 9 = 3 × (1 + 2 + 3) = 3 × 6 = 18."},{i:`20
5
`,s:1,o:"50",y:"There are 20 // 5 = 4 multiples: 5 + 10 + 15 + 20 = 5 × (1 + 2 + 3 + 4) = 5 × 10 = 50.",yv:"Có 20 // 5 = 4 bội số: 5 + 10 + 15 + 20 = 5 × (1 + 2 + 3 + 4) = 5 × 10 = 50."},{i:`2
5
`,n:"no multiples",o:"0",y:"5 is bigger than 2, so there are no multiples to add: 0.",yv:"5 lớn hơn 2, nên không có bội số nào để cộng: 0.",nv:"không có bội số nào"},{i:`5
5
`,n:"just one",o:"5",y:"Only 5 itself is a multiple of 5 up to 5: the sum is 5.",yv:"Từ 1 đến 5, chỉ có chính 5 là bội số của 5: tổng là 5.",nv:"chỉ một bội số"},{i:`100
1
`,n:"1 to 100",o:"5050",y:"There are 100 // 1 = 100 multiples: 1 + 2 + … + 100 = 1 × (1 + 2 + … + 100) = 1 × 5050 = 5050.",yv:"Có 100 // 1 = 100 bội số: 1 + 2 + … + 100 = 1 × (1 + 2 + … + 100) = 1 × 5050 = 5050.",nv:"từ 1 đến 100"},{i:`1000000000
1
`,n:"a billion numbers",o:"500000000500000000",y:"There are 1000000000 // 1 = 1000000000 multiples: 1 + 2 + … + 1000000000 = 1 × (1 + 2 + … + 1000000000) = 1 × 500000000500000000 = 500000000500000000.",yv:"Có 1000000000 // 1 = 1000000000 bội số: 1 + 2 + … + 1000000000 = 1 × (1 + 2 + … + 1000000000) = 1 × 500000000500000000 = 500000000500000000.",nv:"một tỉ số"},{i:`1000000000
7
`,n:"big sevens",o:"71428571071428571",y:"There are 1000000000 // 7 = 142857142 multiples: 7 + 14 + … + 999999994 = 7 × (1 + 2 + … + 142857142) = 7 × 10204081581632653 = 71428571071428571.",yv:"Có 1000000000 // 7 = 142857142 bội số: 7 + 14 + … + 999999994 = 7 × (1 + 2 + … + 142857142) = 7 × 10204081581632653 = 71428571071428571.",nv:"các bội số của 7, số lớn"},{i:`999999999
1000000000
`,n:"k bigger than n",o:"0",y:"1000000000 is bigger than 999999999, so there are no multiples to add: 0.",yv:"1000000000 lớn hơn 999999999, nên không có bội số nào để cộng: 0.",nv:"k lớn hơn n"},{i:`0
5
`,n:"n is zero",o:"0",y:"5 is bigger than 0, so there are no multiples to add: 0.",yv:"5 lớn hơn 0, nên không có bội số nào để cộng: 0.",nv:"n bằng 0"},{i:` +010
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"18",y:"There are 10 // 3 = 3 multiples: 3 + 6 + 9 = 3 × (1 + 2 + 3) = 3 × 6 = 18.",yv:"Có 10 // 3 = 3 bội số: 3 + 6 + 9 = 3 × (1 + 2 + 3) = 3 × 6 = 18."},{i:`ten
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`10
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"k"},{i:`1000000000000000000000000000000
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"5500000000000000000000000000000",y:"There are 1000000000000000000000000000000 // 100000000000000000000000000000 = 10 multiples: 100000000000000000000000000000 + 200000000000000000000000000000 + … + 1000000000000000000000000000000 = 100000000000000000000000000000 × (1 + 2 + … + 10) = 100000000000000000000000000000 × 55 = 5500000000000000000000000000000.",yv:"Có 1000000000000000000000000000000 // 100000000000000000000000000000 = 10 bội số: 100000000000000000000000000000 + 200000000000000000000000000000 + … + 1000000000000000000000000000000 = 100000000000000000000000000000 × (1 + 2 + … + 10) = 100000000000000000000000000000 × 55 = 5500000000000000000000000000000."}],c11:[{i:`10
`,s:1,o:"3 0",y:"3 squares use 3 × 3 + 1 = 10 sticks, and one more square would need 13. Left over: 10 − 10 = 0.",yv:"3 hình vuông dùng 3 × 3 + 1 = 10 que, và thêm một hình vuông nữa sẽ cần 13 que. Còn dư: 10 − 10 = 0."},{i:`12
`,s:1,o:"3 2",y:"3 squares use 3 × 3 + 1 = 10 sticks, and one more square would need 13. Left over: 12 − 10 = 2.",yv:"3 hình vuông dùng 3 × 3 + 1 = 10 que, và thêm một hình vuông nữa sẽ cần 13 que. Còn dư: 12 − 10 = 2."},{i:`3
`,n:"not enough sticks",o:"0 3",y:"One square needs 4 sticks, but there are only 3: 0 squares and 3 left over.",yv:"Một hình vuông cần 4 que, nhưng chỉ có 3 que: 0 hình vuông và dư 3 que.",nv:"không đủ que"},{i:`4
`,n:"exactly one square",o:"1 0",y:"1 square use 3 × 1 + 1 = 4 sticks, and one more square would need 7. Left over: 4 − 4 = 0.",yv:"1 hình vuông dùng 3 × 1 + 1 = 4 que, và thêm một hình vuông nữa sẽ cần 7 que. Còn dư: 4 − 4 = 0.",nv:"đúng một hình vuông"},{i:`0
`,n:"no sticks",o:"0 0",y:"One square needs 4 sticks, but there are only 0: 0 squares and 0 left over.",yv:"Một hình vuông cần 4 que, nhưng chỉ có 0 que: 0 hình vuông và dư 0 que.",nv:"không có que nào"},{i:`6
`,n:"one square, two spare",o:"1 2",y:"1 square use 3 × 1 + 1 = 4 sticks, and one more square would need 7. Left over: 6 − 4 = 2.",yv:"1 hình vuông dùng 3 × 1 + 1 = 4 que, và thêm một hình vuông nữa sẽ cần 7 que. Còn dư: 6 − 4 = 2.",nv:"một hình vuông, dư hai que"},{i:`1000000000
`,n:"a billion sticks",o:"333333333 0",y:"333333333 squares use 3 × 333333333 + 1 = 1000000000 sticks, and one more square would need 1000000003. Left over: 1000000000 − 1000000000 = 0.",yv:"333333333 hình vuông dùng 3 × 333333333 + 1 = 1000000000 que, và thêm một hình vuông nữa sẽ cần 1000000003 que. Còn dư: 1000000000 − 1000000000 = 0.",nv:"một tỉ que"},{i:`7
`,n:"two squares",o:"2 0",y:"2 squares use 3 × 2 + 1 = 7 sticks, and one more square would need 10. Left over: 7 − 7 = 0.",yv:"2 hình vuông dùng 3 × 2 + 1 = 7 que, và thêm một hình vuông nữa sẽ cần 10 que. Còn dư: 7 − 7 = 0.",nv:"hai hình vuông"},{i:` +010
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3 0",y:"3 squares use 3 × 3 + 1 = 10 sticks, and one more square would need 13. Left over: 10 − 10 = 0.",yv:"3 hình vuông dùng 3 × 3 + 1 = 10 que, và thêm một hình vuông nữa sẽ cần 13 que. Còn dư: 10 − 10 = 0."},{i:`12a
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"333333333333333333333333333333 0",y:"333333333333333333333333333333 squares use 3 × 333333333333333333333333333333 + 1 = 1000000000000000000000000000000 sticks, and one more square would need 1000000000000000000000000000003. Left over: 1000000000000000000000000000000 − 1000000000000000000000000000000 = 0.",yv:"333333333333333333333333333333 hình vuông dùng 3 × 333333333333333333333333333333 + 1 = 1000000000000000000000000000000 que, và thêm một hình vuông nữa sẽ cần 1000000000000000000000000000003 que. Còn dư: 1000000000000000000000000000000 − 1000000000000000000000000000000 = 0."}],c12:[{i:`3
11
7
23
`,s:1,o:"5 3",y:"4 jumps take stone 3 to stone 7, climbing 23 − 11 = 12, so d = 12 ÷ 4 = 3. Walking back 2 jumps: a1 = 11 − 2 × 3 = 5.",yv:"Đi từ hòn đá 3 đến hòn đá 7 mất 4 bước nhảy, leo được 23 − 11 = 12, nên d = 12 ÷ 4 = 3. Đi lùi 2 bước nhảy: a1 = 11 − 2 × 3 = 5."},{i:`2
10
4
4
`,s:1,o:"13 -3",y:"2 jumps take stone 2 to stone 4, climbing 4 − 10 = -6, so d = -6 ÷ 2 = -3. Walking back 1 jump: a1 = 10 − 1 × (-3) = 13.",yv:"Đi từ hòn đá 2 đến hòn đá 4 mất 2 bước nhảy, leo được 4 − 10 = -6, nên d = -6 ÷ 2 = -3. Đi lùi 1 bước nhảy: a1 = 10 − 1 × (-3) = 13."},{i:`1
5
2
9
`,n:"the first two stones",o:"5 4",y:"1 jump take stone 1 to stone 2, climbing 9 − 5 = 4, so d = 4 ÷ 1 = 4. Stone 1 is given: a1 = 5.",yv:"Đi từ hòn đá 1 đến hòn đá 2 mất 1 bước nhảy, leo được 9 − 5 = 4, nên d = 4 ÷ 1 = 4. Hòn đá 1 đã được cho sẵn: a1 = 5.",nv:"hai hòn đá đầu tiên"},{i:`5
7
9
7
`,n:"all the same",o:"7 0",y:"4 jumps take stone 5 to stone 9, climbing 7 − 7 = 0, so d = 0 ÷ 4 = 0. Walking back 4 jumps: a1 = 7 − 4 × 0 = 7.",yv:"Đi từ hòn đá 5 đến hòn đá 9 mất 4 bước nhảy, leo được 7 − 7 = 0, nên d = 0 ÷ 4 = 0. Đi lùi 4 bước nhảy: a1 = 7 − 4 × 0 = 7.",nv:"tất cả giống nhau"},{i:`10
0
20
100
`,n:"from zero",o:"-90 10",y:"10 jumps take stone 10 to stone 20, climbing 100 − 0 = 100, so d = 100 ÷ 10 = 10. Walking back 9 jumps: a1 = 0 − 9 × 10 = -90.",yv:"Đi từ hòn đá 10 đến hòn đá 20 mất 10 bước nhảy, leo được 100 − 0 = 100, nên d = 100 ÷ 10 = 10. Đi lùi 9 bước nhảy: a1 = 0 − 9 × 10 = -90.",nv:"bắt đầu từ số 0"},{i:`1
-4
1000
-4
`,n:"flat and far",o:"-4 0",y:"999 jumps take stone 1 to stone 1000, climbing -4 − (-4) = 0, so d = 0 ÷ 999 = 0. Stone 1 is given: a1 = -4.",yv:"Đi từ hòn đá 1 đến hòn đá 1000 mất 999 bước nhảy, leo được -4 − (-4) = 0, nên d = 0 ÷ 999 = 0. Hòn đá 1 đã được cho sẵn: a1 = -4.",nv:"bằng phẳng và ở xa"},{i:`4
-1
6
-9
`,n:"going down",o:"11 -4",y:"2 jumps take stone 4 to stone 6, climbing -9 − (-1) = -8, so d = -8 ÷ 2 = -4. Walking back 3 jumps: a1 = -1 − 3 × (-4) = 11.",yv:"Đi từ hòn đá 4 đến hòn đá 6 mất 2 bước nhảy, leo được -9 − (-1) = -8, nên d = -8 ÷ 2 = -4. Đi lùi 3 bước nhảy: a1 = -1 − 3 × (-4) = 11.",nv:"đi xuống"},{i:`100
1000
101
999
`,n:"neighbours far away",o:"1099 -1",y:"1 jump take stone 100 to stone 101, climbing 999 − 1000 = -1, so d = -1 ÷ 1 = -1. Walking back 99 jumps: a1 = 1000 − 99 × (-1) = 1099.",yv:"Đi từ hòn đá 100 đến hòn đá 101 mất 1 bước nhảy, leo được 999 − 1000 = -1, nên d = -1 ÷ 1 = -1. Đi lùi 99 bước nhảy: a1 = 1000 − 99 × (-1) = 1099.",nv:"hai hòn kề nhau ở rất xa"},{i:`2
6
5
0
`,n:"down to 0",o:"8 -2",y:"3 jumps take stone 2 to stone 5, climbing 0 − 6 = -6, so d = -6 ÷ 3 = -2. Walking back 1 jump: a1 = 6 − 1 × (-2) = 8.",yv:"Đi từ hòn đá 2 đến hòn đá 5 mất 3 bước nhảy, leo được 0 − 6 = -6, nên d = -6 ÷ 3 = -2. Đi lùi 1 bước nhảy: a1 = 6 − 1 × (-2) = 8.",nv:"đi xuống đến 0"},{i:`3
-6
6
0
`,n:"up to 0",o:"-10 2",y:"3 jumps take stone 3 to stone 6, climbing 0 − (-6) = 6, so d = 6 ÷ 3 = 2. Walking back 2 jumps: a1 = -6 − 2 × 2 = -10.",yv:"Đi từ hòn đá 3 đến hòn đá 6 mất 3 bước nhảy, leo được 0 − (-6) = 6, nên d = 6 ÷ 3 = 2. Đi lùi 2 bước nhảy: a1 = -6 − 2 × 2 = -10.",nv:"đi lên đến 0"},{i:`4
-5
7
-11
`,n:"two negative clues",o:"1 -2",y:"3 jumps take stone 4 to stone 7, climbing -11 − (-5) = -6, so d = -6 ÷ 3 = -2. Walking back 3 jumps: a1 = -5 − 3 × (-2) = 1.",yv:"Đi từ hòn đá 4 đến hòn đá 7 mất 3 bước nhảy, leo được -11 − (-5) = -6, nên d = -6 ÷ 3 = -2. Đi lùi 3 bước nhảy: a1 = -5 − 3 × (-2) = 1.",nv:"hai manh mối đều âm"},{i:` +03
0011 
 +07
0023 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"5 3",y:"4 jumps take stone 3 to stone 7, climbing 23 − 11 = 12, so d = 12 ÷ 4 = 3. Walking back 2 jumps: a1 = 11 − 2 × 3 = 5.",yv:"Đi từ hòn đá 3 đến hòn đá 7 mất 4 bước nhảy, leo được 23 − 11 = 12, nên d = 12 ÷ 4 = 3. Đi lùi 2 bước nhảy: a1 = 11 − 2 × 3 = 5."},{i:`-
11
7
23
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
11
7
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
11
7
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1
1000000000000000000000000000000
3
5000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1000000000000000000000000000000 2000000000000000000000000000000",y:"2 jumps take stone 1 to stone 3, climbing 5000000000000000000000000000000 − 1000000000000000000000000000000 = 4000000000000000000000000000000, so d = 4000000000000000000000000000000 ÷ 2 = 2000000000000000000000000000000. Stone 1 is given: a1 = 1000000000000000000000000000000.",yv:"Đi từ hòn đá 1 đến hòn đá 3 mất 2 bước nhảy, leo được 5000000000000000000000000000000 − 1000000000000000000000000000000 = 4000000000000000000000000000000, nên d = 4000000000000000000000000000000 ÷ 2 = 2000000000000000000000000000000. Hòn đá 1 đã được cho sẵn: a1 = 1000000000000000000000000000000."}],c13:[{i:`1
5
7
9
`,s:1,o:"3",y:"The first and last stones are 4 jumps apart: d = (9 − 1) ÷ 4 = 2. Between 1 and 5 the gap is 4, two jumps, so the missing stone is 1 + 2 = 3.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (9 − 1) ÷ 4 = 2. Giữa 1 và 5 khoảng cách là 4, bằng hai bước nhảy, nên hòn bị mất là 1 + 2 = 3."},{i:`10
15
25
30
`,s:1,o:"20",y:"The first and last stones are 4 jumps apart: d = (30 − 10) ÷ 4 = 5. Between 15 and 25 the gap is 10, two jumps, so the missing stone is 15 + 5 = 20.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (30 − 10) ÷ 4 = 5. Giữa 15 và 25 khoảng cách là 10, bằng hai bước nhảy, nên hòn bị mất là 15 + 5 = 20."},{i:`2
4
6
10
`,n:"the fourth stone is missing",o:"8",y:"The first and last stones are 4 jumps apart: d = (10 − 2) ÷ 4 = 2. Between 6 and 10 the gap is 4, two jumps, so the missing stone is 6 + 2 = 8.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (10 − 2) ÷ 4 = 2. Giữa 6 và 10 khoảng cách là 4, bằng hai bước nhảy, nên hòn bị mất là 6 + 2 = 8.",nv:"mất hòn thứ tư"},{i:`0
3
9
12
`,n:"the middle stone is missing",o:"6",y:"The first and last stones are 4 jumps apart: d = (12 − 0) ÷ 4 = 3. Between 3 and 9 the gap is 6, two jumps, so the missing stone is 3 + 3 = 6.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (12 − 0) ÷ 4 = 3. Giữa 3 và 9 khoảng cách là 6, bằng hai bước nhảy, nên hòn bị mất là 3 + 3 = 6.",nv:"mất hòn ở giữa"},{i:`7
7
7
7
`,n:"all the same",o:"7",y:"The first and last stones are 4 jumps apart: d = (7 − 7) ÷ 4 = 0. So every stone shows 7, the missing one too.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (7 − 7) ÷ 4 = 0. Vậy hòn nào cũng mang số 7, kể cả hòn bị mất.",nv:"tất cả giống nhau"},{i:`20
10
5
0
`,n:"going down",o:"15",y:"The first and last stones are 4 jumps apart: d = (0 − 20) ÷ 4 = -5. Between 20 and 10 the gap is -10, two jumps, so the missing stone is 20 + (-5) = 15.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (0 − 20) ÷ 4 = -5. Giữa 20 và 10 khoảng cách là -10, bằng hai bước nhảy, nên hòn bị mất là 20 + (-5) = 15.",nv:"đi xuống"},{i:`-8
-4
-2
0
`,n:"negative stones",o:"-6",y:"The first and last stones are 4 jumps apart: d = (0 − (-8)) ÷ 4 = 2. Between -8 and -4 the gap is 4, two jumps, so the missing stone is -8 + 2 = -6.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (0 − (-8)) ÷ 4 = 2. Giữa -8 và -4 khoảng cách là 4, bằng hai bước nhảy, nên hòn bị mất là -8 + 2 = -6.",nv:"những hòn đá số âm"},{i:`100
300
400
500
`,n:"big jumps",o:"200",y:"The first and last stones are 4 jumps apart: d = (500 − 100) ÷ 4 = 100. Between 100 and 300 the gap is 200, two jumps, so the missing stone is 100 + 100 = 200.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (500 − 100) ÷ 4 = 100. Giữa 100 và 300 khoảng cách là 200, bằng hai bước nhảy, nên hòn bị mất là 100 + 100 = 200.",nv:"những bước nhảy lớn"},{i:`-3
0
3
9
`,n:"missing near the end",o:"6",y:"The first and last stones are 4 jumps apart: d = (9 − (-3)) ÷ 4 = 3. Between 3 and 9 the gap is 6, two jumps, so the missing stone is 3 + 3 = 6.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (9 − (-3)) ÷ 4 = 3. Giữa 3 và 9 khoảng cách là 6, bằng hai bước nhảy, nên hòn bị mất là 3 + 3 = 6.",nv:"mất hòn gần cuối"},{i:`-1
-3
-7
-9
`,n:"all negative, going down",o:"-5",y:"The first and last stones are 4 jumps apart: d = (-9 − (-1)) ÷ 4 = -2. Between -3 and -7 the gap is -4, two jumps, so the missing stone is -3 + (-2) = -5.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (-9 − (-1)) ÷ 4 = -2. Giữa -3 và -7 khoảng cách là -4, bằng hai bước nhảy, nên hòn bị mất là -3 + (-2) = -5.",nv:"toàn số âm, đi xuống"},{i:`-6
-4
0
2
`,n:"up through zero",o:"-2",y:"The first and last stones are 4 jumps apart: d = (2 − (-6)) ÷ 4 = 2. Between -4 and 0 the gap is 4, two jumps, so the missing stone is -4 + 2 = -2.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (2 − (-6)) ÷ 4 = 2. Giữa -4 và 0 khoảng cách là 4, bằng hai bước nhảy, nên hòn bị mất là -4 + 2 = -2.",nv:"đi lên qua số 0"},{i:`-2
-1
1
2
`,n:"the missing stone is 0",o:"0",y:"The first and last stones are 4 jumps apart: d = (2 − (-2)) ÷ 4 = 1. Between -1 and 1 the gap is 2, two jumps, so the missing stone is -1 + 1 = 0.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (2 − (-2)) ÷ 4 = 1. Giữa -1 và 1 khoảng cách là 2, bằng hai bước nhảy, nên hòn bị mất là -1 + 1 = 0.",nv:"hòn bị mất mang số 0"},{i:` +01
005 
 +07
009 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"The first and last stones are 4 jumps apart: d = (9 − 1) ÷ 4 = 2. Between 1 and 5 the gap is 4, two jumps, so the missing stone is 1 + 2 = 3.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (9 − 1) ÷ 4 = 2. Giữa 1 và 5 khoảng cách là 4, bằng hai bước nhảy, nên hòn bị mất là 1 + 2 = 3."},{i:`1,000
5
7
9
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
5
7
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
5
7
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
300000000000000000000000000000
700000000000000000000000000000
900000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"500000000000000000000000000000",y:"The first and last stones are 4 jumps apart: d = (900000000000000000000000000000 − 100000000000000000000000000000) ÷ 4 = 200000000000000000000000000000. Between 300000000000000000000000000000 and 700000000000000000000000000000 the gap is 400000000000000000000000000000, two jumps, so the missing stone is 300000000000000000000000000000 + 200000000000000000000000000000 = 500000000000000000000000000000.",yv:"Hòn đầu và hòn cuối cách nhau 4 bước nhảy: d = (900000000000000000000000000000 − 100000000000000000000000000000) ÷ 4 = 200000000000000000000000000000. Giữa 300000000000000000000000000000 và 700000000000000000000000000000 khoảng cách là 400000000000000000000000000000, bằng hai bước nhảy, nên hòn bị mất là 300000000000000000000000000000 + 200000000000000000000000000000 = 500000000000000000000000000000."}],c14:[{i:`5
3
15
`,s:1,o:"5",y:"Day k has 5 + (k − 1) × 3 laps. Day 4 has 14, still less than 15, and day 5 has 17, at least 15.",yv:"Ngày k chạy 5 + (k − 1) × 3 vòng. Ngày 4 chạy 14 vòng, vẫn ít hơn 15, còn ngày 5 chạy 17 vòng, ít nhất là 15."},{i:`20
5
10
`,s:1,o:"1",y:"On day 1 the coach already runs 20 laps, which is at least 10.",yv:"Ngay ngày 1 huấn luyện viên đã chạy 20 vòng, ít nhất là 10."},{i:`5
3
14
`,n:"reached exactly",o:"4",y:"Day k has 5 + (k − 1) × 3 laps. Day 3 has 11, still less than 14, and day 4 has 14, at least 14.",yv:"Ngày k chạy 5 + (k − 1) × 3 vòng. Ngày 3 chạy 11 vòng, vẫn ít hơn 14, còn ngày 4 chạy 14 vòng, ít nhất là 14.",nv:"đạt vừa đúng"},{i:`5
3
5
`,n:"right away",o:"1",y:"On day 1 the coach already runs 5 laps, which is at least 5.",yv:"Ngay ngày 1 huấn luyện viên đã chạy 5 vòng, ít nhất là 5.",nv:"đạt ngay"},{i:`1
1
100000
`,n:"slow and steady",o:"100000",y:"Day k has 1 + (k − 1) × 1 laps. Day 99999 has 99999, still less than 100000, and day 100000 has 100000, at least 100000.",yv:"Ngày k chạy 1 + (k − 1) × 1 vòng. Ngày 99999 chạy 99999 vòng, vẫn ít hơn 100000, còn ngày 100000 chạy 100000 vòng, ít nhất là 100000.",nv:"chậm mà chắc"},{i:`1
1000
100000
`,n:"big steps",o:"101",y:"Day k has 1 + (k − 1) × 1000 laps. Day 100 has 99001, still less than 100000, and day 101 has 100001, at least 100000.",yv:"Ngày k chạy 1 + (k − 1) × 1000 vòng. Ngày 100 chạy 99001 vòng, vẫn ít hơn 100000, còn ngày 101 chạy 100001 vòng, ít nhất là 100000.",nv:"những bước lớn"},{i:`7
2
8
`,n:"day two",o:"2",y:"Day k has 7 + (k − 1) × 2 laps. Day 1 has 7, still less than 8, and day 2 has 9, at least 8.",yv:"Ngày k chạy 7 + (k − 1) × 2 vòng. Ngày 1 chạy 7 vòng, vẫn ít hơn 8, còn ngày 2 chạy 9 vòng, ít nhất là 8.",nv:"ngày thứ hai"},{i:`1000
1
999
`,n:"already more",o:"1",y:"On day 1 the coach already runs 1000 laps, which is at least 999.",yv:"Ngay ngày 1 huấn luyện viên đã chạy 1000 vòng, ít nhất là 999.",nv:"đã vượt sẵn"},{i:` +05
003 
 +015
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"5",y:"Day k has 5 + (k − 1) × 3 laps. Day 4 has 14, still less than 15, and day 5 has 17, at least 15.",yv:"Ngày k chạy 5 + (k − 1) × 3 vòng. Ngày 4 chạy 14 vòng, vẫn ít hơn 15, còn ngày 5 chạy 17 vòng, ít nhất là 15."},{i:`7x
3
15
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1
100000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"11",y:"Day k has 1 + (k − 1) × 100000000000000000000000000000 laps. Day 10 has 900000000000000000000000000001, still less than 1000000000000000000000000000000, and day 11 has 1000000000000000000000000000001, at least 1000000000000000000000000000000.",yv:"Ngày k chạy 1 + (k − 1) × 100000000000000000000000000000 vòng. Ngày 10 chạy 900000000000000000000000000001 vòng, vẫn ít hơn 1000000000000000000000000000000, còn ngày 11 chạy 1000000000000000000000000000001 vòng, ít nhất là 1000000000000000000000000000000."}],c15:[{i:`10
5
60
`,s:1,o:"4",y:"After week 3 Bit has 45 coins, less than 60. In week 4 Bit saves 25 more: 45 + 25 = 70, at least 60.",yv:"Sau tuần 3 Bit có 45 xu, ít hơn 60. Trong tuần 4 Bit để dành thêm 25 xu: 45 + 25 = 70, ít nhất là 60."},{i:`10
0
35
`,s:1,o:"4",y:"After week 3 Bit has 30 coins, less than 35. In week 4 Bit saves 10 more: 30 + 10 = 40, at least 35.",yv:"Sau tuần 3 Bit có 30 xu, ít hơn 35. Trong tuần 4 Bit để dành thêm 10 xu: 30 + 10 = 40, ít nhất là 35."},{i:`10
5
70
`,n:"exactly enough",o:"4",y:"After week 3 Bit has 45 coins, less than 70. In week 4 Bit saves 25 more: 45 + 25 = 70, at least 70.",yv:"Sau tuần 3 Bit có 45 xu, ít hơn 70. Trong tuần 4 Bit để dành thêm 25 xu: 45 + 25 = 70, ít nhất là 70.",nv:"vừa đủ"},{i:`10
5
10
`,n:"week one",o:"1",y:"After week 1 Bit has 10 coins, already at least 10.",yv:"Sau tuần 1 Bit có 10 xu, đã ít nhất là 10.",nv:"tuần đầu tiên"},{i:`1
0
100000
`,n:"one coin a week",o:"100000",y:"After week 99999 Bit has 99999 coins, less than 100000. In week 100000 Bit saves 1 more: 99999 + 1 = 100000, at least 100000.",yv:"Sau tuần 99999 Bit có 99999 xu, ít hơn 100000. Trong tuần 100000 Bit để dành thêm 1 xu: 99999 + 1 = 100000, ít nhất là 100000.",nv:"mỗi tuần một xu"},{i:`1
1
100000
`,n:"growing savings",o:"447",y:"After week 446 Bit has 99681 coins, less than 100000. In week 447 Bit saves 447 more: 99681 + 447 = 100128, at least 100000.",yv:"Sau tuần 446 Bit có 99681 xu, ít hơn 100000. Trong tuần 447 Bit để dành thêm 447 xu: 99681 + 447 = 100128, ít nhất là 100000.",nv:"tiền để dành tăng dần"},{i:`100
100
99
`,n:"rich from the start",o:"1",y:"After week 1 Bit has 100 coins, already at least 99.",yv:"Sau tuần 1 Bit có 100 xu, đã ít nhất là 99.",nv:"giàu ngay từ đầu"},{i:`3
2
16
`,n:"week four",o:"4",y:"After week 3 Bit has 15 coins, less than 16. In week 4 Bit saves 9 more: 15 + 9 = 24, at least 16.",yv:"Sau tuần 3 Bit có 15 xu, ít hơn 16. Trong tuần 4 Bit để dành thêm 9 xu: 15 + 9 = 24, ít nhất là 16.",nv:"tuần thứ tư"},{i:` +010
005 
 +060
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"After week 3 Bit has 45 coins, less than 60. In week 4 Bit saves 25 more: 45 + 25 = 70, at least 60.",yv:"Sau tuần 3 Bit có 45 xu, ít hơn 60. Trong tuần 4 Bit để dành thêm 25 xu: 45 + 25 = 70, ít nhất là 60."},{i:`one
5
60
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
5
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
5
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
100000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"4",y:"After week 3 Bit has 600000000000000000000000000000 coins, less than 1000000000000000000000000000000. In week 4 Bit saves 400000000000000000000000000000 more: 600000000000000000000000000000 + 400000000000000000000000000000 = 1000000000000000000000000000000, at least 1000000000000000000000000000000.",yv:"Sau tuần 3 Bit có 600000000000000000000000000000 xu, ít hơn 1000000000000000000000000000000. Trong tuần 4 Bit để dành thêm 400000000000000000000000000000 xu: 600000000000000000000000000000 + 400000000000000000000000000000 = 1000000000000000000000000000000, ít nhất là 1000000000000000000000000000000."}],c16:[{i:`10
3
2
`,s:1,o:"8",y:"Each full day and night lifts the snail 3 − 2 = 1 m. Day 8 starts at 7 m, and climbing 3 m reaches 10 m, at least 10: out on day 8.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 3 − 2 = 1 m. Ngày 8 bắt đầu ở 7 m, và leo 3 m thì tới 10 m, ít nhất là 10: ra ngoài vào ngày 8."},{i:`5
6
1
`,s:1,o:"1",y:"On day 1 the snail climbs 6 metres, which is enough for a 5-metre well.",yv:"Ngày 1 ốc sên leo được 6 mét, đủ cho một cái giếng sâu 5 mét."},{i:`3
3
1
`,n:"out on day one",o:"1",y:"On day 1 the snail climbs 3 metres, which is enough for a 3-metre well.",yv:"Ngày 1 ốc sên leo được 3 mét, đủ cho một cái giếng sâu 3 mét.",nv:"ra ngoài ngay ngày đầu"},{i:`4
3
1
`,n:"out on day two",o:"2",y:"Each full day and night lifts the snail 3 − 1 = 2 m. Day 2 starts at 2 m, and climbing 3 m reaches 5 m, at least 4: out on day 2.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 3 − 1 = 2 m. Ngày 2 bắt đầu ở 2 m, và leo 3 m thì tới 5 m, ít nhất là 4: ra ngoài vào ngày 2.",nv:"ra ngoài vào ngày thứ hai"},{i:`5
3
1
`,n:"exactly on day two",o:"2",y:"Each full day and night lifts the snail 3 − 1 = 2 m. Day 2 starts at 2 m, and climbing 3 m reaches 5 m, at least 5: out on day 2.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 3 − 1 = 2 m. Ngày 2 bắt đầu ở 2 m, và leo 3 m thì tới 5 m, ít nhất là 5: ra ngoài vào ngày 2.",nv:"vừa đúng vào ngày thứ hai"},{i:`100000
1000
999
`,n:"a very deep well",o:"99001",y:"Each full day and night lifts the snail 1000 − 999 = 1 m. Day 99001 starts at 99000 m, and climbing 1000 m reaches 100000 m, at least 100000: out on day 99001.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 1000 − 999 = 1 m. Ngày 99001 bắt đầu ở 99000 m, và leo 1000 m thì tới 100000 m, ít nhất là 100000: ra ngoài vào ngày 99001.",nv:"một cái giếng rất sâu"},{i:`100
20
10
`,n:"a hundred metres",o:"9",y:"Each full day and night lifts the snail 20 − 10 = 10 m. Day 9 starts at 80 m, and climbing 20 m reaches 100 m, at least 100: out on day 9.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 20 − 10 = 10 m. Ngày 9 bắt đầu ở 80 m, và leo 20 m thì tới 100 m, ít nhất là 100: ra ngoài vào ngày 9.",nv:"một trăm mét"},{i:`20
5
4
`,n:"slowly but surely",o:"16",y:"Each full day and night lifts the snail 5 − 4 = 1 m. Day 16 starts at 15 m, and climbing 5 m reaches 20 m, at least 20: out on day 16.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 5 − 4 = 1 m. Ngày 16 bắt đầu ở 15 m, và leo 5 m thì tới 20 m, ít nhất là 20: ra ngoài vào ngày 16.",nv:"chậm mà chắc"},{i:`10
3
0
`,n:"it never slides back",o:"4",y:"Each full day and night lifts the snail 3 − 0 = 3 m. Day 4 starts at 9 m, and climbing 3 m reaches 12 m, at least 10: out on day 4.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 3 − 0 = 3 m. Ngày 4 bắt đầu ở 9 m, và leo 3 m thì tới 12 m, ít nhất là 10: ra ngoài vào ngày 4.",nv:"không bao giờ tụt xuống"},{i:`9
3
0
`,n:"no slides, exactly three days",o:"3",y:"Each full day and night lifts the snail 3 − 0 = 3 m. Day 3 starts at 6 m, and climbing 3 m reaches 9 m, at least 9: out on day 3.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 3 − 0 = 3 m. Ngày 3 bắt đầu ở 6 m, và leo 3 m thì tới 9 m, ít nhất là 9: ra ngoài vào ngày 3.",nv:"không tụt, vừa đúng ba ngày"},{i:` +010
003 
 +02
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"8",y:"Each full day and night lifts the snail 3 − 2 = 1 m. Day 8 starts at 7 m, and climbing 3 m reaches 10 m, at least 10: out on day 8.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 3 − 2 = 1 m. Ngày 8 bắt đầu ở 7 m, và leo 3 m thì tới 10 m, ít nhất là 10: ra ngoài vào ngày 8."},{i:`abc
3
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
200000000000000000000000000000
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"9",y:"Each full day and night lifts the snail 200000000000000000000000000000 − 100000000000000000000000000000 = 100000000000000000000000000000 m. Day 9 starts at 800000000000000000000000000000 m, and climbing 200000000000000000000000000000 m reaches 1000000000000000000000000000000 m, at least 1000000000000000000000000000000: out on day 9.",yv:"Mỗi ngày và đêm trọn vẹn đưa ốc sên lên 200000000000000000000000000000 − 100000000000000000000000000000 = 100000000000000000000000000000 m. Ngày 9 bắt đầu ở 800000000000000000000000000000 m, và leo 200000000000000000000000000000 m thì tới 1000000000000000000000000000000 m, ít nhất là 1000000000000000000000000000000: ra ngoài vào ngày 9."}],c17:[{i:`3
`,s:1,o:"4 6",y:"Rows 1 to 3 hold 1 + 2 + 3 = 6 numbers, so row 3 ends with 6. It has 3 numbers, so it starts at 6 − 3 + 1 = 4.",yv:"Các hàng 1 đến 3 chứa 1 + 2 + 3 = 6 số, nên hàng 3 kết thúc bằng 6. Hàng đó có 3 số, nên nó bắt đầu từ 6 − 3 + 1 = 4."},{i:`4
`,s:1,o:"7 10",y:"Rows 1 to 4 hold 1 + 2 + 3 + 4 = 10 numbers, so row 4 ends with 10. It has 4 numbers, so it starts at 10 − 4 + 1 = 7.",yv:"Các hàng 1 đến 4 chứa 1 + 2 + 3 + 4 = 10 số, nên hàng 4 kết thúc bằng 10. Hàng đó có 4 số, nên nó bắt đầu từ 10 − 4 + 1 = 7."},{i:`1
`,n:"the top row",o:"1 1",y:"Row 1 is just the number 1, so it starts and ends with 1.",yv:"Hàng 1 chỉ có số 1, nên nó bắt đầu và kết thúc bằng 1.",nv:"hàng trên cùng"},{i:`2
`,n:"row two",o:"2 3",y:"Rows 1 to 2 hold 1 + 2 = 3 numbers, so row 2 ends with 3. It has 2 numbers, so it starts at 3 − 2 + 1 = 2.",yv:"Các hàng 1 đến 2 chứa 1 + 2 = 3 số, nên hàng 2 kết thúc bằng 3. Hàng đó có 2 số, nên nó bắt đầu từ 3 − 2 + 1 = 2.",nv:"hàng hai"},{i:`10
`,n:"row ten",o:"46 55",y:"Rows 1 to 10 hold 1 + 2 + … + 10 = 55 numbers, so row 10 ends with 55. It has 10 numbers, so it starts at 55 − 10 + 1 = 46.",yv:"Các hàng 1 đến 10 chứa 1 + 2 + … + 10 = 55 số, nên hàng 10 kết thúc bằng 55. Hàng đó có 10 số, nên nó bắt đầu từ 55 − 10 + 1 = 46.",nv:"hàng mười"},{i:`1000
`,n:"row one thousand",o:"499501 500500",y:"Rows 1 to 1000 hold 1 + 2 + … + 1000 = 500500 numbers, so row 1000 ends with 500500. It has 1000 numbers, so it starts at 500500 − 1000 + 1 = 499501.",yv:"Các hàng 1 đến 1000 chứa 1 + 2 + … + 1000 = 500500 số, nên hàng 1000 kết thúc bằng 500500. Hàng đó có 1000 số, nên nó bắt đầu từ 500500 − 1000 + 1 = 499501.",nv:"hàng một nghìn"},{i:`1000000
`,n:"row one million",o:"499999500001 500000500000",y:"Rows 1 to 1000000 hold 1 + 2 + … + 1000000 = 500000500000 numbers, so row 1000000 ends with 500000500000. It has 1000000 numbers, so it starts at 500000500000 − 1000000 + 1 = 499999500001.",yv:"Các hàng 1 đến 1000000 chứa 1 + 2 + … + 1000000 = 500000500000 số, nên hàng 1000000 kết thúc bằng 500000500000. Hàng đó có 1000000 số, nên nó bắt đầu từ 500000500000 − 1000000 + 1 = 499999500001.",nv:"hàng một triệu"},{i:` +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4 6",y:"Rows 1 to 3 hold 1 + 2 + 3 = 6 numbers, so row 3 ends with 6. It has 3 numbers, so it starts at 6 − 3 + 1 = 4.",yv:"Các hàng 1 đến 3 chứa 1 + 2 + 3 = 6 số, nên hàng 3 kết thúc bằng 6. Hàng đó có 3 số, nên nó bắt đầu từ 6 − 3 + 1 = 4."},{i:`ten
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],c18:[{i:`2
3
5
`,s:1,o:"3",y:"The jump 3 is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: 3 of the 5.",yv:"Bước nhảy 3 là số lẻ, nên các hòn đá lần lượt chẵn, lẻ, chẵn, … Các hòn 1, 3, 5, … là số chẵn: 3 trong 5 hòn."},{i:`1
4
6
`,s:1,o:"0",y:"The jump 4 is even, so every stone stays odd, like the first one (1): 0 even stones.",yv:"Bước nhảy 4 là số chẵn, nên hòn nào cũng lẻ, giống hòn đầu tiên (1): 0 hòn chẵn."},{i:`4
2
7
`,n:"all even",o:"7",y:"The jump 2 is even, so every stone stays even, like the first one (4): all 7 of them.",yv:"Bước nhảy 2 là số chẵn, nên hòn nào cũng chẵn, giống hòn đầu tiên (4): cả 7 hòn.",nv:"toàn số chẵn"},{i:`3
1
4
`,n:"starts odd, taking turns",o:"2",y:"The jump 1 is odd, so the stones go odd, even, odd, … Stones 2, 4, 6, … are even: 2 of the 4.",yv:"Bước nhảy 1 là số lẻ, nên các hòn đá lần lượt lẻ, chẵn, lẻ, … Các hòn 2, 4, 6, … là số chẵn: 2 trong 4 hòn.",nv:"bắt đầu bằng số lẻ, thay phiên nhau"},{i:`3
1
5
`,n:"starts odd, an odd count",o:"2",y:"The jump 1 is odd, so the stones go odd, even, odd, … Stones 2, 4, 6, … are even: 2 of the 5.",yv:"Bước nhảy 1 là số lẻ, nên các hòn đá lần lượt lẻ, chẵn, lẻ, … Các hòn 2, 4, 6, … là số chẵn: 2 trong 5 hòn.",nv:"bắt đầu bằng số lẻ, số hòn đá lẻ"},{i:`0
0
1000000000
`,n:"all zeros",o:"1000000000",y:"The jump 0 is even, so every stone stays even, like the first one (0): all 1000000000 of them.",yv:"Bước nhảy 0 là số chẵn, nên hòn nào cũng chẵn, giống hòn đầu tiên (0): cả 1000000000 hòn.",nv:"toàn số 0"},{i:`7
1000000000
1000000000
`,n:"odd forever",o:"0",y:"The jump 1000000000 is even, so every stone stays odd, like the first one (7): 0 even stones.",yv:"Bước nhảy 1000000000 là số chẵn, nên hòn nào cũng lẻ, giống hòn đầu tiên (7): 0 hòn chẵn.",nv:"lẻ mãi mãi"},{i:`10
7
1
`,n:"just one stone",o:"1",y:"The jump 7 is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: 1 of the 1.",yv:"Bước nhảy 7 là số lẻ, nên các hòn đá lần lượt chẵn, lẻ, chẵn, … Các hòn 1, 3, 5, … là số chẵn: 1 trong 1 hòn.",nv:"chỉ một hòn đá"},{i:`-3
2
4
`,n:"negative and odd",o:"0",y:"The jump 2 is even, so every stone stays odd, like the first one (-3): 0 even stones.",yv:"Bước nhảy 2 là số chẵn, nên hòn nào cũng lẻ, giống hòn đầu tiên (-3): 0 hòn chẵn.",nv:"số âm lẻ"},{i:`-4
-2
5
`,n:"all negative and even",o:"5",y:"The jump -2 is even, so every stone stays even, like the first one (-4): all 5 of them.",yv:"Bước nhảy -2 là số chẵn, nên hòn nào cũng chẵn, giống hòn đầu tiên (-4): cả 5 hòn.",nv:"toàn số âm chẵn"},{i:`5
-3
6
`,n:"going down, taking turns",o:"3",y:"The jump -3 is odd, so the stones go odd, even, odd, … Stones 2, 4, 6, … are even: 3 of the 6.",yv:"Bước nhảy -3 là số lẻ, nên các hòn đá lần lượt lẻ, chẵn, lẻ, … Các hòn 2, 4, 6, … là số chẵn: 3 trong 6 hòn.",nv:"đi xuống, thay phiên nhau"},{i:`-4
-1
3
`,n:"negative, taking turns",o:"2",y:"The jump -1 is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: 2 of the 3.",yv:"Bước nhảy -1 là số lẻ, nên các hòn đá lần lượt chẵn, lẻ, chẵn, … Các hòn 1, 3, 5, … là số chẵn: 2 trong 3 hòn.",nv:"số âm, thay phiên nhau"},{i:`0
1
3
`,n:"starts at 0",o:"2",y:"The jump 1 is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: 2 of the 3.",yv:"Bước nhảy 1 là số lẻ, nên các hòn đá lần lượt chẵn, lẻ, chẵn, … Các hòn 1, 3, 5, … là số chẵn: 2 trong 3 hòn.",nv:"bắt đầu từ 0"},{i:` +02
003 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"The jump 3 is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: 3 of the 5.",yv:"Bước nhảy 3 là số lẻ, nên các hòn đá lần lượt chẵn, lẻ, chẵn, … Các hòn 1, 3, 5, … là số chẵn: 3 trong 5 hòn."},{i:`12a
3
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000001
3
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"500000000000000000000000000000",y:"The jump 3 is odd, so the stones go odd, even, odd, … Stones 2, 4, 6, … are even: 500000000000000000000000000000 of the 1000000000000000000000000000000.",yv:"Bước nhảy 3 là số lẻ, nên các hòn đá lần lượt lẻ, chẵn, lẻ, … Các hòn 2, 4, 6, … là số chẵn: 500000000000000000000000000000 trong 1000000000000000000000000000000 hòn."}],c19:[{i:`4
3
26
`,s:1,o:"2",y:"The jumps add 3 × (0 + 1 + 2 + 3) = 18. The rest, 26 − 18 = 8, is 4 copies of the first stone: 8 ÷ 4 = 2.",yv:"Các bước nhảy cộng thêm 3 × (0 + 1 + 2 + 3) = 18. Phần còn lại, 26 − 18 = 8, là 4 lần hòn đá đầu tiên: 8 ÷ 4 = 2."},{i:`3
-2
0
`,s:1,o:"2",y:"The jumps add (-2) × (0 + 1 + 2) = -6. The rest, 0 − (-6) = 6, is 3 copies of the first stone: 6 ÷ 3 = 2.",yv:"Các bước nhảy cộng thêm (-2) × (0 + 1 + 2) = -6. Phần còn lại, 0 − (-6) = 6, là 3 lần hòn đá đầu tiên: 6 ÷ 3 = 2."},{i:`1
5
42
`,n:"just one stone",o:"42",y:"There is only one stone, so it is the whole sum: 42.",yv:"Chỉ có một hòn đá, nên nó chính là cả tổng: 42.",nv:"chỉ một hòn đá"},{i:`5
0
35
`,n:"no jumps",o:"7",y:"The jumps add 0 × (0 + 1 + … + 4) = 0. The rest, 35 − 0 = 35, is 5 copies of the first stone: 35 ÷ 5 = 7.",yv:"Các bước nhảy cộng thêm 0 × (0 + 1 + … + 4) = 0. Phần còn lại, 35 − 0 = 35, là 5 lần hòn đá đầu tiên: 35 ÷ 5 = 7.",nv:"không có bước nhảy"},{i:`100
1
5050
`,n:"1 to 100",o:"1",y:"The jumps add 1 × (0 + 1 + … + 99) = 4950. The rest, 5050 − 4950 = 100, is 100 copies of the first stone: 100 ÷ 100 = 1.",yv:"Các bước nhảy cộng thêm 1 × (0 + 1 + … + 99) = 4950. Phần còn lại, 5050 − 4950 = 100, là 100 lần hòn đá đầu tiên: 100 ÷ 100 = 1.",nv:"từ 1 đến 100"},{i:`10
-3
-5
`,n:"going down",o:"13",y:"The jumps add (-3) × (0 + 1 + … + 9) = -135. The rest, -5 − (-135) = 130, is 10 copies of the first stone: 130 ÷ 10 = 13.",yv:"Các bước nhảy cộng thêm (-3) × (0 + 1 + … + 9) = -135. Phần còn lại, -5 − (-135) = 130, là 10 lần hòn đá đầu tiên: 130 ÷ 10 = 13.",nv:"đi xuống"},{i:`1000
1000
499500000
`,n:"a giant sum",o:"0",y:"The jumps add 1000 × (0 + 1 + … + 999) = 499500000. The rest, 499500000 − 499500000 = 0, is 1000 copies of the first stone: 0 ÷ 1000 = 0.",yv:"Các bước nhảy cộng thêm 1000 × (0 + 1 + … + 999) = 499500000. Phần còn lại, 499500000 − 499500000 = 0, là 1000 lần hòn đá đầu tiên: 0 ÷ 1000 = 0.",nv:"một tổng khổng lồ"},{i:`2
7
-1
`,n:"a negative start",o:"-4",y:"The jumps add 7 × (0 + 1) = 7. The rest, -1 − 7 = -8, is 2 copies of the first stone: -8 ÷ 2 = -4.",yv:"Các bước nhảy cộng thêm 7 × (0 + 1) = 7. Phần còn lại, -1 − 7 = -8, là 2 lần hòn đá đầu tiên: -8 ÷ 2 = -4.",nv:"bắt đầu bằng số âm"},{i:` +04
003 
 +026
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2",y:"The jumps add 3 × (0 + 1 + 2 + 3) = 18. The rest, 26 − 18 = 8, is 4 copies of the first stone: 8 ÷ 4 = 2.",yv:"Các bước nhảy cộng thêm 3 × (0 + 1 + 2 + 3) = 18. Phần còn lại, 26 − 18 = 8, là 4 lần hòn đá đầu tiên: 8 ÷ 4 = 2."},{i:`3+4
3
26
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`4
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`4
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
3
26
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"n"},{i:`5
100000000000000000000000000000
1500000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"100000000000000000000000000000",y:"The jumps add 100000000000000000000000000000 × (0 + 1 + … + 4) = 1000000000000000000000000000000. The rest, 1500000000000000000000000000000 − 1000000000000000000000000000000 = 500000000000000000000000000000, is 5 copies of the first stone: 500000000000000000000000000000 ÷ 5 = 100000000000000000000000000000.",yv:"Các bước nhảy cộng thêm 100000000000000000000000000000 × (0 + 1 + … + 4) = 1000000000000000000000000000000. Phần còn lại, 1500000000000000000000000000000 − 1000000000000000000000000000000 = 500000000000000000000000000000, là 5 lần hòn đá đầu tiên: 500000000000000000000000000000 ÷ 5 = 100000000000000000000000000000."}],c20:[{i:`1
2
5
5
`,s:1,o:"TIE",y:"Ann: 1 + … + 9 = 5 × (1 + 9) ÷ 2 = 25. Ben: 5 × 5 = 25. The same: TIE.",yv:"Ann: 1 + … + 9 = 5 × (1 + 9) ÷ 2 = 25. Ben: 5 × 5 = 25. Bằng nhau: TIE."},{i:`1
1
3
6
`,s:1,o:"ANN",y:"Ann: 1 + … + 6 = 6 × (1 + 6) ÷ 2 = 21. Ben: 6 × 3 = 18. Ann has more: ANN.",yv:"Ann: 1 + … + 6 = 6 × (1 + 6) ÷ 2 = 21. Ben: 6 × 3 = 18. Ann có nhiều hơn: ANN."},{i:`10
0
9
3
`,n:"steady Ann",o:"ANN",y:"Ann: 10 + … + 10 = 3 × (10 + 10) ÷ 2 = 30. Ben: 3 × 9 = 27. Ann has more: ANN.",yv:"Ann: 10 + … + 10 = 3 × (10 + 10) ÷ 2 = 30. Ben: 3 × 9 = 27. Ann có nhiều hơn: ANN.",nv:"Ann đều đặn"},{i:`0
1
100
10
`,n:"Ben far ahead",o:"BEN",y:"Ann: 0 + … + 9 = 10 × (0 + 9) ÷ 2 = 45. Ben: 10 × 100 = 1000. Ben has more: BEN.",yv:"Ann: 0 + … + 9 = 10 × (0 + 9) ÷ 2 = 45. Ben: 10 × 100 = 1000. Ben có nhiều hơn: BEN.",nv:"Ben bỏ xa"},{i:`0
1
5
11
`,n:"a tie on day 11",o:"TIE",y:"Ann: 0 + … + 10 = 11 × (0 + 10) ÷ 2 = 55. Ben: 11 × 5 = 55. The same: TIE.",yv:"Ann: 0 + … + 10 = 11 × (0 + 10) ÷ 2 = 55. Ben: 11 × 5 = 55. Bằng nhau: TIE.",nv:"hòa vào ngày 11"},{i:`5
5
5
1
`,n:"a tie on day one",o:"TIE",y:"Ann: 5. Ben: 1 × 5 = 5. The same: TIE.",yv:"Ann: 5. Ben: 1 × 5 = 5. Bằng nhau: TIE.",nv:"hòa ngay ngày đầu"},{i:`1000
1000
1000
1000
`,n:"Ann grows fast",o:"ANN",y:"Ann: 1000 + … + 1000000 = 1000 × (1000 + 1000000) ÷ 2 = 500500000. Ben: 1000 × 1000 = 1000000. Ann has more: ANN.",yv:"Ann: 1000 + … + 1000000 = 1000 × (1000 + 1000000) ÷ 2 = 500500000. Ben: 1000 × 1000 = 1000000. Ann có nhiều hơn: ANN.",nv:"Ann tăng nhanh"},{i:`3
1
6
5
`,n:"Ben just ahead",o:"BEN",y:"Ann: 3 + … + 7 = 5 × (3 + 7) ÷ 2 = 25. Ben: 5 × 6 = 30. Ben has more: BEN.",yv:"Ann: 3 + … + 7 = 5 × (3 + 7) ÷ 2 = 25. Ben: 5 × 6 = 30. Ben có nhiều hơn: BEN.",nv:"Ben nhỉnh hơn một chút"},{i:`10
-3
2
8
`,n:"Ann saves less and less",o:"BEN",y:"Ann: 10 + … + (-11) = 8 × (10 + (-11)) ÷ 2 = -4. Ben: 8 × 2 = 16. Ben has more: BEN.",yv:"Ann: 10 + … + (-11) = 8 × (10 + (-11)) ÷ 2 = -4. Ben: 8 × 2 = 16. Ben có nhiều hơn: BEN.",nv:"Ann để dành ngày càng ít"},{i:`-5
2
0
6
`,n:"a tie at 0",o:"TIE",y:"Ann: -5 + … + 5 = 6 × (-5 + 5) ÷ 2 = 0. Ben: 6 × 0 = 0. The same: TIE.",yv:"Ann: -5 + … + 5 = 6 × (-5 + 5) ÷ 2 = 0. Ben: 6 × 0 = 0. Bằng nhau: TIE.",nv:"hòa ở mức 0"},{i:`-2
-1
-5
4
`,n:"both take money out",o:"ANN",y:"Ann: -2 + … + (-5) = 4 × (-2 + (-5)) ÷ 2 = -14. Ben: 4 × (-5) = -20. Ann has more: ANN.",yv:"Ann: -2 + … + (-5) = 4 × (-2 + (-5)) ÷ 2 = -14. Ben: 4 × (-5) = -20. Ann có nhiều hơn: ANN.",nv:"cả hai đều lấy tiền ra"},{i:`5
-1
0
4
`,n:"Ben saves nothing",o:"ANN",y:"Ann: 5 + … + 2 = 4 × (5 + 2) ÷ 2 = 14. Ben: 4 × 0 = 0. Ann has more: ANN.",yv:"Ann: 5 + … + 2 = 4 × (5 + 2) ÷ 2 = 14. Ben: 4 × 0 = 0. Ann có nhiều hơn: ANN.",nv:"Ben không để dành gì"},{i:` +01
002 
 +05
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"TIE",y:"Ann: 1 + … + 9 = 5 × (1 + 9) ÷ 2 = 25. Ben: 5 × 5 = 25. The same: TIE.",yv:"Ann: 1 + … + 9 = 5 × (1 + 9) ÷ 2 = 25. Ben: 5 × 5 = 25. Bằng nhau: TIE."},{i:`-
2
5
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
2
5
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
2
5
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
1
100000000000000000000000000000
3
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"ANN",y:"Ann: 100000000000000000000000000000 + … + 100000000000000000000000000002 = 3 × (100000000000000000000000000000 + 100000000000000000000000000002) ÷ 2 = 300000000000000000000000000003. Ben: 3 × 100000000000000000000000000000 = 300000000000000000000000000000. Ann has more: ANN.",yv:"Ann: 100000000000000000000000000000 + … + 100000000000000000000000000002 = 3 × (100000000000000000000000000000 + 100000000000000000000000000002) ÷ 2 = 300000000000000000000000000003. Ben: 3 × 100000000000000000000000000000 = 300000000000000000000000000000. Ann có nhiều hơn: ANN."}],d1:[{i:`3
4
`,s:1,o:"48",y:"Doubling every hour: 3 → 6 → 12 → 24 → 48. That is 3 × 2 ** 4 = 48.",yv:"Mỗi giờ nhân đôi: 3 → 6 → 12 → 24 → 48. Tức là 3 × 2 ** 4 = 48."},{i:`5
0
`,s:1,o:"5",y:"No time has passed, so there are still 5 bacteria.",yv:"Chưa có thời gian trôi qua, nên vẫn có 5 con vi khuẩn."},{i:`1
1
`,n:"one hour",o:"2",y:"Doubling every hour: 1 → 2. That is 1 × 2 ** 1 = 2.",yv:"Mỗi giờ nhân đôi: 1 → 2. Tức là 1 × 2 ** 1 = 2.",nv:"một giờ"},{i:`1
10
`,n:"ten hours",o:"1024",y:"Doubling 10 times multiplies by 2 ** 10 = 1024: 1 × 1024 = 1024.",yv:"Nhân đôi 10 lần là nhân với 2 ** 10 = 1024: 1 × 1024 = 1024.",nv:"mười giờ"},{i:`1000
60
`,n:"a huge colony",o:"1152921504606846976000",y:"Doubling 60 times multiplies by 2 ** 60 = 1152921504606846976: 1000 × 1152921504606846976 = 1152921504606846976000.",yv:"Nhân đôi 60 lần là nhân với 2 ** 60 = 1152921504606846976: 1000 × 1152921504606846976 = 1152921504606846976000.",nv:"một đàn khổng lồ"},{i:`7
3
`,n:"three hours",o:"56",y:"Doubling every hour: 7 → 14 → 28 → 56. That is 7 × 2 ** 3 = 56.",yv:"Mỗi giờ nhân đôi: 7 → 14 → 28 → 56. Tức là 7 × 2 ** 3 = 56.",nv:"ba giờ"},{i:`1
60
`,n:"sixty hours",o:"1152921504606846976",y:"Doubling 60 times multiplies by 2 ** 60 = 1152921504606846976: 1 × 1152921504606846976 = 1152921504606846976.",yv:"Nhân đôi 60 lần là nhân với 2 ** 60 = 1152921504606846976: 1 × 1152921504606846976 = 1152921504606846976.",nv:"sáu mươi giờ"},{i:`0
5
`,n:"an empty colony",o:"0",y:"There are no bacteria to split, so there are still 0.",yv:"Không có con vi khuẩn nào để tách đôi, nên vẫn là 0.",nv:"chưa có con nào"},{i:`0
0
`,n:"no bacteria, no time",o:"0",y:"There are no bacteria to split, so there are still 0.",yv:"Không có con vi khuẩn nào để tách đôi, nên vẫn là 0.",nv:"chưa có con nào, chưa có giờ nào"},{i:` +03
004 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"48",y:"Doubling every hour: 3 → 6 → 12 → 24 → 48. That is 3 × 2 ** 4 = 48.",yv:"Mỗi giờ nhân đôi: 3 → 6 → 12 → 24 → 48. Tức là 3 × 2 ** 4 = 48."},{i:`one
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000
100
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1267650600228229401496703205376000",y:"Doubling 100 times multiplies by 2 ** 100 = 1267650600228229401496703205376: 1000 × 1267650600228229401496703205376 = 1267650600228229401496703205376000.",yv:"Nhân đôi 100 lần là nhân với 2 ** 100 = 1267650600228229401496703205376: 1000 × 1267650600228229401496703205376 = 1267650600228229401496703205376000."}],d2:[{i:`2
6
`,s:1,o:"18 54",y:"The ratio is 6 ÷ 2 = 3. Next: 6 × 3 = 18, then 18 × 3 = 54.",yv:"Công bội là 6 ÷ 2 = 3. Tiếp theo: 6 × 3 = 18, rồi 18 × 3 = 54."},{i:`5
5
`,s:1,o:"5 5",y:"The ratio is 5 ÷ 5 = 1, so every star is the same: 5 and 5.",yv:"Công bội là 5 ÷ 5 = 1, nên ngôi sao nào cũng như nhau: 5 và 5."},{i:`1
10
`,n:"powers of ten",o:"100 1000",y:"The ratio is 10 ÷ 1 = 10. Next: 10 × 10 = 100, then 100 × 10 = 1000.",yv:"Công bội là 10 ÷ 1 = 10. Tiếp theo: 10 × 10 = 100, rồi 100 × 10 = 1000.",nv:"lũy thừa của 10"},{i:`7
14
`,n:"doubling",o:"28 56",y:"The ratio is 14 ÷ 7 = 2. Next: 14 × 2 = 28, then 28 × 2 = 56.",yv:"Công bội là 14 ÷ 7 = 2. Tiếp theo: 14 × 2 = 28, rồi 28 × 2 = 56.",nv:"nhân đôi"},{i:`1000
1000000
`,n:"a giant ratio",o:"1000000000 1000000000000",y:"The ratio is 1000000 ÷ 1000 = 1000. Next: 1000000 × 1000 = 1000000000, then 1000000000 × 1000 = 1000000000000.",yv:"Công bội là 1000000 ÷ 1000 = 1000. Tiếp theo: 1000000 × 1000 = 1000000000, rồi 1000000000 × 1000 = 1000000000000.",nv:"một công bội khổng lồ"},{i:`3
12
`,n:"times four",o:"48 192",y:"The ratio is 12 ÷ 3 = 4. Next: 12 × 4 = 48, then 48 × 4 = 192.",yv:"Công bội là 12 ÷ 3 = 4. Tiếp theo: 12 × 4 = 48, rồi 48 × 4 = 192.",nv:"nhân bốn"},{i:`9
9
`,n:"always the same",o:"9 9",y:"The ratio is 9 ÷ 9 = 1, so every star is the same: 9 and 9.",yv:"Công bội là 9 ÷ 9 = 1, nên ngôi sao nào cũng như nhau: 9 và 9.",nv:"luôn như nhau"},{i:`2
-6
`,n:"a negative ratio",o:"18 -54",y:"The ratio is -6 ÷ 2 = -3. Next: -6 × (-3) = 18, then 18 × (-3) = -54.",yv:"Công bội là -6 ÷ 2 = -3. Tiếp theo: -6 × (-3) = 18, rồi 18 × (-3) = -54.",nv:"công bội âm"},{i:`-3
6
`,n:"starts below 0",o:"-12 24",y:"The ratio is 6 ÷ (-3) = -2. Next: 6 × (-2) = -12, then -12 × (-2) = 24.",yv:"Công bội là 6 ÷ (-3) = -2. Tiếp theo: 6 × (-2) = -12, rồi -12 × (-2) = 24.",nv:"bắt đầu từ số âm"},{i:`-2
-10
`,n:"all negative",o:"-50 -250",y:"The ratio is -10 ÷ (-2) = 5. Next: -10 × 5 = -50, then -50 × 5 = -250.",yv:"Công bội là -10 ÷ (-2) = 5. Tiếp theo: -10 × 5 = -50, rồi -50 × 5 = -250.",nv:"toàn số âm"},{i:`7
-7
`,n:"a ratio of −1",o:"7 -7",y:"The ratio is -7 ÷ 7 = -1. Next: -7 × (-1) = 7, then 7 × (-1) = -7.",yv:"Công bội là -7 ÷ 7 = -1. Tiếp theo: -7 × (-1) = 7, rồi 7 × (-1) = -7.",nv:"công bội −1"},{i:`5
0
`,n:"a ratio of 0",o:"0 0",y:"The ratio is 0 ÷ 5 = 0. Next: 0 × 0 = 0, then 0 × 0 = 0.",yv:"Công bội là 0 ÷ 5 = 0. Tiếp theo: 0 × 0 = 0, rồi 0 × 0 = 0.",nv:"công bội 0"},{i:` +02
006 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"18 54",y:"The ratio is 6 ÷ 2 = 3. Next: 6 × 3 = 18, then 18 × 3 = 54.",yv:"Công bội là 6 ÷ 2 = 3. Tiếp theo: 6 × 3 = 18, rồi 18 × 3 = 54."},{i:`abc
6
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`0
6
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"a"},{i:`100000000000000000000000000000
300000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"900000000000000000000000000000 2700000000000000000000000000000",y:"The ratio is 300000000000000000000000000000 ÷ 100000000000000000000000000000 = 3. Next: 300000000000000000000000000000 × 3 = 900000000000000000000000000000, then 900000000000000000000000000000 × 3 = 2700000000000000000000000000000.",yv:"Công bội là 300000000000000000000000000000 ÷ 100000000000000000000000000000 = 3. Tiếp theo: 300000000000000000000000000000 × 3 = 900000000000000000000000000000, rồi 900000000000000000000000000000 × 3 = 2700000000000000000000000000000."}],d3:[{i:`3
`,s:1,o:"4 7",y:"Square 3 has 2 ** 2 = 4 grains. Total: 1 + 2 + 4 = 7.",yv:"Ô 3 có 2 ** 2 = 4 hạt gạo. Tổng: 1 + 2 + 4 = 7."},{i:`1
`,s:1,o:"1 1",y:"Square 1 has 1 grain, and that is the whole total so far.",yv:"Ô 1 có 1 hạt gạo, và đó cũng là toàn bộ tổng cho đến lúc này."},{i:`2
`,n:"square two",o:"2 3",y:"Square 2 has 2 ** 1 = 2 grains. Total: 1 + 2 = 3.",yv:"Ô 2 có 2 ** 1 = 2 hạt gạo. Tổng: 1 + 2 = 3.",nv:"ô thứ hai"},{i:`10
`,n:"square ten",o:"512 1023",y:"Square 10 has 2 ** 9 = 512 grains. Total: 1 + 2 + 4 + … + 512 = 1023, one less than 2 × 512.",yv:"Ô 10 có 2 ** 9 = 512 hạt gạo. Tổng: 1 + 2 + 4 + … + 512 = 1023, ít hơn 2 × 512 đúng 1.",nv:"ô thứ mười"},{i:`32
`,n:"half the board",o:"2147483648 4294967295",y:"Square 32 has 2 ** 31 = 2147483648 grains. Total: 1 + 2 + 4 + … + 2147483648 = 4294967295, one less than 2 × 2147483648.",yv:"Ô 32 có 2 ** 31 = 2147483648 hạt gạo. Tổng: 1 + 2 + 4 + … + 2147483648 = 4294967295, ít hơn 2 × 2147483648 đúng 1.",nv:"nửa bàn cờ"},{i:`64
`,n:"the last square",o:"9223372036854775808 18446744073709551615",y:"Square 64 has 2 ** 63 = 9223372036854775808 grains. Total: 1 + 2 + 4 + … + 9223372036854775808 = 18446744073709551615, one less than 2 × 9223372036854775808.",yv:"Ô 64 có 2 ** 63 = 9223372036854775808 hạt gạo. Tổng: 1 + 2 + 4 + … + 9223372036854775808 = 18446744073709551615, ít hơn 2 × 9223372036854775808 đúng 1.",nv:"ô cuối cùng"},{i:`5
`,n:"square five",o:"16 31",y:"Square 5 has 2 ** 4 = 16 grains. Total: 1 + 2 + 4 + … + 16 = 31, one less than 2 × 16.",yv:"Ô 5 có 2 ** 4 = 16 hạt gạo. Tổng: 1 + 2 + 4 + … + 16 = 31, ít hơn 2 × 16 đúng 1.",nv:"ô thứ năm"},{i:` +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4 7",y:"Square 3 has 2 ** 2 = 4 grains. Total: 1 + 2 + 4 = 7.",yv:"Ô 3 có 2 ** 2 = 4 hạt gạo. Tổng: 1 + 2 + 4 = 7."},{i:`12a
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`100
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"633825300114114700748351602688 1267650600228229401496703205375",y:"Square 100 has 2 ** 99 = 633825300114114700748351602688 grains. Total: 1 + 2 + 4 + … + 633825300114114700748351602688 = 1267650600228229401496703205375, one less than 2 × 633825300114114700748351602688.",yv:"Ô 100 có 2 ** 99 = 633825300114114700748351602688 hạt gạo. Tổng: 1 + 2 + 4 + … + 633825300114114700748351602688 = 1267650600228229401496703205375, ít hơn 2 × 633825300114114700748351602688 đúng 1."}],d4:[{i:`2
6
18
`,s:1,o:"UP",y:"6 × 6 = 36 and 2 × 18 = 36: the same, so it is a GP with ratio 3. 6 > 2, so it grows: UP.",yv:"6 × 6 = 36 và 2 × 18 = 36: bằng nhau, nên đây là cấp số nhân với công bội 3. 6 > 2, nên nó tăng: UP."},{i:`8
4
2
`,s:1,o:"DOWN",y:"4 × 4 = 16 and 8 × 2 = 16: the same, so it is a GP with ratio 1/2. 4 < 8, so it gets smaller: DOWN.",yv:"4 × 4 = 16 và 8 × 2 = 16: bằng nhau, nên đây là cấp số nhân với công bội 1/2. 4 < 8, nên nó giảm: DOWN."},{i:`5
5
5
`,n:"all the same",o:"SAME",y:"5 × 5 = 25 and 5 × 5 = 25: the same, so it is a GP with ratio 1. Every number is the same: SAME.",yv:"5 × 5 = 25 và 5 × 5 = 25: bằng nhau, nên đây là cấp số nhân với công bội 1. Số nào cũng như nhau: SAME.",nv:"tất cả bằng nhau"},{i:`4
6
9
`,n:"a ratio of 1.5",o:"UP",y:"6 × 6 = 36 and 4 × 9 = 36: the same, so it is a GP with ratio 3/2. 6 > 4, so it grows: UP.",yv:"6 × 6 = 36 và 4 × 9 = 36: bằng nhau, nên đây là cấp số nhân với công bội 3/2. 6 > 4, nên nó tăng: UP.",nv:"công bội 1,5"},{i:`9
6
4
`,n:"shrinking by a fraction",o:"DOWN",y:"6 × 6 = 36 and 9 × 4 = 36: the same, so it is a GP with ratio 2/3. 6 < 9, so it gets smaller: DOWN.",yv:"6 × 6 = 36 và 9 × 4 = 36: bằng nhau, nên đây là cấp số nhân với công bội 2/3. 6 < 9, nên nó giảm: DOWN.",nv:"giảm theo một phân số"},{i:`1
2
3
`,n:"an AP, not a GP",o:"NONE",y:"2 × 2 = 4, but 1 × 3 = 3. They are different, so it is not a GP: NONE.",yv:"2 × 2 = 4, nhưng 1 × 3 = 3. Hai số khác nhau, nên đây không phải cấp số nhân: NONE.",nv:"cấp số cộng, không phải cấp số nhân"},{i:`3
3
4
`,n:"almost the same",o:"NONE",y:"3 × 3 = 9, but 3 × 4 = 12. They are different, so it is not a GP: NONE.",yv:"3 × 3 = 9, nhưng 3 × 4 = 12. Hai số khác nhau, nên đây không phải cấp số nhân: NONE.",nv:"gần như bằng nhau"},{i:`1
1000
1000000
`,n:"a giant ratio",o:"UP",y:"1000 × 1000 = 1000000 and 1 × 1000000 = 1000000: the same, so it is a GP with ratio 1000. 1000 > 1, so it grows: UP.",yv:"1000 × 1000 = 1000000 và 1 × 1000000 = 1000000: bằng nhau, nên đây là cấp số nhân với công bội 1000. 1000 > 1, nên nó tăng: UP.",nv:"một công bội khổng lồ"},{i:`2
4
6
`,n:"another AP",o:"NONE",y:"4 × 4 = 16, but 2 × 6 = 12. They are different, so it is not a GP: NONE.",yv:"4 × 4 = 16, nhưng 2 × 6 = 12. Hai số khác nhau, nên đây không phải cấp số nhân: NONE.",nv:"lại một cấp số cộng"},{i:`2
-6
18
`,n:"a negative ratio",o:"ZIGZAG",y:"-6 × (-6) = 36 and 2 × 18 = 36: the same, so it is a GP with ratio -3. A negative ratio changes the sign at every step: ZIGZAG.",yv:"-6 × (-6) = 36 và 2 × 18 = 36: bằng nhau, nên đây là cấp số nhân với công bội -3. Công bội âm làm đổi dấu ở mỗi bước: ZIGZAG.",nv:"công bội âm"},{i:`-4
2
-1
`,n:"a zigzag that shrinks",o:"ZIGZAG",y:"2 × 2 = 4 and -4 × (-1) = 4: the same, so it is a GP with ratio -1/2. A negative ratio changes the sign at every step: ZIGZAG.",yv:"2 × 2 = 4 và -4 × (-1) = 4: bằng nhau, nên đây là cấp số nhân với công bội -1/2. Công bội âm làm đổi dấu ở mỗi bước: ZIGZAG.",nv:"zigzag nhỏ dần"},{i:`-2
-6
-18
`,n:"negative, getting smaller",o:"DOWN",y:"-6 × (-6) = 36 and -2 × (-18) = 36: the same, so it is a GP with ratio 3. -6 < -2, so it gets smaller: DOWN.",yv:"-6 × (-6) = 36 và -2 × (-18) = 36: bằng nhau, nên đây là cấp số nhân với công bội 3. -6 < -2, nên nó giảm: DOWN.",nv:"số âm, giảm dần"},{i:`-18
-6
-2
`,n:"negative, growing",o:"UP",y:"-6 × (-6) = 36 and -18 × (-2) = 36: the same, so it is a GP with ratio 1/3. -6 > -18, so it grows: UP.",yv:"-6 × (-6) = 36 và -18 × (-2) = 36: bằng nhau, nên đây là cấp số nhân với công bội 1/3. -6 > -18, nên nó tăng: UP.",nv:"số âm, tăng dần"},{i:`-5
-5
-5
`,n:"negative, all the same",o:"SAME",y:"-5 × (-5) = 25 and -5 × (-5) = 25: the same, so it is a GP with ratio 1. Every number is the same: SAME.",yv:"-5 × (-5) = 25 và -5 × (-5) = 25: bằng nhau, nên đây là cấp số nhân với công bội 1. Số nào cũng như nhau: SAME.",nv:"số âm, tất cả bằng nhau"},{i:`2
6
-18
`,n:"the last sign is wrong",o:"NONE",y:"6 × 6 = 36, but 2 × (-18) = -36. They are different, so it is not a GP: NONE.",yv:"6 × 6 = 36, nhưng 2 × (-18) = -36. Hai số khác nhau, nên đây không phải cấp số nhân: NONE.",nv:"số cuối sai dấu"},{i:`0
0
0
`,n:"only zeros",o:"NONE",y:"One of the numbers is 0, and then the answer is always NONE.",yv:"Có một số bằng 0, và khi đó đáp án luôn là NONE.",nv:"toàn số 0"},{i:`0
0
5
`,n:"zeros, then a number",o:"NONE",y:"One of the numbers is 0, and then the answer is always NONE.",yv:"Có một số bằng 0, và khi đó đáp án luôn là NONE.",nv:"hai số 0 rồi một số khác"},{i:`5
0
0
`,n:"a number, then zeros",o:"NONE",y:"One of the numbers is 0, and then the answer is always NONE.",yv:"Có một số bằng 0, và khi đó đáp án luôn là NONE.",nv:"một số rồi hai số 0"},{i:`-5
0
0
`,n:"a negative number, then zeros",o:"NONE",y:"One of the numbers is 0, and then the answer is always NONE.",yv:"Có một số bằng 0, và khi đó đáp án luôn là NONE.",nv:"một số âm rồi hai số 0"},{i:` +02
006 
 +018
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"UP",y:"6 × 6 = 36 and 2 × 18 = 36: the same, so it is a GP with ratio 3. 6 > 2, so it grows: UP.",yv:"6 × 6 = 36 và 2 × 18 = 36: bằng nhau, nên đây là cấp số nhân với công bội 3. 6 > 2, nên nó tăng: UP."},{i:`3+4
6
18
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
6
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
6
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`900000000000000000000000000000
300000000000000000000000000000
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"DOWN",y:"300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 and 900000000000000000000000000000 × 100000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000: the same, so it is a GP with ratio 1/3. 300000000000000000000000000000 < 900000000000000000000000000000, so it gets smaller: DOWN.",yv:"300000000000000000000000000000 × 300000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000 và 900000000000000000000000000000 × 100000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000: bằng nhau, nên đây là cấp số nhân với công bội 1/3. 300000000000000000000000000000 < 900000000000000000000000000000, nên nó giảm: DOWN."}],d5:[{i:`8
`,s:1,o:"3 7",y:"The teams halve every round: 8 → 4 → 2 → 1. That is 3 rounds. Every match sends one team home, and 8 − 1 = 7 teams go home: 7 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 8 → 4 → 2 → 1. Đó là 3 vòng. Mỗi trận đưa một đội về nhà, và có 8 − 1 = 7 đội phải về: 7 trận."},{i:`1
`,s:1,o:"0 0",y:"With only one team, it wins the cup without playing: 0 rounds and 0 matches.",yv:"Chỉ có một đội, nên đội đó giành cúp mà không cần thi đấu: 0 vòng và 0 trận."},{i:`2
`,n:"just a final",o:"1 1",y:"The teams halve every round: 2 → 1. That is 1 round. Every match sends one team home, and 2 − 1 = 1 teams go home: 1 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 2 → 1. Đó là 1 vòng. Mỗi trận đưa một đội về nhà, và có 2 − 1 = 1 đội phải về: 1 trận.",nv:"chỉ có trận chung kết"},{i:`4
`,n:"semi-finals",o:"2 3",y:"The teams halve every round: 4 → 2 → 1. That is 2 rounds. Every match sends one team home, and 4 − 1 = 3 teams go home: 3 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 4 → 2 → 1. Đó là 2 vòng. Mỗi trận đưa một đội về nhà, và có 4 − 1 = 3 đội phải về: 3 trận.",nv:"bán kết"},{i:`64
`,n:"sixty-four teams",o:"6 63",y:"The teams halve every round: 64 → 32 → 16 → … → 1. That is 6 rounds. Every match sends one team home, and 64 − 1 = 63 teams go home: 63 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 64 → 32 → 16 → … → 1. Đó là 6 vòng. Mỗi trận đưa một đội về nhà, và có 64 − 1 = 63 đội phải về: 63 trận.",nv:"sáu mươi bốn đội"},{i:`1024
`,n:"a thousand teams",o:"10 1023",y:"The teams halve every round: 1024 → 512 → 256 → … → 1. That is 10 rounds. Every match sends one team home, and 1024 − 1 = 1023 teams go home: 1023 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 1024 → 512 → 256 → … → 1. Đó là 10 vòng. Mỗi trận đưa một đội về nhà, và có 1024 − 1 = 1023 đội phải về: 1023 trận.",nv:"khoảng một nghìn đội"},{i:`1073741824
`,n:"a billion teams",o:"30 1073741823",y:"The teams halve every round: 1073741824 → 536870912 → 268435456 → … → 1. That is 30 rounds. Every match sends one team home, and 1073741824 − 1 = 1073741823 teams go home: 1073741823 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 1073741824 → 536870912 → 268435456 → … → 1. Đó là 30 vòng. Mỗi trận đưa một đội về nhà, và có 1073741824 − 1 = 1073741823 đội phải về: 1073741823 trận.",nv:"khoảng một tỉ đội"},{i:` +08
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3 7",y:"The teams halve every round: 8 → 4 → 2 → 1. That is 3 rounds. Every match sends one team home, and 8 − 1 = 7 teams go home: 7 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 8 → 4 → 2 → 1. Đó là 3 vòng. Mỗi trận đưa một đội về nhà, và có 8 − 1 = 7 đội phải về: 7 trận."},{i:`-
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1267650600228229401496703205376
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"100 1267650600228229401496703205375",y:"The teams halve every round: 1267650600228229401496703205376 → 633825300114114700748351602688 → 316912650057057350374175801344 → … → 1. That is 100 rounds. Every match sends one team home, and 1267650600228229401496703205376 − 1 = 1267650600228229401496703205375 teams go home: 1267650600228229401496703205375 matches.",yv:"Số đội giảm một nửa sau mỗi vòng: 1267650600228229401496703205376 → 633825300114114700748351602688 → 316912650057057350374175801344 → … → 1. Đó là 100 vòng. Mỗi trận đưa một đội về nhà, và có 1267650600228229401496703205376 − 1 = 1267650600228229401496703205375 đội phải về: 1267650600228229401496703205375 trận."}],d6:[{i:`81
3
`,s:1,o:"YES 4",y:"Dividing by 3 again and again: 81 → 27 → 9 → 3 → 1. We reach 1 after 4 divisions, so 81 = 3 ** 4.",yv:"Chia cho 3 hết lần này đến lần khác: 81 → 27 → 9 → 3 → 1. Ta đến được 1 sau 4 lần chia, nên 81 = 3 ** 4."},{i:`12
2
`,s:1,o:"NO",y:"Dividing by 2 again and again: 12 → 6 → 3. Then 3 does not divide by 2, and it is not 1: NO.",yv:"Chia cho 2 hết lần này đến lần khác: 12 → 6 → 3. Đến đây 3 không chia hết cho 2, và nó không phải là 1: NO."},{i:`1
5
`,n:"one is a power too",o:"YES 0",y:"1 = 5 ** 0, so it is a power of 5: YES 0.",yv:"1 = 5 ** 0, nên nó là một lũy thừa của 5: YES 0.",nv:"1 cũng là một lũy thừa"},{i:`2
2
`,n:"q itself",o:"YES 1",y:"Dividing by 2 again and again: 2 → 1. We reach 1 after 1 division, so 2 = 2 ** 1.",yv:"Chia cho 2 hết lần này đến lần khác: 2 → 1. Ta đến được 1 sau 1 lần chia, nên 2 = 2 ** 1.",nv:"chính là q"},{i:`1024
2
`,n:"two to the tenth",o:"YES 10",y:"Dividing by 2 again and again: 1024 → 512 → 256 → … → 1. We reach 1 after 10 divisions, so 1024 = 2 ** 10.",yv:"Chia cho 2 hết lần này đến lần khác: 1024 → 512 → 256 → … → 1. Ta đến được 1 sau 10 lần chia, nên 1024 = 2 ** 10.",nv:"2 mũ 10"},{i:`1000000000000000000
10
`,n:"a quintillion",o:"YES 18",y:"Dividing by 10 again and again: 1000000000000000000 → 100000000000000000 → 10000000000000000 → … → 1. We reach 1 after 18 divisions, so 1000000000000000000 = 10 ** 18.",yv:"Chia cho 10 hết lần này đến lần khác: 1000000000000000000 → 100000000000000000 → 10000000000000000 → … → 1. Ta đến được 1 sau 18 lần chia, nên 1000000000000000000 = 10 ** 18.",nv:"một tỉ tỉ"},{i:`1000000000000000000
100
`,n:"a quintillion, by hundreds",o:"YES 9",y:"Dividing by 100 again and again: 1000000000000000000 → 10000000000000000 → 100000000000000 → … → 1. We reach 1 after 9 divisions, so 1000000000000000000 = 100 ** 9.",yv:"Chia cho 100 hết lần này đến lần khác: 1000000000000000000 → 10000000000000000 → 100000000000000 → … → 1. Ta đến được 1 sau 9 lần chia, nên 1000000000000000000 = 100 ** 9.",nv:"một tỉ tỉ, chia cho 100"},{i:`99
3
`,n:"almost",o:"NO",y:"Dividing by 3 again and again: 99 → 33 → 11. Then 11 does not divide by 3, and it is not 1: NO.",yv:"Chia cho 3 hết lần này đến lần khác: 99 → 33 → 11. Đến đây 11 không chia hết cho 3, và nó không phải là 1: NO.",nv:"suýt nữa thì đúng"},{i:`7
2
`,n:"an odd number",o:"NO",y:"7 does not divide evenly by 2, and it is not 1: NO.",yv:"7 không chia hết cho 2, và nó không phải là 1: NO.",nv:"một số lẻ"},{i:`0
3
`,n:"zero is not a power",o:"NO",y:"The powers of 3 are 1, 3, 9 and so on. None of them is 0: NO.",yv:"Các lũy thừa của 3 là 1, 3, 9, … Không có lũy thừa nào bằng 0: NO.",nv:"số 0 không phải lũy thừa"},{i:`-8
2
`,n:"a power with a minus",o:"NO",y:"The powers of 2 are 1, 2, 4 and so on. None of them is negative: NO.",yv:"Các lũy thừa của 2 là 1, 2, 4, … Không có lũy thừa nào là số âm: NO.",nv:"một lũy thừa có dấu trừ"},{i:`-1
5
`,n:"minus one",o:"NO",y:"The powers of 5 are 1, 5, 25 and so on. None of them is negative: NO.",yv:"Các lũy thừa của 5 là 1, 5, 25, … Không có lũy thừa nào là số âm: NO.",nv:"trừ một"},{i:` +081
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES 4",y:"Dividing by 3 again and again: 81 → 27 → 9 → 3 → 1. We reach 1 after 4 divisions, so 81 = 3 ** 4.",yv:"Chia cho 3 hết lần này đến lần khác: 81 → 27 → 9 → 3 → 1. Ta đến được 1 sau 4 lần chia, nên 81 = 3 ** 4."},{i:`7x
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`81
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`81
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
10
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES 30",y:"Dividing by 10 again and again: 1000000000000000000000000000000 → 100000000000000000000000000000 → 10000000000000000000000000000 → … → 1. We reach 1 after 30 divisions, so 1000000000000000000000000000000 = 10 ** 30.",yv:"Chia cho 10 hết lần này đến lần khác: 1000000000000000000000000000000 → 100000000000000000000000000000 → 10000000000000000000000000000 → … → 1. Ta đến được 1 sau 30 lần chia, nên 1000000000000000000000000000000 = 10 ** 30."},{i:`1000000000000000000000000000001
10
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"1000000000000000000000000000001 does not divide evenly by 10, and it is not 1: NO.",yv:"1000000000000000000000000000001 không chia hết cho 10, và nó không phải là 1: NO."}],d7:[{i:`24
`,s:1,o:"3 3",y:"24 → 12 → 6 → 3: that is 3 cuts, and 3 is odd, so Bit stops.",yv:"24 → 12 → 6 → 3: đó là 3 lần cắt, và 3 là số lẻ, nên Bit dừng lại."},{i:`7
`,s:1,o:"0 7",y:"7 is already odd, so Bit makes no cuts: 0 cuts and 7 metres.",yv:"7 đã là số lẻ, nên Bit không cắt lần nào: 0 lần cắt và 7 mét."},{i:`1
`,n:"one metre",o:"0 1",y:"1 is already odd, so Bit makes no cuts: 0 cuts and 1 metres.",yv:"1 đã là số lẻ, nên Bit không cắt lần nào: 0 lần cắt và 1 mét.",nv:"một mét"},{i:`2
`,n:"two metres",o:"1 1",y:"2 → 1: that is 1 cut, and 1 is odd, so Bit stops.",yv:"2 → 1: đó là 1 lần cắt, và 1 là số lẻ, nên Bit dừng lại.",nv:"hai mét"},{i:`1024
`,n:"a power of two",o:"10 1",y:"1024 → 512 → 256 → … → 1: that is 10 cuts, and 1 is odd, so Bit stops.",yv:"1024 → 512 → 256 → … → 1: đó là 10 lần cắt, và 1 là số lẻ, nên Bit dừng lại.",nv:"một lũy thừa của 2"},{i:`1000000000000000000
`,n:"a giant rope",o:"18 3814697265625",y:"1000000000000000000 → 500000000000000000 → 250000000000000000 → … → 3814697265625: that is 18 cuts, and 3814697265625 is odd, so Bit stops.",yv:"1000000000000000000 → 500000000000000000 → 250000000000000000 → … → 3814697265625: đó là 18 lần cắt, và 3814697265625 là số lẻ, nên Bit dừng lại.",nv:"một sợi dây khổng lồ"},{i:`96
`,n:"ninety-six metres",o:"5 3",y:"96 → 48 → 24 → … → 3: that is 5 cuts, and 3 is odd, so Bit stops.",yv:"96 → 48 → 24 → … → 3: đó là 5 lần cắt, và 3 là số lẻ, nên Bit dừng lại.",nv:"chín mươi sáu mét"},{i:`6
`,n:"six metres",o:"1 3",y:"6 → 3: that is 1 cut, and 3 is odd, so Bit stops.",yv:"6 → 3: đó là 1 lần cắt, và 3 là số lẻ, nên Bit dừng lại.",nv:"sáu mét"},{i:` +024
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3 3",y:"24 → 12 → 6 → 3: that is 3 cuts, and 3 is odd, so Bit stops.",yv:"24 → 12 → 6 → 3: đó là 3 lần cắt, và 3 là số lẻ, nên Bit dừng lại."},{i:`one
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`950737950171172051122527404032
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"98 3",y:"950737950171172051122527404032 → 475368975085586025561263702016 → 237684487542793012780631851008 → … → 3: that is 98 cuts, and 3 is odd, so Bit stops.",yv:"950737950171172051122527404032 → 475368975085586025561263702016 → 237684487542793012780631851008 → … → 3: đó là 98 lần cắt, và 3 là số lẻ, nên Bit dừng lại."}],d8:[{i:`3
20
`,s:1,o:"3",y:"Doubling: 3 → 6 → 12 → 24. After 2 hours there are 12, fewer than 20. After 3 hours there are 24, at least 20.",yv:"Nhân đôi: 3 → 6 → 12 → 24. Sau 2 giờ có 12 con, ít hơn 20. Sau 3 giờ có 24 con, ít nhất là 20."},{i:`5
5
`,s:1,o:"0",y:"The colony already has 5 bacteria, which is at least 5: 0 hours.",yv:"Đàn vi khuẩn đã có 5 con, ít nhất là 5: 0 giờ."},{i:`3
24
`,n:"exactly enough",o:"3",y:"Doubling: 3 → 6 → 12 → 24. After 2 hours there are 12, fewer than 24. After 3 hours there are 24, at least 24.",yv:"Nhân đôi: 3 → 6 → 12 → 24. Sau 2 giờ có 12 con, ít hơn 24. Sau 3 giờ có 24 con, ít nhất là 24.",nv:"vừa đủ"},{i:`3
25
`,n:"one too many",o:"4",y:"Doubling: 3 → 6 → 12 → 24 → 48. After 3 hours there are 24, fewer than 25. After 4 hours there are 48, at least 25.",yv:"Nhân đôi: 3 → 6 → 12 → 24 → 48. Sau 3 giờ có 24 con, ít hơn 25. Sau 4 giờ có 48 con, ít nhất là 25.",nv:"nhiều hơn đúng một con"},{i:`1
1000000000000000000
`,n:"a giant show",o:"60",y:"Doubling: 1 → 2 → 4 → … → 1152921504606846976. After 59 hours there are 576460752303423488, fewer than 1000000000000000000. After 60 hours there are 1152921504606846976, at least 1000000000000000000.",yv:"Nhân đôi: 1 → 2 → 4 → … → 1152921504606846976. Sau 59 giờ có 576460752303423488 con, ít hơn 1000000000000000000. Sau 60 giờ có 1152921504606846976 con, ít nhất là 1000000000000000000.",nv:"một buổi trình diễn khổng lồ"},{i:`1000
1
`,n:"already enough",o:"0",y:"The colony already has 1000 bacteria, which is at least 1: 0 hours.",yv:"Đàn vi khuẩn đã có 1000 con, ít nhất là 1: 0 giờ.",nv:"đã đủ sẵn"},{i:`7
8
`,n:"one hour",o:"1",y:"Doubling: 7 → 14. After 0 hours there are 7, fewer than 8. After 1 hour there are 14, at least 8.",yv:"Nhân đôi: 7 → 14. Sau 0 giờ có 7 con, ít hơn 8. Sau 1 giờ có 14 con, ít nhất là 8.",nv:"một giờ"},{i:`1
1024
`,n:"a power of two",o:"10",y:"Doubling: 1 → 2 → 4 → … → 1024. After 9 hours there are 512, fewer than 1024. After 10 hours there are 1024, at least 1024.",yv:"Nhân đôi: 1 → 2 → 4 → … → 1024. Sau 9 giờ có 512 con, ít hơn 1024. Sau 10 giờ có 1024 con, ít nhất là 1024.",nv:"một lũy thừa của 2"},{i:`5
0
`,n:"no light show at all",o:"0",y:"The colony already has 5 bacteria, which is at least 0: 0 hours.",yv:"Đàn vi khuẩn đã có 5 con, ít nhất là 0: 0 giờ.",nv:"không có buổi trình diễn nào"},{i:` +03
0020 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"Doubling: 3 → 6 → 12 → 24. After 2 hours there are 12, fewer than 20. After 3 hours there are 24, at least 20.",yv:"Nhân đôi: 3 → 6 → 12 → 24. Sau 2 giờ có 12 con, ít hơn 20. Sau 3 giờ có 24 con, ít nhất là 20."},{i:`ten
20
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"100",y:"Doubling: 1 → 2 → 4 → … → 1267650600228229401496703205376. After 99 hours there are 633825300114114700748351602688, fewer than 1000000000000000000000000000000. After 100 hours there are 1267650600228229401496703205376, at least 1000000000000000000000000000000.",yv:"Nhân đôi: 1 → 2 → 4 → … → 1267650600228229401496703205376. Sau 99 giờ có 633825300114114700748351602688 con, ít hơn 1000000000000000000000000000000. Sau 100 giờ có 1267650600228229401496703205376 con, ít nhất là 1000000000000000000000000000000."}],d9:[{i:`100
2
`,s:1,o:"121",y:"Each year adds a tenth, rounded down: 100 → 110 → 121. After 2 years the dragon has 121 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 100 → 110 → 121. Sau 2 năm con rồng có 121 đồng."},{i:`9
5
`,s:1,o:"9",y:"9 // 10 = 0, so the bank adds nothing, year after year: still 9 coins.",yv:"9 // 10 = 0, nên năm này qua năm khác ngân hàng không cộng thêm gì: vẫn là 9 đồng."},{i:`1000
1
`,n:"one year",o:"1100",y:"Each year adds a tenth, rounded down: 1000 → 1100. After 1 year the dragon has 1100 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 1000 → 1100. Sau 1 năm con rồng có 1100 đồng.",nv:"một năm"},{i:`1000
0
`,n:"no time at all",o:"1000",y:"No years pass, so the dragon still has 1000 coins.",yv:"Không có năm nào trôi qua, nên con rồng vẫn có 1000 đồng.",nv:"không có thời gian trôi qua"},{i:`1000000
100
`,n:"a hundred years",o:"13780576311",y:"Each year adds a tenth, rounded down: 1000000 → 1100000 → 1210000 → … → 13780576311. After 100 years the dragon has 13780576311 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 1000000 → 1100000 → 1210000 → … → 13780576311. Sau 100 năm con rồng có 13780576311 đồng.",nv:"một trăm năm"},{i:`10
3
`,n:"tiny growth",o:"13",y:"Each year adds a tenth, rounded down: 10 → 11 → 12 → 13. After 3 years the dragon has 13 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 10 → 11 → 12 → 13. Sau 3 năm con rồng có 13 đồng.",nv:"tăng rất ít"},{i:`19
4
`,n:"a slow start",o:"26",y:"Each year adds a tenth, rounded down: 19 → 20 → 22 → 24 → 26. After 4 years the dragon has 26 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 19 → 20 → 22 → 24 → 26. Sau 4 năm con rồng có 26 đồng.",nv:"khởi đầu chậm chạp"},{i:`12345
10
`,n:"ten years",o:"32011",y:"Each year adds a tenth, rounded down: 12345 → 13579 → 14936 → … → 32011. After 10 years the dragon has 32011 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 12345 → 13579 → 14936 → … → 32011. Sau 10 năm con rồng có 32011 đồng.",nv:"mười năm"},{i:`0
50
`,n:"an empty bank account",o:"0",y:"0 // 10 = 0, so the bank adds nothing, year after year: still 0 coins.",yv:"0 // 10 = 0, nên năm này qua năm khác ngân hàng không cộng thêm gì: vẫn là 0 đồng.",nv:"tài khoản trống rỗng"},{i:`-100
2
`,n:"the dragon is in debt",o:"-121",y:"Each year adds a tenth, rounded down: -100 → -110 → -121. After 2 years the dragon owes 121 coins: -121.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: -100 → -110 → -121. Sau 2 năm con rồng nợ 121 đồng: -121.",nv:"con rồng đang nợ"},{i:`-5
3
`,n:"a small debt grows, too",o:"-8",y:"Each year adds a tenth, rounded down: -5 → -6 → -7 → -8. After 3 years the dragon owes 8 coins: -8.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: -5 → -6 → -7 → -8. Sau 3 năm con rồng nợ 8 đồng: -8.",nv:"khoản nợ nhỏ cũng tăng"},{i:` +0100
002 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"121",y:"Each year adds a tenth, rounded down: 100 → 110 → 121. After 2 years the dragon has 121 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 100 → 110 → 121. Sau 2 năm con rồng có 121 đồng."},{i:`12a
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`100
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`100
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
10
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"2593742460100000000000000000000",y:"Each year adds a tenth, rounded down: 1000000000000000000000000000000 → 1100000000000000000000000000000 → 1210000000000000000000000000000 → … → 2593742460100000000000000000000. After 10 years the dragon has 2593742460100000000000000000000 coins.",yv:"Mỗi năm cộng thêm một phần mười, làm tròn xuống: 1000000000000000000000000000000 → 1100000000000000000000000000000 → 1210000000000000000000000000000 → … → 2593742460100000000000000000000. Sau 10 năm con rồng có 2593742460100000000000000000000 đồng."}],d10:[{i:`96
2
5
`,s:1,o:"6",y:"From night 1 to night 5 there are 4 nights of multiplying by 2: × 2 ** 4 = × 16 in total. Undo it: 96 ÷ 16 = 6.",yv:"Từ đêm 1 đến đêm 5 có 4 đêm nhân với 2: tổng cộng là × 2 ** 4 = × 16. Gỡ ngược lại: 96 ÷ 16 = 6."},{i:`7
10
1
`,s:1,o:"7",y:"Night 1 is the night we know, so the first term is 7 itself.",yv:"Đêm 1 chính là đêm ta đã biết, nên số hạng đầu tiên là chính 7."},{i:`1000000000000000000
10
19
`,n:"all the way back to 1",o:"1",y:"From night 1 to night 19 there are 18 nights of multiplying by 10: × 10 ** 18 = × 1000000000000000000 in total. Undo it: 1000000000000000000 ÷ 1000000000000000000 = 1.",yv:"Từ đêm 1 đến đêm 19 có 18 đêm nhân với 10: tổng cộng là × 10 ** 18 = × 1000000000000000000. Gỡ ngược lại: 1000000000000000000 ÷ 1000000000000000000 = 1.",nv:"lùi hẳn về 1"},{i:`81
3
5
`,n:"powers of three",o:"1",y:"From night 1 to night 5 there are 4 nights of multiplying by 3: × 3 ** 4 = × 81 in total. Undo it: 81 ÷ 81 = 1.",yv:"Từ đêm 1 đến đêm 5 có 4 đêm nhân với 3: tổng cộng là × 3 ** 4 = × 81. Gỡ ngược lại: 81 ÷ 81 = 1.",nv:"lũy thừa của 3"},{i:`6
2
2
`,n:"one night back",o:"3",y:"From night 1 to night 2 there are 1 night of multiplying by 2: × 2 ** 1 = × 2 in total. Undo it: 6 ÷ 2 = 3.",yv:"Từ đêm 1 đến đêm 2 có 1 đêm nhân với 2: tổng cộng là × 2 ** 1 = × 2. Gỡ ngược lại: 6 ÷ 2 = 3.",nv:"lùi một đêm"},{i:`1024
2
11
`,n:"eleven nights",o:"1",y:"From night 1 to night 11 there are 10 nights of multiplying by 2: × 2 ** 10 = × 1024 in total. Undo it: 1024 ÷ 1024 = 1.",yv:"Từ đêm 1 đến đêm 11 có 10 đêm nhân với 2: tổng cộng là × 2 ** 10 = × 1024. Gỡ ngược lại: 1024 ÷ 1024 = 1.",nv:"mười một đêm"},{i:`5000
10
4
`,n:"thousands",o:"5",y:"From night 1 to night 4 there are 3 nights of multiplying by 10: × 10 ** 3 = × 1000 in total. Undo it: 5000 ÷ 1000 = 5.",yv:"Từ đêm 1 đến đêm 4 có 3 đêm nhân với 10: tổng cộng là × 10 ** 3 = × 1000. Gỡ ngược lại: 5000 ÷ 1000 = 5.",nv:"hàng nghìn"},{i:`-96
2
5
`,n:"a negative number",o:"-6",y:"From night 1 to night 5 there are 4 nights of multiplying by 2: × 2 ** 4 = × 16 in total. Undo it: -96 ÷ 16 = -6.",yv:"Từ đêm 1 đến đêm 5 có 4 đêm nhân với 2: tổng cộng là × 2 ** 4 = × 16. Gỡ ngược lại: -96 ÷ 16 = -6.",nv:"một số âm"},{i:`96
-2
5
`,n:"a negative ratio",o:"6",y:"From night 1 to night 5 there are 4 nights of multiplying by -2: × (-2) ** 4 = × 16 in total. Undo it: 96 ÷ 16 = 6.",yv:"Từ đêm 1 đến đêm 5 có 4 đêm nhân với -2: tổng cộng là × (-2) ** 4 = × 16. Gỡ ngược lại: 96 ÷ 16 = 6.",nv:"công bội âm"},{i:`-96
-2
6
`,n:"both are negative",o:"3",y:"From night 1 to night 6 there are 5 nights of multiplying by -2: × (-2) ** 5 = × (-32) in total. Undo it: -96 ÷ (-32) = 3.",yv:"Từ đêm 1 đến đêm 6 có 5 đêm nhân với -2: tổng cộng là × (-2) ** 5 = × (-32). Gỡ ngược lại: -96 ÷ (-32) = 3.",nv:"cả hai đều âm"},{i:`0
7
12
`,n:"always zero",o:"0",y:"From night 1 to night 12 there are 11 nights of multiplying by 7: × 7 ** 11 = × 1977326743 in total. Undo it: 0 ÷ 1977326743 = 0.",yv:"Từ đêm 1 đến đêm 12 có 11 đêm nhân với 7: tổng cộng là × 7 ** 11 = × 1977326743. Gỡ ngược lại: 0 ÷ 1977326743 = 0.",nv:"luôn bằng 0"},{i:`9
-1
8
`,n:"a ratio of −1",o:"-9",y:"From night 1 to night 8 there are 7 nights of multiplying by -1: × (-1) ** 7 = × (-1) in total. Undo it: 9 ÷ (-1) = -9.",yv:"Từ đêm 1 đến đêm 8 có 7 đêm nhân với -1: tổng cộng là × (-1) ** 7 = × (-1). Gỡ ngược lại: 9 ÷ (-1) = -9.",nv:"công bội −1"},{i:` +096
002 
 +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"6",y:"From night 1 to night 5 there are 4 nights of multiplying by 2: × 2 ** 4 = × 16 in total. Undo it: 96 ÷ 16 = 6.",yv:"Từ đêm 1 đến đêm 5 có 4 đêm nhân với 2: tổng cộng là × 2 ** 4 = × 16. Gỡ ngược lại: 96 ÷ 16 = 6."},{i:`3+4
2
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`96
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`96
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`96
0
5
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"q"},{i:`1267650600228229401496703205376
2
101
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1",y:"From night 1 to night 101 there are 100 nights of multiplying by 2: × 2 ** 100 = × 1267650600228229401496703205376 in total. Undo it: 1267650600228229401496703205376 ÷ 1267650600228229401496703205376 = 1.",yv:"Từ đêm 1 đến đêm 101 có 100 đêm nhân với 2: tổng cộng là × 2 ** 100 = × 1267650600228229401496703205376. Gỡ ngược lại: 1267650600228229401496703205376 ÷ 1267650600228229401496703205376 = 1."}],d11:[{i:`2
3
`,s:1,o:"15",y:"Bit, then the new groups: 1 + 2 + 4 + 8 = 15.",yv:"Bit, rồi đến các nhóm mới: 1 + 2 + 4 + 8 = 15."},{i:`3
2
`,s:1,o:"13",y:"Bit, then the new groups: 1 + 3 + 9 = 13.",yv:"Bit, rồi đến các nhóm mới: 1 + 3 + 9 = 13."},{i:`1
5
`,n:"one friend each",o:"6",y:"Every minute just 1 new astronaut hears it: Bit + 5 = 6.",yv:"Mỗi phút chỉ có 1 phi hành gia mới nghe được: Bit + 5 = 6.",nv:"mỗi người kể cho một bạn"},{i:`10
1
`,n:"one minute",o:"11",y:"Bit, then the new groups: 1 + 10 = 11.",yv:"Bit, rồi đến các nhóm mới: 1 + 10 = 11.",nv:"một phút"},{i:`10
30
`,n:"a very busy station",o:"1111111111111111111111111111111",y:"Bit, then the new groups: 1 + 10 + 100 + … + 1000000000000000000000000000000 = 1111111111111111111111111111111.",yv:"Bit, rồi đến các nhóm mới: 1 + 10 + 100 + … + 1000000000000000000000000000000 = 1111111111111111111111111111111.",nv:"một trạm vũ trụ rất đông đúc"},{i:`2
30
`,n:"thirty minutes",o:"2147483647",y:"Bit, then the new groups: 1 + 2 + 4 + … + 1073741824 = 2147483647.",yv:"Bit, rồi đến các nhóm mới: 1 + 2 + 4 + … + 1073741824 = 2147483647.",nv:"ba mươi phút"},{i:`5
4
`,n:"five friends each",o:"781",y:"Bit, then the new groups: 1 + 5 + 25 + 125 + 625 = 781.",yv:"Bit, rồi đến các nhóm mới: 1 + 5 + 25 + 125 + 625 = 781.",nv:"mỗi người kể cho năm bạn"},{i:`7
0
`,n:"no time yet",o:"1",y:"No minutes have passed, so only Bit knows: 1.",yv:"Chưa có phút nào trôi qua, nên chỉ mình Bit biết: 1.",nv:"chưa có thời gian trôi qua"},{i:`0
5
`,n:"nobody passes it on",o:"1",y:"Nobody passes the rumor on, so only Bit knows it: 1.",yv:"Không ai kể lại tin đồn, nên chỉ mình Bit biết: 1.",nv:"không ai kể lại"},{i:`0
0
`,n:"no time and nobody to tell",o:"1",y:"No minutes have passed, so only Bit knows: 1.",yv:"Chưa có phút nào trôi qua, nên chỉ mình Bit biết: 1.",nv:"chưa có thời gian, cũng không kể cho ai"},{i:` +02
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"15",y:"Bit, then the new groups: 1 + 2 + 4 + 8 = 15.",yv:"Bit, rồi đến các nhóm mới: 1 + 2 + 4 + 8 = 15."},{i:`1,000
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000
10
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1001001001001001001001001001001",y:"Bit, then the new groups: 1 + 1000 + 1000000 + … + 1000000000000000000000000000000 = 1001001001001001001001001001001.",yv:"Bit, rồi đến các nhóm mới: 1 + 1000 + 1000000 + … + 1000000000000000000000000000000 = 1001001001001001001001001001001."}],d12:[{i:`20
`,s:1,o:"16",y:"16 is not more than 20, but the next power, 32, is too big. So the biggest box is 16.",yv:"16 không vượt quá 20, nhưng lũy thừa tiếp theo, 32, thì quá lớn. Vậy hộp lớn nhất là 16."},{i:`64
`,s:1,o:"64",y:"64 is itself a power of 2, so the biggest box is 64.",yv:"Chính 64 là một lũy thừa của 2, nên hộp lớn nhất là 64."},{i:`1
`,n:"one candy",o:"1",y:"1 is itself a power of 2, so the biggest box is 1.",yv:"Chính 1 là một lũy thừa của 2, nên hộp lớn nhất là 1.",nv:"một viên kẹo"},{i:`2
`,n:"two candies",o:"2",y:"2 is itself a power of 2, so the biggest box is 2.",yv:"Chính 2 là một lũy thừa của 2, nên hộp lớn nhất là 2.",nv:"hai viên kẹo"},{i:`3
`,n:"three candies",o:"2",y:"2 is not more than 3, but the next power, 4, is too big. So the biggest box is 2.",yv:"2 không vượt quá 3, nhưng lũy thừa tiếp theo, 4, thì quá lớn. Vậy hộp lớn nhất là 2.",nv:"ba viên kẹo"},{i:`1000000000000000000
`,n:"a quintillion candies",o:"576460752303423488",y:"576460752303423488 is not more than 1000000000000000000, but the next power, 1152921504606846976, is too big. So the biggest box is 576460752303423488.",yv:"576460752303423488 không vượt quá 1000000000000000000, nhưng lũy thừa tiếp theo, 1152921504606846976, thì quá lớn. Vậy hộp lớn nhất là 576460752303423488.",nv:"một tỉ tỉ viên kẹo"},{i:`1023
`,n:"just below 1024",o:"512",y:"512 is not more than 1023, but the next power, 1024, is too big. So the biggest box is 512.",yv:"512 không vượt quá 1023, nhưng lũy thừa tiếp theo, 1024, thì quá lớn. Vậy hộp lớn nhất là 512.",nv:"ngay dưới 1024"},{i:`1025
`,n:"just above 1024",o:"1024",y:"1024 is not more than 1025, but the next power, 2048, is too big. So the biggest box is 1024.",yv:"1024 không vượt quá 1025, nhưng lũy thừa tiếp theo, 2048, thì quá lớn. Vậy hộp lớn nhất là 1024.",nv:"ngay trên 1024"},{i:` +020
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"16",y:"16 is not more than 20, but the next power, 32, is too big. So the biggest box is 16.",yv:"16 không vượt quá 20, nhưng lũy thừa tiếp theo, 32, thì quá lớn. Vậy hộp lớn nhất là 16."},{i:`7x
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"633825300114114700748351602688",y:"633825300114114700748351602688 is not more than 1000000000000000000000000000000, but the next power, 1267650600228229401496703205376, is too big. So the biggest box is 633825300114114700748351602688.",yv:"633825300114114700748351602688 không vượt quá 1000000000000000000000000000000, nhưng lũy thừa tiếp theo, 1267650600228229401496703205376, thì quá lớn. Vậy hộp lớn nhất là 633825300114114700748351602688."},{i:`1267650600228229401496703205376
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1267650600228229401496703205376",y:"1267650600228229401496703205376 is itself a power of 2, so the biggest box is 1267650600228229401496703205376.",yv:"Chính 1267650600228229401496703205376 là một lũy thừa của 2, nên hộp lớn nhất là 1267650600228229401496703205376."}],d14:[{i:`3
-2
4
`,s:1,o:"NEGATIVE",y:"3 is positive. The negative ratio -2 flips the sign 3 times, an odd number, so it ends up flipped: NEGATIVE.",yv:"3 là số dương. Công bội âm -2 đổi dấu 3 lần, một số lẻ, nên cuối cùng dấu bị đổi: NEGATIVE."},{i:`-5
2
10
`,s:1,o:"NEGATIVE",y:"-5 is negative, and multiplying by the positive ratio 2 never changes the sign: NEGATIVE.",yv:"-5 là số âm, và nhân với công bội dương 2 không bao giờ làm đổi dấu: NEGATIVE."},{i:`3
-2
5
`,n:"an even number of flips",o:"POSITIVE",y:"3 is positive. The negative ratio -2 flips the sign 4 times, an even number, so the flips cancel out: POSITIVE.",yv:"3 là số dương. Công bội âm -2 đổi dấu 4 lần, một số chẵn, nên các lần đổi dấu triệt tiêu nhau: POSITIVE.",nv:"số lần đổi dấu là số chẵn"},{i:`7
4
1000000000
`,n:"all positive",o:"POSITIVE",y:"7 is positive, and multiplying by the positive ratio 4 never changes the sign: POSITIVE.",yv:"7 là số dương, và nhân với công bội dương 4 không bao giờ làm đổi dấu: POSITIVE.",nv:"toàn số dương"},{i:`-1
-1
1000000000
`,n:"flipping a lot",o:"POSITIVE",y:"-1 is negative. The negative ratio -1 flips the sign 999999999 times, an odd number, so it ends up flipped: POSITIVE.",yv:"-1 là số âm. Công bội âm -1 đổi dấu 999999999 lần, một số lẻ, nên cuối cùng dấu bị đổi: POSITIVE.",nv:"đổi dấu rất nhiều lần"},{i:`-1
-1
999999999
`,n:"flipping an even number of times",o:"NEGATIVE",y:"-1 is negative. The negative ratio -1 flips the sign 999999998 times, an even number, so the flips cancel out: NEGATIVE.",yv:"-1 là số âm. Công bội âm -1 đổi dấu 999999998 lần, một số chẵn, nên các lần đổi dấu triệt tiêu nhau: NEGATIVE.",nv:"đổi dấu một số chẵn lần"},{i:`2
-3
1
`,n:"the first term",o:"POSITIVE",y:"Term 1 is 2 itself: POSITIVE.",yv:"Số hạng 1 chính là 2: POSITIVE.",nv:"số hạng đầu tiên"},{i:`-100
100
1
`,n:"a negative first term",o:"NEGATIVE",y:"Term 1 is -100 itself: NEGATIVE.",yv:"Số hạng 1 chính là -100: NEGATIVE.",nv:"số hạng đầu tiên âm"},{i:`0
5
7
`,n:"a is zero",o:"ZERO",y:"0 times anything is 0, so every term is 0: ZERO.",yv:"0 nhân với số nào cũng bằng 0, nên mọi số hạng đều bằng 0: ZERO.",nv:"a bằng 0"},{i:`4
0
3
`,n:"q is zero",o:"ZERO",y:"The ratio is 0, so every term after the first is 0, and this is term 3: ZERO.",yv:"Công bội bằng 0, nên mọi số hạng sau số hạng đầu đều bằng 0, và đây là số hạng 3: ZERO.",nv:"q bằng 0"},{i:`-6
0
1
`,n:"q is zero, but this is term 1",o:"NEGATIVE",y:"Term 1 is -6 itself: NEGATIVE.",yv:"Số hạng 1 chính là -6: NEGATIVE.",nv:"q bằng 0, nhưng đây là số hạng 1"},{i:`0
-3
2
`,n:"zero times a negative number",o:"ZERO",y:"0 times anything is 0, so every term is 0: ZERO.",yv:"0 nhân với số nào cũng bằng 0, nên mọi số hạng đều bằng 0: ZERO.",nv:"0 nhân với số âm"},{i:`-6
0
1000000000
`,n:"zero for a long time",o:"ZERO",y:"The ratio is 0, so every term after the first is 0, and this is term 1000000000: ZERO.",yv:"Công bội bằng 0, nên mọi số hạng sau số hạng đầu đều bằng 0, và đây là số hạng 1000000000: ZERO.",nv:"bằng 0 rất lâu"},{i:` +03
-02
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"NEGATIVE",y:"3 is positive. The negative ratio -2 flips the sign 3 times, an odd number, so it ends up flipped: NEGATIVE.",yv:"3 là số dương. Công bội âm -2 đổi dấu 3 lần, một số lẻ, nên cuối cùng dấu bị đổi: NEGATIVE."},{i:`one
-2
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
-2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
-2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`-1000000000000000000000000000000
-1000000000000000000000000000000
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"POSITIVE",y:"-1000000000000000000000000000000 is negative. The negative ratio -1000000000000000000000000000000 flips the sign 999999999999999999999999999999 times, an odd number, so it ends up flipped: POSITIVE.",yv:"-1000000000000000000000000000000 là số âm. Công bội âm -1000000000000000000000000000000 đổi dấu 999999999999999999999999999999 lần, một số lẻ, nên cuối cùng dấu bị đổi: POSITIVE."},{i:`-1000000000000000000000000000000
-1000000000000000000000000000000
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NEGATIVE",y:"-1000000000000000000000000000000 is negative. The negative ratio -1000000000000000000000000000000 flips the sign 1000000000000000000000000000000 times, an even number, so the flips cancel out: NEGATIVE.",yv:"-1000000000000000000000000000000 là số âm. Công bội âm -1000000000000000000000000000000 đổi dấu 1000000000000000000000000000000 lần, một số chẵn, nên các lần đổi dấu triệt tiêu nhau: NEGATIVE."}],d13:[{i:`5
`,s:1,o:"2",y:"2 ** 5 = 32, which ends in 2.",yv:"2 ** 5 = 32, có chữ số cuối là 2."},{i:`4
`,s:1,o:"6",y:"2 ** 4 = 16, which ends in 6.",yv:"2 ** 4 = 16, có chữ số cuối là 6."},{i:`1
`,n:"the first power",o:"2",y:"2 ** 1 = 2, which ends in 2.",yv:"2 ** 1 = 2, có chữ số cuối là 2.",nv:"lũy thừa thứ nhất"},{i:`2
`,n:"the second power",o:"4",y:"2 ** 2 = 4, which ends in 4.",yv:"2 ** 2 = 4, có chữ số cuối là 4.",nv:"lũy thừa thứ hai"},{i:`3
`,n:"the third power",o:"8",y:"2 ** 3 = 8, which ends in 8.",yv:"2 ** 3 = 8, có chữ số cuối là 8.",nv:"lũy thừa thứ ba"},{i:`10
`,n:"two to the tenth",o:"4",y:"2 ** 10 = 1024, which ends in 4.",yv:"2 ** 10 = 1024, có chữ số cuối là 4.",nv:"2 mũ 10"},{i:`1000000000
`,n:"a billion",o:"6",y:"The last digits repeat 2, 4, 8, 6. 1000000000 % 4 = 0, so we are at place 4 of the pattern: 6.",yv:"Các chữ số cuối lặp lại 2, 4, 8, 6. 1000000000 % 4 = 0, nên ta đang ở vị trí 4 của quy luật: 6.",nv:"một tỉ"},{i:`999999999
`,n:"one less than a billion",o:"8",y:"The last digits repeat 2, 4, 8, 6. 999999999 % 4 = 3, so we are at place 3 of the pattern: 8.",yv:"Các chữ số cuối lặp lại 2, 4, 8, 6. 999999999 % 4 = 3, nên ta đang ở vị trí 3 của quy luật: 8.",nv:"một tỉ trừ một"},{i:`0
`,n:"two to the power of 0",o:"1",y:"2 ** 0 = 1, which ends in 1.",yv:"2 ** 0 = 1, có chữ số cuối là 1.",nv:"2 mũ 0"},{i:` +05
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2",y:"2 ** 5 = 32, which ends in 2.",yv:"2 ** 5 = 32, có chữ số cuối là 2."},{i:`abc
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"6",y:"The last digits repeat 2, 4, 8, 6. 1000000000000000000000000000000 % 4 = 0, so we are at place 4 of the pattern: 6.",yv:"Các chữ số cuối lặp lại 2, 4, 8, 6. 1000000000000000000000000000000 % 4 = 0, nên ta đang ở vị trí 4 của quy luật: 6."}],d15:[{i:`30
4
`,s:1,o:"28",y:"4 = 2 ** 2, so 1/4 of the lake is 2 halvings back from the full lake: day 30 − 2 = 28.",yv:"4 = 2 ** 2, nên 1/4 mặt hồ cách lúc hồ được phủ kín 2 lần chia đôi: ngày 30 − 2 = 28."},{i:`10
1
`,s:1,o:"10",y:"1/1 is the whole lake, which is covered on day 10.",yv:"1/1 là cả hồ, và hồ được phủ kín vào ngày 10."},{i:`30
2
`,n:"half the lake",o:"29",y:"2 = 2 ** 1, so 1/2 of the lake is 1 halving back from the full lake: day 30 − 1 = 29.",yv:"2 = 2 ** 1, nên 1/2 mặt hồ cách lúc hồ được phủ kín 1 lần chia đôi: ngày 30 − 1 = 29.",nv:"một nửa hồ"},{i:`31
1073741824
`,n:"the very first day",o:"1",y:"1073741824 = 2 ** 30, so 1/1073741824 of the lake is 30 halvings back from the full lake: day 31 − 30 = 1.",yv:"1073741824 = 2 ** 30, nên 1/1073741824 mặt hồ cách lúc hồ được phủ kín 30 lần chia đôi: ngày 31 − 30 = 1.",nv:"ngay ngày đầu tiên"},{i:`1000000000
8
`,n:"a very slow lake",o:"999999997",y:"8 = 2 ** 3, so 1/8 of the lake is 3 halvings back from the full lake: day 1000000000 − 3 = 999999997.",yv:"8 = 2 ** 3, nên 1/8 mặt hồ cách lúc hồ được phủ kín 3 lần chia đôi: ngày 1000000000 − 3 = 999999997.",nv:"một cái hồ phủ rất chậm"},{i:`5
16
`,n:"day one",o:"1",y:"16 = 2 ** 4, so 1/16 of the lake is 4 halvings back from the full lake: day 5 − 4 = 1.",yv:"16 = 2 ** 4, nên 1/16 mặt hồ cách lúc hồ được phủ kín 4 lần chia đôi: ngày 5 − 4 = 1.",nv:"ngày thứ nhất"},{i:`12
64
`,n:"a sixty-fourth",o:"6",y:"64 = 2 ** 6, so 1/64 of the lake is 6 halvings back from the full lake: day 12 − 6 = 6.",yv:"64 = 2 ** 6, nên 1/64 mặt hồ cách lúc hồ được phủ kín 6 lần chia đôi: ngày 12 − 6 = 6.",nv:"một phần sáu mươi tư"},{i:` +030
004 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"28",y:"4 = 2 ** 2, so 1/4 of the lake is 2 halvings back from the full lake: day 30 − 2 = 28.",yv:"4 = 2 ** 2, nên 1/4 mặt hồ cách lúc hồ được phủ kín 2 lần chia đôi: ngày 30 − 2 = 28."},{i:`ten
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`30
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`30
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1267650600228229401496703205376
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"999999999999999999999999999900",y:"1267650600228229401496703205376 = 2 ** 100, so 1/1267650600228229401496703205376 of the lake is 100 halvings back from the full lake: day 1000000000000000000000000000000 − 100 = 999999999999999999999999999900.",yv:"1267650600228229401496703205376 = 2 ** 100, nên 1/1267650600228229401496703205376 mặt hồ cách lúc hồ được phủ kín 100 lần chia đôi: ngày 1000000000000000000000000000000 − 100 = 999999999999999999999999999900."}],d16:[{i:`10
4
`,s:1,o:"3",y:"minute 1: A 20, B 12; minute 2: A 40, B 36; minute 3: A 80, B 108. B is higher for the first time at minute 3.",yv:"Phút 1: A 20, B 12; phút 2: A 40, B 36; phút 3: A 80, B 108. Lần đầu tiên B cao hơn là ở phút 3."},{i:`3
2
`,s:1,o:"2",y:"minute 1: A 6, B 6; minute 2: A 12, B 18. B is higher for the first time at minute 2.",yv:"Phút 1: A 6, B 6; phút 2: A 12, B 18. Lần đầu tiên B cao hơn là ở phút 2."},{i:`2
1
`,n:"tiny rockets",o:"2",y:"minute 1: A 4, B 3; minute 2: A 8, B 9. B is higher for the first time at minute 2.",yv:"Phút 1: A 4, B 3; phút 2: A 8, B 9. Lần đầu tiên B cao hơn là ở phút 2.",nv:"những tên lửa tí hon"},{i:`1000000000
1
`,n:"a huge head start",o:"52",y:"At minute 51 rocket A is at 2251799813685248000000000 and B at 2153693963075557766310747, not higher yet. At minute 52: A 4503599627370496000000000, B 6461081889226673298932241. Now B is higher!",yv:"Ở phút 51, tên lửa A ở độ cao 2251799813685248000000000 còn B ở 2153693963075557766310747, vẫn chưa cao hơn. Ở phút 52: A 4503599627370496000000000, B 6461081889226673298932241. Giờ thì B cao hơn!",nv:"xuất phát trước rất xa"},{i:`7
6
`,n:"a close race",o:"1",y:"minute 1: A 14, B 18. B is higher for the first time at minute 1.",yv:"Phút 1: A 14, B 18. Lần đầu tiên B cao hơn là ở phút 1.",nv:"một cuộc đua sát nút"},{i:`9
4
`,n:"a tie on the way",o:"3",y:"minute 1: A 18, B 12; minute 2: A 36, B 36; minute 3: A 72, B 108. B is higher for the first time at minute 3.",yv:"Phút 1: A 18, B 12; phút 2: A 36, B 36; phút 3: A 72, B 108. Lần đầu tiên B cao hơn là ở phút 3.",nv:"có lúc bằng nhau"},{i:`100
99
`,n:"neck and neck",o:"1",y:"minute 1: A 200, B 297. B is higher for the first time at minute 1.",yv:"Phút 1: A 200, B 297. Lần đầu tiên B cao hơn là ở phút 1.",nv:"ngang ngửa"},{i:` +010
004 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"minute 1: A 20, B 12; minute 2: A 40, B 36; minute 3: A 80, B 108. B is higher for the first time at minute 3.",yv:"Phút 1: A 20, B 12; phút 2: A 40, B 36; phút 3: A 80, B 108. Lần đầu tiên B cao hơn là ở phút 3."},{i:`12a
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`10
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`10
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"171",y:"At minute 170 rocket A is at 1496577676626844588240573268701473812127674924007424000000000000000000000000000000 and B at 1290070078170102666248196035845070394933441741644993085810116441344597492642263849, not higher yet. At minute 171: A 2993155353253689176481146537402947624255349848014848000000000000000000000000000000, B 3870210234510307998744588107535211184800325224934979257430349324033792477926791547. Now B is higher!",yv:"Ở phút 170, tên lửa A ở độ cao 1496577676626844588240573268701473812127674924007424000000000000000000000000000000 còn B ở 1290070078170102666248196035845070394933441741644993085810116441344597492642263849, vẫn chưa cao hơn. Ở phút 171: A 2993155353253689176481146537402947624255349848014848000000000000000000000000000000, B 3870210234510307998744588107535211184800325224934979257430349324033792477926791547. Giờ thì B cao hơn!"}],d17:[{i:`10
`,s:1,o:"3 26",y:"The bounces reach 5, 2, 1: 3 bounces. Distance: 10 down, then every bounce up and down: 10 + 2 × (5 + 2 + 1) = 26.",yv:"Các lần nảy đạt độ cao 5, 2, 1: 3 lần nảy. Quãng đường: rơi 10, rồi mỗi lần nảy đi lên và đi xuống: 10 + 2 × (5 + 2 + 1) = 26."},{i:`1
`,s:1,o:"0 1",y:"The ball falls 1 m, and half of 1 rounded down is 0, so it never bounces up: 0 bounces and 1 metres.",yv:"Quả bóng rơi 1 m, và một nửa của 1 làm tròn xuống là 0, nên nó không nảy lên lần nào: 0 lần nảy và 1 mét."},{i:`2
`,n:"two metres",o:"1 4",y:"The bounces reach 1: 1 bounce. Distance: 2 down, then every bounce up and down: 2 + 2 × (1) = 4.",yv:"Các lần nảy đạt độ cao 1: 1 lần nảy. Quãng đường: rơi 2, rồi mỗi lần nảy đi lên và đi xuống: 2 + 2 × (1) = 4.",nv:"hai mét"},{i:`3
`,n:"three metres",o:"1 5",y:"The bounces reach 1: 1 bounce. Distance: 3 down, then every bounce up and down: 3 + 2 × (1) = 5.",yv:"Các lần nảy đạt độ cao 1: 1 lần nảy. Quãng đường: rơi 3, rồi mỗi lần nảy đi lên và đi xuống: 3 + 2 × (1) = 5.",nv:"ba mét"},{i:`100
`,n:"a hundred metres",o:"6 294",y:"The bounces reach 50, 25, 12, …, 1: 6 bounces. Distance: 100 down, then every bounce up and down: 100 + 2 × (50 + 25 + … + 1) = 294.",yv:"Các lần nảy đạt độ cao 50, 25, 12, …, 1: 6 lần nảy. Quãng đường: rơi 100, rồi mỗi lần nảy đi lên và đi xuống: 100 + 2 × (50 + 25 + … + 1) = 294.",nv:"một trăm mét"},{i:`1024
`,n:"a power of two",o:"10 3070",y:"The bounces reach 512, 256, 128, …, 1: 10 bounces. Distance: 1024 down, then every bounce up and down: 1024 + 2 × (512 + 256 + … + 1) = 3070.",yv:"Các lần nảy đạt độ cao 512, 256, 128, …, 1: 10 lần nảy. Quãng đường: rơi 1024, rồi mỗi lần nảy đi lên và đi xuống: 1024 + 2 × (512 + 256 + … + 1) = 3070.",nv:"một lũy thừa của 2"},{i:`1000000000000000000
`,n:"dropped from space",o:"59 2999999999999999952",y:"The bounces reach 500000000000000000, 250000000000000000, 125000000000000000, …, 1: 59 bounces. Distance: 1000000000000000000 down, then every bounce up and down: 1000000000000000000 + 2 × (500000000000000000 + 250000000000000000 + … + 1) = 2999999999999999952.",yv:"Các lần nảy đạt độ cao 500000000000000000, 250000000000000000, 125000000000000000, …, 1: 59 lần nảy. Quãng đường: rơi 1000000000000000000, rồi mỗi lần nảy đi lên và đi xuống: 1000000000000000000 + 2 × (500000000000000000 + 250000000000000000 + … + 1) = 2999999999999999952.",nv:"thả từ ngoài vũ trụ"},{i:`0
`,n:"already on the ground",o:"0 0",y:"The ball already lies on the ground, so it does not move at all: 0 bounces and 0 metres.",yv:"Quả bóng đã nằm trên mặt đất, nên nó không chuyển động chút nào: 0 lần nảy và 0 mét.",nv:"đã nằm trên mặt đất"},{i:` +010
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3 26",y:"The bounces reach 5, 2, 1: 3 bounces. Distance: 10 down, then every bounce up and down: 10 + 2 × (5 + 2 + 1) = 26.",yv:"Các lần nảy đạt độ cao 5, 2, 1: 3 lần nảy. Quãng đường: rơi 10, rồi mỗi lần nảy đi lên và đi xuống: 10 + 2 × (5 + 2 + 1) = 26."},{i:`3+4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1267650600228229401496703205376
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"100 3802951800684688204490109616126",y:"The bounces reach 633825300114114700748351602688, 316912650057057350374175801344, 158456325028528675187087900672, …, 1: 100 bounces. Distance: 1267650600228229401496703205376 down, then every bounce up and down: 1267650600228229401496703205376 + 2 × (633825300114114700748351602688 + 316912650057057350374175801344 + … + 1) = 3802951800684688204490109616126.",yv:"Các lần nảy đạt độ cao 633825300114114700748351602688, 316912650057057350374175801344, 158456325028528675187087900672, …, 1: 100 lần nảy. Quãng đường: rơi 1267650600228229401496703205376, rồi mỗi lần nảy đi lên và đi xuống: 1267650600228229401496703205376 + 2 × (633825300114114700748351602688 + 316912650057057350374175801344 + … + 1) = 3802951800684688204490109616126."}],d18:[{i:`3
2
24
`,s:1,o:"4",y:"Walking along: 3 → 6 → 12 → 24. 24 is term number 4.",yv:"Đi dọc theo cấp số: 3 → 6 → 12 → 24. 24 là số hạng thứ 4."},{i:`3
2
20
`,s:1,o:"NO",y:"Walking along: 3 → 6 → 12 → 24. We jump from 12 straight past 20 to 24: NO.",yv:"Đi dọc theo cấp số: 3 → 6 → 12 → 24. Ta nhảy từ 12 vượt qua 20 đến thẳng 24: NO."},{i:`3
2
3
`,n:"the first term",o:"1",y:"3 is the first term itself: position 1.",yv:"3 chính là số hạng đầu tiên: vị trí 1.",nv:"số hạng đầu tiên"},{i:`3
2
2
`,n:"smaller than the first term",o:"NO",y:"The first term, 3, is already bigger than 2, and the terms only grow: NO.",yv:"Số hạng đầu tiên, 3, đã lớn hơn 2, và các số hạng chỉ tăng lên: NO.",nv:"nhỏ hơn số hạng đầu tiên"},{i:`1
10
1000000000000000000
`,n:"powers of ten",o:"19",y:"Walking along: 1 → 10 → 100 → … → 1000000000000000000. 1000000000000000000 is term number 19.",yv:"Đi dọc theo cấp số: 1 → 10 → 100 → … → 1000000000000000000. 1000000000000000000 là số hạng thứ 19.",nv:"lũy thừa của 10"},{i:`5
3
135
`,n:"times three",o:"4",y:"Walking along: 5 → 15 → 45 → 135. 135 is term number 4.",yv:"Đi dọc theo cấp số: 5 → 15 → 45 → 135. 135 là số hạng thứ 4.",nv:"nhân ba"},{i:`5
3
136
`,n:"one more",o:"NO",y:"Walking along: 5 → 15 → 45 → 135 → 405. We jump from 135 straight past 136 to 405: NO.",yv:"Đi dọc theo cấp số: 5 → 15 → 45 → 135 → 405. Ta nhảy từ 135 vượt qua 136 đến thẳng 405: NO.",nv:"thừa một"},{i:`7
7
49
`,n:"the second term",o:"2",y:"Walking along: 7 → 49. 49 is term number 2.",yv:"Đi dọc theo cấp số: 7 → 49. 49 là số hạng thứ 2.",nv:"số hạng thứ hai"},{i:`3
2
0
`,n:"zero is never on the list",o:"NO",y:"The first term, 3, is already bigger than 0, and the terms only grow: NO.",yv:"Số hạng đầu tiên, 3, đã lớn hơn 0, và các số hạng chỉ tăng lên: NO.",nv:"số 0 không bao giờ có trong danh sách"},{i:`3
2
-6
`,n:"a negative number",o:"NO",y:"The first term, 3, is already bigger than -6, and the terms only grow: NO.",yv:"Số hạng đầu tiên, 3, đã lớn hơn -6, và các số hạng chỉ tăng lên: NO.",nv:"một số âm"},{i:` +03
002 
 +024
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"Walking along: 3 → 6 → 12 → 24. 24 is term number 4.",yv:"Đi dọc theo cấp số: 3 → 6 → 12 → 24. 24 là số hạng thứ 4."},{i:`-
2
24
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`3
10
3000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"31",y:"Walking along: 3 → 30 → 300 → … → 3000000000000000000000000000000. 3000000000000000000000000000000 is term number 31.",yv:"Đi dọc theo cấp số: 3 → 30 → 300 → … → 3000000000000000000000000000000. 3000000000000000000000000000000 là số hạng thứ 31."}],d19:[{i:`13
`,s:1,o:"3",y:"Biggest coin first, again and again: 13 = 8 + 4 + 1. That is 3 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 13 = 8 + 4 + 1. Đó là 3 đồng xu."},{i:`8
`,s:1,o:"1",y:"8 is a power of 2, so a single coin pays it.",yv:"8 là một lũy thừa của 2, nên chỉ cần một đồng xu là trả được."},{i:`1
`,n:"one",o:"1",y:"1 is a power of 2, so a single coin pays it.",yv:"1 là một lũy thừa của 2, nên chỉ cần một đồng xu là trả được.",nv:"một"},{i:`7
`,n:"seven",o:"3",y:"Biggest coin first, again and again: 7 = 4 + 2 + 1. That is 3 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 7 = 4 + 2 + 1. Đó là 3 đồng xu.",nv:"bảy"},{i:`1000000000
`,n:"a billion",o:"13",y:"Biggest coin first, again and again: 1000000000 = 536870912 + 268435456 + 134217728 + … + 512. That is 13 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 1000000000 = 536870912 + 268435456 + 134217728 + … + 512. Đó là 13 đồng xu.",nv:"một tỉ"},{i:`1023
`,n:"all the small coins",o:"10",y:"Biggest coin first, again and again: 1023 = 512 + 256 + 128 + … + 1. That is 10 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 1023 = 512 + 256 + 128 + … + 1. Đó là 10 đồng xu.",nv:"đủ mọi đồng xu nhỏ"},{i:`100
`,n:"a hundred",o:"3",y:"Biggest coin first, again and again: 100 = 64 + 32 + 4. That is 3 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 100 = 64 + 32 + 4. Đó là 3 đồng xu.",nv:"một trăm"},{i:`0
`,n:"nothing to pay",o:"0",y:"There is nothing to pay, so no coin is needed: 0.",yv:"Không phải trả gì cả, nên không cần đồng xu nào: 0.",nv:"không phải trả gì"},{i:` +013
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"Biggest coin first, again and again: 13 = 8 + 4 + 1. That is 3 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 13 = 8 + 4 + 1. Đó là 3 đồng xu."},{i:`1,000
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1267650600228229401496703205375
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"100",y:"Biggest coin first, again and again: 1267650600228229401496703205375 = 633825300114114700748351602688 + 316912650057057350374175801344 + 158456325028528675187087900672 + … + 1. That is 100 coins.",yv:"Lần nào cũng chọn đồng xu lớn nhất trước: 1267650600228229401496703205375 = 633825300114114700748351602688 + 316912650057057350374175801344 + 158456325028528675187087900672 + … + 1. Đó là 100 đồng xu."}],d20:[{i:`10
`,s:1,o:"4",y:"Backwards, halving even numbers and taking 1 away from odd ones: 10 → 5 → 4 → 2 → 1. That is 4 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 10 → 5 → 4 → 2 → 1. Đó là 4 lượt."},{i:`1
`,s:1,o:"0",y:"You start at 1 already: 0 moves.",yv:"Bạn đã bắt đầu ở 1 rồi: 0 lượt."},{i:`2
`,n:"one doubling",o:"1",y:"Backwards, halving even numbers and taking 1 away from odd ones: 2 → 1. That is 1 move.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 2 → 1. Đó là 1 lượt.",nv:"một lần nhân đôi"},{i:`3
`,n:"three",o:"2",y:"Backwards, halving even numbers and taking 1 away from odd ones: 3 → 2 → 1. That is 2 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 3 → 2 → 1. Đó là 2 lượt.",nv:"ba"},{i:`7
`,n:"seven",o:"4",y:"Backwards, halving even numbers and taking 1 away from odd ones: 7 → 6 → 3 → 2 → 1. That is 4 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 7 → 6 → 3 → 2 → 1. Đó là 4 lượt.",nv:"bảy"},{i:`1024
`,n:"only doubling",o:"10",y:"Backwards, halving even numbers and taking 1 away from odd ones: 1024 → 512 → 256 → 128 → … → 1. That is 10 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 1024 → 512 → 256 → 128 → … → 1. Đó là 10 lượt.",nv:"chỉ toàn nhân đôi"},{i:`1023
`,n:"lots of odd numbers",o:"18",y:"Backwards, halving even numbers and taking 1 away from odd ones: 1023 → 1022 → 511 → 510 → … → 1. That is 18 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 1023 → 1022 → 511 → 510 → … → 1. Đó là 18 lượt.",nv:"rất nhiều số lẻ"},{i:`1000000000000000000
`,n:"a quintillion",o:"82",y:"Backwards, halving even numbers and taking 1 away from odd ones: 1000000000000000000 → 500000000000000000 → 250000000000000000 → 125000000000000000 → … → 1. That is 82 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 1000000000000000000 → 500000000000000000 → 250000000000000000 → 125000000000000000 → … → 1. Đó là 82 lượt.",nv:"một tỉ tỉ"},{i:` +010
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"Backwards, halving even numbers and taking 1 away from odd ones: 10 → 5 → 4 → 2 → 1. That is 4 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 10 → 5 → 4 → 2 → 1. Đó là 4 lượt."},{i:`7x
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1267650600228229401496703205375
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"198",y:"Backwards, halving even numbers and taking 1 away from odd ones: 1267650600228229401496703205375 → 1267650600228229401496703205374 → 633825300114114700748351602687 → 633825300114114700748351602686 → … → 1. That is 198 moves.",yv:"Đi ngược lại, chia đôi các số chẵn và bớt 1 ở các số lẻ: 1267650600228229401496703205375 → 1267650600228229401496703205374 → 633825300114114700748351602687 → 633825300114114700748351602686 → … → 1. Đó là 198 lượt."}],e1:[{i:`2
4
7
8
`,s:1,o:"3",y:"Only 7 is odd, and the other three are even. It stands at position 3.",yv:"Chỉ có 7 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 3."},{i:`1
3
5
6
`,s:1,o:"4",y:"Only 6 is even, and the other three are odd. It stands at position 4.",yv:"Chỉ có 6 là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí 4."},{i:`3
2
4
6
`,n:"the first guard is odd",o:"1",y:"Only 3 is odd, and the other three are even. It stands at position 1.",yv:"Chỉ có 3 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 1.",nv:"lính gác đầu tiên mang số lẻ"},{i:`8
1
3
5
`,n:"the first guard is even",o:"1",y:"Only 8 is even, and the other three are odd. It stands at position 1.",yv:"Chỉ có 8 là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí 1.",nv:"lính gác đầu tiên mang số chẵn"},{i:`5
7
2
9
`,n:"an even number in the middle",o:"3",y:"Only 2 is even, and the other three are odd. It stands at position 3.",yv:"Chỉ có 2 là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí 3.",nv:"một số chẵn ở giữa"},{i:`10
20
30
1
`,n:"a lonely odd number at the end",o:"4",y:"Only 1 is odd, and the other three are even. It stands at position 4.",yv:"Chỉ có 1 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 4.",nv:"một số lẻ lẻ loi ở cuối"},{i:`999
997
995
1000
`,n:"big numbers",o:"4",y:"Only 1000 is even, and the other three are odd. It stands at position 4.",yv:"Chỉ có 1000 là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí 4.",nv:"những số lớn"},{i:`4
9
6
8
`,n:"the second guard",o:"2",y:"Only 9 is odd, and the other three are even. It stands at position 2.",yv:"Chỉ có 9 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 2.",nv:"lính gác thứ hai"},{i:`-2
-4
-7
-8
`,n:"all negative",o:"3",y:"Only -7 is odd, and the other three are even. It stands at position 3.",yv:"Chỉ có -7 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 3.",nv:"toàn số âm"},{i:`-1
-3
0
-5
`,n:"zero is even",o:"3",y:"Only 0 is even, and the other three are odd. It stands at position 3.",yv:"Chỉ có 0 là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí 3.",nv:"số 0 là số chẵn"},{i:`-6
3
-5
7
`,n:"negative and positive",o:"1",y:"Only -6 is even, and the other three are odd. It stands at position 1.",yv:"Chỉ có -6 là số chẵn, còn ba số kia đều lẻ. Nó đứng ở vị trí 1.",nv:"có âm có dương"},{i:`0
0
-1
0
`,n:"one number among zeros",o:"3",y:"Only -1 is odd, and the other three are even. It stands at position 3.",yv:"Chỉ có -1 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 3.",nv:"một số giữa các số 0"},{i:` +02
004 
 +07
008 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"Only 7 is odd, and the other three are even. It stands at position 3.",yv:"Chỉ có 7 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 3."},{i:`abc
4
7
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
4
7
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
4
7
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1000000000000000000000000000002
1000000000000000000000000000001
1000000000000000000000000000004
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"3",y:"Only 1000000000000000000000000000001 is odd, and the other three are even. It stands at position 3.",yv:"Chỉ có 1000000000000000000000000000001 là số lẻ, còn ba số kia đều chẵn. Nó đứng ở vị trí 3."}],e2:[{i:`1
1
1
8
`,s:1,o:"1",y:"Both squares are in column 1, so one straight move does it: 1.",yv:"Cả hai ô đều ở cột 1, nên chỉ cần một nước đi thẳng: 1."},{i:`2
3
5
7
`,s:1,o:"2",y:"A different column and a different row: first move to (5, 3), then to (5, 7). That is 2 moves.",yv:"Khác cột và khác hàng: trước hết đi đến (5, 3), rồi đến (5, 7). Đó là 2 nước."},{i:`4
4
4
4
`,n:"already there",o:"0",y:"The rook is already on the target square: 0 moves.",yv:"Quân xe đã ở ngay ô đích: 0 nước.",nv:"đã ở đó rồi"},{i:`3
5
8
5
`,n:"the same row",o:"1",y:"Both squares are in row 5, so one straight move does it: 1.",yv:"Cả hai ô đều ở hàng 5, nên chỉ cần một nước đi thẳng: 1.",nv:"cùng hàng"},{i:`8
8
1
1
`,n:"corner to corner",o:"2",y:"A different column and a different row: first move to (1, 8), then to (1, 1). That is 2 moves.",yv:"Khác cột và khác hàng: trước hết đi đến (1, 8), rồi đến (1, 1). Đó là 2 nước.",nv:"từ góc này sang góc kia"},{i:`2
7
2
1
`,n:"the same column",o:"1",y:"Both squares are in column 2, so one straight move does it: 1.",yv:"Cả hai ô đều ở cột 2, nên chỉ cần một nước đi thẳng: 1.",nv:"cùng cột"},{i:`5
1
6
2
`,n:"one diagonal step away",o:"2",y:"A different column and a different row: first move to (6, 1), then to (6, 2). That is 2 moves.",yv:"Khác cột và khác hàng: trước hết đi đến (6, 1), rồi đến (6, 2). Đó là 2 nước.",nv:"cách một bước chéo"},{i:` +01
001 
 +01
008 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"1",y:"Both squares are in column 1, so one straight move does it: 1.",yv:"Cả hai ô đều ở cột 1, nên chỉ cần một nước đi thẳng: 1."},{i:`ten
1
1
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
1
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
1
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],e3:[{i:`1
1
3
4
`,s:1,o:"3",y:"2 columns and 3 rows to go: 2 diagonal steps, then 1 straight. That is max(2, 3) = 3.",yv:"Còn 2 cột và 3 hàng phải đi: 2 bước chéo, rồi 1 bước thẳng. Tức là max(2, 3) = 3."},{i:`5
5
5
5
`,s:1,o:"0",y:"The king is already there: 0 steps.",yv:"Quân vua đã ở đó rồi: 0 bước."},{i:`1
1
8
8
`,n:"corner to corner",o:"7",y:"7 columns and 7 rows: 7 diagonal steps do both at once.",yv:"7 cột và 7 hàng: 7 bước chéo đi được cả hai cùng lúc.",nv:"từ góc này sang góc kia"},{i:`4
2
4
7
`,n:"straight up",o:"5",y:"The target is 5 squares away in a straight line: 5 steps.",yv:"Ô đích cách 5 ô theo một đường thẳng: 5 bước.",nv:"đi thẳng lên"},{i:`7
3
2
3
`,n:"straight across",o:"5",y:"The target is 5 squares away in a straight line: 5 steps.",yv:"Ô đích cách 5 ô theo một đường thẳng: 5 bước.",nv:"đi thẳng ngang"},{i:`2
6
5
1
`,n:"down and to the right",o:"5",y:"3 columns and 5 rows to go: 3 diagonal steps, then 2 straight. That is max(3, 5) = 5.",yv:"Còn 3 cột và 5 hàng phải đi: 3 bước chéo, rồi 2 bước thẳng. Tức là max(3, 5) = 5.",nv:"xuống dưới và sang phải"},{i:`8
1
1
2
`,n:"a long way across",o:"7",y:"7 columns and 1 row to go: 1 diagonal step, then 6 straight. That is max(7, 1) = 7.",yv:"Còn 7 cột và 1 hàng phải đi: 1 bước chéo, rồi 6 bước thẳng. Tức là max(7, 1) = 7.",nv:"một quãng đường ngang dài"},{i:` +01
001 
 +03
004 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"2 columns and 3 rows to go: 2 diagonal steps, then 1 straight. That is max(2, 3) = 3.",yv:"Còn 2 cột và 3 hàng phải đi: 2 bước chéo, rồi 1 bước thẳng. Tức là max(2, 3) = 3."},{i:`3+4
1
3
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
1
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
1
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],e4:[{i:`2
1
3
3
`,s:1,o:"YES",y:"The target is 1 column and 2 rows away: an L shape. YES.",yv:"Ô đích cách 1 cột và 2 hàng: một hình chữ L. YES."},{i:`2
1
4
3
`,s:1,o:"NO",y:"The target is 2 columns and 2 rows away, but a jump needs 1 and 2 (in either order): NO.",yv:"Ô đích cách 2 cột và 2 hàng, nhưng một bước nhảy cần 1 và 2 (theo thứ tự nào cũng được): NO."},{i:`4
4
6
5
`,n:"two right, one up",o:"YES",y:"The target is 2 columns and 1 row away: an L shape. YES.",yv:"Ô đích cách 2 cột và 1 hàng: một hình chữ L. YES.",nv:"sang phải hai, lên một"},{i:`4
4
2
3
`,n:"two left, one down",o:"YES",y:"The target is 2 columns and 1 row away: an L shape. YES.",yv:"Ô đích cách 2 cột và 1 hàng: một hình chữ L. YES.",nv:"sang trái hai, xuống một"},{i:`4
4
5
2
`,n:"one right, two down",o:"YES",y:"The target is 1 column and 2 rows away: an L shape. YES.",yv:"Ô đích cách 1 cột và 2 hàng: một hình chữ L. YES.",nv:"sang phải một, xuống hai"},{i:`4
4
4
4
`,n:"staying put",o:"NO",y:"The target is 0 columns and 0 rows away, but a jump needs 1 and 2 (in either order): NO.",yv:"Ô đích cách 0 cột và 0 hàng, nhưng một bước nhảy cần 1 và 2 (theo thứ tự nào cũng được): NO.",nv:"đứng yên"},{i:`1
1
3
3
`,n:"a diagonal",o:"NO",y:"The target is 2 columns and 2 rows away, but a jump needs 1 and 2 (in either order): NO.",yv:"Ô đích cách 2 cột và 2 hàng, nhưng một bước nhảy cần 1 và 2 (theo thứ tự nào cũng được): NO.",nv:"một đường chéo"},{i:`1
1
1
4
`,n:"three in a line",o:"NO",y:"The target is 0 columns and 3 rows away, but a jump needs 1 and 2 (in either order): NO.",yv:"Ô đích cách 0 cột và 3 hàng, nhưng một bước nhảy cần 1 và 2 (theo thứ tự nào cũng được): NO.",nv:"ba ô thẳng hàng"},{i:`8
8
7
6
`,n:"from the corner",o:"YES",y:"The target is 1 column and 2 rows away: an L shape. YES.",yv:"Ô đích cách 1 cột và 2 hàng: một hình chữ L. YES.",nv:"từ góc bàn cờ"},{i:` +02
001 
 +03
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"The target is 1 column and 2 rows away: an L shape. YES.",yv:"Ô đích cách 1 cột và 2 hàng: một hình chữ L. YES."},{i:`-
1
3
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
1
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
1
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],e6:[{i:`7
1
4
`,s:1,o:"6",y:"Meet at the middle house, 4: 4 − 1 = 3 plus 7 − 4 = 3, so 6 in total. The two outer friends can never do better than the gap between them, 7 − 1.",yv:"Gặp nhau ở nhà giữa, 4: 4 − 1 = 3 cộng 7 − 4 = 3, tổng cộng là 6. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 7 − 1."},{i:`30
20
10
`,s:1,o:"20",y:"Meet at the middle house, 20: 20 − 10 = 10 plus 30 − 20 = 10, so 20 in total. The two outer friends can never do better than the gap between them, 30 − 10.",yv:"Gặp nhau ở nhà giữa, 20: 20 − 10 = 10 cộng 30 − 20 = 10, tổng cộng là 20. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 30 − 10."},{i:`5
5
5
`,n:"all in one house",o:"0",y:"All three live in the same spot, so nobody walks: 0.",yv:"Cả ba sống ở cùng một chỗ, nên không ai phải đi: 0.",nv:"cả ba ở một nhà"},{i:`1
1
1000
`,n:"two at the start",o:"999",y:"Meet at the middle house, 1: 1 − 1 = 0 plus 1000 − 1 = 999, so 999 in total. The two outer friends can never do better than the gap between them, 1000 − 1.",yv:"Gặp nhau ở nhà giữa, 1: 1 − 1 = 0 cộng 1000 − 1 = 999, tổng cộng là 999. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 1000 − 1.",nv:"hai người ở đầu đường"},{i:`1
1000
500
`,n:"one in the middle",o:"999",y:"Meet at the middle house, 500: 500 − 1 = 499 plus 1000 − 500 = 500, so 999 in total. The two outer friends can never do better than the gap between them, 1000 − 1.",yv:"Gặp nhau ở nhà giữa, 500: 500 − 1 = 499 cộng 1000 − 500 = 500, tổng cộng là 999. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 1000 − 1.",nv:"một người ở giữa"},{i:`8
9
10
`,n:"next-door neighbours",o:"2",y:"Meet at the middle house, 9: 9 − 8 = 1 plus 10 − 9 = 1, so 2 in total. The two outer friends can never do better than the gap between them, 10 − 8.",yv:"Gặp nhau ở nhà giữa, 9: 9 − 8 = 1 cộng 10 − 9 = 1, tổng cộng là 2. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 10 − 8.",nv:"hàng xóm sát vách"},{i:`42
7
42
`,n:"two in one house",o:"35",y:"Meet at the middle house, 42: 42 − 7 = 35 plus 42 − 42 = 0, so 35 in total. The two outer friends can never do better than the gap between them, 42 − 7.",yv:"Gặp nhau ở nhà giữa, 42: 42 − 7 = 35 cộng 42 − 42 = 0, tổng cộng là 35. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 42 − 7.",nv:"hai người ở một nhà"},{i:`-5
0
7
`,n:"on both sides of 0",o:"12",y:"Meet at the middle house, 0: 0 − (-5) = 5 plus 7 − 0 = 7, so 12 in total. The two outer friends can never do better than the gap between them, 7 − (-5).",yv:"Gặp nhau ở nhà giữa, 0: 0 − (-5) = 5 cộng 7 − 0 = 7, tổng cộng là 12. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 7 − (-5).",nv:"ở hai phía số 0"},{i:`-10
-30
-20
`,n:"all left of 0",o:"20",y:"Meet at the middle house, -20: -20 − (-30) = 10 plus -10 − (-20) = 10, so 20 in total. The two outer friends can never do better than the gap between them, -10 − (-30).",yv:"Gặp nhau ở nhà giữa, -20: -20 − (-30) = 10 cộng -10 − (-20) = 10, tổng cộng là 20. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, -10 − (-30).",nv:"đều ở bên trái số 0"},{i:`0
-4
0
`,n:"two in house 0",o:"4",y:"Meet at the middle house, 0: 0 − (-4) = 4 plus 0 − 0 = 0, so 4 in total. The two outer friends can never do better than the gap between them, 0 − (-4).",yv:"Gặp nhau ở nhà giữa, 0: 0 − (-4) = 4 cộng 0 − 0 = 0, tổng cộng là 4. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 0 − (-4).",nv:"hai người ở nhà số 0"},{i:`-1000
1000
1
`,n:"the two ends",o:"2000",y:"Meet at the middle house, 1: 1 − (-1000) = 1001 plus 1000 − 1 = 999, so 2000 in total. The two outer friends can never do better than the gap between them, 1000 − (-1000).",yv:"Gặp nhau ở nhà giữa, 1: 1 − (-1000) = 1001 cộng 1000 − 1 = 999, tổng cộng là 2000. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 1000 − (-1000).",nv:"hai đầu đường"},{i:` +07
001 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"6",y:"Meet at the middle house, 4: 4 − 1 = 3 plus 7 − 4 = 3, so 6 in total. The two outer friends can never do better than the gap between them, 7 − 1.",yv:"Gặp nhau ở nhà giữa, 4: 4 − 1 = 3 cộng 7 − 4 = 3, tổng cộng là 6. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 7 − 1."},{i:`1,000
1
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`7
1
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`7
1
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1
5
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"999999999999999999999999999999",y:"Meet at the middle house, 5: 5 − 1 = 4 plus 1000000000000000000000000000000 − 5 = 999999999999999999999999999995, so 999999999999999999999999999999 in total. The two outer friends can never do better than the gap between them, 1000000000000000000000000000000 − 1.",yv:"Gặp nhau ở nhà giữa, 5: 5 − 1 = 4 cộng 1000000000000000000000000000000 − 5 = 999999999999999999999999999995, tổng cộng là 999999999999999999999999999999. Hai người bạn ở ngoài không bao giờ đi ít hơn khoảng cách giữa họ, 1000000000000000000000000000000 − 1."}],e7:[{i:`6
6
4
`,s:1,o:"4",y:"Along one side: 6 ÷ 4 rounded up is 2. Along the other: 6 ÷ 4 rounded up is 2. Tiles: 2 × 2 = 4.",yv:"Dọc theo một cạnh: 6 ÷ 4 làm tròn lên là 2. Dọc theo cạnh kia: 6 ÷ 4 làm tròn lên là 2. Số gạch: 2 × 2 = 4."},{i:`10
4
2
`,s:1,o:"10",y:"Along one side: 10 ÷ 2 = 5. Along the other: 4 ÷ 2 = 2. Tiles: 5 × 2 = 10.",yv:"Dọc theo một cạnh: 10 ÷ 2 = 5. Dọc theo cạnh kia: 4 ÷ 2 = 2. Số gạch: 5 × 2 = 10."},{i:`1
1
1
`,n:"one tile",o:"1",y:"Along one side: 1 ÷ 1 = 1. Along the other: 1 ÷ 1 = 1. Tiles: 1 × 1 = 1.",yv:"Dọc theo một cạnh: 1 ÷ 1 = 1. Dọc theo cạnh kia: 1 ÷ 1 = 1. Số gạch: 1 × 1 = 1.",nv:"một viên gạch"},{i:`1000000000
1000000000
1
`,n:"a giant courtyard",o:"1000000000000000000",y:"Along one side: 1000000000 ÷ 1 = 1000000000. Along the other: 1000000000 ÷ 1 = 1000000000. Tiles: 1000000000 × 1000000000 = 1000000000000000000.",yv:"Dọc theo một cạnh: 1000000000 ÷ 1 = 1000000000. Dọc theo cạnh kia: 1000000000 ÷ 1 = 1000000000. Số gạch: 1000000000 × 1000000000 = 1000000000000000000.",nv:"một cái sân khổng lồ"},{i:`1
1
1000000000
`,n:"a giant tile",o:"1",y:"Along one side: 1 ÷ 1000000000 rounded up is 1. Along the other: 1 ÷ 1000000000 rounded up is 1. Tiles: 1 × 1 = 1.",yv:"Dọc theo một cạnh: 1 ÷ 1000000000 làm tròn lên là 1. Dọc theo cạnh kia: 1 ÷ 1000000000 làm tròn lên là 1. Số gạch: 1 × 1 = 1.",nv:"một viên gạch khổng lồ"},{i:`7
13
3
`,n:"sticking out on both sides",o:"15",y:"Along one side: 7 ÷ 3 rounded up is 3. Along the other: 13 ÷ 3 rounded up is 5. Tiles: 3 × 5 = 15.",yv:"Dọc theo một cạnh: 7 ÷ 3 làm tròn lên là 3. Dọc theo cạnh kia: 13 ÷ 3 làm tròn lên là 5. Số gạch: 3 × 5 = 15.",nv:"chìa ra ở cả hai bên"},{i:`12
5
6
`,n:"a long, thin courtyard",o:"2",y:"Along one side: 12 ÷ 6 = 2. Along the other: 5 ÷ 6 rounded up is 1. Tiles: 2 × 1 = 2.",yv:"Dọc theo một cạnh: 12 ÷ 6 = 2. Dọc theo cạnh kia: 5 ÷ 6 làm tròn lên là 1. Số gạch: 2 × 1 = 2.",nv:"một cái sân dài và hẹp"},{i:` +06
006 
 +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"Along one side: 6 ÷ 4 rounded up is 2. Along the other: 6 ÷ 4 rounded up is 2. Tiles: 2 × 2 = 4.",yv:"Dọc theo một cạnh: 6 ÷ 4 làm tròn lên là 2. Dọc theo cạnh kia: 6 ÷ 4 làm tròn lên là 2. Số gạch: 2 × 2 = 4."},{i:`7x
6
4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`6
6
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`6
6
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`6
6
0
`,c:"zero",n:"Division by zero",nv:"Chia cho 0",e:1,v:"a"},{i:`1000000000000000000000000000001
1000000000000000000000000000001
100000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"121",y:"Along one side: 1000000000000000000000000000001 ÷ 100000000000000000000000000000 rounded up is 11. Along the other: 1000000000000000000000000000001 ÷ 100000000000000000000000000000 rounded up is 11. Tiles: 11 × 11 = 121.",yv:"Dọc theo một cạnh: 1000000000000000000000000000001 ÷ 100000000000000000000000000000 làm tròn lên là 11. Dọc theo cạnh kia: 1000000000000000000000000000001 ÷ 100000000000000000000000000000 làm tròn lên là 11. Số gạch: 11 × 11 = 121."}],e5:[{i:`1
1
5
5
`,s:1,o:"1",y:"The target is 4 columns and 4 rows away: on the same diagonal, so 1 move.",yv:"Ô đích cách 4 cột và 4 hàng: cùng một đường chéo, nên 1 nước."},{i:`1
1
1
2
`,s:1,o:"NEVER",y:"1 + 1 = 2 and 1 + 2 = 3: one is even and one is odd, so the squares have different colors. NEVER.",yv:"1 + 1 = 2 và 1 + 2 = 3: một số chẵn và một số lẻ, nên hai ô khác màu. NEVER."},{i:`3
3
3
3
`,n:"already there",o:"0",y:"The bishop is already there: 0 moves.",yv:"Quân tượng đã ở đó rồi: 0 nước.",nv:"đã ở đó rồi"},{i:`2
1
4
3
`,n:"a short diagonal",o:"1",y:"The target is 2 columns and 2 rows away: on the same diagonal, so 1 move.",yv:"Ô đích cách 2 cột và 2 hàng: cùng một đường chéo, nên 1 nước.",nv:"một đường chéo ngắn"},{i:`1
1
3
1
`,n:"same color, not a diagonal",o:"2",y:"Same color (2 and 4 are both even), but 2 columns and 0 rows is not a diagonal: 2 moves.",yv:"Cùng màu (2 và 4 đều là số chẵn), nhưng 2 cột và 0 hàng thì không phải đường chéo: 2 nước.",nv:"cùng màu, không cùng đường chéo"},{i:`6
2
2
6
`,n:"the other diagonal",o:"1",y:"The target is 4 columns and 4 rows away: on the same diagonal, so 1 move.",yv:"Ô đích cách 4 cột và 4 hàng: cùng một đường chéo, nên 1 nước.",nv:"đường chéo còn lại"},{i:`8
1
1
2
`,n:"far away, same color",o:"2",y:"Same color (9 and 3 are both odd), but 7 columns and 1 row is not a diagonal: 2 moves.",yv:"Cùng màu (9 và 3 đều là số lẻ), nhưng 7 cột và 1 hàng thì không phải đường chéo: 2 nước.",nv:"ở xa, cùng màu"},{i:`2
2
7
3
`,n:"a two-move trip",o:"2",y:"Same color (4 and 10 are both even), but 5 columns and 1 row is not a diagonal: 2 moves.",yv:"Cùng màu (4 và 10 đều là số chẵn), nhưng 5 cột và 1 hàng thì không phải đường chéo: 2 nước.",nv:"một chuyến đi hai nước"},{i:`4
4
4
5
`,n:"right next door",o:"NEVER",y:"4 + 4 = 8 and 4 + 5 = 9: one is even and one is odd, so the squares have different colors. NEVER.",yv:"4 + 4 = 8 và 4 + 5 = 9: một số chẵn và một số lẻ, nên hai ô khác màu. NEVER.",nv:"ngay ô bên cạnh"},{i:`2
7
5
4
`,n:"a diagonal going down",o:"1",y:"The target is 3 columns and 3 rows away: on the same diagonal, so 1 move.",yv:"Ô đích cách 3 cột và 3 hàng: cùng một đường chéo, nên 1 nước.",nv:"một đường chéo đi xuống"},{i:`1
8
3
8
`,n:"two moves along the top edge",o:"2",y:"Same color (9 and 11 are both odd), but 2 columns and 0 rows is not a diagonal: 2 moves.",yv:"Cùng màu (9 và 11 đều là số lẻ), nhưng 2 cột và 0 hàng thì không phải đường chéo: 2 nước.",nv:"hai nước dọc theo mép trên"},{i:` +01
001 
 +05
005 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"1",y:"The target is 4 columns and 4 rows away: on the same diagonal, so 1 move.",yv:"Ô đích cách 4 cột và 4 hàng: cùng một đường chéo, nên 1 nước."},{i:`abc
1
5
5
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`1
1
5
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1
1
5
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],e8:[{i:`2
2024
`,s:1,o:"29",y:"2024 divides by 4 and not by 100, so it is a leap year: February has 29 days.",yv:"Năm 2024 chia hết cho 4 và không chia hết cho 100, nên đó là năm nhuận: tháng 2 có 29 ngày."},{i:`4
2023
`,s:1,o:"30",y:"Month 4 is April, one of the 30-day months.",yv:"Tháng 4 là một trong các tháng có 30 ngày."},{i:`2
2023
`,n:"February in a normal year",o:"28",y:"2023 does not divide by 4, so it is not a leap year: February has 28 days.",yv:"Năm 2023 không chia hết cho 4, nên đó không phải năm nhuận: tháng 2 có 28 ngày.",nv:"tháng 2 của một năm thường"},{i:`2
1900
`,n:"a century year",o:"28",y:"1900 divides by 100 but not by 400, so it is not a leap year: February has 28 days.",yv:"Năm 1900 chia hết cho 100 nhưng không chia hết cho 400, nên đó không phải năm nhuận: tháng 2 có 28 ngày.",nv:"một năm tròn thế kỷ"},{i:`2
2000
`,n:"divisible by 400",o:"29",y:"2000 divides by 400, so it is a leap year: February has 29 days.",yv:"Năm 2000 chia hết cho 400, nên đó là năm nhuận: tháng 2 có 29 ngày.",nv:"chia hết cho 400"},{i:`1
2023
`,n:"January",o:"31",y:"Month 1 is January, which has 31 days.",yv:"Tháng 1 có 31 ngày.",nv:"tháng 1"},{i:`12
9999
`,n:"December",o:"31",y:"Month 12 is December, which has 31 days.",yv:"Tháng 12 có 31 ngày.",nv:"tháng 12"},{i:`11
2024
`,n:"November",o:"30",y:"Month 11 is November, one of the 30-day months.",yv:"Tháng 11 là một trong các tháng có 30 ngày.",nv:"tháng 11"},{i:`7
2024
`,n:"July",o:"31",y:"Month 7 is July, which has 31 days.",yv:"Tháng 7 có 31 ngày.",nv:"tháng 7"},{i:`9
1
`,n:"September of year 1",o:"30",y:"Month 9 is September, one of the 30-day months.",yv:"Tháng 9 là một trong các tháng có 30 ngày.",nv:"tháng 9 của năm 1"},{i:` +02
002024 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"29",y:"2024 divides by 4 and not by 100, so it is a leap year: February has 29 days.",yv:"Năm 2024 chia hết cho 4 và không chia hết cho 100, nên đó là năm nhuận: tháng 2 có 29 ngày."},{i:`ten
2024
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`2
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"29",y:"1000000000000000000000000000000 divides by 400, so it is a leap year: February has 29 days.",yv:"Năm 1000000000000000000000000000000 chia hết cho 400, nên đó là năm nhuận: tháng 2 có 29 ngày."},{i:`2
1000000000000000000000000000100
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"28",y:"1000000000000000000000000000100 divides by 100 but not by 400, so it is not a leap year: February has 28 days.",yv:"Năm 1000000000000000000000000000100 chia hết cho 100 nhưng không chia hết cho 400, nên đó không phải năm nhuận: tháng 2 có 28 ngày."}],e9:[{i:`14
3
2024
`,s:1,o:"15 3 2024",y:"March 2024 has 31 days, and day 14 is not the last one: tomorrow is 15 3 2024.",yv:"Tháng 3 năm 2024 có 31 ngày, và ngày 14 không phải ngày cuối: ngày mai là 15 3 2024."},{i:`31
12
2023
`,s:1,o:"1 1 2024",y:"31 December is the last day of the year, so tomorrow is 1 January 2024: 1 1 2024.",yv:"Ngày 31 tháng 12 là ngày cuối cùng của năm, nên ngày mai là ngày 1 tháng 1 năm 2024: 1 1 2024."},{i:`28
2
2023
`,n:"the end of February",o:"1 3 2023",y:"Day 28 is the last day of February 2023 (not a leap year), so tomorrow is the 1st of March: 1 3 2023.",yv:"Ngày 28 là ngày cuối của tháng 2 năm 2023 (không phải năm nhuận), nên ngày mai là ngày 1 tháng 3: 1 3 2023.",nv:"cuối tháng 2"},{i:`28
2
2024
`,n:"February in a leap year",o:"29 2 2024",y:"February 2024 (a leap year) has 29 days, and day 28 is not the last one: tomorrow is 29 2 2024.",yv:"Tháng 2 năm 2024 (năm nhuận) có 29 ngày, và ngày 28 không phải ngày cuối: ngày mai là 29 2 2024.",nv:"tháng 2 của năm nhuận"},{i:`29
2
2024
`,n:"leap day",o:"1 3 2024",y:"Day 29 is the last day of February 2024 (a leap year), so tomorrow is the 1st of March: 1 3 2024.",yv:"Ngày 29 là ngày cuối của tháng 2 năm 2024 (năm nhuận), nên ngày mai là ngày 1 tháng 3: 1 3 2024.",nv:"ngày nhuận"},{i:`30
4
2024
`,n:"the end of April",o:"1 5 2024",y:"Day 30 is the last day of April 2024, so tomorrow is the 1st of May: 1 5 2024.",yv:"Ngày 30 là ngày cuối của tháng 4 năm 2024, nên ngày mai là ngày 1 tháng 5: 1 5 2024.",nv:"cuối tháng 4"},{i:`30
5
2024
`,n:"May has 31 days",o:"31 5 2024",y:"May 2024 has 31 days, and day 30 is not the last one: tomorrow is 31 5 2024.",yv:"Tháng 5 năm 2024 có 31 ngày, và ngày 30 không phải ngày cuối: ngày mai là 31 5 2024.",nv:"tháng 5 có 31 ngày"},{i:`31
1
1900
`,n:"the end of January",o:"1 2 1900",y:"Day 31 is the last day of January 1900, so tomorrow is the 1st of February: 1 2 1900.",yv:"Ngày 31 là ngày cuối của tháng 1 năm 1900, nên ngày mai là ngày 1 tháng 2: 1 2 1900.",nv:"cuối tháng 1"},{i:`28
2
1900
`,n:"not a leap year",o:"1 3 1900",y:"Day 28 is the last day of February 1900 (not a leap year), so tomorrow is the 1st of March: 1 3 1900.",yv:"Ngày 28 là ngày cuối của tháng 2 năm 1900 (không phải năm nhuận), nên ngày mai là ngày 1 tháng 3: 1 3 1900.",nv:"không phải năm nhuận"},{i:` +014
003 
 +02024
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"15 3 2024",y:"March 2024 has 31 days, and day 14 is not the last one: tomorrow is 15 3 2024.",yv:"Tháng 3 năm 2024 có 31 ngày, và ngày 14 không phải ngày cuối: ngày mai là 15 3 2024."},{i:`12a
3
2024
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`14
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`14
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`28
2
1000000000000000000000000000100
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1 3 1000000000000000000000000000100",y:"Day 28 is the last day of February 1000000000000000000000000000100 (not a leap year), so tomorrow is the 1st of March: 1 3 1000000000000000000000000000100.",yv:"Ngày 28 là ngày cuối của tháng 2 năm 1000000000000000000000000000100 (không phải năm nhuận), nên ngày mai là ngày 1 tháng 3: 1 3 1000000000000000000000000000100."}],e10:[{i:`123321
`,s:1,o:"YES",y:"1 + 2 + 3 = 6 and 3 + 2 + 1 = 6. The same: lucky!",yv:"1 + 2 + 3 = 6 và 3 + 2 + 1 = 6. Bằng nhau: vé may mắn!"},{i:`123456
`,s:1,o:"NO",y:"1 + 2 + 3 = 6 and 4 + 5 + 6 = 15. Different: not lucky.",yv:"1 + 2 + 3 = 6 và 4 + 5 + 6 = 15. Khác nhau: không may mắn."},{i:`100001
`,n:"zeros in the middle",o:"YES",y:"1 + 0 + 0 = 1 and 0 + 0 + 1 = 1. The same: lucky!",yv:"1 + 0 + 0 = 1 và 0 + 0 + 1 = 1. Bằng nhau: vé may mắn!",nv:"các số 0 ở giữa"},{i:`999999
`,n:"all nines",o:"YES",y:"9 + 9 + 9 = 27 and 9 + 9 + 9 = 27. The same: lucky!",yv:"9 + 9 + 9 = 27 và 9 + 9 + 9 = 27. Bằng nhau: vé may mắn!",nv:"toàn số 9"},{i:`550109
`,n:"equal sums, different digits",o:"YES",y:"5 + 5 + 0 = 10 and 1 + 0 + 9 = 10. The same: lucky!",yv:"5 + 5 + 0 = 10 và 1 + 0 + 9 = 10. Bằng nhau: vé may mắn!",nv:"tổng bằng nhau, chữ số khác nhau"},{i:`100000
`,n:"almost lucky",o:"NO",y:"1 + 0 + 0 = 1 and 0 + 0 + 0 = 0. Different: not lucky.",yv:"1 + 0 + 0 = 1 và 0 + 0 + 0 = 0. Khác nhau: không may mắn.",nv:"suýt may mắn"},{i:`604263
`,n:"off by one",o:"NO",y:"6 + 0 + 4 = 10 and 2 + 6 + 3 = 11. Different: not lucky.",yv:"6 + 0 + 4 = 10 và 2 + 6 + 3 = 11. Khác nhau: không may mắn.",nv:"lệch một"},{i:`385916
`,n:"mixed digits",o:"YES",y:"3 + 8 + 5 = 16 and 9 + 1 + 6 = 16. The same: lucky!",yv:"3 + 8 + 5 = 16 và 9 + 1 + 6 = 16. Bằng nhau: vé may mắn!",nv:"các chữ số lẫn lộn"},{i:` +0123321
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"1 + 2 + 3 = 6 and 3 + 2 + 1 = 6. The same: lucky!",yv:"1 + 2 + 3 = 6 và 3 + 2 + 1 = 6. Bằng nhau: vé may mắn!"},{i:`3+4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],e11:[{i:`3
`,s:1,o:"2",y:"Red + blue: 1+2, 2+1. That is 2 ways.",yv:"Đỏ + xanh: 1+2, 2+1. Đó là 2 cách."},{i:`7
`,s:1,o:"6",y:"Red + blue: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. That is 6 ways.",yv:"Đỏ + xanh: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. Đó là 6 cách."},{i:`2
`,n:"double ones",o:"1",y:"Red + blue: 1+1. That is 1 way.",yv:"Đỏ + xanh: 1+1. Đó là 1 cách.",nv:"hai con một"},{i:`12
`,n:"double sixes",o:"1",y:"Red + blue: 6+6. That is 1 way.",yv:"Đỏ + xanh: 6+6. Đó là 1 cách.",nv:"hai con sáu"},{i:`1
`,n:"too small",o:"0",y:"Two dice always show a total from 2 to 12, so 1 is impossible: 0 ways.",yv:"Hai viên xúc xắc luôn ra tổng từ 2 đến 12, nên tổng 1 là không thể: 0 cách.",nv:"quá nhỏ"},{i:`13
`,n:"too big",o:"0",y:"Two dice always show a total from 2 to 12, so 13 is impossible: 0 ways.",yv:"Hai viên xúc xắc luôn ra tổng từ 2 đến 12, nên tổng 13 là không thể: 0 cách.",nv:"quá lớn"},{i:`6
`,n:"six",o:"5",y:"Red + blue: 1+5, 2+4, 3+3, 4+2, 5+1. That is 5 ways.",yv:"Đỏ + xanh: 1+5, 2+4, 3+3, 4+2, 5+1. Đó là 5 cách.",nv:"sáu"},{i:`9
`,n:"nine",o:"4",y:"Red + blue: 3+6, 4+5, 5+4, 6+3. That is 4 ways.",yv:"Đỏ + xanh: 3+6, 4+5, 5+4, 6+3. Đó là 4 cách.",nv:"chín"},{i:`0
`,n:"zero",o:"0",y:"Two dice always show a total from 2 to 12, so 0 is impossible: 0 ways.",yv:"Hai viên xúc xắc luôn ra tổng từ 2 đến 12, nên tổng 0 là không thể: 0 cách.",nv:"số không"},{i:`-7
`,n:"a negative total",o:"0",y:"Two dice always show a total from 2 to 12, so -7 is impossible: 0 ways.",yv:"Hai viên xúc xắc luôn ra tổng từ 2 đến 12, nên tổng -7 là không thể: 0 cách.",nv:"một tổng âm"},{i:` +03
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2",y:"Red + blue: 1+2, 2+1. That is 2 ways.",yv:"Đỏ + xanh: 1+2, 2+1. Đó là 2 cách."},{i:`1,000
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],e12:[{i:`3
2
`,s:1,o:"4",y:"At worst Bit gets 1 of each of the 3 colors: 3 × 1 = 3 socks and still no set. Sock number 4 must complete one.",yv:"Xui nhất thì Bit lấy được 1 chiếc của mỗi màu trong 3 màu: 3 × 1 = 3 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 4 chắc chắn hoàn thành một bộ."},{i:`2
3
`,s:1,o:"5",y:"At worst Bit gets 2 of each of the 2 colors: 2 × 2 = 4 socks and still no set. Sock number 5 must complete one.",yv:"Xui nhất thì Bit lấy được 2 chiếc của mỗi màu trong 2 màu: 2 × 2 = 4 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 5 chắc chắn hoàn thành một bộ."},{i:`1
5
`,n:"only one color",o:"5",y:"There is only one color, so the first 5 socks always match: 5.",yv:"Chỉ có một màu, nên 5 chiếc đầu tiên luôn cùng màu: 5.",nv:"chỉ có một màu"},{i:`5
1
`,n:"any sock will do",o:"1",y:"Any single sock already makes a set of 1: 1 sock.",yv:"Một chiếc tất bất kỳ đã là một bộ 1 chiếc: 1 chiếc.",nv:"chiếc nào cũng được"},{i:`1000
1000
`,n:"a giant drawer",o:"999001",y:"At worst Bit gets 999 of each of the 1000 colors: 1000 × 999 = 999000 socks and still no set. Sock number 999001 must complete one.",yv:"Xui nhất thì Bit lấy được 999 chiếc của mỗi màu trong 1000 màu: 1000 × 999 = 999000 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 999001 chắc chắn hoàn thành một bộ.",nv:"một ngăn kéo khổng lồ"},{i:`10
2
`,n:"ten colors, a pair",o:"11",y:"At worst Bit gets 1 of each of the 10 colors: 10 × 1 = 10 socks and still no set. Sock number 11 must complete one.",yv:"Xui nhất thì Bit lấy được 1 chiếc của mỗi màu trong 10 màu: 10 × 1 = 10 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 11 chắc chắn hoàn thành một bộ.",nv:"mười màu, cần một đôi"},{i:`4
3
`,n:"four colors, three of a kind",o:"9",y:"At worst Bit gets 2 of each of the 4 colors: 4 × 2 = 8 socks and still no set. Sock number 9 must complete one.",yv:"Xui nhất thì Bit lấy được 2 chiếc của mỗi màu trong 4 màu: 4 × 2 = 8 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 9 chắc chắn hoàn thành một bộ.",nv:"bốn màu, cần ba chiếc cùng màu"},{i:` +03
002 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"4",y:"At worst Bit gets 1 of each of the 3 colors: 3 × 1 = 3 socks and still no set. Sock number 4 must complete one.",yv:"Xui nhất thì Bit lấy được 1 chiếc của mỗi màu trong 3 màu: 3 × 1 = 3 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 4 chắc chắn hoàn thành một bộ."},{i:`7x
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`7
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"6999999999999999999999999999994",y:"At worst Bit gets 999999999999999999999999999999 of each of the 7 colors: 7 × 999999999999999999999999999999 = 6999999999999999999999999999993 socks and still no set. Sock number 6999999999999999999999999999994 must complete one.",yv:"Xui nhất thì Bit lấy được 999999999999999999999999999999 chiếc của mỗi màu trong 7 màu: 7 × 999999999999999999999999999999 = 6999999999999999999999999999993 chiếc mà vẫn chưa đủ bộ. Chiếc thứ 6999999999999999999999999999994 chắc chắn hoàn thành một bộ."}],e14:[{i:`5
2
3
3
`,s:1,o:"3",y:"North minus south: 5 − 2 = 3. East minus west: 3 − 3 = 0. The robot is 3 steps north from home: 3 steps back.",yv:"Bắc trừ nam: 5 − 2 = 3. Đông trừ tây: 3 − 3 = 0. Robot đang cách nhà 3 bước về phía bắc: cần 3 bước để quay về."},{i:`4
4
1
1
`,s:1,o:"HOME",y:"North and south cancel out (4 − 4 = 0), and so do east and west (1 − 1 = 0): HOME.",yv:"Bắc và nam triệt tiêu nhau (4 − 4 = 0), đông và tây cũng vậy (1 − 1 = 0): HOME."},{i:`0
0
0
0
`,n:"never moved",o:"HOME",y:"North and south cancel out (0 − 0 = 0), and so do east and west (0 − 0 = 0): HOME.",yv:"Bắc và nam triệt tiêu nhau (0 − 0 = 0), đông và tây cũng vậy (0 − 0 = 0): HOME.",nv:"chưa từng di chuyển"},{i:`10
0
0
10
`,n:"north and west",o:"20",y:"North minus south: 10 − 0 = 10. East minus west: 0 − 10 = -10. The robot is 10 steps north and 10 steps west from home: 20 steps back.",yv:"Bắc trừ nam: 10 − 0 = 10. Đông trừ tây: 0 − 10 = -10. Robot đang cách nhà 10 bước về phía bắc và 10 bước về phía tây: cần 20 bước để quay về.",nv:"phía bắc và phía tây"},{i:`1000000000
0
0
1000000000
`,n:"a very long walk",o:"2000000000",y:"North minus south: 1000000000 − 0 = 1000000000. East minus west: 0 − 1000000000 = -1000000000. The robot is 1000000000 steps north and 1000000000 steps west from home: 2000000000 steps back.",yv:"Bắc trừ nam: 1000000000 − 0 = 1000000000. Đông trừ tây: 0 − 1000000000 = -1000000000. Robot đang cách nhà 1000000000 bước về phía bắc và 1000000000 bước về phía tây: cần 2000000000 bước để quay về.",nv:"một chuyến đi rất dài"},{i:`3
7
2
0
`,n:"south and east",o:"6",y:"North minus south: 3 − 7 = -4. East minus west: 2 − 0 = 2. The robot is 4 steps south and 2 steps east from home: 6 steps back.",yv:"Bắc trừ nam: 3 − 7 = -4. Đông trừ tây: 2 − 0 = 2. Robot đang cách nhà 4 bước về phía nam và 2 bước về phía đông: cần 6 bước để quay về.",nv:"phía nam và phía đông"},{i:`0
1
0
0
`,n:"one step south",o:"1",y:"North minus south: 0 − 1 = -1. East minus west: 0 − 0 = 0. The robot is 1 step south from home: 1 step back.",yv:"Bắc trừ nam: 0 − 1 = -1. Đông trừ tây: 0 − 0 = 0. Robot đang cách nhà 1 bước về phía nam: cần 1 bước để quay về.",nv:"một bước về phía nam"},{i:` +05
002 
 +03
003 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"North minus south: 5 − 2 = 3. East minus west: 3 − 3 = 0. The robot is 3 steps north from home: 3 steps back.",yv:"Bắc trừ nam: 5 − 2 = 3. Đông trừ tây: 3 − 3 = 0. Robot đang cách nhà 3 bước về phía bắc: cần 3 bước để quay về."},{i:`one
2
3
3
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
2
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
2
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`1000000000000000000000000000000
1
1
1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"1999999999999999999999999999998",y:"North minus south: 1000000000000000000000000000000 − 1 = 999999999999999999999999999999. East minus west: 1 − 1000000000000000000000000000000 = -999999999999999999999999999999. The robot is 999999999999999999999999999999 steps north and 999999999999999999999999999999 steps west from home: 1999999999999999999999999999998 steps back.",yv:"Bắc trừ nam: 1000000000000000000000000000000 − 1 = 999999999999999999999999999999. Đông trừ tây: 1 − 1000000000000000000000000000000 = -999999999999999999999999999999. Robot đang cách nhà 999999999999999999999999999999 bước về phía bắc và 999999999999999999999999999999 bước về phía tây: cần 1999999999999999999999999999998 bước để quay về."}],e13:[{i:`5
1
4
4
2
1
`,s:1,o:"ELEVATOR",y:"Walking: 4 × 4 = 16 s. Elevator: (1 + 4) × 2 + 3 × 1 = 13 s. The elevator is faster: ELEVATOR.",yv:"Đi bộ: 4 × 4 = 16 giây. Thang máy: (1 + 4) × 2 + 3 × 1 = 13 giây. Thang máy nhanh hơn: ELEVATOR."},{i:`1
6
6
2
1
1
`,s:1,o:"STAIRS",y:"Walking: 5 × 2 = 10 s. Elevator: (5 + 5) × 1 + 3 × 1 = 13 s. Walking is faster: STAIRS.",yv:"Đi bộ: 5 × 2 = 10 giây. Thang máy: (5 + 5) × 1 + 3 × 1 = 13 giây. Đi bộ nhanh hơn: STAIRS."},{i:`1
3
1
5
2
2
`,n:"a tie",o:"ELEVATOR",y:"Walking: 2 × 5 = 10 s. Elevator: (0 + 2) × 2 + 3 × 2 = 10 s. A tie, and a tie goes to the elevator: ELEVATOR.",yv:"Đi bộ: 2 × 5 = 10 giây. Thang máy: (0 + 2) × 2 + 3 × 2 = 10 giây. Bằng nhau, và bằng nhau thì chọn thang máy: ELEVATOR.",nv:"bằng nhau"},{i:`4
1
7
4
1
2
`,n:"another tie",o:"ELEVATOR",y:"Walking: 3 × 4 = 12 s. Elevator: (3 + 3) × 1 + 3 × 2 = 12 s. A tie, and a tie goes to the elevator: ELEVATOR.",yv:"Đi bộ: 3 × 4 = 12 giây. Thang máy: (3 + 3) × 1 + 3 × 2 = 12 giây. Bằng nhau, và bằng nhau thì chọn thang máy: ELEVATOR.",nv:"lại bằng nhau"},{i:`10
1
10
1
1
1
`,n:"a fast walker",o:"STAIRS",y:"Walking: 9 × 1 = 9 s. Elevator: (0 + 9) × 1 + 3 × 1 = 12 s. Walking is faster: STAIRS.",yv:"Đi bộ: 9 × 1 = 9 giây. Thang máy: (0 + 9) × 1 + 3 × 1 = 12 giây. Đi bộ nhanh hơn: STAIRS.",nv:"một người đi bộ nhanh"},{i:`1
1000
1000
10
1
100
`,n:"a very tall tower",o:"ELEVATOR",y:"Walking: 999 × 10 = 9990 s. Elevator: (999 + 999) × 1 + 3 × 100 = 2298 s. The elevator is faster: ELEVATOR.",yv:"Đi bộ: 999 × 10 = 9990 giây. Thang máy: (999 + 999) × 1 + 3 × 100 = 2298 giây. Thang máy nhanh hơn: ELEVATOR.",nv:"một tòa tháp rất cao"},{i:`3
2
3
5
4
1
`,n:"just one floor",o:"STAIRS",y:"Walking: 1 × 5 = 5 s. Elevator: (0 + 1) × 4 + 3 × 1 = 7 s. Walking is faster: STAIRS.",yv:"Đi bộ: 1 × 5 = 5 giây. Thang máy: (0 + 1) × 4 + 3 × 1 = 7 giây. Đi bộ nhanh hơn: STAIRS.",nv:"chỉ một tầng"},{i:`2
4
2
3
2
1
`,n:"the doors make the difference",o:"STAIRS",y:"Walking: 2 × 3 = 6 s. Elevator: (0 + 2) × 2 + 3 × 1 = 7 s. Walking is faster: STAIRS.",yv:"Đi bộ: 2 × 3 = 6 giây. Thang máy: (0 + 2) × 2 + 3 × 1 = 7 giây. Đi bộ nhanh hơn: STAIRS.",nv:"cánh cửa tạo nên khác biệt"},{i:`-3
2
-10
4
1
1
`,n:"up from the cellar",o:"ELEVATOR",y:"Walking: 5 × 4 = 20 s. Elevator: (7 + 5) × 1 + 3 × 1 = 15 s. The elevator is faster: ELEVATOR.",yv:"Đi bộ: 5 × 4 = 20 giây. Thang máy: (7 + 5) × 1 + 3 × 1 = 15 giây. Thang máy nhanh hơn: ELEVATOR.",nv:"đi lên từ hầm"},{i:`0
-2
5
3
1
1
`,n:"down to the cellar",o:"STAIRS",y:"Walking: 2 × 3 = 6 s. Elevator: (5 + 2) × 1 + 3 × 1 = 10 s. Walking is faster: STAIRS.",yv:"Đi bộ: 2 × 3 = 6 giây. Thang máy: (5 + 2) × 1 + 3 × 1 = 10 giây. Đi bộ nhanh hơn: STAIRS.",nv:"đi xuống hầm"},{i:`-1
-4
0
4
2
1
`,n:"two cellar floors",o:"ELEVATOR",y:"Walking: 3 × 4 = 12 s. Elevator: (1 + 3) × 2 + 3 × 1 = 11 s. The elevator is faster: ELEVATOR.",yv:"Đi bộ: 3 × 4 = 12 giây. Thang máy: (1 + 3) × 2 + 3 × 1 = 11 giây. Thang máy nhanh hơn: ELEVATOR.",nv:"hai tầng hầm"},{i:` +05
001 
 +04
004 
 +02
001 
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"ELEVATOR",y:"Walking: 4 × 4 = 16 s. Elevator: (1 + 4) × 2 + 3 × 1 = 13 s. The elevator is faster: ELEVATOR.",yv:"Đi bộ: 4 × 4 = 16 giây. Thang máy: (1 + 4) × 2 + 3 × 1 = 13 giây. Thang máy nhanh hơn: ELEVATOR."},{i:`abc
1
4
4
2
1
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`5
1
4
4
2
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`5
1
4
4
2
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`5
1
4
2000000000000000000000000000000
1000000000000000000000000000000
1000000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"STAIRS",y:"Walking: 4 × 2000000000000000000000000000000 = 8000000000000000000000000000000 s. Elevator: (1 + 4) × 1000000000000000000000000000000 + 3 × 1000000000000000000000000000001 = 8000000000000000000000000000003 s. Walking is faster: STAIRS.",yv:"Đi bộ: 4 × 2000000000000000000000000000000 = 8000000000000000000000000000000 giây. Thang máy: (1 + 4) × 1000000000000000000000000000000 + 3 × 1000000000000000000000000000001 = 8000000000000000000000000000003 giây. Đi bộ nhanh hơn: STAIRS."}],e15:[{i:`4
`,s:1,o:"2",y:"There are 2 even and 2 odd cards. Even pairs: 2 × 1 ÷ 2 = 1. Odd pairs: 2 × 1 ÷ 2 = 1. Total: 2.",yv:"Có 2 thẻ chẵn và 2 thẻ lẻ. Cặp chẵn: 2 × 1 ÷ 2 = 1. Cặp lẻ: 2 × 1 ÷ 2 = 1. Tổng cộng: 2."},{i:`5
`,s:1,o:"4",y:"There are 2 even and 3 odd cards. Even pairs: 2 × 1 ÷ 2 = 1. Odd pairs: 3 × 2 ÷ 2 = 3. Total: 4.",yv:"Có 2 thẻ chẵn và 3 thẻ lẻ. Cặp chẵn: 2 × 1 ÷ 2 = 1. Cặp lẻ: 3 × 2 ÷ 2 = 3. Tổng cộng: 4."},{i:`1
`,n:"one card",o:"0",y:"With only one card there is no pair at all: 0.",yv:"Chỉ có một tấm thẻ thì không có cặp nào cả: 0.",nv:"một tấm thẻ"},{i:`2
`,n:"two cards",o:"0",y:"There are 1 even and 1 odd cards. Even pairs: 1 × 0 ÷ 2 = 0. Odd pairs: 1 × 0 ÷ 2 = 0. Total: 0.",yv:"Có 1 thẻ chẵn và 1 thẻ lẻ. Cặp chẵn: 1 × 0 ÷ 2 = 0. Cặp lẻ: 1 × 0 ÷ 2 = 0. Tổng cộng: 0.",nv:"hai tấm thẻ"},{i:`3
`,n:"three cards",o:"1",y:"There are 1 even and 2 odd cards. Even pairs: 1 × 0 ÷ 2 = 0. Odd pairs: 2 × 1 ÷ 2 = 1. Total: 1.",yv:"Có 1 thẻ chẵn và 2 thẻ lẻ. Cặp chẵn: 1 × 0 ÷ 2 = 0. Cặp lẻ: 2 × 1 ÷ 2 = 1. Tổng cộng: 1.",nv:"ba tấm thẻ"},{i:`10
`,n:"ten cards",o:"20",y:"There are 5 even and 5 odd cards. Even pairs: 5 × 4 ÷ 2 = 10. Odd pairs: 5 × 4 ÷ 2 = 10. Total: 20.",yv:"Có 5 thẻ chẵn và 5 thẻ lẻ. Cặp chẵn: 5 × 4 ÷ 2 = 10. Cặp lẻ: 5 × 4 ÷ 2 = 10. Tổng cộng: 20.",nv:"mười tấm thẻ"},{i:`1000000000
`,n:"a billion cards",o:"249999999500000000",y:"There are 500000000 even and 500000000 odd cards. Even pairs: 500000000 × 499999999 ÷ 2 = 124999999750000000. Odd pairs: 500000000 × 499999999 ÷ 2 = 124999999750000000. Total: 249999999500000000.",yv:"Có 500000000 thẻ chẵn và 500000000 thẻ lẻ. Cặp chẵn: 500000000 × 499999999 ÷ 2 = 124999999750000000. Cặp lẻ: 500000000 × 499999999 ÷ 2 = 124999999750000000. Tổng cộng: 249999999500000000.",nv:"một tỉ tấm thẻ"},{i:`0
`,n:"no cards",o:"0",y:"There are no cards, so there is no pair: 0.",yv:"Không có tấm thẻ nào, nên không có cặp nào: 0.",nv:"không có tấm thẻ nào"},{i:` +04
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2",y:"There are 2 even and 2 odd cards. Even pairs: 2 × 1 ÷ 2 = 1. Odd pairs: 2 × 1 ÷ 2 = 1. Total: 2.",yv:"Có 2 thẻ chẵn và 2 thẻ lẻ. Cặp chẵn: 2 × 1 ÷ 2 = 1. Cặp lẻ: 2 × 1 ÷ 2 = 1. Tổng cộng: 2."},{i:`ten
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`1000000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"249999999999999999999999999999500000000000000000000000000000",y:"There are 500000000000000000000000000000 even and 500000000000000000000000000000 odd cards. Even pairs: 500000000000000000000000000000 × 499999999999999999999999999999 ÷ 2 = 124999999999999999999999999999750000000000000000000000000000. Odd pairs: 500000000000000000000000000000 × 499999999999999999999999999999 ÷ 2 = 124999999999999999999999999999750000000000000000000000000000. Total: 249999999999999999999999999999500000000000000000000000000000.",yv:"Có 500000000000000000000000000000 thẻ chẵn và 500000000000000000000000000000 thẻ lẻ. Cặp chẵn: 500000000000000000000000000000 × 499999999999999999999999999999 ÷ 2 = 124999999999999999999999999999750000000000000000000000000000. Cặp lẻ: 500000000000000000000000000000 × 499999999999999999999999999999 ÷ 2 = 124999999999999999999999999999750000000000000000000000000000. Tổng cộng: 249999999999999999999999999999500000000000000000000000000000."}],e16:[{i:`10
`,s:1,o:"3",y:"Only the square-numbered lockers end up open: 1, 4, 9. There are 3 square numbers up to 10, because 3 × 3 = 9 is not more than 10, but 4 × 4 = 16 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4, 9. Có 3 số chính phương không vượt quá 10, vì 3 × 3 = 9 không lớn hơn 10, còn 4 × 4 = 16 thì lớn hơn."},{i:`16
`,s:1,o:"4",y:"Only the square-numbered lockers end up open: 1, 4, 9, 16. There are 4 square numbers up to 16, because 4 × 4 = 16 is not more than 16, but 5 × 5 = 25 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4, 9, 16. Có 4 số chính phương không vượt quá 16, vì 4 × 4 = 16 không lớn hơn 16, còn 5 × 5 = 25 thì lớn hơn."},{i:`1
`,n:"one locker",o:"1",y:"Only the square-numbered lockers end up open: 1. There is 1 square number up to 1, because 1 × 1 = 1 is not more than 1, but 2 × 2 = 4 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1. Có 1 số chính phương không vượt quá 1, vì 1 × 1 = 1 không lớn hơn 1, còn 2 × 2 = 4 thì lớn hơn.",nv:"một tủ"},{i:`3
`,n:"three lockers",o:"1",y:"Only the square-numbered lockers end up open: 1. There is 1 square number up to 3, because 1 × 1 = 1 is not more than 3, but 2 × 2 = 4 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1. Có 1 số chính phương không vượt quá 3, vì 1 × 1 = 1 không lớn hơn 3, còn 2 × 2 = 4 thì lớn hơn.",nv:"ba tủ"},{i:`4
`,n:"four lockers",o:"2",y:"Only the square-numbered lockers end up open: 1, 4. There are 2 square numbers up to 4, because 2 × 2 = 4 is not more than 4, but 3 × 3 = 9 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4. Có 2 số chính phương không vượt quá 4, vì 2 × 2 = 4 không lớn hơn 4, còn 3 × 3 = 9 thì lớn hơn.",nv:"bốn tủ"},{i:`100
`,n:"a hundred lockers",o:"10",y:"Only the square-numbered lockers end up open: 1, 4, 9, …, 100. There are 10 square numbers up to 100, because 10 × 10 = 100 is not more than 100, but 11 × 11 = 121 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4, 9, …, 100. Có 10 số chính phương không vượt quá 100, vì 10 × 10 = 100 không lớn hơn 100, còn 11 × 11 = 121 thì lớn hơn.",nv:"một trăm tủ"},{i:`1000000000
`,n:"a billion lockers",o:"31622",y:"Only the square-numbered lockers end up open: 1, 4, 9, …, 999950884. There are 31622 square numbers up to 1000000000, because 31622 × 31622 = 999950884 is not more than 1000000000, but 31623 × 31623 = 1000014129 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4, 9, …, 999950884. Có 31622 số chính phương không vượt quá 1000000000, vì 31622 × 31622 = 999950884 không lớn hơn 1000000000, còn 31623 × 31623 = 1000014129 thì lớn hơn.",nv:"một tỉ tủ"},{i:`99
`,n:"just under a hundred",o:"9",y:"Only the square-numbered lockers end up open: 1, 4, 9, …, 81. There are 9 square numbers up to 99, because 9 × 9 = 81 is not more than 99, but 10 × 10 = 100 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4, 9, …, 81. Có 9 số chính phương không vượt quá 99, vì 9 × 9 = 81 không lớn hơn 99, còn 10 × 10 = 100 thì lớn hơn.",nv:"gần một trăm"},{i:`0
`,n:"no lockers",o:"0",y:"There are no lockers, so none can be open: 0.",yv:"Không có tủ nào, nên không có tủ nào mở: 0.",nv:"không có tủ nào"},{i:` +010
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"3",y:"Only the square-numbered lockers end up open: 1, 4, 9. There are 3 square numbers up to 10, because 3 × 3 = 9 is not more than 10, but 4 × 4 = 16 is.",yv:"Chỉ những tủ mang số chính phương là mở lúc cuối: 1, 4, 9. Có 3 số chính phương không vượt quá 10, vì 3 × 3 = 9 không lớn hơn 10, còn 4 × 4 = 16 thì lớn hơn."},{i:`3+4
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],e17:[{i:`2024
`,s:1,o:"2112",y:"Counting up from 2025, the first year that reads the same backwards is 2112, 88 years later.",yv:"Đếm tăng dần từ 2025, năm đầu tiên đọc ngược vẫn như cũ là 2112, 88 năm sau."},{i:`2002
`,s:1,o:"2112",y:"2002 is a palindrome itself, but the party must come after it. Counting up from 2003, the first year that reads the same backwards is 2112, 110 years later.",yv:"Bản thân 2002 là năm đối xứng, nhưng bữa tiệc phải đến sau nó. Đếm tăng dần từ 2003, năm đầu tiên đọc ngược vẫn như cũ là 2112, 110 năm sau."},{i:`1000
`,n:"the first four-digit year",o:"1001",y:"Counting up from 1001, the first year that reads the same backwards is 1001, 1 year later.",yv:"Đếm tăng dần từ 1001, năm đầu tiên đọc ngược vẫn như cũ là 1001, 1 năm sau.",nv:"năm có bốn chữ số đầu tiên"},{i:`1990
`,n:"the nineties",o:"1991",y:"Counting up from 1991, the first year that reads the same backwards is 1991, 1 year later.",yv:"Đếm tăng dần từ 1991, năm đầu tiên đọc ngược vẫn như cũ là 1991, 1 năm sau.",nv:"những năm chín mươi"},{i:`2112
`,n:"right after a party",o:"2222",y:"2112 is a palindrome itself, but the party must come after it. Counting up from 2113, the first year that reads the same backwards is 2222, 110 years later.",yv:"Bản thân 2112 là năm đối xứng, nhưng bữa tiệc phải đến sau nó. Đếm tăng dần từ 2113, năm đầu tiên đọc ngược vẫn như cũ là 2222, 110 năm sau.",nv:"ngay sau một bữa tiệc"},{i:`9988
`,n:"the last party",o:"9999",y:"Counting up from 9989, the first year that reads the same backwards is 9999, 11 years later.",yv:"Đếm tăng dần từ 9989, năm đầu tiên đọc ngược vẫn như cũ là 9999, 11 năm sau.",nv:"bữa tiệc cuối cùng"},{i:`1221
`,n:"another party year",o:"1331",y:"1221 is a palindrome itself, but the party must come after it. Counting up from 1222, the first year that reads the same backwards is 1331, 110 years later.",yv:"Bản thân 1221 là năm đối xứng, nhưng bữa tiệc phải đến sau nó. Đếm tăng dần từ 1222, năm đầu tiên đọc ngược vẫn như cũ là 1331, 110 năm sau.",nv:"lại một năm có tiệc"},{i:`5554
`,n:"very close",o:"5555",y:"Counting up from 5555, the first year that reads the same backwards is 5555, 1 year later.",yv:"Đếm tăng dần từ 5555, năm đầu tiên đọc ngược vẫn như cũ là 5555, 1 năm sau.",nv:"rất gần"},{i:` +02024
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"2112",y:"Counting up from 2025, the first year that reads the same backwards is 2112, 88 years later.",yv:"Đếm tăng dần từ 2025, năm đầu tiên đọc ngược vẫn như cũ là 2112, 88 năm sau."},{i:`-
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1}],e18:[{i:`2
7
6
9
5
1
4
3
8
`,s:1,o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 15: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 15: một ma phương. YES!"},{i:`1
2
3
4
5
6
7
8
9
`,s:1,o:"NO",y:"Row 1 adds up to 6, but row 2 adds up to 15: NO.",yv:"Hàng 1 có tổng 6, nhưng hàng 2 có tổng 15: NO."},{i:`5
5
5
5
5
5
5
5
5
`,n:"all fives",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 15: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 15: một ma phương. YES!",nv:"toàn số 5"},{i:`8
1
6
3
5
7
4
9
2
`,n:"a famous magic square",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 15: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 15: một ma phương. YES!",nv:"một ma phương nổi tiếng"},{i:`2
7
6
9
5
1
4
8
3
`,n:"two tiles swapped",o:"NO",y:"Row 1 adds up to 15, but column 2 adds up to 20: NO.",yv:"Hàng 1 có tổng 15, nhưng cột 2 có tổng 20: NO.",nv:"hai viên gạch bị đổi chỗ"},{i:`1
1
1
1
1
1
2
2
2
`,n:"the rows differ",o:"NO",y:"Row 1 adds up to 3, but row 3 adds up to 6: NO.",yv:"Hàng 1 có tổng 3, nhưng hàng 3 có tổng 6: NO.",nv:"các hàng khác nhau"},{i:`4
9
2
3
5
7
8
1
6
`,n:"another magic square",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 15: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 15: một ma phương. YES!",nv:"lại một ma phương"},{i:`2
2
2
3
3
3
4
4
4
`,n:"growing rows",o:"NO",y:"Row 1 adds up to 6, but row 2 adds up to 9: NO.",yv:"Hàng 1 có tổng 6, nhưng hàng 2 có tổng 9: NO.",nv:"các hàng tăng dần"},{i:`1
2
3
2
3
1
3
1
2
`,n:"one diagonal is wrong",o:"NO",y:"Row 1 adds up to 6, but the diagonal from the top right adds up to 9: NO.",yv:"Hàng 1 có tổng 6, nhưng đường chéo từ góc trên bên phải có tổng 9: NO.",nv:"một đường chéo bị sai"},{i:`1
2
3
1
2
3
1
2
3
`,n:"rows and diagonals match, columns do not",o:"NO",y:"Row 1 adds up to 6, but column 1 adds up to 3: NO.",yv:"Hàng 1 có tổng 6, nhưng cột 1 có tổng 3: NO.",nv:"hàng và đường chéo khớp, cột thì không"},{i:`-3
2
1
4
0
-4
-1
-2
3
`,n:"every line adds up to 0",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 0: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 0: một ma phương. YES!",nv:"mọi đường đều có tổng bằng 0"},{i:`-8
-1
-6
-3
-5
-7
-4
-9
-2
`,n:"all negative",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to -15: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng -15: một ma phương. YES!",nv:"toàn số âm"},{i:`0
0
0
0
0
0
0
0
0
`,n:"all zeros",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 0: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 0: một ma phương. YES!",nv:"toàn số 0"},{i:`-2
7
6
9
5
1
4
3
8
`,n:"one minus sign too many",o:"NO",y:"Row 1 adds up to 11, but row 2 adds up to 15: NO.",yv:"Hàng 1 có tổng 11, nhưng hàng 2 có tổng 15: NO.",nv:"thừa một dấu trừ"},{i:` +02
007 
 +06
009 
 +05
001 
 +04
003 
 +08
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 15: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 15: một ma phương. YES!"},{i:`1,000
7
6
9
5
1
4
3
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
7
6
9
5
1
4
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
7
6
9
5
1
4
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`200000000000000000000000000000
700000000000000000000000000000
600000000000000000000000000000
900000000000000000000000000000
500000000000000000000000000000
100000000000000000000000000000
400000000000000000000000000000
300000000000000000000000000000
800000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"YES",y:"All 3 rows, 3 columns and 2 diagonals add up to 1500000000000000000000000000000: a magic square. YES!",yv:"Cả 3 hàng, 3 cột và 2 đường chéo đều có tổng 1500000000000000000000000000000: một ma phương. YES!"},{i:`200000000000000000000000000000
700000000000000000000000000000
600000000000000000000000000000
900000000000000000000000000000
500000000000000000000000000000
100000000000000000000000000000
400000000000000000000000000000
300000000000000000000000000000
800000000000000000000000000001
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"NO",y:"Row 1 adds up to 1500000000000000000000000000000, but row 3 adds up to 1500000000000000000000000000001: NO.",yv:"Hàng 1 có tổng 1500000000000000000000000000000, nhưng hàng 3 có tổng 1500000000000000000000000000001: NO."}],e19:[{i:`2
3
2
`,s:1,o:"23",y:"23 % 3 = 2, 23 % 5 = 3 and 23 % 7 = 2, and no smaller positive number works for all three.",yv:"23 % 3 = 2, 23 % 5 = 3 và 23 % 7 = 2, và không có số dương nào nhỏ hơn thỏa mãn cả ba."},{i:`1
1
1
`,s:1,o:"1",y:"1 % 3 = 1, 1 % 5 = 1 and 1 % 7 = 1, and no smaller positive number works for all three.",yv:"1 % 3 = 1, 1 % 5 = 1 và 1 % 7 = 1, và không có số dương nào nhỏ hơn thỏa mãn cả ba."},{i:`0
0
0
`,n:"nobody left over",o:"105",y:"0 does not count, because it is not positive. 105 = 3 × 5 × 7 is the smallest positive number that divides by 3, 5 and 7.",yv:"0 không được tính, vì nó không phải số dương. 105 = 3 × 5 × 7 là số dương nhỏ nhất chia hết cho cả 3, 5 và 7.",nv:"không ai bị dư"},{i:`2
4
6
`,n:"one short every time",o:"104",y:"104 % 3 = 2, 104 % 5 = 4 and 104 % 7 = 6, and no smaller positive number works for all three.",yv:"104 % 3 = 2, 104 % 5 = 4 và 104 % 7 = 6, và không có số dương nào nhỏ hơn thỏa mãn cả ba.",nv:"lần nào cũng thiếu một"},{i:`1
0
0
`,n:"a multiple of 35",o:"70",y:"70 % 3 = 1, 70 % 5 = 0 and 70 % 7 = 0, and no smaller positive number works for all three.",yv:"70 % 3 = 1, 70 % 5 = 0 và 70 % 7 = 0, và không có số dương nào nhỏ hơn thỏa mãn cả ba.",nv:"một bội số của 35"},{i:`0
1
2
`,n:"counting up",o:"51",y:"51 % 3 = 0, 51 % 5 = 1 and 51 % 7 = 2, and no smaller positive number works for all three.",yv:"51 % 3 = 0, 51 % 5 = 1 và 51 % 7 = 2, và không có số dương nào nhỏ hơn thỏa mãn cả ba.",nv:"đếm tăng dần"},{i:`2
0
5
`,n:"a small army",o:"5",y:"5 % 3 = 2, 5 % 5 = 0 and 5 % 7 = 5, and no smaller positive number works for all three.",yv:"5 % 3 = 2, 5 % 5 = 0 và 5 % 7 = 5, và không có số dương nào nhỏ hơn thỏa mãn cả ba.",nv:"một đội quân nhỏ"},{i:`1
2
3
`,n:"one, two, three",o:"52",y:"52 % 3 = 1, 52 % 5 = 2 and 52 % 7 = 3, and no smaller positive number works for all three.",yv:"52 % 3 = 1, 52 % 5 = 2 và 52 % 7 = 3, và không có số dương nào nhỏ hơn thỏa mãn cả ba.",nv:"một, hai, ba"},{i:` +02
003 
 +02
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"23",y:"23 % 3 = 2, 23 % 5 = 3 and 23 % 7 = 2, and no smaller positive number works for all three.",yv:"23 % 3 = 2, 23 % 5 = 3 và 23 % 7 = 2, và không có số dương nào nhỏ hơn thỏa mãn cả ba."},{i:`one
3
2
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
3
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
3
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1}],e20:[{i:`2
5
8
`,s:1,o:"11",y:"5 − 2 = 3 and 8 − 5 = 3: an AP with jump 3. Next: 8 + 3 = 11.",yv:"5 − 2 = 3 và 8 − 5 = 3: một cấp số cộng với bước nhảy 3. Tiếp theo: 8 + 3 = 11."},{i:`3
6
12
`,s:1,o:"24",y:"Not an AP (6 − 3 = 3, but 12 − 6 = 6). But 6 × 6 = 3 × 12 = 36: a GP with ratio 2. Next: 12 × 12 ÷ 6 = 24.",yv:"Không phải cấp số cộng (6 − 3 = 3, nhưng 12 − 6 = 6). Nhưng 6 × 6 = 3 × 12 = 36: một cấp số nhân với công bội 2. Tiếp theo: 12 × 12 ÷ 6 = 24."},{i:`7
7
7
`,n:"both at once",o:"7",y:"7 − 7 = 0 and 7 − 7 = 0: an AP with jump 0. Next: 7 + 0 = 7.",yv:"7 − 7 = 0 và 7 − 7 = 0: một cấp số cộng với bước nhảy 0. Tiếp theo: 7 + 0 = 7.",nv:"cả hai cùng lúc"},{i:`8
4
2
`,n:"halving",o:"1",y:"Not an AP (4 − 8 = -4, but 2 − 4 = -2). But 4 × 4 = 8 × 2 = 16: a GP with ratio 1/2. Next: 2 × 2 ÷ 4 = 1.",yv:"Không phải cấp số cộng (4 − 8 = -4, nhưng 2 − 4 = -2). Nhưng 4 × 4 = 8 × 2 = 16: một cấp số nhân với công bội 1/2. Tiếp theo: 2 × 2 ÷ 4 = 1.",nv:"chia đôi"},{i:`9
6
3
`,n:"down to zero",o:"0",y:"6 − 9 = -3 and 3 − 6 = -3: an AP with jump -3. Next: 3 + (-3) = 0.",yv:"6 − 9 = -3 và 3 − 6 = -3: một cấp số cộng với bước nhảy -3. Tiếp theo: 3 + (-3) = 0.",nv:"giảm xuống 0"},{i:`16
24
36
`,n:"a ratio of 1.5",o:"54",y:"Not an AP (24 − 16 = 8, but 36 − 24 = 12). But 24 × 24 = 16 × 36 = 576: a GP with ratio 3/2. Next: 36 × 36 ÷ 24 = 54.",yv:"Không phải cấp số cộng (24 − 16 = 8, nhưng 36 − 24 = 12). Nhưng 24 × 24 = 16 × 36 = 576: một cấp số nhân với công bội 3/2. Tiếp theo: 36 × 36 ÷ 24 = 54.",nv:"công bội 1,5"},{i:`1
2
4
`,n:"doubling",o:"8",y:"Not an AP (2 − 1 = 1, but 4 − 2 = 2). But 2 × 2 = 1 × 4 = 4: a GP with ratio 2. Next: 4 × 4 ÷ 2 = 8.",yv:"Không phải cấp số cộng (2 − 1 = 1, nhưng 4 − 2 = 2). Nhưng 2 × 2 = 1 × 4 = 4: một cấp số nhân với công bội 2. Tiếp theo: 4 × 4 ÷ 2 = 8.",nv:"nhân đôi"},{i:`1
3
4
`,n:"neither",o:"NONE",y:"Not an AP (3 − 1 = 2, but 4 − 3 = 1), and not a GP (3 × 3 = 9, but 1 × 4 = 4): NONE.",yv:"Không phải cấp số cộng (3 − 1 = 2, nhưng 4 − 3 = 1), và cũng không phải cấp số nhân (3 × 3 = 9, nhưng 1 × 4 = 4): NONE.",nv:"không phải cả hai"},{i:`2
3
5
`,n:"neither again",o:"NONE",y:"Not an AP (3 − 2 = 1, but 5 − 3 = 2), and not a GP (3 × 3 = 9, but 2 × 5 = 10): NONE.",yv:"Không phải cấp số cộng (3 − 2 = 1, nhưng 5 − 3 = 2), và cũng không phải cấp số nhân (3 × 3 = 9, nhưng 2 × 5 = 10): NONE.",nv:"lại không phải cả hai"},{i:`4
2
0
`,n:"below 0 next",o:"-2",y:"2 − 4 = -2 and 0 − 2 = -2: an AP with jump -2. Next: 0 + (-2) = -2.",yv:"2 − 4 = -2 và 0 − 2 = -2: một cấp số cộng với bước nhảy -2. Tiếp theo: 0 + (-2) = -2.",nv:"số tiếp theo nhỏ hơn 0"},{i:`-3
0
3
`,n:"through zero",o:"6",y:"0 − (-3) = 3 and 3 − 0 = 3: an AP with jump 3. Next: 3 + 3 = 6.",yv:"0 − (-3) = 3 và 3 − 0 = 3: một cấp số cộng với bước nhảy 3. Tiếp theo: 3 + 3 = 6.",nv:"đi qua số 0"},{i:`-7
-5
-3
`,n:"a negative AP",o:"-1",y:"-5 − (-7) = 2 and -3 − (-5) = 2: an AP with jump 2. Next: -3 + 2 = -1.",yv:"-5 − (-7) = 2 và -3 − (-5) = 2: một cấp số cộng với bước nhảy 2. Tiếp theo: -3 + 2 = -1.",nv:"cấp số cộng âm"},{i:`-2
4
-8
`,n:"a negative ratio",o:"16",y:"Not an AP (4 − (-2) = 6, but -8 − 4 = -12). But 4 × 4 = -2 × (-8) = 16: a GP with ratio -2. Next: -8 × (-8) ÷ 4 = 16.",yv:"Không phải cấp số cộng (4 − (-2) = 6, nhưng -8 − 4 = -12). Nhưng 4 × 4 = -2 × (-8) = 16: một cấp số nhân với công bội -2. Tiếp theo: -8 × (-8) ÷ 4 = 16.",nv:"công bội âm"},{i:`-1
-2
-4
`,n:"a negative GP",o:"-8",y:"Not an AP (-2 − (-1) = -1, but -4 − (-2) = -2). But -2 × (-2) = -1 × (-4) = 4: a GP with ratio 2. Next: -4 × (-4) ÷ (-2) = -8.",yv:"Không phải cấp số cộng (-2 − (-1) = -1, nhưng -4 − (-2) = -2). Nhưng -2 × (-2) = -1 × (-4) = 4: một cấp số nhân với công bội 2. Tiếp theo: -4 × (-4) ÷ (-2) = -8.",nv:"cấp số nhân âm"},{i:`0
0
0
`,n:"all zeros",o:"0",y:"0 − 0 = 0 and 0 − 0 = 0: an AP with jump 0. Next: 0 + 0 = 0.",yv:"0 − 0 = 0 và 0 − 0 = 0: một cấp số cộng với bước nhảy 0. Tiếp theo: 0 + 0 = 0.",nv:"toàn số 0"},{i:`5
0
0
`,n:"only zeros after the first",o:"NONE",y:"Not an AP (0 − 5 = -5, but 0 − 0 = 0), and with a 0 among them they do not count as a GP: NONE.",yv:"Không phải cấp số cộng (0 − 5 = -5, nhưng 0 − 0 = 0), và vì có số 0 nên cũng không được tính là cấp số nhân: NONE.",nv:"sau số đầu toàn số 0"},{i:`0
0
4
`,n:"zeros first",o:"NONE",y:"Not an AP (0 − 0 = 0, but 4 − 0 = 4), and with a 0 among them they do not count as a GP: NONE.",yv:"Không phải cấp số cộng (0 − 0 = 0, nhưng 4 − 0 = 4), và vì có số 0 nên cũng không được tính là cấp số nhân: NONE.",nv:"bắt đầu bằng các số 0"},{i:` +02
005 
 +08
`,c:"odd",n:"Numbers written in another way",nv:"Số được viết theo cách khác",o:"11",y:"5 − 2 = 3 and 8 − 5 = 3: an AP with jump 3. Next: 8 + 3 = 11.",yv:"5 − 2 = 3 và 8 − 5 = 3: một cấp số cộng với bước nhảy 3. Tiếp theo: 8 + 3 = 11."},{i:`abc
5
8
`,c:"bad",n:"Text instead of a number",nv:"Chữ thay cho số",e:1},{i:`2
5
2.5
`,c:"bad",n:"A decimal number instead of a whole one",nv:"Số thập phân thay cho số nguyên",e:1},{i:"",c:"miss",n:"No input at all",nv:"Không có đầu vào nào",e:1},{i:`2
5
`,c:"miss",n:"The last number is missing",nv:"Thiếu số cuối cùng",e:1},{i:`100000000000000000000000000000
300000000000000000000000000000
500000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"700000000000000000000000000000",y:"300000000000000000000000000000 − 100000000000000000000000000000 = 200000000000000000000000000000 and 500000000000000000000000000000 − 300000000000000000000000000000 = 200000000000000000000000000000: an AP with jump 200000000000000000000000000000. Next: 500000000000000000000000000000 + 200000000000000000000000000000 = 700000000000000000000000000000.",yv:"300000000000000000000000000000 − 100000000000000000000000000000 = 200000000000000000000000000000 và 500000000000000000000000000000 − 300000000000000000000000000000 = 200000000000000000000000000000: một cấp số cộng với bước nhảy 200000000000000000000000000000. Tiếp theo: 500000000000000000000000000000 + 200000000000000000000000000000 = 700000000000000000000000000000."},{i:`100000000000000000000000000000
300000000000000000000000000000
900000000000000000000000000000
`,c:"big",n:"Giant numbers",nv:"Số khổng lồ",o:"2700000000000000000000000000000",y:"Not an AP (300000000000000000000000000000 − 100000000000000000000000000000 = 200000000000000000000000000000, but 900000000000000000000000000000 − 300000000000000000000000000000 = 600000000000000000000000000000). But 300000000000000000000000000000 × 300000000000000000000000000000 = 100000000000000000000000000000 × 900000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000: a GP with ratio 3. Next: 900000000000000000000000000000 × 900000000000000000000000000000 ÷ 300000000000000000000000000000 = 2700000000000000000000000000000.",yv:"Không phải cấp số cộng (300000000000000000000000000000 − 100000000000000000000000000000 = 200000000000000000000000000000, nhưng 900000000000000000000000000000 − 300000000000000000000000000000 = 600000000000000000000000000000). Nhưng 300000000000000000000000000000 × 300000000000000000000000000000 = 100000000000000000000000000000 × 900000000000000000000000000000 = 90000000000000000000000000000000000000000000000000000000000: một cấp số nhân với công bội 3. Tiếp theo: 900000000000000000000000000000 × 900000000000000000000000000000 ÷ 300000000000000000000000000000 = 2700000000000000000000000000000."}]},NEWL={a1:{t:"Ticket Price",tag:"elif chains",story:"The meadow cinema has a price board by the door. Little kids get in free, even babies who are not born yet: their age is below 0!",task:"Read a visitor’s age. A ticket costs <b>0</b> coins for ages under 5, <b>5</b> coins for ages 5 to 12, <b>10</b> coins for ages 13 to 59, and <b>6</b> coins for ages 60 and up. Print the price.",inp:"One integer: the age.",out:"One integer: the price in coins.",lim:"−1 ≤ age ≤ 120",ex:["Age 4 is under 5, so the ticket is free: 0 coins.","Age 30 is from 13 to 59, so the ticket costs 10 coins."],hints:["Check the age groups from youngest to oldest. As soon as one condition is true, Python skips every <code>elif</code> below it.",["Because the groups are checked in order, the second test only needs <code>age &lt;= 12</code>: anyone under 5 was already caught.",`if age < 5:
    print(0)
elif age <= 12:
    print(5)
# two more groups to go…`]],code:`age = int(input())
`},a2:{t:"Speed Check",tag:"comparing",story:"Turbo the tortoise got a rocket skateboard, and now the meadow road needs a speed camera.",task:"Read the speed limit <var>L</var> and a skateboard’s speed <var>s</var>. Print <b>OK</b> if <var>s</var> is not above the limit, <b>WARNING</b> if it is above the limit by 10 or less, and <b>FINE</b> if it is more than 10 above the limit. A negative speed means that the skateboard rolls backwards.",inp:"Two lines: <var>L</var>, then <var>s</var>.",out:"OK, WARNING or FINE.",lim:"1 ≤ L ≤ 300, −300 ≤ s ≤ 300",ex:["45 is not above the limit 50: OK.","57 is 7 above the limit 50. That is 10 or less: WARNING."],hints:["How far over the limit is the skateboard? That is <code>s - L</code>.",["Check the OK case first. If the speed is not OK, look at how far over it is.",`if s <= L:
    print("OK")
elif s - L <= 10:
    ...
else:
    ...`]],code:`L = int(input())
s = int(input())
`},a3:{t:"Closest to 100",tag:"abs()",story:"Two friends throw beanbags at a long number line painted on the grass. The target is the number 100.",task:"Read the two landing spots <var>a</var> and <var>b</var>. Print <b>FIRST</b> if <var>a</var> is closer to 100, <b>SECOND</b> if <var>b</var> is closer, and <b>TIE</b> if both are equally close.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"FIRST, SECOND or TIE.",lim:"−1000 ≤ a, b ≤ 1000",ex:["90 is 10 away from 100 and 104 is 4 away. 4 is smaller: SECOND.","97 is 3 away from 100 and 103 is 3 away. Equally close: TIE."],hints:["The distance from <var>x</var> to 100 is <code>abs(x - 100)</code>. It is never negative, whichever side of 100 you land on.",["Work out both distances first, then compare them.",`da = abs(a - 100)
db = abs(b - 100)
if da < db:
    print("FIRST")
# two more cases…`]],code:`a = int(input())
b = int(input())
`},a4:{t:"Glass Elevator",tag:"elif chains",story:"Bit rides the glass elevator of the tallest tree house in the meadow. Floors below 0 are underground.",task:"The elevator is on floor <var>a</var>, and someone presses the button on floor <var>b</var>. Print <b>UP</b> and the number of floors to travel if <var>b</var> is higher, <b>DOWN</b> and the number of floors if it is lower, or <b>STAY</b> if it is the same floor.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"UP k or DOWN k (a word, a space, a number), or STAY.",lim:"−10 ≤ a, b ≤ 100",ex:["Floor 7 is above floor 2: 7 − 2 = 5 floors up.","Floor 1 is below floor 6: 6 − 1 = 5 floors down."],hints:["Going up, the distance is <code>b - a</code>. Going down it is <code>a - b</code>. Both are positive numbers.",['<code>print("UP", 5)</code> prints <code>UP 5</code>, with a space in between.',`if b > a:
    print("UP", b - a)
elif ...:
    ...
else:
    print("STAY")`]],code:`a = int(input())
b = int(input())
`},a5:{t:"Season Finder",tag:"or",story:"The meadow’s flower clock shows the month as a number, and the bees want to know the season. When the clock is broken, it shows nonsense.",task:"Read a number <var>m</var>. The months go from 1 (January) to 12 (December). Print <b>WINTER</b> for months 12, 1 and 2, <b>SPRING</b> for 3 to 5, <b>SUMMER</b> for 6 to 8 and <b>AUTUMN</b> for 9 to 11. If there is no month with this number, print <b>NONE</b>.",inp:"One integer <var>m</var>.",out:"WINTER, SPRING, SUMMER, AUTUMN or NONE.",lim:"−100 ≤ m ≤ 100",ex:["Month 4 is one of 3, 4, 5: SPRING.","Month 12 is one of 12, 1, 2: WINTER. Winter wraps around the new year!"],hints:["A number below 1 or above 12 is no month. Catch it first, then only real months are left.","Winter is the odd one out: it is month 12 <b>or</b> months 1 and 2. Join the two parts with <code>or</code>.",["Once winter is handled, the other seasons are simple ranges.",`if m < 1 or m > 12:
    print("NONE")
elif m == 12 or m <= 2:
    print("WINTER")
elif m <= 5:
    ...`]],code:`m = int(input())
`},a7:{t:"Middle Number",tag:"and · or",story:"Three bunnies line up by height for a photo. Who stands in the middle?",task:"Read three different numbers. Print the one in the middle: not the smallest and not the largest.",inp:"Three lines with one number each.",out:"The middle number.",lim:"−1000 ≤ each number ≤ 1000, all three are different",ex:["From small to big the numbers are 1, 5, 9. The middle one is 5.","From small to big the numbers are 10, 20, 30. The middle one is 20."],hints:["<var>b</var> is in the middle when <code>a &lt; b &lt; c</code> or <code>c &lt; b &lt; a</code>. Python lets you chain comparisons like that!",["If <var>b</var> is not in the middle, test <var>a</var> the same way. If neither is, it must be <var>c</var>.",`if a < b < c or c < b < a:
    print(b)
elif ...:
    print(a)
else:
    print(c)`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a8:{t:"Rock, Paper, Scissors",tag:"and · or",story:"Bit and a squirrel play rock, paper, scissors, and they need a referee program!",task:"Each player shows <b>1</b> (rock), <b>2</b> (paper) or <b>3</b> (scissors). Rock beats scissors, scissors beat paper, and paper beats rock. Read the first player’s choice, then the second’s, and print <b>FIRST</b>, <b>SECOND</b> or <b>DRAW</b>.",inp:"Two lines: the first player’s choice, then the second’s.",out:"FIRST, SECOND or DRAW.",lim:"Each choice is 1, 2 or 3",ex:["The first player’s rock beats scissors: FIRST.","The second player’s paper beats rock: SECOND."],hints:["There are only three ways for the first player to win: 1 against 3, 2 against 1, and 3 against 2.",["Handle the draw first. Then list the three winning pairs, joined with <code>or</code>.",`if a == b:
    print("DRAW")
elif (a == 1 and b == 3) or ...:
    print("FIRST")
else:
    print("SECOND")`]],code:`a = int(input())
b = int(input())
`},a16:{t:"Chessboard Colors",tag:"even and odd",story:"The squirrels play on a giant chessboard that never ends. Its square (1, 1) is black.",task:"Every column and every row has a number. Left of column 1 come the columns 0, −1, −2 and so on, and the same goes for the rows. Neighbouring squares always have different colors. Read the column <var>c</var> and the row <var>r</var> of a square and print its color: <b>BLACK</b> or <b>WHITE</b>.",inp:"Two lines: <var>c</var>, then <var>r</var>.",out:"BLACK or WHITE.",lim:"−100 ≤ c, r ≤ 100",ex:["1 + 1 = 2 is even, like 1 + 1 = 2 for the black square (1, 1): BLACK.","2 + 1 = 3 is odd, unlike 1 + 1 = 2 for the black square (1, 1): WHITE."],hints:["One step left, right, up or down flips the color. What happens to <code>c + r</code> after one step?",["<code>c + r</code> is even on (1, 1). Every square with an even sum has the same color.",`if (c + r) % 2 == 0:
    print(...)
else:
    print(...)`]],code:`c = int(input())
r = int(input())
`},a6:{t:"Time of Day",tag:"% 24",story:"Bit’s alarm clock only knows the hours 0 to 23. After 23 comes 0 again.",task:"It is <var>h</var> o’clock now. Work out the hour <var>k</var> hours later (or earlier, if <var>k</var> is negative), then print it followed by the part of the day: <b>MORNING</b> for hours 5 to 11, <b>AFTERNOON</b> for 12 to 17, <b>EVENING</b> for 18 to 21 and <b>NIGHT</b> for 22 to 4.",inp:"Two lines: <var>h</var>, then <var>k</var>.",out:"The new hour and the part of the day, like 14 AFTERNOON.",lim:"0 ≤ h ≤ 23, −100 ≤ k ≤ 100",ex:["9 + 5 = 14. Hour 14 is from 12 to 17: 14 AFTERNOON.","20 + 6 = 26 goes past midnight: 26 % 24 = 2. Hour 2 is from 22 to 4: 2 NIGHT."],hints:["Adding can go past midnight: 20 + 6 = 26, which is really hour 2. <code>(h + k) % 24</code> wraps the clock around. In Python that works below 0, too: <code>-2 % 24</code> is 22.",["NIGHT is whatever is left over, so it can go in the <code>else</code>.",`t = (h + k) % 24
if 5 <= t <= 11:
    print(t, "MORNING")
elif ...`]],code:`h = int(input())
k = int(input())
`},a11:{t:"Treasure Quadrant",tag:"nested if",story:"Two crossing roads split the meadow map into four parts. The roads are the x-axis and the y-axis.",task:"Read the coordinates <var>x</var> and <var>y</var> of a treasure. Print its quadrant: <b>1</b> if x &gt; 0 and y &gt; 0, <b>2</b> if x &lt; 0 and y &gt; 0, <b>3</b> if x &lt; 0 and y &lt; 0, <b>4</b> if x &gt; 0 and y &lt; 0. If the treasure lies on a road (x or y is 0), print <b>AXIS</b>.",inp:"Two lines: <var>x</var>, then <var>y</var>.",out:"1, 2, 3, 4 or AXIS.",lim:"−1000 ≤ x, y ≤ 1000",ex:["x = 3 is positive and y = 5 is positive: quadrant 1.","x = -2 is negative and y = -7 is negative: quadrant 3."],hints:["Check the roads first: <code>if x == 0 or y == 0:</code>. After that, neither number is 0.",["An <code>if</code> inside another <code>if</code> keeps it tidy: first split by <var>x</var>, then by <var>y</var>.",`if x == 0 or y == 0:
    print("AXIS")
elif x > 0:
    if y > 0:
        print(1)
    else:
        print(4)
else:
    ...`]],code:`x = int(input())
y = int(input())
`},a12:{t:"Garden Bed",tag:"or · and",story:"A rectangular garden bed has corners at (0, 0) and (<var>W</var>, <var>H</var>). Where did the seed land?",task:"Read <var>W</var> and <var>H</var>, then a seed’s position <var>x</var> and <var>y</var>. Print <b>INSIDE</b> if the seed is strictly inside the bed, <b>BORDER</b> if it is exactly on its edge, and <b>OUTSIDE</b> otherwise.",inp:"Four lines: <var>W</var>, <var>H</var>, <var>x</var>, <var>y</var>.",out:"INSIDE, BORDER or OUTSIDE.",lim:"1 ≤ W, H ≤ 100, −100 ≤ x, y ≤ 200",ex:["0 < 3 < 10 and 0 < 2 < 6, so the seed is strictly inside: INSIDE.","The seed is not outside, and x = 10 (right edge): BORDER."],hints:["Check OUTSIDE first: the seed is out if <code>x &lt; 0 or x &gt; W or y &lt; 0 or y &gt; H</code>.",["If it is not outside, it is on the border when <var>x</var> is 0 or W, or <var>y</var> is 0 or H.",`if x < 0 or x > W or y < 0 or y > H:
    print("OUTSIDE")
elif x == 0 or ...:
    print("BORDER")
else:
    print("INSIDE")`]],code:`W = int(input())
H = int(input())
x = int(input())
y = int(input())
`},a9:{t:"Triangle Sticks",tag:"and",story:"Bit found three sticks and wants to build a triangle fence for the ladybugs.",task:"Read three stick lengths. They make a triangle only if every two sticks together are longer than the third one: a + b &gt; c, a + c &gt; b and b + c &gt; a. Print <b>YES</b> or <b>NO</b>. Somebody may have typed a length of 0 or less by mistake. Then the answer is <b>NO</b>, too.",inp:"Three lines with one length each.",out:"YES or NO.",lim:"−1000 ≤ each number ≤ 1000",ex:["Even the two shortest sticks, 3 + 4 = 7, are longer than the longest one, 5. Every check passes: YES.","The two shorter sticks give only 1 + 2 = 3, less than the longest stick, 5. They can’t meet: NO."],hints:["Write down all three checks and join them with <code>and</code>. All three must be true. With a length of 0 or less, one of them fails by itself.",["Sticks 1, 2 and 3 do NOT make a triangle: 1 + 2 is exactly 3, so the triangle would be flat.",`if a + b > c and ... and ...:
    print("YES")
else:
    print("NO")`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a10:{t:"Triangle Types",tag:"order of checks",story:"The ladybugs want to know what kind of triangle Bit built for them.",task:"Read three side lengths. If they cannot make a triangle (see Triangle Sticks), or if a length is 0 or less, print <b>NONE</b>. Otherwise print <b>EQUILATERAL</b> if all three sides are equal, <b>ISOSCELES</b> if exactly two are equal, and <b>SCALENE</b> if all three are different.",inp:"Three lines with one length each.",out:"NONE, EQUILATERAL, ISOSCELES or SCALENE.",lim:"−1000 ≤ each number ≤ 1000",ex:["All three sides are 5: EQUILATERAL.","It is a real triangle (3 + 4 > 5), and all three sides are different: SCALENE."],hints:["Check NONE first! Only a real triangle gets a type.","All equal: <code>a == b == c</code>. Two equal: <code>a == b or b == c or a == c</code>, checked after the all-equal case.",["Put it together in the right order:",`if not (a + b > c and a + c > b and b + c > a):
    print("NONE")
elif a == b == c:
    print("EQUILATERAL")
elif ...:
    print("ISOSCELES")
else:
    ...`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a13:{t:"Report Card",tag:"min() and sums",story:"At Meadow School the robot teacher hands out report cards. Its rules are strict!",task:"Read three test scores. Print <b>HONORS</b> if every score is at least 90. Otherwise print <b>PASS</b> if the total is at least 150 and no score is below 30. In every other case print <b>FAIL</b>. Wrong answers cost points, so a score can be below 0.",inp:"Three lines with one score each.",out:"HONORS, PASS or FAIL.",lim:"−100 ≤ each score ≤ 100",ex:["Not honors (a score is below 90), but the total 70 + 60 + 50 = 180 is at least 150 and no score is below 30: PASS.","The lowest score is 90, so every score is at least 90: HONORS."],hints:["<code>min(a, b, c)</code> is the lowest score. If even the lowest is at least 90, every score is!",["Check HONORS first, because an honors student would also pass.",`total = a + b + c
low = min(a, b, c)
if low >= 90:
    print("HONORS")
elif ... and ...:
    print("PASS")
else:
    print("FAIL")`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a18:{t:"Snail Taxi",tag:"two steps",story:"The meadow taxi is a very fast snail, and its price list is painted on its shell.",task:"A ride costs <b>3</b> coins for the first 2 km, plus <b>2</b> coins for every km after that. At night (hour 22 or later, or before hour 6) the whole fare is doubled. Read the distance <var>km</var> and the <var>hour</var>, and print the fare.",inp:"Two lines: <var>km</var>, then <var>hour</var>.",out:"One integer: the fare.",lim:"0 ≤ km ≤ 100, 0 ≤ hour ≤ 23",ex:["5 km is 3 km more than 2: 3 + 2 × 3 = 9 coins. Hour 14 is daytime, so it stays 9.","1 km is within the first 2 km: 3 coins. Hour 23 is night, so it doubles: 6."],hints:["Work in two steps: first find the day fare, then double it if it is night.","For 5 km you pay 3 coins for the first 2 km and 2 × 3 = 6 coins for the other 3 km.",["Night time means <code>hour &gt;= 22 or hour &lt; 6</code>.",`if km <= 2:
    fare = 3
else:
    fare = 3 + 2 * (km - 2)
if ...:   # night time?
    fare = fare * 2
print(fare)`]],code:`km = int(input())
hour = int(input())
`},a14:{t:"Lucky Dice",tag:"max() − min()",story:"The magic dice of the meadow show numbers from −6 to 6. Three of them can make a TRIPLE, a PAIR or a STRAIGHT.",task:"Read the values of three dice. Print <b>TRIPLE</b> if all three are equal, <b>PAIR</b> if exactly two are equal, <b>STRAIGHT</b> if they are three numbers in a row in any order (like 3, 5, 4), and <b>NOTHING</b> otherwise.",inp:"Three lines with one value each.",out:"TRIPLE, PAIR, STRAIGHT or NOTHING.",lim:"−6 ≤ each value ≤ 6",ex:["All three dice show 4: TRIPLE.","Two dice show 2 and the third one is different: PAIR."],hints:["Three different numbers are in a row exactly when the biggest minus the smallest is 2.",["After the TRIPLE and PAIR checks, the three numbers are all different.",`if a == b == c:
    print("TRIPLE")
elif a == b or b == c or a == c:
    print("PAIR")
elif max(a, b, c) - min(a, b, c) == 2:
    ...`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a17:{t:"Line Up!",tag:"min() · max()",story:"Three ducklings must waddle in a line, from the smallest number to the biggest.",task:"Read three numbers and print them on one line from smallest to largest, separated by spaces.",inp:"Three lines with one number each.",out:"The three numbers in order, like 1 2 3.",lim:"−1000 ≤ each number ≤ 1000",ex:["The smallest is 1, the largest is 3, and the one left over is 2: 1 2 3.","The smallest is 1, the largest is 5, and the one left over is 5: 1 5 5."],hints:["<code>min(a, b, c)</code> is the smallest and <code>max(a, b, c)</code> is the largest. Which one is left over?",["The middle one is the total minus the smallest and the largest.",`lo = min(a, b, c)
hi = max(a, b, c)
mid = ...   # what is left over?
print(lo, mid, hi)`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a19:{t:"Fake Coin",tag:"logic",story:"A sneaky crow may have swapped one of three gold coins for a fake. Fake coins are lighter!",task:"Read the weights of coins 1, 2 and 3. At most one coin is fake, and a fake coin is lighter than a real one. Print the number of the fake coin, or <b>NONE</b> if all three weigh the same.",inp:"Three lines: the weights of coins 1, 2 and 3.",out:"1, 2, 3 or NONE.",lim:"1 ≤ each weight ≤ 100",ex:["All three coins weigh 10, so none of them is fake.","Coins 1 and 3 both weigh 10, so they are real. Coin 2 weighs only 8: it is the fake."],hints:["Only one coin can be fake. So if two coins weigh the same, both of them are real!",["If coins 1 and 2 weigh the same, the fake one (if there is one) must be coin 3.",`if a == b == c:
    print("NONE")
elif a == b:
    print(3)
elif ...:
    ...`]],code:`a = int(input())
b = int(input())
c = int(input())
`},a15:{t:"Gift Box",tag:"two ways to fit",story:"Bit wants to hide a rectangular gift in a box. The gift may be turned around, but it must lie flat.",task:"The gift is <var>a</var> × <var>b</var> and the box is <var>c</var> × <var>d</var>. The gift fits if both of its sides are <b>strictly smaller</b> than the box’s sides, either as it is (a with c, b with d) or turned (a with d, b with c). Print <b>YES</b> or <b>NO</b>.",inp:"Four lines: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.",out:"YES or NO.",lim:"1 ≤ a, b, c, d ≤ 100",ex:["As it is, 6 is not less than 3. But turned: 6 < 7 and 2 < 3. The gift fits!","As it is, 4 is not less than 3. Turned, 4 is not less than 3. It does not fit either way: NO."],hints:["There are only two ways to put the gift in. Check each way with <code>and</code>, and join the two ways with <code>or</code>.",["Give each way its own True/False variable:",`straight = a < c and b < d
turned = ...   # the gift turned around
if straight or turned:
    print("YES")
else:
    print("NO")`]],code:`a = int(input())
b = int(input())
c = int(input())
d = int(input())
`},a20:{t:"Pizza Fractions",tag:"compare without decimals",story:"Ann and Ben have two pizzas of the same size. Ann eats a/b of hers and Ben eats c/d of his.",task:"Read <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. Print <b>ANN</b> if Ann ate more pizza, <b>BEN</b> if Ben ate more, or <b>SAME</b> if they ate the same amount.",inp:"Four lines: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.",out:"ANN, BEN or SAME.",lim:"0 ≤ a ≤ b, 0 ≤ c ≤ d, 1 ≤ b, d ≤ 100",ex:["Cut both pizzas into 2 × 3 = 6 slices: 1/2 = 3/6 and 1/3 = 2/6. 3 slices beat 2: ANN.","Cut both pizzas into 4 × 2 = 8 slices: 2/4 = 4/8 and 1/2 = 4/8. The same number of slices: SAME."],hints:["Cut both pizzas into <var>b</var> × <var>d</var> equal slices. Then Ann eats <code>a * d</code> slices and Ben eats <code>c * b</code> slices.",["Now just compare two whole numbers!",`ann = a * d
ben = c * b
if ann > ben:
    print("ANN")
elif ...`]],code:`a = int(input())
b = int(input())
c = int(input())
d = int(input())
`},b1:{t:"Sharing Dates",tag:"// and %",story:"A caravan found <var>n</var> sweet dates, and <var>k</var> camel drivers want equal shares.",task:"Read <var>n</var> and <var>k</var>. Every driver gets the same number of dates, as many as possible. Print how many dates each driver gets and how many are left over.",inp:"Two lines: <var>n</var>, then <var>k</var>.",out:"Two integers on one line: the share and the leftover.",lim:"0 ≤ n ≤ 1000, 1 ≤ k ≤ 100",ex:["17 ÷ 5 = 3 with 2 left over, because 5 × 3 = 15 and 17 − 15 = 2.","12 ÷ 4 = 3 with 0 left over, because 4 × 3 = 12 and 12 − 12 = 0."],hints:["<code>n // k</code> divides and throws the leftover away. <code>n % k</code> is exactly that leftover.",["One <code>print</code> can show both numbers, with a space between them:","print(n // k, ...)"]],code:`n = int(input())
k = int(input())
`},b2:{t:"Lamp Switch",tag:"even or odd",story:"The oasis lamp has one button. Each press flips it: ON becomes OFF, and OFF becomes ON.",task:"Read the lamp’s starting state <var>s</var> (<b>1</b> means ON, <b>0</b> means OFF) and the number of presses <var>p</var>. Print <b>ON</b> or <b>OFF</b>: the state after all the presses.",inp:"Two lines: <var>s</var>, then <var>p</var>.",out:"ON or OFF.",lim:"s is 0 or 1, 0 ≤ p ≤ 10⁹",ex:["3 is odd: the presses cancel out in pairs, and the one left over flips OFF to ON.","4 is even, so the presses cancel out in pairs. The lamp stays ON."],hints:["Two presses bring the lamp back to where it started. So only one thing matters: is <var>p</var> even or odd?",["An even number of presses changes nothing. An odd number flips the starting state.",`if p % 2 == 0:
    state = s
else:
    state = 1 - s
# now print ON or OFF`]],code:`s = int(input())
p = int(input())
`},b3:{t:"Watermelon Split",tag:"even, with a catch",story:"Two brothers bought a watermelon weighing <var>w</var> kilos. They both love even numbers. (If <var>w</var> is 0, somebody has already eaten it.)",task:"Read <var>w</var>. Print <b>YES</b> if the watermelon can be cut into two parts that both weigh an even number of kilos (each part must weigh more than 0). Otherwise print <b>NO</b>.",inp:"One integer <var>w</var>.",out:"YES or NO.",lim:"0 ≤ w ≤ 100",ex:["8 = 2 + 6, and both parts are even: YES.","7 is odd, but two even parts always add up to an even number: NO."],hints:["Even + even is always even. So an odd <var>w</var> can never work.",["Does every even weight work? Try <var>w</var> = 2: the only split is 1 + 1.",`if w % 2 == 0 and w > ...:
    print("YES")
else:
    print("NO")`]],code:`w = int(input())
`},b4:{t:"Round to Tens",tag:"% 10",story:"The desert market only has coins worth 10, so every price is rounded to the nearest ten. A negative price means that you get money back.",task:"Read a price <var>n</var> and round it to the nearest multiple of 10. A price ending in 5 is rounded <b>up</b>, to the bigger number (25 becomes 30, and −25 becomes −20). Print the rounded price.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"−10000 ≤ n ≤ 10000",ex:["43 ends in 3, which is less than 5: round down to 40.","67 ends in 7, which is 5 or more: round up to 70."],hints:["Look at the last digit: <code>n % 10</code>. Below 5 you round down, 5 or more you round up.","In Python, <code>n % 10</code> tells how far <var>n</var> is above the ten below it, even for negative numbers: <code>-43 % 10</code> is 7, because −43 is 7 above −50. So the same rule works for them!",["Rounding down takes the <code>r</code> away. Rounding up goes on to the next ten.",`r = n % 10
if r < 5:
    print(n - r)
else:
    print(...)`]],code:`n = int(input())
`},b6:{t:"Fewest Coins",tag:"// and % step by step",story:"The oasis shop pays change with coins worth 5, 2 and 1. Camels hate heavy pockets!",task:"Read an amount <var>n</var>. Print the smallest number of coins (worth 5, 2 or 1) that add up to exactly <var>n</var>.",inp:"One integer <var>n</var>.",out:"One integer: the number of coins.",lim:"0 ≤ n ≤ 10⁹",ex:["13 = 2 × 5 + 1 × 2 + 1 × 1, which is 4 coins.","4 = 2 × 2, which is 2 coins."],hints:["Use as many 5-coins as you can: <code>n // 5</code> of them. What is left, <code>n % 5</code>, is less than 5.",["Pay the rest with 2-coins, and finish with at most one 1-coin.",`fives = n // 5
rest = n % 5
twos = rest // 2
ones = ...
print(fives + twos + ones)`]],code:`n = int(input())
`},b5:{t:"Genie’s Mirror",tag:"digits with // and %",story:"A desert genie reads every number backwards. Help Bit speak the genie’s language.",task:"Read a three-digit number <var>n</var> and print its digits in reverse order, as a number. Zeros that end up in front disappear: 120 backwards is 21. A minus sign stays in front: −123 becomes −321.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"100 ≤ n ≤ 999 or −999 ≤ n ≤ −100",ex:["The digits are 1, 2, 3. Backwards: 3 × 100 + 2 × 10 + 1 = 321.","The digits are 1, 2, 0. Backwards: 0 × 100 + 2 × 10 + 1 = 21. The zero in front disappears."],hints:["Get the digits: hundreds <code>n // 100</code>, tens <code>n // 10 % 10</code>, ones <code>n % 10</code>.","With a negative number, <code>//</code> and <code>%</code> do something else: <code>-123 % 10</code> is 7 in Python. So take the digits from <code>abs(n)</code> and put the minus back at the end.",["Build the new number from the digits. The ones digit is now worth hundreds!",`m = abs(n)
h = m // 100
t = m // 10 % 10
o = m % 10
back = o * 100 + ...
if n < 0:
    back = -back
print(back)`]],code:`n = int(input())
`},b7:{t:"Card Dealer",tag:"// and % together",story:"The desert card club deals <var>n</var> cards one at a time: to player 1, player 2, …, player <var>p</var>, then player 1 again, and so on.",task:"Read <var>n</var>, <var>p</var> and a player number <var>x</var>. Print how many cards player <var>x</var> gets.",inp:"Three lines: <var>n</var>, <var>p</var>, <var>x</var>.",out:"One integer.",lim:"0 ≤ n ≤ 1000, 1 ≤ x ≤ p ≤ 50",ex:["10 cards = 3 full rounds of 3 plus 1 extra card. The extras go to players 1 to 1, so player 1 gets 3 + 1 = 4.","10 cards = 3 full rounds of 3 plus 1 extra card. The extras go to players 1 to 1, not to player 2, who gets 3."],hints:["Every full round gives each player one card, and there are <code>n // p</code> full rounds.","The <code>n % p</code> cards left over go to players 1, 2, 3, … in order. Does player <var>x</var> get one of them?",["Put the two parts together:",`cards = n // p
if x <= ...:
    cards = cards + 1
print(cards)`]],code:`n = int(input())
p = int(input())
x = int(input())
`},b8:{t:"Candy Circle",tag:"counting in circles",story:"<var>k</var> kids sit in a circle, numbered 1 to <var>k</var>. Bit hands out candies one by one: kid 1, kid 2, …, kid k, then kid 1 again.",task:"Read <var>k</var> and <var>n</var>. Print the number of the kid who gets the <var>n</var>-th candy.",inp:"Two lines: <var>k</var>, then <var>n</var>.",out:"One integer: the kid’s number.",lim:"1 ≤ k ≤ 1000, 1 ≤ n ≤ 10⁹",ex:["4 % 3 = 1: after the full rounds, candy 4 is number 1 in its round, so kid 1 gets it.","10 % 5 = 0: candy 10 is the last one of a full round, so it goes to the last kid, kid 5."],hints:["Try <var>k</var> = 3: candies 1, 2, 3 go to kids 1, 2, 3, and candy 4 goes to kid 1 again. What is <code>n % k</code> for each of those?",["<code>n % k</code> almost works. But when it is 0, the candy goes to the last kid, kid <var>k</var>.",`r = n % k
if r == 0:
    print(...)
else:
    print(r)`]],code:`k = int(input())
n = int(input())
`},b9:{t:"Train Seats",tag:"counting from 1",story:"The desert express has carriages with <var>s</var> seats each. The seats are numbered 1, 2, 3, … through the whole train.",task:"Read <var>s</var> and a ticket’s seat number <var>t</var>. Print the carriage number (counting from 1) and the seat number inside that carriage (also counting from 1).",inp:"Two lines: <var>s</var>, then <var>t</var>.",out:"Two integers on one line: the carriage and the seat.",lim:"1 ≤ s ≤ 100, 1 ≤ t ≤ 10⁶",ex:["Carriages 1 to 2 hold 2 × 10 = 20 seats. Seat 23 comes after them: carriage 3, seat 23 − 20 = 3.","Carriages 1 to 1 hold 1 × 10 = 10 seats. Seat 20 comes after them: carriage 2, seat 20 − 10 = 10."],hints:["If the seats were numbered from 0, the answer would be <code>t // s</code> and <code>t % s</code>. So count from 0 first: use <code>t - 1</code>.",["Then add 1 back to both answers.",`z = t - 1
car = z // s + 1
seat = ...
print(car, seat)`]],code:`s = int(input())
t = int(input())
`},b10:{t:"Three Brothers",tag:"fair shares",story:"Three brothers share <var>n</var> gold bars as fairly as they can. Gold bars can’t be cut!",task:"Read <var>n</var>. The three shares must differ by at most 1 bar. Print the three shares from biggest to smallest.",inp:"One integer <var>n</var>.",out:"Three integers on one line.",lim:"0 ≤ n ≤ 10⁹",ex:["10 = 3 × 3 + 1. Everyone gets 3, and the 1 leftover bar goes to the first brother.","9 = 3 × 3, so everyone gets 3."],hints:["Everyone gets at least <code>n // 3</code>. The leftover, <code>n % 3</code>, is 0, 1 or 2 bars.",["Give each leftover bar to a different brother, starting with the first.",`q = n // 3
r = n % 3
if r == 0:
    print(q, q, q)
elif r == 1:
    print(q + 1, q, q)
else:
    ...`]],code:`n = int(input())
`},b11:{t:"Chocolate Break",tag:"divisibility puzzle",story:"Bit has a chocolate bar of <var>n</var> rows and <var>m</var> columns of squares, and wants a piece of exactly <var>k</var> squares.",task:"One break goes straight across the whole bar, along a groove between two rows or between two columns. Read <var>n</var>, <var>m</var> and <var>k</var>. Print <b>YES</b> if a single break can split off a piece of exactly <var>k</var> squares, otherwise <b>NO</b>.",inp:"Three lines: <var>n</var> (rows), <var>m</var> (columns), <var>k</var>.",out:"YES or NO.",lim:"1 ≤ n, m ≤ 100, 1 ≤ k &lt; n × m",ex:["8 = 2 full rows of 4 squares, so one break between rows does it: YES.","Full rows give a multiple of 4 squares and full columns a multiple of 3. 5 is neither: NO."],hints:["Breaking between rows splits off some full rows: a multiple of <var>m</var> squares. Breaking between columns splits off a multiple of <var>n</var>.",["So the answer is YES when <var>k</var> divides evenly by one of them.",`if k % m == 0 or ...:
    print("YES")
else:
    print("NO")`]],code:`n = int(input())
m = int(input())
k = int(input())
`},b12:{t:"Frog Jumps",tag:"odd and even jumps",story:"A desert frog jumps <var>a</var> steps forward, then <var>b</var> steps back, then forward again, and so on.",task:"The frog starts at 0. Jumps 1, 3, 5, … go forward by <var>a</var>, and jumps 2, 4, 6, … go back by <var>b</var>. If <var>a</var> or <var>b</var> is negative, those jumps go the other way. Read <var>a</var>, <var>b</var> and <var>k</var>, and print the frog’s position after <var>k</var> jumps.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>k</var>.",out:"One integer (it may be negative).",lim:"−10⁹ ≤ a, b ≤ 10⁹, 0 ≤ k ≤ 10⁹",ex:["In 3 jumps the frog goes forward 2 times and back 1 time: 2 × 5 − 1 × 2 = 8.","In 4 jumps the frog goes forward 2 times and back 2 times: 2 × 1 − 2 × 10 = -18."],hints:["Count the jumps of each kind. In <var>k</var> jumps there are <code>(k + 1) // 2</code> forward jumps and <code>k // 2</code> backward ones.",["<var>k</var> can be a billion, so add everything up at once instead of jumping one by one:",`forward = (k + 1) // 2
back = k // 2
print(forward * a - ...)`]],code:`a = int(input())
b = int(input())
k = int(input())
`},b13:{t:"Mirror Numbers",tag:"digits and elif",story:"The genie loves numbers that read the same forwards and backwards, like 7, 44, 121 and 2332.",task:"Read a number <var>n</var> with at most four digits. Print <b>YES</b> if it reads the same backwards, otherwise <b>NO</b>. The minus sign counts, too: −121 backwards would be 121−, so the answer for a negative number is always <b>NO</b>.",inp:"One integer <var>n</var>.",out:"YES or NO.",lim:"−9999 ≤ n ≤ 9999",ex:["121 backwards is 121, the same number: YES.","123 backwards is 321, a different number: NO."],hints:["Handle negative numbers first, then each length on its own: one digit, two digits (below 100), three digits (below 1000) and four digits.","A three-digit number only needs <code>n // 100 == n % 10</code>. The middle digit can be anything! A four-digit number needs two checks: the outer digits and the inner digits.",["Start like this:",`if n < 0:
    print("NO")
elif n < 10:
    print("YES")
elif n < 100:
    if n // 10 == n % 10:
        print("YES")
    else:
        print("NO")
elif n < 1000:
    ...`]],code:`n = int(input())
`},b14:{t:"Biggest Shuffle",tag:"digits with min and max",story:"The genie lets you shuffle the digits of a three-digit number. Make it as big as possible!",task:"Read a three-digit number <var>n</var>. Print the biggest number you can make from exactly the same three digits. A minus sign has to stay in front, and then zeros may come first: from −201 you can make −012, which is −12.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"100 ≤ n ≤ 999 or −999 ≤ n ≤ −100",ex:["The digits are 3, 2 and 9. Biggest first: 9, 3, 2, which makes 932.","The digits are 9, 0 and 1. Biggest first: 9, 1, 0, which makes 910."],hints:["Get the three digits with <code>//</code> and <code>%</code>. The biggest digit goes first and the smallest goes last.","For a negative number it is the other way round: −123 is bigger than −321. Use <code>abs(n)</code> to get its digits.",["The middle digit is the sum minus the biggest and the smallest.",`m = abs(n)
a = m // 100
b = m // 10 % 10
c = m % 10
hi = max(a, b, c)
lo = min(a, b, c)
mid = a + b + c - hi - lo
if n > 0:
    print(...)
else:
    print(-(...))`]],code:`n = int(input())
`},b15:{t:"Mars Weekends",tag:"smallest and biggest",story:"A year on Mars has <var>n</var> days. Martians work 5 days, then rest 2 days, again and again. But nobody knows which day of their week the year starts on!",task:"Read <var>n</var>. Print the smallest and the largest possible number of days off in a Martian year.",inp:"One integer <var>n</var>.",out:"Two integers on one line: the smallest, then the largest.",lim:"0 ≤ n ≤ 10⁶",ex:["14 days = 2 full weeks (4 days off) + 0 extra days. No extra days, so it is always 4.","2 days = 0 full weeks (0 days off) + 2 extra days. At best 2 of the extra days are off, at worst 0: from 0 to 2."],hints:["Every full week of 7 days has exactly 2 days off, and there are <code>n // 7</code> full weeks.","The <code>n % 7</code> extra days decide the rest. Best case: they start with the days off. Worst case: they start with the 5 work days.",["For the extra days <code>r = n % 7</code>:",`r = n % 7
weeks = n // 7
most = weeks * 2 + min(r, 2)
least = weeks * 2 + max(0, r - ...)
print(least, most)`]],code:`n = int(input())
`},b16:{t:"Prime Cactus",tag:"divisibility detective",story:"A prime cactus grows only on prime-numbered spots. A prime number is bigger than 1 and divides evenly only by 1 and by itself.",task:"Read a whole number <var>n</var>. Print <b>YES</b> if <var>n</var> is a prime number, otherwise print <b>NO</b>.",inp:"One integer <var>n</var>.",out:"YES or NO.",lim:"−100 ≤ n ≤ 100",ex:["13 does not divide by 2, 3, 5 or 7, so it is prime: YES.","91 = 7 × 13, so it divides by 7: NO."],hints:["A secret: a number up to 100 that is not prime always divides by 2, 3, 5 or 7. (Why? 11 × 11 is already more than 100.)","Careful: 2, 3, 5 and 7 divide by themselves, and they ARE prime. But 1, 0 and the negative numbers are not prime, because a prime number is bigger than 1.",["Put the special cases first:",`if n < 2:
    print("NO")
elif n in (2, 3, 5, 7):
    print("YES")
elif n % 2 == 0 or ...:
    print("NO")
else:
    print("YES")`]],code:`n = int(input())
`},b17:{t:"Next Leap Year",tag:"steps of 4, with a catch",story:"The desert festival only happens in leap years. When is the next one? Before year 1 come the years 0, −1, −2 and so on.",task:"Read a year <var>y</var>. Print the first leap year that comes strictly <b>after</b> <var>y</var>. (A leap year divides by 4 but not by 100, or it divides by 400.)",inp:"One integer <var>y</var>.",out:"One integer.",lim:"−10⁶ ≤ y ≤ 10⁶",ex:["The next multiple of 4 after 2023 is 2024. It does not divide by 100, so it is a leap year.","The next multiple of 4 after 2024 is 2028. It does not divide by 100, so it is a leap year."],hints:["First find the next multiple of 4 after <var>y</var>: <code>y + 4 - y % 4</code>.","Most of the time that is the answer. But a year like 1900 divides by 100 and not by 400, so it is skipped: then add 4 more.",["In code:",`c = y + 4 - y % 4
if c % 100 == 0 and c % 400 != 0:
    c = ...
print(c)`]],code:`y = int(input())
`},b18:{t:"Plus-Minus Chant",tag:"pairs",story:"The desert choir chants: “minus 1, plus 2, minus 3, plus 4, …”. Bit keeps the running total.",task:"Read <var>n</var> and print the value of −1 + 2 − 3 + 4 − … ± <var>n</var>. (Odd numbers are subtracted, even numbers are added. If <var>n</var> is 0, nobody sings and the total is 0.)",inp:"One integer <var>n</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹",ex:["The 4 numbers make 2 pairs like (−1 + 2), and each pair adds 1: 2.","The first 4 numbers make 2 pairs worth 1 each, and −5 is left alone: 2 − 5 = -3."],hints:["Group the numbers in pairs: (−1 + 2) + (−3 + 4) + … Every pair adds exactly 1!","If <var>n</var> is even, there are <code>n // 2</code> pairs. If it is odd, there is one lonely <code>−n</code> left at the end.",["A loop would be too slow for a billion numbers. Use the pairs:",`if n % 2 == 0:
    print(n // 2)
else:
    print(... - n)`]],code:`n = int(input())
`},b19:{t:"Remainder Riddle",tag:"search with %",story:"A sphinx asks: “What is the smallest number, at least <var>n</var>, that leaves remainder <var>r</var> when divided by <var>k</var>?”",task:"Read <var>n</var>, <var>k</var> and <var>r</var>. Print the smallest whole number <var>x</var> with x ≥ n and x % k == r.",inp:"Three lines: <var>n</var>, <var>k</var>, <var>r</var>.",out:"One integer.",lim:"−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 1000, 0 ≤ r &lt; k",ex:["10 % 7 = 3, but we need 2. Counting up from 10, the remainder reaches 2 after 6 steps: 16 % 7 = 2.","9 % 7 = 2 already, so 9 itself is the answer."],hints:["A small loop works: start at <var>n</var> and go up by 1 until the remainder is right. It takes at most <var>k</var> steps!","In Python, a remainder is never negative here: <code>-10 % 7</code> is 4, because −10 is 4 above −14.",["A <code>while</code> loop repeats as long as its condition is true:",`x = n
while ...:   # wrong remainder?
    x = x + 1
print(x)`]],code:`n = int(input())
k = int(input())
r = int(input())
`},b20:{t:"Bookworm Week",tag:"rounding up and cycles",story:"Bit starts a book of <var>n</var> pages on a Monday and reads <var>p</var> pages every day (or fewer on the last day, if that is all that is left).",task:"Read <var>n</var> and <var>p</var>. Print how many days Bit needs to finish the book, and the weekday of the last day as a number: 1 = Monday, 2 = Tuesday, …, 7 = Sunday.",inp:"Two lines: <var>n</var>, then <var>p</var>.",out:"Two integers on one line: the days and the weekday.",lim:"1 ≤ n ≤ 10⁶, 1 ≤ p ≤ 1000",ex:["100 ÷ 30 rounded up is 4 days. Day 4 is a Thursday: (4 − 1) % 7 + 1 = 4.","70 ÷ 10 = 7 days exactly. Day 7 is a Sunday: (7 − 1) % 7 + 1 = 7."],hints:["The number of days is <var>n</var> ÷ <var>p</var> rounded up, just like the camels in Camel Caravan.","Day 1 is a Monday and day 8 is a Monday again. Day <var>d</var> is weekday <code>(d - 1) % 7 + 1</code>.",["Two steps:",`days = n // p
if n % p != 0:
    days = days + 1
wd = ...
print(days, wd)`]],code:`n = int(input())
p = int(input())
`},c1:{t:"Next Stones",tag:"find the jump",story:"Two stepping stones peek out of the water, showing <var>a</var> and then <var>b</var>. Every jump along the path is the same size.",task:"Read <var>a</var> and <var>b</var>, the first two terms of an arithmetic progression. Print the next two terms.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"Two integers on one line.",lim:"−1000 ≤ a, b ≤ 1000",ex:["The jump is 7 − 3 = 4. Next: 7 + 4 = 11, then 11 + 4 = 15.","The jump is 8 − 10 = -2. Next: 8 + (-2) = 6, then 6 + (-2) = 4."],hints:["The jump is <code>d = b - a</code>. It may be negative, or even zero.",["Each next stone adds the jump once more.",`d = b - a
c = b + d
print(c, ...)`]],code:`a = int(input())
b = int(input())
`},c2:{t:"Fence Posts",tag:"counting an AP",story:"Bit builds a fence along a beach that is <var>L</var> metres long. Posts go at 0, <var>d</var>, 2d, 3d, … metres, and there is always a post at the very end too.",task:"Read <var>L</var> and <var>d</var>. Print how many posts Bit needs.",inp:"Two lines: <var>L</var>, then <var>d</var>.",out:"One integer.",lim:"0 ≤ L ≤ 10⁹, 1 ≤ d ≤ 10⁹",ex:["Posts at 0, 2, … , 10 make 5 + 1 = 6. The last of them is right at the end, 10: 6 posts.","Posts at 0, 3, … , 9 make 3 + 1 = 4. 10 is not a multiple of 3, so the end post at 10 is one more: 5."],hints:["Posts at 0, d, 2d, … up to <var>L</var>: that is <code>L // d + 1</code> posts. Don’t forget the one at 0!",["If <var>L</var> is not a multiple of <var>d</var>, the post at the end is an extra one.",`posts = L // d + 1
if L % d != 0:
    posts = ...
print(posts)`]],code:`L = int(input())
d = int(input())
`},c3:{t:"Parade Middle",tag:"the n-th term",story:"<var>n</var> turtles march in a parade wearing the numbers <var>a</var>, a + d, a + 2d, … The drummer marches right in the middle.",task:"<var>n</var> is odd, so there is exactly one middle turtle. Read <var>a</var>, <var>d</var> and <var>n</var>, and print the middle turtle’s number.",inp:"Three lines: <var>a</var>, <var>d</var>, <var>n</var>.",out:"One integer.",lim:"−1000 ≤ a, d ≤ 1000, 1 ≤ n ≤ 999, n is odd",ex:["With 5 turtles, the middle one is turtle 3. It wears 1 + 2 × 2 = 5.","With 3 turtles, the middle one is turtle 2. It wears 10 + 1 × (-3) = 7."],hints:["The middle of <var>n</var> turtles is turtle number <code>(n + 1) // 2</code>.",["Turtle number <var>k</var> wears <code>a + (k - 1) * d</code>.",`k = (n + 1) // 2
print(a + ...)`]],code:`a = int(input())
d = int(input())
n = int(input())
`},c4:{t:"Step Finder",tag:"an AP backwards",story:"The first stone of a path shows <var>a</var>, and stone number <var>n</var> shows <var>b</var>. All the jumps are equal.",task:"Read <var>a</var>, <var>b</var> and <var>n</var>. Print the jump size <var>d</var>. It is always a whole number.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>n</var>.",out:"One integer.",lim:"−10⁶ ≤ a, b ≤ 10⁶, 2 ≤ n ≤ 1000",ex:["From stone 1 to stone 5 there are 4 jumps, climbing 14 − 2 = 12. Each jump: 12 ÷ 4 = 3.","From stone 1 to stone 4 there are 3 jumps, climbing 5 − 20 = -15. Each jump: -15 ÷ 3 = -5."],hints:["From stone 1 to stone <var>n</var> there are <var>n − 1</var> jumps, and together they climb <code>b - a</code>.",["Share the climb equally between the jumps. Use <code>//</code> so you print a whole number, not 3.0.",`d = (b - a) // ...
print(d)`]],code:`a = int(input())
b = int(input())
n = int(input())
`},c5:{t:"Countdown",tag:"an AP going down",story:"A rocket countdown starts at <var>a</var> and goes down by <var>d</var> every second: a, a − d, a − 2d, … It stops before it would reach 0 or less.",task:"Read <var>a</var> and <var>d</var>. Print how many numbers the countdown says (all of them bigger than 0), and the last number it says.",inp:"Two lines: <var>a</var>, then <var>d</var>.",out:"Two integers on one line.",lim:"1 ≤ a ≤ 10⁹, 1 ≤ d ≤ 10⁹",ex:["The countdown says 10, 7, 4, 1. That is 4 numbers, and the last one is 1.","The countdown says 12, 8, 4. That is 3 numbers, and the last one is 4."],hints:["Example: a = 10, d = 3 says 10, 7, 4, 1. That is 4 numbers, and 4 is 10 ÷ 3 rounded up.",["Count first. The last number is then term number <var>count</var> of the progression.",`count = (a + d - 1) // d   # a ÷ d, rounded up
last = a - (count - 1) * ...
print(count, last)`]],code:`a = int(input())
d = int(input())
`},c6:{t:"Theater Seats",tag:"term and sum",story:"The island theater is shaped like a fan: row 1 has <var>a</var> seats, and every row behind it has <var>d</var> more seats than the row in front. (If <var>d</var> is negative, every row has fewer seats than the row in front.)",task:"Read <var>a</var>, <var>d</var> and <var>n</var>. Print the number of seats in row <var>n</var>, and the total number of seats in rows 1 to <var>n</var>.",inp:"Three lines: <var>a</var>, <var>d</var>, <var>n</var>.",out:"Two integers on one line.",lim:"1 ≤ a ≤ 1000, −1000 ≤ d ≤ 1000, 1 ≤ n ≤ 1000, and every row has at least 1 seat",ex:["Row 3 has 10 + 2 × 2 = 14 seats. Total: (10 + 14) × 3 ÷ 2 = 36.","Row 4 has 5 + 3 × 0 = 5 seats. Total: (5 + 5) × 4 ÷ 2 = 20."],hints:["Row <var>n</var> has <code>a + (n - 1) * d</code> seats.","For the total, pair the rows up like Gauss: (first row + last row) × n ÷ 2.",["Multiply before you divide, so the answer stays whole:",`last = ...
total = (a + last) * n // 2
print(last, total)`]],code:`a = int(input())
d = int(input())
n = int(input())
`},c7:{t:"Odd Tower",tag:"spot the pattern",story:"Bit stacks blocks: 1 block in the top row, 3 in the next, then 5, 7, … Every row has 2 more blocks than the row above.",task:"Read <var>n</var>, the number of rows. Print the total number of blocks: 1 + 3 + 5 + … (the first <var>n</var> odd numbers).",inp:"One integer <var>n</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹",ex:["1 + 3 + 5 = 3 × 3 = 9. The first 3 odd numbers always add up to 3 squared.","Just one row with 1 block: 1 = 1 × 1."],hints:["Work out the first few totals by hand: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. Do you see a pattern?",["They are 1, 4, 9, 16: square numbers! A loop would be too slow for a billion rows, but the pattern is instant.","print(n * ...)"]],code:`n = int(input())
`},c8:{t:"Gauss’s Trick",tag:"AP sum",story:"Young Carl Gauss added up 1 to 100 in seconds by pairing the numbers: 1 + 100, 2 + 99, 3 + 98, … Every pair makes 101!",task:"Read <var>a</var> and <var>b</var> (with a ≤ b). Print the sum of all whole numbers from <var>a</var> to <var>b</var>, both included.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"One integer.",lim:"−10⁹ ≤ a ≤ b ≤ 10⁹",ex:["There are 100 − 1 + 1 = 100 numbers, and each pair adds up to 1 + 100 = 101. Sum: 101 × 100 ÷ 2 = 5050.","There are 6 − 3 + 1 = 4 numbers, and each pair adds up to 3 + 6 = 9. Sum: 9 × 4 ÷ 2 = 18."],hints:["There are <code>b - a + 1</code> numbers, and each Gauss pair (first + last, second + second-to-last, …) adds up to <code>a + b</code>.",["So the sum is (a + b) × count ÷ 2. Multiply first, then divide, to stay with whole numbers:",`count = b - a + 1
total = ...   # use Gauss’s pairs
print(total)`]],code:`a = int(input())
b = int(input())
`},c9:{t:"Stacked Cups",tag:"AP with a limit",story:"A beach café stacks paper cups. One cup is <var>h</var> mm tall, and every extra cup on the stack adds <var>e</var> mm.",task:"Read <var>h</var>, <var>e</var> and the shelf height <var>H</var>. A stack of k cups is h + (k − 1) × e mm tall. Print the biggest number of cups whose stack fits under the shelf (at most <var>H</var> mm tall). Print 0 if not even one cup fits.",inp:"Three lines: <var>h</var>, <var>e</var>, <var>H</var>.",out:"One integer.",lim:"1 ≤ e ≤ h ≤ 1000, 1 ≤ H ≤ 10⁶",ex:["The first cup takes 100 mm, leaving 150 − 100 = 50 mm. That fits 50 // 10 = 5 more cups: 6 in total (150 mm tall).","One cup is 80 mm tall, more than the 50 mm under the shelf: 0 cups."],hints:["If <var>h</var> &gt; <var>H</var>, not even one cup fits. Otherwise the first cup uses <var>h</var> mm, and <code>H - h</code> mm are left.",["Each extra cup needs <var>e</var> more millimetres.",`if h > H:
    print(0)
else:
    extra = (H - h) // e
    print(...)`]],code:`h = int(input())
e = int(input())
H = int(input())
`},c10:{t:"Treasure Multiples",tag:"sum of multiples",story:"Pirate Polly adds up every multiple of <var>k</var> she can find from 1 to <var>n</var>: k, 2k, 3k, …",task:"Read <var>n</var> and <var>k</var>. Print the sum of all multiples of <var>k</var> between 1 and <var>n</var> (both included).",inp:"Two lines: <var>n</var>, then <var>k</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",ex:["There are 10 // 3 = 3 multiples: 3 + 6 + 9 = 3 × (1 + 2 + 3) = 3 × 6 = 18.","There are 20 // 5 = 4 multiples: 5 + 10 + 15 + 20 = 5 × (1 + 2 + 3 + 4) = 5 × 10 = 50."],hints:["There are <code>m = n // k</code> multiples: k, 2k, …, m × k. Their sum is k × (1 + 2 + … + m).",["And 1 + 2 + … + m is <code>m * (m + 1) // 2</code>.",`m = n // k
print(k * ...)`]],code:`n = int(input())
k = int(input())
`},c11:{t:"Matchstick Squares",tag:"an AP pattern",story:"Bit builds a row of squares from matchsticks. 1 square takes 4 sticks, 2 squares take 7, 3 squares take 10: each new square adds 3 sticks.",task:"Read the number of matchsticks <var>m</var>. Print how many squares Bit can build in one row, and how many sticks are left over.",inp:"One integer <var>m</var>.",out:"Two integers on one line.",lim:"0 ≤ m ≤ 10⁹",ex:["3 squares use 3 × 3 + 1 = 10 sticks, and one more square would need 13. Left over: 10 − 10 = 0.","3 squares use 3 × 3 + 1 = 10 sticks, and one more square would need 13. Left over: 12 − 10 = 2."],hints:["A row of <var>k</var> squares uses <code>3 * k + 1</code> sticks: one stick to start, then 3 per square.",["With fewer than 4 sticks there are no squares at all. Otherwise lay down the first stick and count the 3s.",`if m < 4:
    print(0, m)
else:
    k = (m - 1) // 3
    print(k, ...)`]],code:`m = int(input())
`},c12:{t:"Two Clues",tag:"find a1 and d",story:"Two treasure clues say: “Stone number <var>i</var> shows <var>x</var>” and “Stone number <var>j</var> shows <var>y</var>”. The stones form an arithmetic progression.",task:"Read <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var> (with i &lt; j). Print the first term <var>a1</var> and the jump <var>d</var>. Both are whole numbers.",inp:"Four lines: <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var>.",out:"Two integers on one line: a1 and d.",lim:"1 ≤ i &lt; j ≤ 1000, −10⁶ ≤ x, y ≤ 10⁶",ex:["4 jumps take stone 3 to stone 7, climbing 23 − 11 = 12, so d = 12 ÷ 4 = 3. Walking back 2 jumps: a1 = 11 − 2 × 3 = 5.","2 jumps take stone 2 to stone 4, climbing 4 − 10 = -6, so d = -6 ÷ 2 = -3. Walking back 1 jump: a1 = 10 − 1 × (-3) = 13."],hints:["From stone <var>i</var> to stone <var>j</var> there are <code>j - i</code> jumps, and they climb <code>y - x</code>.",["Once you know <var>d</var>, walk back from stone <var>i</var> to stone 1: that is <code>i - 1</code> jumps backwards.",`d = (y - x) // (j - i)
a1 = x - ...
print(a1, d)`]],code:`i = int(input())
x = int(input())
j = int(input())
y = int(input())
`},c13:{t:"The Lost Stone",tag:"find the gap",story:"Five stones formed an arithmetic progression, but a crab ran off with one of the middle three. The first and last stones are still there.",task:"Read the four stones that are left, in their original order. Print the number on the missing stone.",inp:"Four lines with one number each, in order.",out:"One integer.",lim:"−10⁶ ≤ each number ≤ 10⁶, and the jump is a whole number",ex:["The first and last stones are 4 jumps apart: d = (9 − 1) ÷ 4 = 2. Between 1 and 5 the gap is 4, two jumps, so the missing stone is 1 + 2 = 3.","The first and last stones are 4 jumps apart: d = (30 − 10) ÷ 4 = 5. Between 15 and 25 the gap is 10, two jumps, so the missing stone is 15 + 5 = 20."],hints:["The first and last stones are 4 jumps apart, so the jump is <code>d = (last - first) // 4</code>.","Walk along the stones. Where the gap between two neighbours is 2 jumps instead of 1, the missing stone was in between.",["Check the gaps one by one:",`d = (e - a) // 4
if b - a == 2 * d:
    print(a + d)
elif ...:
    print(b + d)
else:
    print(c + d)`]],code:`a = int(input())
b = int(input())
c = int(input())
e = int(input())
`},c14:{t:"Training Plan",tag:"the first term ≥ T",story:"Coach Turtle runs <var>a</var> laps on day 1 and adds <var>d</var> laps every day after that.",task:"Read <var>a</var>, <var>d</var> and a target <var>T</var>. Print the first day on which Coach Turtle runs at least <var>T</var> laps.",inp:"Three lines: <var>a</var>, <var>d</var>, <var>T</var>.",out:"One integer: the day number.",lim:"1 ≤ a ≤ 1000, 1 ≤ d ≤ 1000, 1 ≤ T ≤ 10⁵",ex:["Day k has 5 + (k − 1) × 3 laps. Day 4 has 14, still less than 15, and day 5 has 17, at least 15.","On day 1 the coach already runs 20 laps, which is at least 10."],hints:["A loop works well here: start at day 1 with <var>a</var> laps, and keep adding <var>d</var> until you reach <var>T</var>.",["A <code>while</code> loop repeats as long as its condition is true:",`day = 1
laps = a
while laps < T:
    day = day + 1
    laps = ...
print(day)`]],code:`a = int(input())
d = int(input())
T = int(input())
`},c15:{t:"Piggy Bank Goal",tag:"AP sum ≥ P",story:"Bit saves <var>a</var> coins in week 1, and every week saves <var>d</var> coins more than the week before.",task:"Read <var>a</var>, <var>d</var> and the price <var>P</var> of a toy. Print the first week after which Bit’s total savings are at least <var>P</var>.",inp:"Three lines: <var>a</var>, <var>d</var>, <var>P</var>.",out:"One integer: the week number.",lim:"1 ≤ a ≤ 100, 0 ≤ d ≤ 100, 1 ≤ P ≤ 10⁵",ex:["After week 3 Bit has 45 coins, less than 60. In week 4 Bit saves 25 more: 45 + 25 = 70, at least 60.","After week 3 Bit has 30 coins, less than 35. In week 4 Bit saves 10 more: 30 + 10 = 40, at least 35."],hints:["Keep two numbers in a loop: how much Bit saves this week, and the total so far.",["Each week the savings grow by <var>d</var>, and the total grows by that week’s savings.",`week = 1
save = a
total = a
while total < P:
    week = week + 1
    save = save + d
    total = ...
print(week)`]],code:`a = int(input())
d = int(input())
P = int(input())
`},c16:{t:"Climbing Snail",tag:"think it through",story:"A snail at the bottom of a well <var>h</var> metres deep climbs <var>u</var> metres every day and slides back <var>v</var> metres every night.",task:"Read <var>h</var>, <var>u</var> and <var>v</var>. Print the day on which the snail reaches the top. Once it gets to the top during a day, it is out and never slides back.",inp:"Three lines: <var>h</var>, <var>u</var>, <var>v</var>.",out:"One integer: the day.",lim:"0 ≤ v &lt; u ≤ 1000, 1 ≤ h ≤ 10⁵",ex:["Each full day and night lifts the snail 3 − 2 = 1 m. Day 8 starts at 7 m, and climbing 3 m reaches 10 m, at least 10: out on day 8.","On day 1 the snail climbs 6 metres, which is enough for a 5-metre well."],hints:["Simulate it! Each day: climb <var>u</var>. If the snail is at the top, stop. Otherwise it slides down <var>v</var> at night.",["Careful with the order: check for the top right after the climb, before the slide.",`pos = 0
day = 0
while True:
    day = day + 1
    pos = pos + u
    if pos >= h:
        break
    pos = ...
print(day)`]],code:`h = int(input())
u = int(input())
v = int(input())
`},c17:{t:"Number Triangle",tag:"sums of 1 + 2 + …",story:"Bit writes the numbers 1, 2, 3, … in a triangle: row 1 is “1”, row 2 is “2 3”, row 3 is “4 5 6”, row 4 is “7 8 9 10”, and so on.",task:"Read a row number <var>n</var>. Print the first and the last number in that row.",inp:"One integer <var>n</var>.",out:"Two integers on one line.",lim:"1 ≤ n ≤ 10⁶",ex:["Rows 1 to 3 hold 1 + 2 + 3 = 6 numbers, so row 3 ends with 6. It has 3 numbers, so it starts at 6 − 3 + 1 = 4.","Rows 1 to 4 hold 1 + 2 + 3 + 4 = 10 numbers, so row 4 ends with 10. It has 4 numbers, so it starts at 10 − 4 + 1 = 7."],hints:["Row <var>k</var> has <var>k</var> numbers. So rows 1 to <var>n</var> hold 1 + 2 + … + n numbers in total.",["The last number in row <var>n</var> is exactly that total. Row <var>n</var> has <var>n</var> numbers, so count back to its first one.",`last = n * (n + 1) // 2
first = last - ...
print(first, last)`]],code:`n = int(input())
`},c18:{t:"Even Stones",tag:"even and odd patterns",story:"A path has <var>n</var> stones showing a, a + d, a + 2d, … The frog only lands on stones with even numbers.",task:"Read <var>a</var>, <var>d</var> and <var>n</var>. Print how many of the <var>n</var> stones show an even number.",inp:"Three lines: <var>a</var>, <var>d</var>, <var>n</var>.",out:"One integer.",lim:"−10⁹ ≤ a, d ≤ 10⁹, 1 ≤ n ≤ 10⁹",ex:["The jump 3 is odd, so the stones go even, odd, even, … Stones 1, 3, 5, … are even: 3 of the 5.","The jump 4 is even, so every stone stays odd, like the first one (1): 0 even stones."],hints:["If <var>d</var> is even, adding it never changes even into odd: all the stones are like the first one.","If <var>d</var> is odd, the stones take turns: even, odd, even, odd, … (or odd, even, odd, …).",["When they take turns, about half are even. Who gets the extra one when <var>n</var> is odd?",`if d % 2 == 0:
    if a % 2 == 0:
        print(n)
    else:
        print(0)
elif a % 2 == 0:
    print((n + 1) // 2)
else:
    print(...)`]],code:`a = int(input())
d = int(input())
n = int(input())
`},c19:{t:"Secret First Stone",tag:"AP sum backwards",story:"The island king remembers the sum <var>S</var> of the first <var>n</var> stones and the jump <var>d</var>, but he forgot the first stone!",task:"Read <var>n</var>, <var>d</var> and <var>S</var>. The first <var>n</var> terms of an arithmetic progression with jump <var>d</var> add up to <var>S</var>. Print the first term. It is always a whole number.",inp:"Three lines: <var>n</var>, <var>d</var>, <var>S</var>.",out:"One integer.",lim:"1 ≤ n ≤ 1000, −1000 ≤ d ≤ 1000, −10⁹ ≤ S ≤ 10⁹",ex:["The jumps add 3 × (0 + 1 + 2 + 3) = 18. The rest, 26 − 18 = 8, is 4 copies of the first stone: 8 ÷ 4 = 2.","The jumps add (-2) × (0 + 1 + 2) = -6. The rest, 0 − (-6) = 6, is 3 copies of the first stone: 6 ÷ 3 = 2."],hints:["Without the first term, the jumps alone add 0 + d + 2d + … + (n − 1) × d, which is <code>d * n * (n - 1) // 2</code>.",["Take that away from <var>S</var>. What is left is <var>n</var> copies of the first term.",`extra = d * n * (n - 1) // 2
a1 = (S - extra) // ...
print(a1)`]],code:`n = int(input())
d = int(input())
S = int(input())
`},c20:{t:"Savings Race",tag:"two sums",story:"Ann saves <var>a</var> coins on day 1 and <var>d</var> coins more each day after that. Ben saves exactly <var>b</var> coins every single day. A negative number of coins is taken out of the savings.",task:"Read <var>a</var>, <var>d</var>, <var>b</var> and <var>n</var>. After <var>n</var> days, print <b>ANN</b> if Ann has saved more in total, <b>BEN</b> if Ben has, or <b>TIE</b> if they saved the same.",inp:"Four lines: <var>a</var>, <var>d</var>, <var>b</var>, <var>n</var>.",out:"ANN, BEN or TIE.",lim:"−1000 ≤ a, d, b ≤ 1000, 1 ≤ n ≤ 1000",ex:["Ann: 1 + … + 9 = 5 × (1 + 9) ÷ 2 = 25. Ben: 5 × 5 = 25. The same: TIE.","Ann: 1 + … + 6 = 6 × (1 + 6) ÷ 2 = 21. Ben: 6 × 3 = 18. Ann has more: ANN."],hints:["Ann’s savings form an arithmetic progression, so her total is <code>n * (2 * a + (n - 1) * d) // 2</code>.",["Ben’s total is much simpler!",`ann = n * (2 * a + (n - 1) * d) // 2
ben = ...
if ann > ben:
    print("ANN")
elif ...`]],code:`a = int(input())
d = int(input())
b = int(input())
n = int(input())
`},d1:{t:"Space Bacteria",tag:"doubling",story:"A space lab grows friendly glowing bacteria. Every hour each one splits in two, so the colony doubles.",task:"The colony starts with <var>a</var> bacteria. Read <var>a</var> and the number of hours <var>n</var>, and print how many bacteria there are after <var>n</var> hours.",inp:"Two lines: <var>a</var>, then <var>n</var>.",out:"One integer.",lim:"0 ≤ a ≤ 1000, 0 ≤ n ≤ 60",ex:["Doubling every hour: 3 → 6 → 12 → 24 → 48. That is 3 × 2 ** 4 = 48.","No time has passed, so there are still 5 bacteria."],hints:["After 1 hour there are a × 2 bacteria, after 2 hours a × 2 × 2, after 3 hours a × 2 × 2 × 2 …",["Multiply by 2 once for every hour. A loop does it, or the power operator: <code>2 ** 3</code> is 2 × 2 × 2 = 8.",`x = a
for hour in range(n):
    x = ...
print(x)`]],code:`a = int(input())
n = int(input())
`},d2:{t:"Next Two Stars",tag:"find the ratio",story:"Two stars in a row show the numbers <var>a</var> and <var>b</var>. In this constellation every star shows the number of the star before it, times the same number.",task:"Read <var>a</var> and <var>b</var>, the first two terms of a geometric progression. The ratio is a whole number, which may be negative or 0. Print the next two terms.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"Two integers on one line.",lim:"−10⁶ ≤ a, b ≤ 10⁶, a ≠ 0, and b divides evenly by a",ex:["The ratio is 6 ÷ 2 = 3. Next: 6 × 3 = 18, then 18 × 3 = 54.","The ratio is 5 ÷ 5 = 1, so every star is the same: 5 and 5."],hints:["In a geometric progression you <b>multiply</b> by the same number every time. That number is the ratio <code>q = b // a</code>.",["Each next star is the one before, times <var>q</var>.",`q = b // a
c = b * q
print(c, ...)`]],code:`a = int(input())
b = int(input())
`},d3:{t:"Chessboard Rice",tag:"powers of 2",story:"An old legend: a wise man asked a king for 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling on every square. The king laughed… at first!",task:"Read a square number <var>n</var>. Print the number of grains on square <var>n</var>, and the total number of grains on squares 1 to <var>n</var>.",inp:"One integer <var>n</var>.",out:"Two integers on one line.",lim:"1 ≤ n ≤ 64",ex:["Square 3 has 2 ** 2 = 4 grains. Total: 1 + 2 + 4 = 7.","Square 1 has 1 grain, and that is the whole total so far."],hints:["Square <var>n</var> has <code>2 ** (n - 1)</code> grains. Square 1 has 2 ** 0 = 1.","Look at the totals: 1, 1 + 2 = 3, 1 + 2 + 4 = 7, 1 + 2 + 4 + 8 = 15. Each total is one less than the next square!",["So the total has a shortcut too. Or you can add the squares up in a loop.",`square = 2 ** (n - 1)
total = ...
print(square, total)`]],code:`n = int(input())
`},d4:{t:"Star Trend",tag:"GP check without fractions",story:"A telescope measures three stars in a row. Do they make a geometric progression? And is it growing or shrinking?",task:"Read three numbers <var>a</var>, <var>b</var>, <var>c</var>. If they are not a geometric progression, or if one of them is 0, print <b>NONE</b>. If they are, print <b>UP</b> if the numbers grow, <b>DOWN</b> if they get smaller, <b>SAME</b> if they are all equal, and <b>ZIGZAG</b> if they jump between positive and negative numbers.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>c</var>.",out:"NONE, UP, DOWN, SAME or ZIGZAG.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶",ex:["6 × 6 = 36 and 2 × 18 = 36: the same, so it is a GP with ratio 3. 6 > 2, so it grows: UP.","4 × 4 = 16 and 8 × 2 = 16: the same, so it is a GP with ratio 1/2. 4 < 8, so it gets smaller: DOWN."],hints:["Three numbers are a GP when b ÷ a equals c ÷ b. The ratio may be a fraction: 4, 6, 9 is a GP, because each number is 1.5 times the one before.","Multiply both sides by a × b and the fractions disappear: <code>b * b == a * c</code>. Only whole numbers, so no rounding trouble!","Two traps: 0, 0, 5 passes that check, but no ratio turns 0 into 5. And 2, −6, 18 is a GP with ratio −3, which is a ZIGZAG: <code>a * b</code> is negative.",["Then compare <var>a</var> and <var>b</var> to find the direction.",`if b == 0 or b * b != a * c:
    print("NONE")
elif a * b < 0:
    print("ZIGZAG")
elif b > a:
    print("UP")
elif ...`]],code:`a = int(input())
b = int(input())
c = int(input())
`},d5:{t:"Galaxy Cup",tag:"halving",story:"<var>n</var> space teams play a knockout cup. In every round the teams pair up, each pair plays one match, and the loser goes home. The last team left wins the cup.",task:"Read <var>n</var>. It is always a power of 2: 1, 2, 4, 8, … Print the number of rounds and the total number of matches played.",inp:"One integer <var>n</var>.",out:"Two integers on one line.",lim:"1 ≤ n ≤ 2³⁰, n is a power of 2",ex:["The teams halve every round: 8 → 4 → 2 → 1. That is 3 rounds. Every match sends one team home, and 8 − 1 = 7 teams go home: 7 matches.","With only one team, it wins the cup without playing: 0 rounds and 0 matches."],hints:["Each round halves the number of teams. Count how many halvings it takes to get down to 1 team.","For the matches there is a clever shortcut: every match sends exactly one team home, and every team except the winner goes home once.",["Count the rounds with a loop:",`rounds = 0
teams = n
while teams > 1:
    teams = teams // 2
    rounds = ...
print(rounds, ...)`]],code:`n = int(input())
`},d6:{t:"Power Detective",tag:"divide while you can",story:"Detective Bit checks whether a number is a power of <var>q</var>: 1, q, q × q, q × q × q, …",task:"Read <var>x</var> and <var>q</var>. If <var>x</var> equals q<sup>m</sup> for some whole number m ≥ 0, print <b>YES</b> and <var>m</var>. Otherwise print <b>NO</b>.",inp:"Two lines: <var>x</var>, then <var>q</var>.",out:"YES and a number (like YES 4), or NO.",lim:"−10¹⁸ ≤ x ≤ 10¹⁸, 2 ≤ q ≤ 1000",ex:["Dividing by 3 again and again: 81 → 27 → 9 → 3 → 1. We reach 1 after 4 divisions, so 81 = 3 ** 4.","Dividing by 2 again and again: 12 → 6 → 3. Then 3 does not divide by 2, and it is not 1: NO."],hints:["Undo the powers: keep dividing <var>x</var> by <var>q</var> as long as it divides evenly, and count the divisions.","If you end up at exactly 1, <var>x</var> was a power of <var>q</var>. If anything else is left, it was not. And remember: 1 = q ** 0.","A trap: 0 divides evenly by every number, so <code>while x % q == 0</code> would never end for x = 0. Go on only while <code>x &gt; 1</code>. Powers of <var>q</var> are never 0 and never negative.",["In code:",`m = 0
while x > 1 and x % q == 0:
    x = x // q
    m = m + 1
if x == 1:
    print("YES", m)
else:
    ...`]],code:`x = int(input())
q = int(input())
`},d7:{t:"Halving Rope",tag:"while it is even",story:"A space rope is <var>n</var> metres long. As long as its length is even, Bit cuts it exactly in half and throws one half away.",task:"Read <var>n</var>. Print how many cuts Bit makes, and the length of the rope at the end (when it is odd).",inp:"One integer <var>n</var>.",out:"Two integers on one line.",lim:"1 ≤ n ≤ 10¹⁸",ex:["24 → 12 → 6 → 3: that is 3 cuts, and 3 is odd, so Bit stops.","7 is already odd, so Bit makes no cuts: 0 cuts and 7 metres."],hints:["Use a <code>while</code> loop that keeps going as long as <code>n % 2 == 0</code>.",["Each time round the loop, halve the rope and count one cut.",`cuts = 0
while n % 2 == 0:
    n = n // 2
    cuts = ...
print(cuts, n)`]],code:`n = int(input())
`},d8:{t:"Bacteria Party",tag:"the first time ≥ T",story:"The space lab needs at least <var>T</var> glowing bacteria for a light show. The colony starts with <var>a</var> bacteria and doubles every hour.",task:"Read <var>a</var> and <var>T</var>. Print the smallest number of hours after which the colony has at least <var>T</var> bacteria.",inp:"Two lines: <var>a</var>, then <var>T</var>.",out:"One integer.",lim:"1 ≤ a ≤ 1000, 0 ≤ T ≤ 10¹⁸",ex:["Doubling: 3 → 6 → 12 → 24. After 2 hours there are 12, fewer than 20. After 3 hours there are 24, at least 20.","The colony already has 5 bacteria, which is at least 5: 0 hours."],hints:["Simulate: while there are not enough bacteria yet, double them and count one more hour.",["If the colony is already big enough, the answer is 0 hours.",`hours = 0
while a < T:
    a = a * 2
    hours = ...
print(hours)`]],code:`a = int(input())
T = int(input())
`},d9:{t:"Dragon’s Gold",tag:"growing by 10%",story:"A space dragon keeps <var>m</var> gold coins in a bank that adds 10% every year, but only in whole coins: each year it adds m // 10 coins. If <var>m</var> is negative, the dragon owes the bank coins, and its debt grows by the same rule.",task:"Read <var>m</var> and the number of years <var>y</var>. Print how many coins the dragon has after <var>y</var> years.",inp:"Two lines: <var>m</var>, then <var>y</var>.",out:"One integer.",lim:"−10⁶ ≤ m ≤ 10⁶, 0 ≤ y ≤ 100",ex:["Each year adds a tenth, rounded down: 100 → 110 → 121. After 2 years the dragon has 121 coins.","9 // 10 = 0, so the bank adds nothing, year after year: still 9 coins."],hints:["The 10% is worked out again every year, from the new amount. So the bank does not add the same number every year!","In Python, <code>//</code> always rounds down, away from 0 for negative numbers: <code>-5 // 10</code> is −1, not 0.",["A loop handles it, one turn per year.",`for year in range(y):
    m = m + ...
print(m)`]],code:`m = int(input())
y = int(input())
`},d10:{t:"Backwards in Time",tag:"undo the multiplying",story:"A magic star shows a number, and every night it multiplies that number by <var>q</var>. On night <var>n</var> it shows <var>x</var>. What did it show on night 1?",task:"Read <var>x</var>, <var>q</var> and <var>n</var>: term number <var>n</var> of a geometric progression with ratio <var>q</var> is <var>x</var>. Print the first term. It is always a whole number.",inp:"Three lines: <var>x</var>, <var>q</var>, <var>n</var>.",out:"One integer.",lim:"−10¹⁸ ≤ x ≤ 10¹⁸, −10 ≤ q ≤ 10, q ≠ 0, 1 ≤ n ≤ 60",ex:["From night 1 to night 5 there are 4 nights of multiplying by 2: × 2 ** 4 = × 16 in total. Undo it: 96 ÷ 16 = 6.","Night 1 is the night we know, so the first term is 7 itself."],hints:["From night 1 to night <var>n</var> the star was multiplied by <var>q</var> exactly <code>n - 1</code> times.",["Undo all those multiplications with one division. Use <code>//</code> to keep a whole number.",`a = x // q ** (...)
print(a)`]],code:`x = int(input())
q = int(input())
n = int(input())
`},d11:{t:"Rumor Rocket",tag:"sum of a GP",story:"On a space station Bit tells a rumor at minute 0. Every minute, each astronaut who heard it during the last minute tells it to <var>q</var> astronauts who don’t know it yet.",task:"Read <var>q</var> and <var>n</var>. Print how many astronauts know the rumor after <var>n</var> minutes. Bit counts too!",inp:"Two lines: <var>q</var>, then <var>n</var>.",out:"One integer.",lim:"0 ≤ q ≤ 10, 0 ≤ n ≤ 30",ex:["Bit, then the new groups: 1 + 2 + 4 + 8 = 15.","Bit, then the new groups: 1 + 3 + 9 = 13."],hints:["Minute 1 brings q new astronauts, minute 2 brings q × q, minute 3 brings q × q × q …",["Keep two numbers: the newest group and the total so far.",`new = 1
total = 1
for minute in range(n):
    new = new * q
    total = ...
print(total)`]],code:`q = int(input())
n = int(input())
`},d12:{t:"Biggest Power Box",tag:"powers of 2",story:"The space shop sells candy boxes with 1, 2, 4, 8, 16, … candies: every power of 2. Bit may take one box with at most <var>n</var> candies.",task:"Read <var>n</var>. Print the biggest power of 2 that is not more than <var>n</var>.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"1 ≤ n ≤ 10¹⁸",ex:["16 is not more than 20, but the next power, 32, is too big. So the biggest box is 16.","64 is itself a power of 2, so the biggest box is 64."],hints:["Start with <code>p = 1</code> and keep doubling, but only while the doubled box still fits.",["Check before you double: is <code>p * 2</code> still not more than <var>n</var>?",`p = 1
while p * 2 <= ...:
    p = p * 2
print(p)`]],code:`n = int(input())
`},d14:{t:"Sign of the Star",tag:"even and odd powers",story:"A strange star’s energy follows a geometric progression with first term <var>a</var> and ratio <var>q</var>. Both may be negative, and both may be 0!",task:"Read <var>a</var>, <var>q</var> and <var>n</var>. Term number <var>n</var> is a × q<sup>n−1</sup>. Print <b>POSITIVE</b> if it is positive, <b>NEGATIVE</b> if it is negative, or <b>ZERO</b> if it is 0.",inp:"Three lines: <var>a</var>, <var>q</var>, <var>n</var>.",out:"POSITIVE, NEGATIVE or ZERO.",lim:"−1000 ≤ a, q ≤ 1000, 1 ≤ n ≤ 10⁹",ex:["3 is positive. The negative ratio -2 flips the sign 3 times, an odd number, so it ends up flipped: NEGATIVE.","-5 is negative, and multiplying by the positive ratio 2 never changes the sign: NEGATIVE."],hints:["When <var>n</var> is a billion, the term is far too big to work out. But you only need its sign!","Multiplying by a positive number keeps the sign. Multiplying by a negative number flips it. From term 1 to term <var>n</var> you multiply by <var>q</var> exactly <code>n - 1</code> times.","If <var>a</var> is 0, every term is 0. If <var>q</var> is 0, every term <b>after the first</b> is 0. Term 1 is always <var>a</var> itself!",["When the zeros are sorted out, start with the sign of <var>a</var>. Flip it if <var>q</var> is negative and the number of flips is odd.",`negative = a < 0
if q < 0 and (n - 1) % 2 == 1:
    negative = not negative
if negative:
    ...`]],code:`a = int(input())
q = int(input())
n = int(input())
`},d13:{t:"Last Digit of 2ⁿ",tag:"a repeating pattern",story:"Bit wants the last digit of 2<sup>n</sup>. But <var>n</var> can be a billion, and 2 ** 1000000000 has about 300 million digits!",task:"Read <var>n</var> and print the last digit of 2<sup>n</sup>.",inp:"One integer <var>n</var>.",out:"One digit.",lim:"0 ≤ n ≤ 10⁹",ex:["2 ** 5 = 32, which ends in 2.","2 ** 4 = 16, which ends in 6."],hints:["Write out the first powers of 2: 2, 4, 8, 16, 32, 64, 128, 256, … Look only at the last digits. What do you see?","The last digits go 2, 4, 8, 6, 2, 4, 8, 6, … The pattern repeats every 4 steps, so <code>n % 4</code> tells you where you are in it. Only 2<sup>0</sup> = 1 is different: it stands in front of the pattern.",["Match each remainder to its digit. Careful: a remainder of 0 means the 4th place of the pattern.",`r = n % 4
if n == 0:
    print(...)
elif r == 1:
    print(2)
elif r == 2:
    ...`]],code:`n = int(input())
`},d15:{t:"Lily Lake",tag:"think backwards",story:"Space lilies on a moon lake double their area every day. On day <var>n</var> they cover the whole lake for the first time.",task:"Read <var>n</var> and <var>m</var>. Print the day on which the lilies covered exactly 1/<var>m</var> of the lake. <var>m</var> is a power of 2.",inp:"Two lines: <var>n</var>, then <var>m</var>.",out:"One integer.",lim:"1 ≤ n ≤ 10⁹, 1 ≤ m ≤ 2³⁰, m is a power of 2, and the answer is at least 1",ex:["4 = 2 ** 2, so 1/4 of the lake is 2 halvings back from the full lake: day 30 − 2 = 28.","1/1 is the whole lake, which is covered on day 10."],hints:["Go backwards! The day before the lake is full, the lilies cover half of it. Two days before, a quarter …",["Each step back halves the covered part. So count how many halvings turn 1 whole lake into 1/<var>m</var>: halve <var>m</var> until it reaches 1.",`day = n
while m > 1:
    m = m // 2
    day = ...
print(day)`]],code:`n = int(input())
m = int(input())
`},d16:{t:"Rocket Race",tag:"two GPs",story:"Rocket A starts at height <var>a</var> and doubles its height every minute. Rocket B starts lower, at height <var>b</var>, but triples its height every minute.",task:"Read <var>a</var> and <var>b</var> (b &lt; a). Print the first minute at which rocket B is strictly higher than rocket A.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"One integer.",lim:"1 ≤ b &lt; a ≤ 10⁹",ex:["minute 1: A 20, B 12; minute 2: A 40, B 36; minute 3: A 80, B 108. B is higher for the first time at minute 3.","minute 1: A 6, B 6; minute 2: A 12, B 18. B is higher for the first time at minute 2."],hints:["Simulate minute by minute: double A, triple B, and count.",["Keep going while B is not higher yet. A tie does not count!",`minute = 0
while b <= a:
    a = a * 2
    b = ...
    minute = minute + 1
print(minute)`]],code:`a = int(input())
b = int(input())
`},d17:{t:"Bouncing Ball",tag:"halving and adding",story:"A super ball is dropped from a height of <var>h</var> metres. After every bounce it rises to half its last height, rounded down (h // 2). When that height is 0, it stops.",task:"Read <var>h</var>. Print the number of bounces that reach a height of at least 1 metre, and the total distance the ball travels, down and up, until it stops.",inp:"One integer <var>h</var>.",out:"Two integers on one line.",lim:"0 ≤ h ≤ 10¹⁸",ex:["The bounces reach 5, 2, 1: 3 bounces. Distance: 10 down, then every bounce up and down: 10 + 2 × (5 + 2 + 1) = 26.","The ball falls 1 m, and half of 1 rounded down is 0, so it never bounces up: 0 bounces and 1 metres."],hints:["For h = 10 the ball falls 10, rises 5 and falls 5, rises 2 and falls 2, rises 1 and falls 1. That is 3 bounces and 10 + 2 × (5 + 2 + 1) = 26 metres.",["Each bounce counts twice in the distance: once up and once down.",`bounces = 0
dist = h
b = h // 2
while b > 0:
    bounces = bounces + 1
    dist = dist + ...
    b = b // 2
print(bounces, dist)`]],code:`h = int(input())
`},d18:{t:"Is It in the GP?",tag:"walk along a GP",story:"A star map lists the progression <var>a</var>, a × q, a × q × q, … Bit spots a star with the number <var>x</var>. Is it on the list?",task:"Read <var>a</var>, <var>q</var> and <var>x</var>. If <var>x</var> is a term of the progression, print its position (the first term is position 1). Otherwise print <b>NO</b>.",inp:"Three lines: <var>a</var>, <var>q</var>, <var>x</var>.",out:"A position number, or NO.",lim:"1 ≤ a ≤ 1000, 2 ≤ q ≤ 10, −10¹⁸ ≤ x ≤ 10¹⁸",ex:["Walking along: 3 → 6 → 12 → 24. 24 is term number 4.","Walking along: 3 → 6 → 12 → 24. We jump from 12 straight past 20 to 24: NO."],hints:["Walk along the progression: start at <var>a</var> and multiply by <var>q</var> until you reach <var>x</var> or jump past it.",["After the loop, check whether you landed exactly on <var>x</var>.",`t = a
pos = 1
while t < x:
    t = t * q
    pos = pos + 1
if t == x:
    ...
else:
    ...`]],code:`a = int(input())
q = int(input())
x = int(input())
`},d19:{t:"Power Coins",tag:"greedy with powers of 2",story:"The galaxy bank uses coins worth 1, 2, 4, 8, 16, … (every power of 2). Bit wants to pay exactly <var>n</var> with as few coins as possible.",task:"Read <var>n</var> and print the smallest number of coins that add up to exactly <var>n</var>.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹",ex:["Biggest coin first, again and again: 13 = 8 + 4 + 1. That is 3 coins.","8 is a power of 2, so a single coin pays it."],hints:["Be greedy: always pay with the biggest coin that still fits, then do the same with what is left.","A shortcut: <code>n % 2</code> tells you whether a 1-coin is needed. After that, <code>n // 2</code> is the same puzzle with every coin worth double.",["Using the shortcut in a loop:",`coins = 0
while n > 0:
    coins = coins + n % 2
    n = ...
print(coins)`]],code:`n = int(input())
`},d20:{t:"Doubling Game",tag:"think backwards",story:"In the Doubling Game you start with the number 1. In each move you either add 1 or double the number.",task:"Read a target <var>n</var>. Print the smallest number of moves that turns 1 into exactly <var>n</var>.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"1 ≤ n ≤ 10¹⁸",ex:["Backwards, halving even numbers and taking 1 away from odd ones: 10 → 5 → 4 → 2 → 1. That is 4 moves.","You start at 1 already: 0 moves."],hints:["Play it backwards, from <var>n</var> down to 1! If <var>n</var> is odd, the last move must have been “add 1”, because doubling always makes an even number.","If <var>n</var> is even, undoing a doubling (halving) is the fastest way back down.",["Count the backward steps:",`moves = 0
while n > 1:
    if n % 2 == 1:
        n = n - 1
    else:
        n = ...
    moves = moves + 1
print(moves)`]],code:`n = int(input())
`},e1:{t:"Odd One Out",tag:"even and odd logic",story:"Four castle guards hold up number shields. Three of the numbers are alike: all even or all odd. One guard is different!",task:"Read four numbers. Exactly one of them is even while the others are odd, or odd while the others are even. Print its position: 1, 2, 3 or 4.",inp:"Four lines with one number each.",out:"One integer: 1, 2, 3 or 4.",lim:"−1000 ≤ each number ≤ 1000",ex:["Only 7 is odd, and the other three are even. It stands at position 3.","Only 6 is even, and the other three are odd. It stands at position 4."],hints:["The odd one out is not always the odd number! In 1, 3, 5, 6 it is the even 6.","Count the even numbers first. If there is just one, look for the even number. If there are three, look for the odd one. In Python, <code>-7 % 2</code> is 1, so negative numbers need nothing special. And 0 is even!",["Counting the evens, then searching:",`evens = 0
if a % 2 == 0:
    evens = evens + 1
# … the same for b, c and d
if evens == 1:
    want = 0   # look for the even one
else:
    want = 1   # look for the odd one
if a % 2 == want:
    print(1)
elif ...`]],code:`a = int(input())
b = int(input())
c = int(input())
d = int(input())
`},e2:{t:"Rook Moves",tag:"three cases",story:"The castle rook moves any number of squares in a straight line: along its column or along its row.",task:"Read the rook’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print the smallest number of moves the rook needs to reach the target.",inp:"Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"One integer.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",ex:["Both squares are in column 1, so one straight move does it: 1.","A different column and a different row: first move to (5, 3), then to (5, 7). That is 2 moves."],hints:["There are only three possible answers: 0, 1 or 2.",["Already there? 0 moves. Same column or same row? 1 move. Anything else takes 2 moves: one along the row and one along the column.",`if x1 == x2 and y1 == y2:
    print(0)
elif x1 == x2 or ...:
    print(1)
else:
    print(2)`]],code:`x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
`},e3:{t:"King’s Steps",tag:"max()",story:"The castle king walks one square at a time, in any of the 8 directions, diagonals too.",task:"Read the king’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print the smallest number of steps the king needs.",inp:"Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"One integer.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",ex:["2 columns and 3 rows to go: 2 diagonal steps, then 1 straight. That is max(2, 3) = 3.","The king is already there: 0 steps."],hints:["A diagonal step moves the king one column <b>and</b> one row at the same time.","Say the king must go 2 columns and 5 rows. Two diagonal steps handle the 2 columns and 2 of the rows, and 3 straight steps finish the rows: 5 in total.",["So the answer is the bigger of the two distances.",`dx = abs(x2 - x1)
dy = abs(y2 - y1)
print(...)`]],code:`x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
`},e4:{t:"Knight’s Jump",tag:"and · or with abs()",story:"The castle knight jumps in an L shape: 2 squares one way and 1 square the other way.",task:"Read the knight’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print <b>YES</b> if the knight can reach the target with exactly one jump, otherwise <b>NO</b>.",inp:"Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"YES or NO.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",ex:["The target is 1 column and 2 rows away: an L shape. YES.","The target is 2 columns and 2 rows away, but a jump needs 1 and 2 (in either order): NO."],hints:["Work out how far away the target is, in columns and in rows. Use <code>abs()</code> so that left and right (or up and down) don’t matter.",["A knight’s jump is 1 column and 2 rows, or 2 columns and 1 row.",`dx = abs(x2 - x1)
dy = abs(y2 - y1)
if (dx == 1 and dy == 2) or ...:
    print("YES")
else:
    print("NO")`]],code:`x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
`},e6:{t:"Three Friends Meet",tag:"min() and max()",story:"Three friends live on the long, straight castle road, at houses <var>x1</var>, <var>x2</var> and <var>x3</var>. They want to meet at one spot on the road. (Left of house 0, the houses have negative numbers.)",task:"Read the three house positions. Print the smallest possible total distance the three friends must walk to meet at one point.",inp:"Three lines with one position each.",out:"One integer.",lim:"−1000 ≤ x1, x2, x3 ≤ 1000",ex:["Meet at the middle house, 4: 4 − 1 = 3 plus 7 − 4 = 3, so 6 in total. The two outer friends can never do better than the gap between them, 7 − 1.","Meet at the middle house, 20: 20 − 10 = 10 plus 30 − 20 = 10, so 20 in total. The two outer friends can never do better than the gap between them, 30 − 10."],hints:["Try meeting at the middle friend’s house. The middle friend walks 0, and the other two walk towards each other.",["Wherever they meet between them, the two outer friends together walk the whole gap between their houses. So the total is…",`lo = min(x1, x2, x3)
hi = max(x1, x2, x3)
print(...)`]],code:`x1 = int(input())
x2 = int(input())
x3 = int(input())
`},e7:{t:"Courtyard Tiles",tag:"rounding up twice",story:"The castle courtyard is <var>n</var> × <var>m</var> metres. It must be covered with square tiles of <var>a</var> × <var>a</var> metres. Tiles may stick out past the edge, but they can’t be cut.",task:"Read <var>n</var>, <var>m</var> and <var>a</var>. Print the smallest number of tiles needed to cover the whole courtyard.",inp:"Three lines: <var>n</var>, <var>m</var>, <var>a</var>.",out:"One integer.",lim:"1 ≤ n, m, a ≤ 10⁹",ex:["Along one side: 6 ÷ 4 rounded up is 2. Along the other: 6 ÷ 4 rounded up is 2. Tiles: 2 × 2 = 4.","Along one side: 10 ÷ 2 = 5. Along the other: 4 ÷ 2 = 2. Tiles: 5 × 2 = 10."],hints:["Count the tiles along each side separately. Along a side of <var>n</var> metres you need n ÷ a tiles, rounded <b>up</b>.",["Rounding up with whole numbers: <code>(n + a - 1) // a</code>. Then multiply the two sides.",`across = (n + a - 1) // a
along = ...
print(across * along)`]],code:`n = int(input())
m = int(input())
a = int(input())
`},e5:{t:"Bishop Moves",tag:"colors and diagonals",story:"The castle bishop slides diagonally, any number of squares. It can never leave the color it stands on!",task:"Read the bishop’s square (<var>x1</var>, <var>y1</var>) and a target square (<var>x2</var>, <var>y2</var>). Print the smallest number of moves to reach the target, or <b>NEVER</b> if the bishop can’t get there at all.",inp:"Four lines: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"0, 1, 2 or NEVER.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",ex:["The target is 4 columns and 4 rows away: on the same diagonal, so 1 move.","1 + 1 = 2 and 1 + 2 = 3: one is even and one is odd, so the squares have different colors. NEVER."],hints:["Two squares have the same color when <code>(x + y) % 2</code> is the same for both (remember Chessboard Colors?). A different color means NEVER.","Two squares are on the same diagonal when the column distance equals the row distance: <code>abs(x2 - x1) == abs(y2 - y1)</code>.",["Any other square of the same color takes exactly 2 moves. Check the cases in the right order:",`if x1 == x2 and y1 == y2:
    print(0)
elif (x1 + y1) % 2 != (x2 + y2) % 2:
    print("NEVER")
elif ...:
    print(1)
else:
    print(2)`]],code:`x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
`},e8:{t:"Days in a Month",tag:"elif with leap years",story:"The castle calendar keeper needs to know how many days each month has.",task:"Read a month <var>m</var> (1 to 12) and a year <var>y</var>. Print the number of days in that month. February has 29 days in a leap year and 28 otherwise. April, June, September and November have 30 days, and all the other months have 31.",inp:"Two lines: <var>m</var>, then <var>y</var>.",out:"One integer.",lim:"1 ≤ m ≤ 12, 1 ≤ y ≤ 9999",ex:["2024 divides by 4 and not by 100, so it is a leap year: February has 29 days.","Month 4 is April, one of the 30-day months."],hints:["Remember the leap year rule: a year is a leap year if it divides by 4 but not by 100, or if it divides by 400.",["Handle February first, then the 30-day months.",`if m == 2:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        print(29)
    else:
        print(28)
elif m == 4 or ...:
    print(30)
else:
    print(31)`]],code:`m = int(input())
y = int(input())
`},e9:{t:"Tomorrow’s Date",tag:"many cases",story:"The castle herald announces tomorrow’s date every evening. Help Bit write the herald’s script!",task:"Read today’s date: day <var>d</var>, month <var>m</var> and year <var>y</var>. Print tomorrow’s date in the same form: day, month and year on one line.",inp:"Three lines: <var>d</var>, <var>m</var>, <var>y</var>.",out:"Three integers on one line.",lim:"The date is a real date, 1 ≤ y ≤ 9998",ex:["March 2024 has 31 days, and day 14 is not the last one: tomorrow is 15 3 2024.","31 December is the last day of the year, so tomorrow is 1 January 2024: 1 1 2024."],hints:["First work out how many days this month has, just like in Days in a Month. Call it <var>last</var>.","If today is not the last day, tomorrow is simply <code>d + 1</code>. Otherwise it is day 1 of the next month, and after December comes January of the next year.",["Putting it together:",`# … work out last first …
if d < last:
    print(d + 1, m, y)
elif m < 12:
    print(1, ...)
else:
    print(...)`]],code:`d = int(input())
m = int(input())
y = int(input())
`},e10:{t:"Lucky Ticket",tag:"digit sums",story:"Castle tram tickets have six-digit numbers. A ticket is lucky when the sum of its first three digits equals the sum of its last three digits.",task:"Read a six-digit ticket number <var>n</var>. Print <b>YES</b> if it is lucky, otherwise <b>NO</b>.",inp:"One integer <var>n</var>.",out:"YES or NO.",lim:"100000 ≤ n ≤ 999999",ex:["1 + 2 + 3 = 6 and 3 + 2 + 1 = 6. The same: lucky!","1 + 2 + 3 = 6 and 4 + 5 + 6 = 15. Different: not lucky."],hints:["Split the ticket into two halves: <code>n // 1000</code> gives the first three digits, and <code>n % 1000</code> the last three.",["Each half is a three-digit number, and you already know how to add up its digits!",`left = n // 1000
right = n % 1000
s1 = left // 100 + left // 10 % 10 + left % 10
s2 = ...
if s1 == s2:
    ...`]],code:`n = int(input())
`},e11:{t:"Dice Ways",tag:"count the cases",story:"Bit rolls a red die and a blue die, each showing 1 to 6. Red 1 with blue 2 is a different way from red 2 with blue 1.",task:"Read a number <var>s</var>. Print how many ways the two dice can show a total of exactly <var>s</var>.",inp:"One integer <var>s</var>.",out:"One integer.",lim:"−15 ≤ s ≤ 15",ex:["Red + blue: 1+2, 2+1. That is 2 ways.","Red + blue: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. That is 6 ways."],hints:["You could try every red value 1 to 6 with every blue value 1 to 6 and count the pairs that add up to <var>s</var>. That is only 36 pairs!","Or spot the pattern: totals 2 to 7 can be made in 1, 2, 3, 4, 5, 6 ways, and then it goes back down to 1 way for 12.",["Two loops, one inside the other:",`ways = 0
for red in range(1, 7):
    for blue in range(1, 7):
        if ...:
            ways = ways + 1
print(ways)`]],code:`s = int(input())
`},e12:{t:"Socks in the Dark",tag:"the worst case",story:"The castle wardrobe is pitch dark. Its drawer holds lots of socks in <var>k</var> different colors. Bit needs <var>n</var> socks of the same color, but can’t see a thing!",task:"Read <var>k</var> and <var>n</var>. Print the smallest number of socks Bit must pull out to be <b>sure</b> to have <var>n</var> socks of one color.",inp:"Two lines: <var>k</var>, then <var>n</var>.",out:"One integer.",lim:"1 ≤ k, n ≤ 1000",ex:["At worst Bit gets 1 of each of the 3 colors: 3 × 1 = 3 socks and still no set. Sock number 4 must complete one.","At worst Bit gets 2 of each of the 2 colors: 2 × 2 = 4 socks and still no set. Sock number 5 must complete one."],hints:["Think about the unluckiest draw. How many socks can Bit pull out and still NOT have <var>n</var> of one color?",["At worst Bit gets <code>n - 1</code> socks of every color. Then the very next sock must complete a set.",`worst = k * (n - 1)
print(...)`]],code:`k = int(input())
n = int(input())
`},e14:{t:"Robot Homecoming",tag:"abs() on two axes",story:"The castle cleaning robot went <var>n</var> steps north, <var>s</var> steps south, <var>e</var> steps east and <var>w</var> steps west, in some order. Now it wants to go back to where it started.",task:"Read <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>. If the robot is already home, print <b>HOME</b>. Otherwise print the smallest number of steps (north, south, east or west) it needs to get back.",inp:"Four lines: <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>.",out:"HOME, or one integer.",lim:"0 ≤ n, s, e, w ≤ 10⁹",ex:["North minus south: 5 − 2 = 3. East minus west: 3 − 3 = 0. The robot is 3 steps north from home: 3 steps back.","North and south cancel out (4 − 4 = 0), and so do east and west (1 − 1 = 0): HOME."],hints:["North and south cancel out, and so do east and west. The robot ends up <code>n - s</code> steps north and <code>e - w</code> steps east (a negative number means the other way).",["It must undo both parts. Use <code>abs()</code>, because a negative number of steps makes no sense.",`ns = abs(n - s)
ew = abs(e - w)
if ns + ew == 0:
    print("HOME")
else:
    print(...)`]],code:`n = int(input())
s = int(input())
e = int(input())
w = int(input())
`},e13:{t:"Stairs or Elevator?",tag:"compare two plans",story:"Bit is on floor <var>x</var> of the castle tower and wants to get to floor <var>y</var>. The elevator waits on floor <var>z</var> with its doors closed. (The floors below 0 are in the cellar.)",task:"Walking takes <var>t1</var> seconds per floor. The elevator travels one floor in <var>t2</var> seconds, and opening or closing its doors takes <var>t3</var> seconds. To use it, the elevator rides to floor x, opens, closes, rides to floor y and opens again. Print <b>ELEVATOR</b> if that is not slower than walking, otherwise <b>STAIRS</b>.",inp:"Six lines: <var>x</var>, <var>y</var>, <var>z</var>, <var>t1</var>, <var>t2</var>, <var>t3</var>.",out:"ELEVATOR or STAIRS.",lim:"−10 ≤ x, y, z ≤ 1000, x ≠ y, 1 ≤ t1, t2, t3 ≤ 1000",ex:["Walking: 4 × 4 = 16 s. Elevator: (1 + 4) × 2 + 3 × 1 = 13 s. The elevator is faster: ELEVATOR.","Walking: 5 × 2 = 10 s. Elevator: (5 + 5) × 1 + 3 × 1 = 13 s. Walking is faster: STAIRS."],hints:["Walking time: <code>abs(x - y) * t1</code>.","Elevator time: it first rides from z to x, then from x to y, and the doors move 3 times (open, close, open).",["Compare the two times. A tie goes to the elevator!",`walk = abs(x - y) * t1
lift = (abs(z - x) + abs(x - y)) * t2 + ...
if lift <= walk:
    print("ELEVATOR")
else:
    print("STAIRS")`]],code:`x = int(input())
y = int(input())
z = int(input())
t1 = int(input())
t2 = int(input())
t3 = int(input())
`},e15:{t:"Even Pairs",tag:"count by parity",story:"The castle wizard writes the numbers 1 to <var>n</var> on cards. Bit picks two different cards, and the wizard smiles if their sum is even.",task:"Read <var>n</var>. Print how many pairs of two different cards have an even sum. (The pair 1 and 3 is the same pair as 3 and 1.)",inp:"One integer <var>n</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹",ex:["There are 2 even and 2 odd cards. Even pairs: 2 × 1 ÷ 2 = 1. Odd pairs: 2 × 1 ÷ 2 = 1. Total: 2.","There are 2 even and 3 odd cards. Even pairs: 2 × 1 ÷ 2 = 1. Odd pairs: 3 × 2 ÷ 2 = 3. Total: 4."],hints:["A sum is even when both numbers are even, or both are odd. A mixed pair gives an odd sum.","From 1 to <var>n</var> there are <code>n // 2</code> even numbers and <code>(n + 1) // 2</code> odd ones.",["From <var>k</var> cards you can make <code>k * (k - 1) // 2</code> different pairs.",`ev = n // 2
od = (n + 1) // 2
print(ev * (ev - 1) // 2 + ...)`]],code:`n = int(input())
`},e16:{t:"Locker Mystery",tag:"divisor pairs",story:"The castle school has <var>n</var> lockers, all closed. Student 1 flips every locker, student 2 flips every 2nd locker, student 3 every 3rd, and so on up to student <var>n</var>. Flipping opens a closed locker and closes an open one.",task:"Read <var>n</var>. Print how many lockers are open at the end.",inp:"One integer <var>n</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹",ex:["Only the square-numbered lockers end up open: 1, 4, 9. There are 3 square numbers up to 10, because 3 × 3 = 9 is not more than 10, but 4 × 4 = 16 is.","Only the square-numbered lockers end up open: 1, 4, 9, 16. There are 4 square numbers up to 16, because 4 × 4 = 16 is not more than 16, but 5 × 5 = 25 is."],hints:["Locker 12 is flipped by students 1, 2, 3, 4, 6 and 12: once for every divisor of 12. It ends up open only if it is flipped an odd number of times.","Divisors come in pairs: 12 = 1 × 12 = 2 × 6 = 3 × 4. But in 16 = 4 × 4 the 4 has no partner! Only square numbers have an odd number of divisors.",["So count the square numbers 1, 4, 9, 16, … up to <var>n</var>.",`k = 1
while k * k <= n:
    k = k + 1
print(...)`]],code:`n = int(input())
`},e17:{t:"Palindrome Year",tag:"search with a loop",story:"The castle throws a grand party in every palindrome year: a year that reads the same backwards, like 2112.",task:"Read a four-digit year <var>y</var>. Print the next palindrome year after <var>y</var>.",inp:"One integer <var>y</var>.",out:"One integer.",lim:"1000 ≤ y ≤ 9998",ex:["Counting up from 2025, the first year that reads the same backwards is 2112, 88 years later.","2002 is a palindrome itself, but the party must come after it. Counting up from 2003, the first year that reads the same backwards is 2112, 110 years later."],hints:["Try the years y + 1, y + 2, … one by one, and stop at the first palindrome.","A four-digit year is a palindrome when its first digit equals its last digit <b>and</b> its second digit equals its third.",["In code:",`z = y + 1
while not (z // 1000 == z % 10 and ...):
    z = z + 1
print(z)`]],code:`y = int(input())
`},e18:{t:"Magic Square",tag:"eight sums",story:"A castle wall has a 3 × 3 grid of number tiles. Legend says the secret door opens only if the grid is a magic square.",task:"Read the nine numbers of the grid, row by row. Print <b>YES</b> if every row, every column and both diagonals have the same sum. Otherwise print <b>NO</b>.",inp:"Nine lines with one number each, row by row (the starter code shows the grid).",out:"YES or NO.",lim:"−100 ≤ each number ≤ 100",ex:["All 3 rows, 3 columns and 2 diagonals add up to 15: a magic square. YES!","Row 1 adds up to 6, but row 2 adds up to 15: NO."],hints:["There are 8 lines to check: 3 rows, 3 columns and 2 diagonals. Work out the first row’s sum, then compare every other line with it.",["Store the target sum, then check the lines a few at a time with <code>and</code>.",`s = a + b + c
ok = d + e + f == s and g + h + i == s
ok = ok and a + d + g == s and ...
ok = ok and a + e + i == s and ...
if ok:
    print("YES")
else:
    print("NO")`]],code:`# the grid is:
#   a b c
#   d e f
#   g h i
a = int(input())
b = int(input())
c = int(input())
d = int(input())
e = int(input())
f = int(input())
g = int(input())
h = int(input())
i = int(input())
`},e19:{t:"Sun Tzu’s Riddle",tag:"remainders together",story:"An ancient riddle on the castle gate: “Count my soldiers in threes, and <var>a</var> are left over. In fives, <var>b</var> are left. In sevens, <var>c</var> are left. How many soldiers do I have?”",task:"Read <var>a</var>, <var>b</var> and <var>c</var>. Print the smallest positive number that leaves remainder <var>a</var> when divided by 3, <var>b</var> when divided by 5, and <var>c</var> when divided by 7.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>c</var>.",out:"One integer.",lim:"0 ≤ a &lt; 3, 0 ≤ b &lt; 5, 0 ≤ c &lt; 7",ex:["23 % 3 = 2, 23 % 5 = 3 and 23 % 7 = 2, and no smaller positive number works for all three.","1 % 3 = 1, 1 % 5 = 1 and 1 % 7 = 1, and no smaller positive number works for all three."],hints:["The answer is never more than 3 × 5 × 7 = 105. So you can simply try 1, 2, 3, … until all three remainders are right!",["Join the three checks with <code>and</code>:",`x = 1
while not (x % 3 == a and x % 5 == b and ...):
    x = x + 1
print(x)`]],code:`a = int(input())
b = int(input())
c = int(input())
`},e20:{t:"Crystal Ball",tag:"AP or GP?",story:"The castle’s crystal ball shows three numbers. If they are an arithmetic or a geometric progression, it can foresee the next one.",task:"Read three numbers. If they form an arithmetic progression, print its next term. Otherwise, if they form a geometric progression, print its next term (it is always whole). Otherwise print <b>NONE</b>. (Three numbers with a 0 among them do not count as a geometric progression.)",inp:"Three lines: <var>a</var>, <var>b</var>, <var>c</var>.",out:"One integer, or NONE.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶",ex:["5 − 2 = 3 and 8 − 5 = 3: an AP with jump 3. Next: 8 + 3 = 11.","Not an AP (6 − 3 = 3, but 12 − 6 = 6). But 6 × 6 = 3 × 12 = 36: a GP with ratio 2. Next: 12 × 12 ÷ 6 = 24."],hints:["AP check: <code>b - a == c - b</code>. Then the next term is <code>c + (c - b)</code>.","GP check without fractions: <code>b * b == a * c</code>, just like in Star Trend. The ratio is c ÷ b, so the next term is c × c ÷ b. Check that <var>b</var> is not 0 first, because you cannot divide by 0.",["Use <code>//</code> for the GP term so it prints as a whole number.",`if b - a == c - b:
    print(c + (c - b))
elif b != 0 and b * b == a * c:
    print(...)
else:
    print("NONE")`]],code:`a = int(input())
b = int(input())
c = int(input())
`}},VI={1:{t:"Nhận diện dấu",tag:"if · elif · else",story:"Robot Bit canh gác cổng đồng cỏ. Mỗi con số đi vào đều cần được dán nhãn.",task:"Đọc một số nguyên <var>n</var>. In ra <b>POSITIVE</b> nếu <var>n</var> lớn hơn 0, <b>NEGATIVE</b> nếu nó nhỏ hơn 0, và <b>ZERO</b> nếu nó đúng bằng 0.",inp:"Một dòng chứa số nguyên <var>n</var>.",out:"Một từ: POSITIVE, NEGATIVE hoặc ZERO.",lim:"−10⁹ ≤ n ≤ 10⁹",hints:["Bạn cần ba nhánh: <code>if</code>, <code>elif</code> và <code>else</code>.","Nhánh <code>else</code> bắt mọi trường hợp còn lại. Ở đây đó chỉ có thể là 0.",["Hình dạng đầy đủ của một chuỗi if / elif / else:",`if n > 0:
    print("POSITIVE")
elif ...:
    print("NEGATIVE")
else:
    print(...)`]],code:`n = int(input())
if n > 0:
    print("POSITIVE")
# thêm một elif cho số âm
# và một else cho số 0
`},2:{t:"Ốc sên số chẵn",tag:"số dư %",story:"Chú ốc sên Steven chỉ bước lên những hòn đá mang số chẵn. Hãy giúp chú kiểm tra từng hòn đá.",task:"Đọc một số nguyên <var>n</var>. In ra <b>EVEN</b> nếu <var>n</var> chia hết cho 2, nếu không thì in <b>ODD</b>.",inp:"Một số nguyên <var>n</var>.",out:"EVEN hoặc ODD.",lim:"−10¹⁸ ≤ n ≤ 10¹⁸",hints:["<code>n % 2</code> là số dư khi chia <var>n</var> cho 2.","Số 0 có phải số chẵn không? Có! <code>0 % 2</code> bằng 0.",["So sánh số dư với 0:",`if n % 2 == 0:
    print("EVEN")
else:
    ...`]],code:`n = int(input())
# n % 2 là số dư sau khi chia cho 2
`},3:{t:"Cánh cửa chia hết",tag:"số dư %",story:"Cánh cửa này chỉ mở nếu số thứ nhất có thể chia thành các nhóm bằng nhau, mỗi nhóm bằng số thứ hai.",task:"Đọc hai số nguyên <var>a</var> và <var>b</var>. In ra <b>YES</b> nếu <var>a</var> chia hết cho <var>b</var> (số dư bằng 0), nếu không thì in <b>NO</b>.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"YES hoặc NO.",lim:"−10⁹ ≤ a, b ≤ 10⁹ và b ≠ 0",hints:["<var>a</var> chia hết cho <var>b</var> khi <code>a % b == 0</code>.","Chú ý thứ tự: <var>a</var> chia cho <var>b</var>, không phải ngược lại. Và 0 chia hết cho mọi số.",["Một <code>if</code> và một <code>else</code> là đủ:",`if a % b == 0:
    ...
else:
    ...`]],code:`a = int(input())
b = int(input())
# YES nếu a chia hết cho b
`},4:{t:"Robot chấm điểm",tag:"chuỗi elif",story:"Robot của trường biến điểm kiểm tra thành xếp loại, nhưng chương trình của nó vừa rơi xuống vũng nước.",task:"Đọc điểm <var>s</var>. In ra <b>A</b> nếu s ≥ 90, <b>B</b> nếu s ≥ 80, <b>C</b> nếu s ≥ 65, <b>D</b> nếu s ≥ 50, còn lại in <b>F</b>. Trả lời sai bị trừ điểm, nên điểm có thể nhỏ hơn 0.",inp:"Một số nguyên <var>s</var>.",out:"Một chữ cái in hoa.",lim:"−100 ≤ s ≤ 100",hints:["Kiểm tra loại tốt nhất trước. Khi một <code>if</code> đúng, mọi <code>elif</code> bên dưới nó đều bị bỏ qua.","Đúng 90 là loại A. Dùng <code>&gt;=</code> (lớn hơn hoặc bằng), không phải <code>&gt;</code>.",["Bắt đầu với loại tốt nhất rồi đi dần xuống:",`if s >= 90:
    print("A")
elif s >= 80:
    print("B")
elif ...`]]},5:{t:"Chữ số cuối",tag:"số âm",story:"Chú chim đưa thư của đồng cỏ chỉ mang được một chữ số. Hãy gửi cho nó chữ số cuối cùng của mỗi số.",task:"Đọc một số nguyên <var>n</var> và in ra chữ số cuối cùng của nó. Với số âm, hãy dùng chữ số bạn nhìn thấy ở cuối: chữ số cuối của −123 là 3.",inp:"Một số nguyên <var>n</var>.",out:"Một chữ số từ 0 đến 9.",lim:"−10¹⁸ ≤ n ≤ 10¹⁸",hints:["<code>n % 10</code> cho chữ số cuối của một số dương.","Trong Python <code>-123 % 10</code> bằng 7, không phải 3! Hãy biến số thành số dương trước bằng <code>abs(n)</code>.",["Biến số thành số dương trước, rồi lấy số dư:",`n = abs(n)
print(n % ...)`]]},6:{t:"Cổng FizzBuzz",tag:"màn trùm · thứ tự rất quan trọng",story:"Cánh cổng cuối cùng của đồng cỏ nói một thứ ngôn ngữ kỳ lạ. Hãy học các từ của nó để đi qua!",task:"Đọc một số nguyên <var>n</var>. In ra <b>FizzBuzz</b> nếu nó chia hết cho cả 3 và 5, <b>Fizz</b> nếu chỉ chia hết cho 3, <b>Buzz</b> nếu chỉ chia hết cho 5. Nếu không, in ra chính số đó.",inp:"Một số nguyên <var>n</var>.",out:"FizzBuzz, Fizz, Buzz hoặc chính số đó.",lim:"−10⁹ ≤ n ≤ 10⁹",hints:["Thứ tự rất quan trọng! 15 cũng chia hết cho 3, nên hãy kiểm tra “cả hai” trước “chỉ 3”.","Chia hết cho 3 và cho 5 nghĩa là chia hết cho 15. Số 0 chia hết cho mọi số.",["Đặt phép kiểm tra “cả hai” lên trên cùng:",`if n % 15 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    ...
elif ...:
    ...
else:
    print(n)`]]},7:{t:"Ốc đảo năm nhuận",tag:"and · or",story:"Lịch sa mạc thêm một ngày thưởng, ngày 29 tháng 2, vào các năm nhuận. Những năm nào được thêm ngày đó? Trước năm 1 là các năm 0, −1, −2, …",task:"Đọc một năm <var>y</var>. In ra <b>YES</b> nếu đó là năm nhuận, nếu không thì in <b>NO</b>. Năm nhuận là năm chia hết cho 4 nhưng không chia hết cho 100 — hoặc là năm chia hết cho 400.",inp:"Một số nguyên <var>y</var>.",out:"YES hoặc NO.",lim:"−10⁹ ≤ y ≤ 10⁹",hints:["Nối các điều kiện bằng <code>and</code> và <code>or</code>. Dấu ngoặc giúp ích: <code>(A and B) or C</code>.","1900 chia hết cho 4 và cho 100 nhưng không chia hết cho 400, nên nó KHÔNG phải năm nhuận. 2000 thì có.",["Cả quy tắc gói gọn trong một điều kiện:",`if (y % 4 == 0 and y % 100 != 0) or ...:
    print("YES")
else:
    print("NO")`]]},8:{t:"Đoàn lạc đà",tag:"làm tròn lên",story:"<var>n</var> lữ khách muốn băng qua sa mạc, và mỗi con lạc đà chở được nhiều nhất <var>k</var> người.",task:"Đọc <var>n</var> và <var>k</var>. In ra số lạc đà ít nhất có thể chở hết tất cả lữ khách.",inp:"Hai dòng: <var>n</var>, rồi đến <var>k</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",hints:["<code>n // k</code> con lạc đà được chở đầy hoàn toàn. Nếu còn ai dư ra (<code>n % k</code> khác 0) thì bạn cần thêm một con nữa.","Không có lữ khách thì không cần lạc đà!",["Đếm số lạc đà đầy, rồi thêm một con nếu còn ai dư ra:",`camels = n // k
if n % k != 0:
    camels = ...
print(camels)`]]},9:{t:"Ốc đảo kế tiếp",tag:"bội số",story:"Cứ mỗi <var>k</var> ki-lô-mét lại có một ốc đảo: ở 0, k, 2k, 3k…, và ở phía bên kia số 0 tại −k, −2k, −3k… Bạn đang ở ki-lô-mét thứ <var>n</var>.",task:"Đọc <var>n</var> và <var>k</var>. In ra bội số nhỏ nhất của <var>k</var> lớn hơn hoặc bằng <var>n</var>.",inp:"Hai dòng: <var>n</var>, rồi đến <var>k</var>.",out:"Một số nguyên.",lim:"−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",hints:["Nếu <var>n</var> đã là bội số của <var>k</var>, bạn đang đứng ở một ốc đảo: đáp án là <var>n</var>.","Nếu không, hãy đi thêm <code>k - n % k</code> ki-lô-mét. Trong Python, cách này đúng cả với số âm: <code>-17 % 5</code> bằng 3, vì −17 lớn hơn −20 đúng 3.",["Hai trường hợp:",`r = n % k
if r == 0:
    print(n)
else:
    print(n + ...)`]]},10:{t:"Kiểm tra kép",tag:"kết hợp điều kiện",story:"Lính gác sa mạc kiểm tra số của mỗi con lạc đà hai lần: một lần với <var>a</var>, một lần với <var>b</var>.",task:"Đọc <var>n</var>, <var>a</var> và <var>b</var>. In ra <b>BOTH</b> nếu <var>n</var> chia hết cho cả a và b, <b>FIRST</b> nếu chỉ chia hết cho a, <b>SECOND</b> nếu chỉ chia hết cho b, và <b>NONE</b> nếu không chia hết cho số nào.",inp:"Ba dòng: <var>n</var>, <var>a</var>, <var>b</var>.",out:"BOTH, FIRST, SECOND hoặc NONE.",lim:"−10⁹ ≤ n ≤ 10⁹, 1 ≤ a, b ≤ 10⁹",hints:["Kiểm tra BOTH trước. Nếu không, FIRST cũng sẽ bắt luôn các số chia hết cho cả hai.","Lưu kết quả vào biến: <code>da = n % a == 0</code>, rồi dùng <code>if da and db:</code>.",["Lưu cả hai kết quả trước, rồi kiểm tra BOTH trước các trường hợp khác:",`da = n % a == 0
db = n % b == 0
if da and db:
    print("BOTH")
elif da:
    ...`]]},11:{t:"Phù thủy lịch",tag:"chu kỳ với %",story:"Ở vương quốc sa mạc, ngày 1 của năm luôn là Thứ Hai. Ngày ngay trước đó là ngày 0, rồi trước nữa là các ngày −1, −2, …",task:"Đọc số thứ tự ngày <var>d</var>. In ra tên thứ của ngày đó bằng tiếng Anh: Monday (Thứ Hai), Tuesday (Thứ Ba), Wednesday (Thứ Tư), Thursday (Thứ Năm), Friday (Thứ Sáu), Saturday (Thứ Bảy) hoặc Sunday (Chủ Nhật).",inp:"Một số nguyên <var>d</var>.",out:"Tên thứ bằng tiếng Anh, viết hoa chữ cái đầu.",lim:"−10⁹ ≤ d ≤ 10⁹",hints:["Tuần lặp lại sau mỗi 7 ngày. Hãy nhìn số dư <code>(d - 1) % 7</code>: 0 nghĩa là Monday, 1 nghĩa là Tuesday…","Viết một chuỗi if/elif có 7 nhánh, hoặc giữ các tên trong một danh sách.",["Một danh sách có thể đặt tên giúp bạn:",`names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
print(names[...])`]]},12:{t:"Đồng hồ mặt trời điện tử",tag:"màn trùm · định dạng",story:"Đồng hồ mặt trời của sa mạc đếm số phút kể từ nửa đêm của ngày 1, và nó không bao giờ đặt lại! Trước nửa đêm đó, số phút của nó là số âm.",task:"Đọc <var>m</var>, số phút kể từ nửa đêm. In ra giờ trên đồng hồ 24 giờ theo dạng <b>HH:MM</b>, luôn có hai chữ số cho giờ và hai chữ số cho phút.",inp:"Một số nguyên <var>m</var>.",out:"Thời gian, ví dụ 07:05 hoặc 23:59.",lim:"−10⁹ ≤ m ≤ 10⁹",hints:["Một ngày có 1440 phút, nên trước hết hãy dùng <code>m % 1440</code>. Trong Python, cách này đúng cả với số phút âm: <code>-1 % 1440</code> bằng 1439. Khi đó giờ là <code>m // 60</code> và phút là <code>m % 60</code>.",'Số có một chữ số cần thêm số 0 ở trước. Dùng <code>if h &lt; 10</code>, hoặc <code>f"{h:02d}"</code>.',["Từng bước một:",`m = m % 1440
h = m // 60
mi = m % 60
print(f"{h:02d}:{...}")`]]},13:{t:"Những hòn đá kê chân",tag:"cấp số cộng là gì?",story:"Các hòn đá trên quần đảo được đánh số sao cho mọi bước nhảy đều dài như nhau. Đó là một <b>cấp số cộng</b> (CSC).",task:"Đọc ba số nguyên <var>a</var>, <var>b</var>, <var>c</var>. In ra <b>YES</b> nếu chúng tạo thành một cấp số cộng theo đúng thứ tự này, nghĩa là <var>b − a</var> bằng <var>c − b</var>. Nếu không, in ra <b>NO</b>.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.",out:"YES hoặc NO.",lim:"−10⁹ ≤ a, b, c ≤ 10⁹",hints:["So sánh hai bước nhảy: <code>b - a == c - b</code>.","Cấp số có thể đi xuống (5, 3, 1) hoặc đứng yên (7, 7, 7). Cả hai đều được tính!",["So sánh hai bước nhảy:",`if b - a == c - b:
    print("YES")
else:
    ...`]]},14:{t:"Hòn đá thứ N",tag:"công thức cấp số cộng",story:"Hòn đá đầu tiên mang số <var>a1</var> và mỗi hòn tiếp theo cộng thêm <var>d</var>.",task:"Đọc <var>a1</var>, <var>d</var> và <var>n</var>. In ra số trên hòn đá thứ <var>n</var>: số hạng thứ n của a1, a1 + d, a1 + 2d, …",inp:"Ba dòng: <var>a1</var>, <var>d</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−10⁹ ≤ a1, d ≤ 10⁹, 1 ≤ n ≤ 10⁹",hints:["Từ hòn đá 1 đến hòn đá <var>n</var> bạn nhảy <var>n − 1</var> bước.","Vậy đáp án là <code>a1 + (n - 1) * d</code>. Python tự lo những số khổng lồ cho bạn.",["Một dòng là đủ:","print(a1 + (n - 1) * ...)"]]},15:{t:"Số ở giữa bị mất",tag:"tổng chẵn",story:"Một con sóng đã cuốn trôi hòn đá ở giữa trong ba hòn đá. Hòn đầu tiên mang số <var>a</var>, hòn cuối cùng mang số <var>c</var>.",task:"Đọc <var>a</var> và <var>c</var>. Nếu có một số nguyên <var>b</var> làm cho <var>a, b, c</var> thành một cấp số cộng, in ra <var>b</var>. Nếu không, in ra <b>NO</b>.",inp:"Hai dòng: <var>a</var>, rồi đến <var>c</var>.",out:"Một số nguyên, hoặc NO.",lim:"−10⁹ ≤ a, c ≤ 10⁹",hints:["Số ở giữa của một cấp số cộng là trung bình cộng: <code>(a + c) / 2</code>.","Nó là số nguyên chỉ khi <code>a + c</code> là số chẵn. Dùng <code>//</code> để in ra 3, chứ không phải 3.0.",["Kiểm tra tổng có chẵn không trước khi chia đôi:",`if (a + c) % 2 == 0:
    print((a + c) // 2)
else:
    ...`]]},16:{t:"Những hòn đá bị xáo trộn",tag:"thứ tự bất kỳ",story:"Một cơn bão đã xáo trộn ba hòn đá. Liệu có thể xếp chúng lại theo một thứ tự tạo thành cấp số cộng không?",task:"Đọc ba số nguyên. In ra <b>YES</b> nếu có thể sắp xếp chúng theo một thứ tự nào đó để tạo thành cấp số cộng, nếu không thì in <b>NO</b>.",inp:"Ba dòng, mỗi dòng một số nguyên.",out:"YES hoặc NO.",lim:"−10⁹ ≤ mỗi số ≤ 10⁹",hints:["Trong một cấp số cộng 3 số hạng, số ở giữa là trung bình cộng: <code>2 * middle == first + last</code>.","Số nào trong ba số cũng có thể là số ở giữa. Hãy thử cả ba, nối với nhau bằng <code>or</code>.",["Thử lần lượt từng số làm số ở giữa:",`if 2 * a == b + c or 2 * b == a + c or ...:
    print("YES")
else:
    print("NO")`]]},17:{t:"X có nằm trên đường không?",tag:"bẫy bước nhảy bằng 0",story:"Con đường bắt đầu từ <var>a1</var> và mỗi hòn đá cộng thêm <var>d</var>, mãi mãi. Số kho báu <var>x</var> có nằm trên đó không?",task:"Đọc <var>a1</var>, <var>d</var> và <var>x</var>. Nếu <var>x</var> là một số hạng của a1, a1 + d, a1 + 2d, …, in ra <b>YES</b> và vị trí <var>k</var> của nó (hòn đá đầu tiên ở vị trí 1). Nếu không, in ra <b>NO</b>.",inp:"Ba dòng: <var>a1</var>, <var>d</var>, <var>x</var>.",out:"YES và k cách nhau một dấu cách, hoặc NO.",lim:"−10⁹ ≤ a1, d, x ≤ 10⁹",hints:["<var>x</var> nằm trên đường khi <code>x - a1</code> là bội số của <var>d</var> và số bước nhảy <code>(x - a1) // d</code> từ 0 trở lên.","Khi <var>d</var> bằng 0, phép chia sẽ gây lỗi! Hãy cho trường hợp đó một <code>if</code> riêng ở trước.",["Xử lý d = 0 trước:",`if d == 0:
    if x == a1:
        print("YES", 1)
    else:
        print("NO")
elif (x - a1) % d == 0 and (x - a1) // d >= 0:
    print("YES", ...)
else:
    print("NO")`]]},18:{t:"Tổng của con đường",tag:"màn trùm · số khổng lồ",story:"Nhà vua của hòn đảo trả một đồng xu cho mỗi con số được viết trên <var>n</var> hòn đá đầu tiên.",task:"Đọc <var>a1</var>, <var>d</var> và <var>n</var>. In ra a1 + (a1 + d) + … + (a1 + (n − 1)·d), tổng của <var>n</var> số hạng đầu tiên.",inp:"Ba dòng: <var>a1</var>, <var>d</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−10⁹ ≤ a1, d ≤ 10⁹, 1 ≤ n ≤ 10⁹",hints:["<var>n</var> có thể lên tới một tỉ, nên một vòng lặp là quá chậm. Hãy dùng công thức <code>n * (2 * a1 + (n - 1) * d) // 2</code>.","Dùng <code>// 2</code>, không phải <code>/ 2</code>. Dấu <code>/</code> tạo ra số thập phân, và số thập phân bị mất chữ số với những giá trị khổng lồ.",["Công thức viết bằng Python:","print(n * (2 * a1 + (n - 1) * d) // ...)"]]},19:{t:"Thang sao",tag:"cấp số nhân là gì?",story:"Trong thiên hà, mỗi ngôi sao bằng ngôi sao trước nó nhân với cùng một số <var>q</var>. Đó là một <b>cấp số nhân</b> (CSN).",task:"Đọc ba số nguyên <var>a</var>, <var>b</var>, <var>c</var>. In ra <b>YES</b> nếu chúng tạo thành một cấp số nhân theo đúng thứ tự này (b ÷ a bằng c ÷ b), nếu không thì in <b>NO</b>. Nếu có số 0 trong đó thì luôn là NO, vì không thể chia cho 0.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.",out:"YES hoặc NO.",lim:"−10⁹ ≤ a, b, c ≤ 10⁹",hints:["<code>b / a == c / b</code> có cùng ý nghĩa với <code>b * b == a * c</code>. Dùng phép nhân thì tránh được số thập phân. Nhưng hãy cẩn thận với số 0: 0, 0, 5 không phải cấp số nhân, dù 0 × 0 bằng 0 × 5. Vì vậy hãy kiểm tra <code>b != 0</code> trước.","Công bội có thể là phân số: 4, 6, 9 là cấp số nhân với công bội 1,5. Còn <code>//</code> sẽ làm tròn 3 // 2 xuống thành 1!",["Nhân thay vì chia:",`if b != 0 and b * b == a * c:
    ...
else:
    ...`]]},20:{t:"Tên lửa tăng tốc",tag:"công thức cấp số nhân",story:"Mỗi lần tăng tốc nhân tốc độ của tên lửa với <var>q</var>. Ở giai đoạn 1, tốc độ là <var>a1</var>.",task:"Đọc <var>a1</var>, <var>q</var> và <var>n</var>. In ra tốc độ ở giai đoạn <var>n</var>: số hạng thứ n của a1, a1·q, a1·q², …",inp:"Ba dòng: <var>a1</var>, <var>q</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−100 ≤ a1, q ≤ 100, 1 ≤ n ≤ 30",hints:["Từ giai đoạn 1 đến giai đoạn <var>n</var> có n − 1 lần tăng tốc: <code>a1 * q ** (n - 1)</code>.","Trong Python <code>0 ** 0</code> bằng 1, nên công thức vẫn đúng cả khi q bằng 0.",["Toán tử lũy thừa là <code>**</code>:","print(a1 * q ** ...)"]]},21:{t:"Tổng thiên hà",tag:"bẫy chia cho 0",story:"Mỗi hành tinh chứa số pha lê gấp <var>q</var> lần hành tinh trước nó. Hãy đếm số pha lê trên <var>n</var> hành tinh đầu tiên.",task:"Đọc <var>a1</var>, <var>q</var> và <var>n</var>. In ra a1 + a1·q + a1·q² + … + a1·q<sup>n−1</sup>.",inp:"Ba dòng: <var>a1</var>, <var>q</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−100 ≤ a1 ≤ 100, −20 ≤ q ≤ 20, 1 ≤ n ≤ 30",hints:["Công thức là <code>a1 * (q**n - 1) // (q - 1)</code>, nhưng khi q bằng 1 thì đó là phép chia cho 0! Khi đó mọi số hạng đều bằng a1, nên tổng là <code>a1 * n</code>.","Dùng <code>//</code> thay vì <code>/</code> để đáp án luôn là một số nguyên chính xác.",["Cho q = 1 một nhánh riêng:",`if q == 1:
    print(a1 * n)
else:
    print(a1 * (q ** n - 1) // ...)`]]},22:{t:"CSC hay CSN?",tag:"hai lá cờ",story:"Các nhà khoa học vũ trụ bắt được ba tín hiệu. Cấp số cộng, cấp số nhân, cả hai, hay không phải cả hai?",task:"Đọc ba số nguyên <var>a</var>, <var>b</var>, <var>c</var>. In ra <b>BOTH</b> nếu chúng vừa là cấp số cộng vừa là cấp số nhân, <b>AP</b> nếu chỉ là cấp số cộng, <b>GP</b> nếu chỉ là cấp số nhân, và <b>NONE</b> trong các trường hợp còn lại. Ba số có số 0 trong đó thì không bao giờ là cấp số nhân.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.",out:"BOTH, AP, GP hoặc NONE.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶",hints:["Tính trước hai giá trị True/False: <code>ap = b - a == c - b</code> và <code>gp = b != 0 and b * b == a * c</code>.","Những số nào vừa là cả hai? Thử 5, 5, 5.",["Hai lá cờ True/False, bốn đáp án:",`ap = b - a == c - b
gp = b != 0 and b * b == a * c
if ap and gp:
    print("BOTH")
elif ap:
    ...`]]},23:{t:"Trung bình nhân",tag:"căn bậc hai",story:"Một cây cầu vũ trụ cần một tháp ở giữa <var>b</var> sao cho a, b, c là một cấp số nhân. Hai đầu cầu có thể nằm dưới mức 0, nhưng tháp <var>b</var> phải là một số nguyên dương.",task:"Đọc hai số nguyên <var>a</var> và <var>c</var>. Nếu có một số nguyên dương <var>b</var> làm cho a, b, c thành một cấp số nhân, in ra <var>b</var>. Nếu không, in ra <b>NO</b>.",inp:"Hai dòng: <var>a</var>, rồi đến <var>c</var>.",out:"Một số nguyên, hoặc NO.",lim:"−10⁶ ≤ a, c ≤ 10⁶",hints:["Trong cấp số nhân, <code>b * b == a * c</code>, nên <var>b</var> là căn bậc hai của a × c.","Căn bậc hai là số thập phân. Hãy biến nó thành số nguyên bằng <code>int()</code>, rồi kiểm tra xem b × b có thật sự bằng a × c không. (<code>math.isqrt</code> cũng dùng được.)","Không có số nào nhân với chính nó ra số âm, nên a × c âm thì không có căn bậc hai: <code>math.isqrt(-16)</code> sẽ báo lỗi. Còn nếu a × c bằng 0 thì <var>b</var> phải bằng 0, mà 0 không phải số dương.",["Dùng <code>math.isqrt</code>, rồi kiểm tra đáp án:",`import math
p = a * c
if p <= 0:
    print(...)
else:
    b = math.isqrt(p)
    if b * b == p:
        print(b)
    else:
        ...`]]},24:{t:"Kế hoạch A hay B",tag:"màn trùm · CSC gặp CSN",story:"Kế hoạch A: bắt đầu với <var>a</var> đồng xu và mỗi ngày được thêm <var>d</var> đồng. Kế hoạch B: bắt đầu với <var>b</var> đồng xu và mỗi ngày nhân với <var>q</var>. Số đồng xu âm nghĩa là đang nợ.",task:"Đọc <var>a</var>, <var>d</var>, <var>b</var>, <var>q</var>, <var>n</var>. Vào ngày <var>n</var>, kế hoạch A có a + (n − 1)·d đồng xu và kế hoạch B có b·q<sup>n−1</sup> đồng. In ra <b>A</b> nếu kế hoạch A có nhiều hơn, <b>B</b> nếu kế hoạch B có nhiều hơn, hoặc <b>TIE</b>.",inp:"Năm dòng: <var>a</var>, <var>d</var>, <var>b</var>, <var>q</var>, <var>n</var>.",out:"A, B hoặc TIE.",lim:"−10⁹ ≤ a, d, b ≤ 10⁹, 0 ≤ q ≤ 10, 1 ≤ n ≤ 60",hints:["Tính cả hai số tiền trước, rồi so sánh chúng bằng if / elif / else. Với số âm, nợ ít hơn nghĩa là có nhiều hơn: −1 lớn hơn −9.","Kế hoạch B có thể tăng lên thành một số có 60 chữ số. Số nguyên trong Python không bao giờ bị tràn, nên không sao cả — chỉ cần tránh số thập phân.",["Tính cả hai số tiền, rồi so sánh:",`A = a + (n - 1) * d
B = b * q ** (n - 1)
if A > B:
    print("A")
elif ...`]]},25:{t:"Kho báu Harshad",tag:"chữ số với // và %",story:"Số Harshad là số chia hết cho tổng các chữ số của chính nó. Căn phòng kho báu chỉ mở cửa cho những số đó.",task:"Đọc <var>n</var>. In ra <b>YES</b> nếu <var>n</var> chia hết cho tổng các chữ số của nó, nếu không thì in <b>NO</b>. Với số âm, hãy bỏ qua dấu trừ. Không có số nào chia được cho 0, nên câu trả lời cho số 0 là <b>NO</b>.",inp:"Một số nguyên <var>n</var>.",out:"YES hoặc NO.",lim:"−999 ≤ n ≤ 999",hints:["Lấy chữ số bằng // và %: hàng trăm <code>n // 100</code>, hàng chục <code>n // 10 % 10</code>, hàng đơn vị <code>n % 10</code>.","Với số âm, <code>//</code> và <code>%</code> không cho ra các chữ số bạn nhìn thấy, nên hãy bắt đầu với <code>m = abs(n)</code>. Và kiểm tra tổng các chữ số khác 0 trước khi chia cho nó.","Với số nhỏ, các chữ số còn thiếu đơn giản là 0, nên cùng một công thức dùng được cho cả 7 và 42.",["Cộng các chữ số lại, rồi kiểm tra chia hết:",`m = abs(n)
s = m // 100 + m // 10 % 10 + m % 10
if s != 0 and ...:
    ...`]]},26:{t:"Bội số trong khoảng",tag:"đếm không cần vòng lặp",story:"Lính gác lâu đài đứng trên mỗi bậc thứ <var>k</var> của một cầu thang, bắt đầu từ bậc 0. Nó có 10¹⁸ bậc đi lên và 10¹⁸ bậc đi xuống hầm: −1, −2, −3, …",task:"Đọc <var>L</var>, <var>R</var> và <var>k</var>. In ra có bao nhiêu số từ <var>L</var> đến <var>R</var> (tính cả hai đầu) chia hết cho <var>k</var>.",inp:"Ba dòng: <var>L</var>, <var>R</var>, <var>k</var>.",out:"Một số nguyên.",lim:"−10¹⁸ ≤ L ≤ R ≤ 10¹⁸, 1 ≤ k ≤ 10¹⁸",hints:["Từ 1 đến R có đúng <code>R // k</code> bội số của k. Giờ hãy bỏ đi những bội số nhỏ hơn L.","“Nhỏ hơn L” nghĩa là từ 1 đến L − 1. Một vòng lặp qua 10¹⁸ số sẽ không bao giờ chạy xong!","Với số âm cách này vẫn đúng, vì <code>//</code> làm tròn xuống. Hãy đánh số các bội: 0 là bội số 0, k là bội số 1, −k là bội số −1. Khi đó <code>R // k</code> là số thứ tự của bội cuối cùng không vượt quá R, kể cả khi R âm.",["Số bội số đến R, trừ đi số bội số đến L − 1:","print(R // k - ...)"]]},27:{t:"Kim tự tháp đồng xu",tag:"tổng CSC + số dư",story:"Một kim tự tháp đồng xu có 1 đồng ở hàng 1, 2 đồng ở hàng 2, … và <var>n</var> đồng ở hàng <var>n</var>. <var>k</var> tên cướp biển chia đều số đồng xu đó.",task:"Đọc <var>n</var> và <var>k</var>. Đống xu có 1 + 2 + … + n đồng. Nếu có thể chia đều, in ra <b>YES</b> và phần của mỗi tên cướp biển. Nếu không, in ra <b>NO</b> và số đồng xu còn dư.",inp:"Hai dòng: <var>n</var>, rồi đến <var>k</var>.",out:"YES s hoặc NO r (một từ, một dấu cách, một số).",lim:"0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",hints:["1 + 2 + … + n là một cấp số cộng: tổng của nó là <code>n * (n + 1) // 2</code>.","Hãy dùng số nguyên, // và %. Một số thập phân không giữ chính xác được cả 18 chữ số.",["Tính đống xu, rồi chia nó:",`total = n * (n + 1) // 2
if total % k == 0:
    print("YES", total // k)
else:
    print("NO", ...)`]]},28:{t:"Ngày gặp mặt",tag:"hai cấp số",story:"Hai hiệp sĩ đi dọc tường thành. Hiệp sĩ A xuất phát ở <var>a</var> và mỗi phút đi <var>d</var> bước; hiệp sĩ B xuất phát ở <var>b</var> và mỗi phút đi <var>e</var> bước. Số bước âm nghĩa là đi sang trái.",task:"Ở phút <var>t</var>, A ở vị trí a + t·d và B ở vị trí b + t·e. In ra phút đầu tiên t ≥ 0 mà hai người đứng cùng một chỗ, hoặc <b>NEVER</b>.",inp:"Bốn dòng: <var>a</var>, <var>d</var>, <var>b</var>, <var>e</var>.",out:"Một số nguyên, hoặc NEVER.",lim:"−10⁹ ≤ a, d, b, e ≤ 10⁹",hints:["Hai người gặp nhau khi <code>t * (d - e) == b - a</code>. Nếu d bằng e thì họ di chuyển cùng nhau, nên chỉ gặp nhau (ở phút 0) nếu a bằng b.","Nếu không, t = (b − a) / (d − e) phải là một số nguyên, và không âm.",["Xử lý trường hợp cùng tốc độ trước:",`if d == e:
    if a == b:
        print(0)
    else:
        print("NEVER")
elif (b - a) % (d - e) == 0 and (b - a) // (d - e) >= 0:
    print(...)
else:
    print("NEVER")`]]},29:{t:"Đóng thùng hàng",tag:"câu đố",story:"Nhà máy đồ chơi của lâu đài có những chiếc hộp đựng đúng 3 món đồ chơi và những chiếc hộp đựng đúng 5 món. Hộp nào cũng phải đầy.",task:"Đọc <var>n</var>. In ra <b>YES</b> nếu có thể đóng gói đúng <var>n</var> món đồ chơi bằng bao nhiêu hộp 3 và hộp 5 cũng được, nếu không thì in <b>NO</b>. Không ai đóng gói được một số đồ chơi âm, nên khi đó câu trả lời cũng là <b>NO</b>.",inp:"Một số nguyên <var>n</var>.",out:"YES hoặc NO.",lim:"−10¹⁸ ≤ n ≤ 10¹⁸",hints:["Chỉ cần thử 0, 1 hoặc 2 hộp 5: phần còn lại khi đó phải chia hết cho 3 và không âm. (<code>-3 % 3</code> bằng 0, nên chỉ xét số dư là chưa đủ.)","Hãy thử những số nhỏ trên giấy trước: những số nào trong 0, 1, 2 … 12 có thể đóng gói được?",["Thử 0, 1 hoặc 2 hộp 5:",`ok = False
for fives in range(3):
    rest = n - 5 * fives
    if rest >= 0 and rest % 3 == 0:
        ok = True
if ok:
    ...`]]},30:{t:"Nhà tiên tri dãy số",tag:"màn trùm cuối",story:"Nhà tiên tri trên đỉnh ngọn tháp cao nhất hiện ra bốn con số. Hãy gọi tên quy luật của chúng để giành lấy vương miện!",task:"Đọc bốn số nguyên <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. Chúng tạo thành một cấp số cộng nếu b − a = c − b = d − c. Chúng tạo thành một cấp số nhân nếu có một số <var>q</var> nào đó (có thể là 0 hoặc một phân số) cho b = a·q, c = b·q và d = c·q. In ra <b>BOTH</b>, <b>AP</b>, <b>GP</b> hoặc <b>NONE</b>.",inp:"Bốn dòng: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.",out:"BOTH, AP, GP hoặc NONE.",lim:"−10⁶ ≤ a, b, c, d ≤ 10⁶",hints:["Số 0 rất dễ gây bẫy! Nếu a bằng 0, thì b, c và d cũng phải đều bằng 0 mới là cấp số nhân.","Nếu a khác 0 thì công bội là q = b / a. Không dùng số thập phân: <code>a*c == b*b</code> và <code>a*a*d == b*b*b</code>.",["Lại là hai lá cờ, nhưng xử lý các số 0 trước:",`ap = b - a == c - b == d - c
if a == 0:
    gp = b == 0 and c == 0 and d == 0
else:
    gp = a * c == b * b and ...
if ap and gp:
    print("BOTH")
elif ...`]]},a1:{t:"Giá vé",tag:"chuỗi elif",story:"Rạp chiếu phim của đồng cỏ có một bảng giá ngay cạnh cửa. Các bé nhỏ được vào miễn phí, kể cả em bé chưa chào đời: tuổi của bé nhỏ hơn 0!",task:"Đọc tuổi của một khách xem phim. Vé giá <b>0</b> xu cho người dưới 5 tuổi, <b>5</b> xu cho tuổi từ 5 đến 12, <b>10</b> xu cho tuổi từ 13 đến 59, và <b>6</b> xu cho người từ 60 tuổi trở lên. In ra giá vé.",inp:"Một số nguyên: tuổi.",out:"Một số nguyên: giá vé, tính bằng xu.",lim:"−1 ≤ tuổi ≤ 120",hints:["Kiểm tra các nhóm tuổi từ nhỏ đến lớn. Ngay khi một điều kiện đúng, Python bỏ qua mọi <code>elif</code> bên dưới nó.",["Vì các nhóm được kiểm tra theo thứ tự, phép thử thứ hai chỉ cần <code>age &lt;= 12</code>: ai dưới 5 tuổi thì đã bị bắt ở trên rồi.",`if age < 5:
    print(0)
elif age <= 12:
    print(5)
# còn hai nhóm nữa…`]]},a2:{t:"Camera tốc độ",tag:"so sánh",story:"Chú rùa Turbo vừa có một chiếc ván trượt gắn tên lửa, và giờ con đường trên đồng cỏ cần một camera bắn tốc độ.",task:"Đọc tốc độ giới hạn <var>L</var> và tốc độ của một chiếc ván trượt <var>s</var>. In ra <b>OK</b> nếu <var>s</var> không vượt quá giới hạn, <b>WARNING</b> nếu vượt giới hạn không quá 10, và <b>FINE</b> nếu vượt giới hạn hơn 10. Tốc độ âm nghĩa là ván trượt đang lăn lùi.",inp:"Hai dòng: <var>L</var>, rồi đến <var>s</var>.",out:"OK, WARNING hoặc FINE.",lim:"1 ≤ L ≤ 300, −300 ≤ s ≤ 300",hints:["Ván trượt vượt giới hạn bao nhiêu? Đó là <code>s - L</code>.",["Kiểm tra trường hợp OK trước. Nếu tốc độ không OK, hãy xem nó vượt quá bao nhiêu.",`if s <= L:
    print("OK")
elif s - L <= 10:
    ...
else:
    ...`]]},a3:{t:"Gần 100 nhất",tag:"abs()",story:"Hai người bạn ném túi đậu lên một trục số dài vẽ trên bãi cỏ. Đích nhắm là số 100.",task:"Đọc hai vị trí túi đậu rơi xuống, <var>a</var> và <var>b</var>. In ra <b>FIRST</b> nếu <var>a</var> gần 100 hơn, <b>SECOND</b> nếu <var>b</var> gần hơn, và <b>TIE</b> nếu cả hai gần như nhau.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"FIRST, SECOND hoặc TIE.",lim:"−1000 ≤ a, b ≤ 1000",hints:["Khoảng cách từ <var>x</var> đến 100 là <code>abs(x - 100)</code>. Nó không bao giờ âm, dù túi rơi ở phía nào của 100.",["Tính cả hai khoảng cách trước, rồi so sánh chúng.",`da = abs(a - 100)
db = abs(b - 100)
if da < db:
    print("FIRST")
# còn hai trường hợp nữa…`]]},a4:{t:"Thang máy kính",tag:"chuỗi elif",story:"Bit đi thang máy kính của ngôi nhà trên cây cao nhất đồng cỏ. Các tầng dưới 0 nằm dưới lòng đất.",task:"Thang máy đang ở tầng <var>a</var>, và có người bấm nút ở tầng <var>b</var>. In ra <b>UP</b> và số tầng phải đi nếu <var>b</var> cao hơn, <b>DOWN</b> và số tầng nếu nó thấp hơn, hoặc <b>STAY</b> nếu là cùng một tầng.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"UP k hoặc DOWN k (một từ, một dấu cách, một số), hoặc STAY.",lim:"−10 ≤ a, b ≤ 100",hints:["Đi lên thì khoảng cách là <code>b - a</code>. Đi xuống thì là <code>a - b</code>. Cả hai đều là số dương.",['<code>print("UP", 5)</code> in ra <code>UP 5</code>, có một dấu cách ở giữa.',`if b > a:
    print("UP", b - a)
elif ...:
    ...
else:
    print("STAY")`]]},a5:{t:"Đoán mùa",tag:"or",story:"Chiếc đồng hồ hoa trên đồng cỏ cho biết tháng bằng một con số, và lũ ong muốn biết đó là mùa nào. Khi đồng hồ hỏng, nó hiện những số vô nghĩa.",task:"Đọc một số <var>m</var>. Các tháng đi từ 1 (tháng Một) đến 12 (tháng Mười Hai). In ra <b>WINTER</b> (mùa đông) cho các tháng 12, 1 và 2, <b>SPRING</b> (mùa xuân) cho tháng 3 đến 5, <b>SUMMER</b> (mùa hè) cho tháng 6 đến 8 và <b>AUTUMN</b> (mùa thu) cho tháng 9 đến 11. Nếu không có tháng nào mang số này, in ra <b>NONE</b>.",inp:"Một số nguyên <var>m</var>.",out:"WINTER, SPRING, SUMMER, AUTUMN hoặc NONE.",lim:"−100 ≤ m ≤ 100",hints:["Số nhỏ hơn 1 hoặc lớn hơn 12 không phải là tháng. Hãy bắt nó trước, sau đó chỉ còn những tháng thật.","Mùa đông là trường hợp đặc biệt: đó là tháng 12 <b>hoặc</b> các tháng 1 và 2. Nối hai phần bằng <code>or</code>.",["Xử lý xong mùa đông, các mùa còn lại chỉ là những khoảng đơn giản.",`if m < 1 or m > 12:
    print("NONE")
elif m == 12 or m <= 2:
    print("WINTER")
elif m <= 5:
    ...`]]},a7:{t:"Số ở giữa",tag:"and · or",story:"Ba chú thỏ xếp hàng theo chiều cao để chụp ảnh. Ai đứng ở giữa?",task:"Đọc ba số khác nhau. In ra số ở giữa: không phải số nhỏ nhất, cũng không phải số lớn nhất.",inp:"Ba dòng, mỗi dòng một số.",out:"Số ở giữa.",lim:"−1000 ≤ mỗi số ≤ 1000, cả ba số đều khác nhau",hints:["<var>b</var> ở giữa khi <code>a &lt; b &lt; c</code> hoặc <code>c &lt; b &lt; a</code>. Python cho phép nối các phép so sánh như vậy!",["Nếu <var>b</var> không ở giữa, hãy thử <var>a</var> theo cách tương tự. Nếu cả hai đều không phải thì đó chắc chắn là <var>c</var>.",`if a < b < c or c < b < a:
    print(b)
elif ...:
    print(a)
else:
    print(c)`]]},a8:{t:"Oẳn tù tì",tag:"and · or",story:"Bit và một chú sóc chơi oẳn tù tì, và cả hai cần một chương trình làm trọng tài!",task:"Mỗi người chơi ra <b>1</b> (búa), <b>2</b> (bao) hoặc <b>3</b> (kéo). Búa thắng kéo, kéo thắng bao, và bao thắng búa. Đọc lựa chọn của người thứ nhất, rồi của người thứ hai, và in ra <b>FIRST</b>, <b>SECOND</b> hoặc <b>DRAW</b> (hòa).",inp:"Hai dòng: lựa chọn của người thứ nhất, rồi của người thứ hai.",out:"FIRST, SECOND hoặc DRAW.",lim:"Mỗi lựa chọn là 1, 2 hoặc 3",hints:["Người thứ nhất chỉ có ba cách để thắng: 1 gặp 3, 2 gặp 1, và 3 gặp 2.",["Xử lý trường hợp hòa trước. Sau đó liệt kê ba cặp thắng, nối với nhau bằng <code>or</code>.",`if a == b:
    print("DRAW")
elif (a == 1 and b == 3) or ...:
    print("FIRST")
else:
    print("SECOND")`]]},a16:{t:"Màu ô cờ",tag:"chẵn và lẻ",story:"Lũ sóc chơi trên một bàn cờ khổng lồ, rộng vô tận. Ô (1, 1) của nó có màu đen.",task:"Cột nào và hàng nào cũng có một số. Bên trái cột 1 là các cột 0, −1, −2, …, và các hàng cũng vậy. Hai ô kề nhau luôn khác màu. Đọc cột <var>c</var> và hàng <var>r</var> của một ô rồi in ra màu của nó: <b>BLACK</b> (đen) hoặc <b>WHITE</b> (trắng).",inp:"Hai dòng: <var>c</var>, rồi đến <var>r</var>.",out:"BLACK hoặc WHITE.",lim:"−100 ≤ c, r ≤ 100",hints:["Mỗi bước sang trái, sang phải, lên hay xuống đều làm đổi màu. Điều gì xảy ra với <code>c + r</code> sau một bước?",["Ở ô (1, 1), <code>c + r</code> là số chẵn. Mọi ô có tổng chẵn đều cùng màu với ô đó.",`if (c + r) % 2 == 0:
    print(...)
else:
    print(...)`]]},a6:{t:"Buổi nào trong ngày",tag:"% 24",story:"Đồng hồ báo thức của Bit chỉ biết các giờ từ 0 đến 23. Sau 23 giờ lại là 0 giờ.",task:"Bây giờ là <var>h</var> giờ. Hãy tính xem <var>k</var> giờ nữa là mấy giờ (nếu <var>k</var> âm thì đó là giờ trước đây), rồi in ra giờ đó kèm theo buổi trong ngày: <b>MORNING</b> (buổi sáng) cho 5 đến 11 giờ, <b>AFTERNOON</b> (buổi chiều) cho 12 đến 17 giờ, <b>EVENING</b> (buổi tối) cho 18 đến 21 giờ và <b>NIGHT</b> (ban đêm) cho 22 đến 4 giờ.",inp:"Hai dòng: <var>h</var>, rồi đến <var>k</var>.",out:"Giờ mới và buổi trong ngày, ví dụ 14 AFTERNOON.",lim:"0 ≤ h ≤ 23, −100 ≤ k ≤ 100",hints:["Cộng thêm có thể vượt qua nửa đêm: 20 + 6 = 26, thật ra là 2 giờ. <code>(h + k) % 24</code> cho đồng hồ quay vòng. Trong Python, cách này đúng cả với số âm: <code>-2 % 24</code> bằng 22.",["NIGHT là phần còn lại, nên có thể đặt nó trong <code>else</code>.",`t = (h + k) % 24
if 5 <= t <= 11:
    print(t, "MORNING")
elif ...`]]},a11:{t:"Góc phần tư kho báu",tag:"if lồng nhau",story:"Hai con đường cắt nhau chia bản đồ đồng cỏ thành bốn phần. Hai con đường đó là trục x và trục y.",task:"Đọc tọa độ <var>x</var> và <var>y</var> của một kho báu. In ra góc phần tư chứa nó: <b>1</b> nếu x &gt; 0 và y &gt; 0, <b>2</b> nếu x &lt; 0 và y &gt; 0, <b>3</b> nếu x &lt; 0 và y &lt; 0, <b>4</b> nếu x &gt; 0 và y &lt; 0. Nếu kho báu nằm trên một con đường (x hoặc y bằng 0), in ra <b>AXIS</b>.",inp:"Hai dòng: <var>x</var>, rồi đến <var>y</var>.",out:"1, 2, 3, 4 hoặc AXIS.",lim:"−1000 ≤ x, y ≤ 1000",hints:["Kiểm tra các con đường trước: <code>if x == 0 or y == 0:</code>. Sau bước đó, không số nào bằng 0 nữa.",["Đặt một <code>if</code> bên trong một <code>if</code> khác cho gọn gàng: trước hết chia theo <var>x</var>, rồi theo <var>y</var>.",`if x == 0 or y == 0:
    print("AXIS")
elif x > 0:
    if y > 0:
        print(1)
    else:
        print(4)
else:
    ...`]]},a12:{t:"Luống rau",tag:"or · and",story:"Một luống rau hình chữ nhật có hai góc ở (0, 0) và (<var>W</var>, <var>H</var>). Hạt giống đã rơi vào đâu?",task:"Đọc <var>W</var> và <var>H</var>, rồi đến vị trí <var>x</var> và <var>y</var> của một hạt giống. In ra <b>INSIDE</b> nếu hạt giống nằm hẳn bên trong luống, <b>BORDER</b> nếu nó nằm đúng trên mép luống, và <b>OUTSIDE</b> trong các trường hợp còn lại.",inp:"Bốn dòng: <var>W</var>, <var>H</var>, <var>x</var>, <var>y</var>.",out:"INSIDE, BORDER hoặc OUTSIDE.",lim:"1 ≤ W, H ≤ 100, −100 ≤ x, y ≤ 200",hints:["Kiểm tra OUTSIDE trước: hạt giống nằm ngoài nếu <code>x &lt; 0 or x &gt; W or y &lt; 0 or y &gt; H</code>.",["Nếu không nằm ngoài, nó nằm trên mép khi <var>x</var> bằng 0 hoặc W, hoặc <var>y</var> bằng 0 hoặc H.",`if x < 0 or x > W or y < 0 or y > H:
    print("OUTSIDE")
elif x == 0 or ...:
    print("BORDER")
else:
    print("INSIDE")`]]},a9:{t:"Que tam giác",tag:"and",story:"Bit tìm được ba cái que và muốn dựng một hàng rào tam giác cho lũ bọ rùa.",task:"Đọc độ dài ba cái que. Chúng chỉ tạo thành tam giác nếu hai que bất kỳ cộng lại dài hơn que còn lại: a + b &gt; c, a + c &gt; b và b + c &gt; a. In ra <b>YES</b> hoặc <b>NO</b>. Có thể ai đó đã gõ nhầm một độ dài bằng 0 hoặc nhỏ hơn. Khi đó câu trả lời cũng là <b>NO</b>.",inp:"Ba dòng, mỗi dòng một độ dài.",out:"YES hoặc NO.",lim:"−1000 ≤ mỗi số ≤ 1000",hints:["Viết ra cả ba phép kiểm tra và nối chúng bằng <code>and</code>. Cả ba đều phải đúng. Nếu có độ dài bằng 0 hoặc nhỏ hơn thì một trong ba phép kiểm tra tự sai.",["Ba que 1, 2 và 3 KHÔNG tạo thành tam giác: 1 + 2 đúng bằng 3, nên tam giác sẽ bị dẹt.",`if a + b > c and ... and ...:
    print("YES")
else:
    print("NO")`]]},a10:{t:"Các loại tam giác",tag:"thứ tự kiểm tra",story:"Lũ bọ rùa muốn biết Bit đã dựng cho chúng loại tam giác nào.",task:"Đọc độ dài ba cạnh. Nếu chúng không tạo thành tam giác (xem màn Que tam giác), hoặc nếu có độ dài bằng 0 hay nhỏ hơn, in ra <b>NONE</b>. Nếu có, in ra <b>EQUILATERAL</b> (đều) nếu cả ba cạnh bằng nhau, <b>ISOSCELES</b> (cân) nếu đúng hai cạnh bằng nhau, và <b>SCALENE</b> (thường) nếu cả ba cạnh đều khác nhau.",inp:"Ba dòng, mỗi dòng một độ dài.",out:"NONE, EQUILATERAL, ISOSCELES hoặc SCALENE.",lim:"−1000 ≤ mỗi số ≤ 1000",hints:["Kiểm tra NONE trước! Chỉ tam giác thật mới có loại.","Cả ba bằng nhau: <code>a == b == c</code>. Hai cạnh bằng nhau: <code>a == b or b == c or a == c</code>, kiểm tra sau trường hợp cả ba bằng nhau.",["Ghép lại theo đúng thứ tự:",`if not (a + b > c and a + c > b and b + c > a):
    print("NONE")
elif a == b == c:
    print("EQUILATERAL")
elif ...:
    print("ISOSCELES")
else:
    ...`]]},a13:{t:"Phiếu điểm",tag:"min() và tổng",story:"Ở Trường Đồng Cỏ, thầy giáo robot phát phiếu điểm. Quy định của thầy rất nghiêm!",task:"Đọc ba điểm kiểm tra. In ra <b>HONORS</b> (xuất sắc) nếu mọi điểm đều từ 90 trở lên. Nếu không, in ra <b>PASS</b> (đạt) nếu tổng điểm ít nhất là 150 và không có điểm nào dưới 30. Mọi trường hợp còn lại in ra <b>FAIL</b> (trượt). Trả lời sai bị trừ điểm, nên một điểm có thể nhỏ hơn 0.",inp:"Ba dòng, mỗi dòng một điểm.",out:"HONORS, PASS hoặc FAIL.",lim:"−100 ≤ mỗi điểm ≤ 100",hints:["<code>min(a, b, c)</code> là điểm thấp nhất. Nếu ngay cả điểm thấp nhất cũng từ 90 trở lên, thì mọi điểm đều vậy!",["Kiểm tra HONORS trước, vì học sinh xuất sắc thì cũng đạt.",`total = a + b + c
low = min(a, b, c)
if low >= 90:
    print("HONORS")
elif ... and ...:
    print("PASS")
else:
    print("FAIL")`]]},a18:{t:"Taxi ốc sên",tag:"hai bước",story:"Taxi của đồng cỏ là một chú ốc sên siêu nhanh, và bảng giá được vẽ ngay trên vỏ của nó.",task:"Một cuốc xe giá <b>3</b> xu cho 2 km đầu tiên, cộng thêm <b>2</b> xu cho mỗi km sau đó. Vào ban đêm (từ 22 giờ trở đi, hoặc trước 6 giờ) cả cuốc xe được tính gấp đôi. Đọc quãng đường <var>km</var> và giờ <var>hour</var>, rồi in ra tiền cước.",inp:"Hai dòng: <var>km</var>, rồi đến <var>hour</var>.",out:"Một số nguyên: tiền cước.",lim:"0 ≤ km ≤ 100, 0 ≤ hour ≤ 23",hints:["Làm theo hai bước: trước hết tìm giá ban ngày, rồi nhân đôi nếu là ban đêm.","Với 5 km, bạn trả 3 xu cho 2 km đầu và 2 × 3 = 6 xu cho 3 km còn lại.",["Ban đêm nghĩa là <code>hour &gt;= 22 or hour &lt; 6</code>.",`if km <= 2:
    fare = 3
else:
    fare = 3 + 2 * (km - 2)
if ...:   # ban đêm?
    fare = fare * 2
print(fare)`]]},a14:{t:"Xúc xắc may mắn",tag:"max() − min()",story:"Xúc xắc phép thuật của đồng cỏ có các số từ −6 đến 6. Ba viên có thể tạo thành TRIPLE (bộ ba), PAIR (một đôi) hoặc STRAIGHT (sảnh).",task:"Đọc giá trị của ba viên xúc xắc. In ra <b>TRIPLE</b> nếu cả ba bằng nhau, <b>PAIR</b> nếu đúng hai viên bằng nhau, <b>STRAIGHT</b> nếu chúng là ba số liên tiếp theo thứ tự bất kỳ (như 3, 5, 4), và <b>NOTHING</b> trong các trường hợp còn lại.",inp:"Ba dòng, mỗi dòng một giá trị.",out:"TRIPLE, PAIR, STRAIGHT hoặc NOTHING.",lim:"−6 ≤ mỗi giá trị ≤ 6",hints:["Ba số khác nhau là ba số liên tiếp đúng khi số lớn nhất trừ số nhỏ nhất bằng 2.",["Sau khi kiểm tra TRIPLE và PAIR, ba số chắc chắn khác nhau.",`if a == b == c:
    print("TRIPLE")
elif a == b or b == c or a == c:
    print("PAIR")
elif max(a, b, c) - min(a, b, c) == 2:
    ...`]]},a17:{t:"Xếp hàng nào!",tag:"min() · max()",story:"Ba chú vịt con phải lạch bạch đi thành hàng, từ số nhỏ nhất đến số lớn nhất.",task:"Đọc ba số rồi in chúng trên một dòng theo thứ tự từ nhỏ đến lớn, cách nhau bởi dấu cách.",inp:"Ba dòng, mỗi dòng một số.",out:"Ba số theo thứ tự, ví dụ 1 2 3.",lim:"−1000 ≤ mỗi số ≤ 1000",hints:["<code>min(a, b, c)</code> là số nhỏ nhất và <code>max(a, b, c)</code> là số lớn nhất. Còn lại số nào?",["Số ở giữa bằng tổng trừ đi số nhỏ nhất và số lớn nhất.",`lo = min(a, b, c)
hi = max(a, b, c)
mid = ...   # còn lại số nào?
print(lo, mid, hi)`]]},a19:{t:"Đồng xu giả",tag:"logic",story:"Một con quạ ranh mãnh có thể đã tráo một trong ba đồng xu vàng bằng một đồng giả. Đồng xu giả thì nhẹ hơn!",task:"Đọc cân nặng của các đồng xu 1, 2 và 3. Có nhiều nhất một đồng xu giả, và đồng xu giả nhẹ hơn đồng xu thật. In ra số thứ tự của đồng xu giả, hoặc <b>NONE</b> nếu cả ba nặng bằng nhau.",inp:"Ba dòng: cân nặng của các đồng xu 1, 2 và 3.",out:"1, 2, 3 hoặc NONE.",lim:"1 ≤ mỗi cân nặng ≤ 100",hints:["Chỉ có thể có một đồng xu giả. Vì vậy nếu hai đồng xu nặng bằng nhau, cả hai đều là thật!",["Nếu đồng xu 1 và 2 nặng bằng nhau, đồng giả (nếu có) phải là đồng xu 3.",`if a == b == c:
    print("NONE")
elif a == b:
    print(3)
elif ...:
    ...`]]},a15:{t:"Hộp quà",tag:"hai cách đặt",story:"Bit muốn giấu một món quà hình chữ nhật vào trong hộp. Món quà có thể xoay ngang dọc, nhưng phải nằm phẳng.",task:"Món quà có kích thước <var>a</var> × <var>b</var> và chiếc hộp có kích thước <var>c</var> × <var>d</var>. Món quà vừa hộp nếu cả hai cạnh của nó đều <b>nhỏ hơn hẳn</b> các cạnh của hộp, khi đặt nguyên (a với c, b với d) hoặc khi xoay lại (a với d, b với c). In ra <b>YES</b> hoặc <b>NO</b>.",inp:"Bốn dòng: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.",out:"YES hoặc NO.",lim:"1 ≤ a, b, c, d ≤ 100",hints:["Chỉ có hai cách đặt món quà vào. Kiểm tra mỗi cách bằng <code>and</code>, và nối hai cách bằng <code>or</code>.",["Cho mỗi cách một biến True/False riêng:",`straight = a < c and b < d
turned = ...   # món quà được xoay lại
if straight or turned:
    print("YES")
else:
    print("NO")`]]},a20:{t:"Phân số bánh pizza",tag:"so sánh không cần số thập phân",story:"Ann và Ben có hai chiếc bánh pizza cùng cỡ. Ann ăn a/b chiếc bánh của mình, còn Ben ăn c/d chiếc bánh của mình.",task:"Đọc <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. In ra <b>ANN</b> nếu Ann ăn nhiều bánh hơn, <b>BEN</b> nếu Ben ăn nhiều hơn, hoặc <b>SAME</b> nếu hai bạn ăn bằng nhau.",inp:"Bốn dòng: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.",out:"ANN, BEN hoặc SAME.",lim:"0 ≤ a ≤ b, 0 ≤ c ≤ d, 1 ≤ b, d ≤ 100",hints:["Cắt cả hai chiếc bánh thành <var>b</var> × <var>d</var> miếng bằng nhau. Khi đó Ann ăn <code>a * d</code> miếng, còn Ben ăn <code>c * b</code> miếng.",["Giờ chỉ cần so sánh hai số nguyên!",`ann = a * d
ben = c * b
if ann > ben:
    print("ANN")
elif ...`]]},b1:{t:"Chia quả chà là",tag:"// và %",story:"Một đoàn lữ hành tìm thấy <var>n</var> quả chà là ngọt, và <var>k</var> người dắt lạc đà muốn chia đều cho nhau.",task:"Đọc <var>n</var> và <var>k</var>. Mỗi người nhận cùng một số quả, càng nhiều càng tốt. In ra số quả mỗi người nhận được và số quả còn dư.",inp:"Hai dòng: <var>n</var>, rồi đến <var>k</var>.",out:"Hai số nguyên trên một dòng: phần của mỗi người và số quả còn dư.",lim:"0 ≤ n ≤ 1000, 1 ≤ k ≤ 100",hints:["<code>n // k</code> chia rồi bỏ phần dư đi. <code>n % k</code> chính là phần dư đó.",["Một lệnh <code>print</code> có thể in cả hai số, cách nhau một dấu cách:","print(n // k, ...)"]]},b2:{t:"Công tắc đèn",tag:"chẵn hay lẻ",story:"Chiếc đèn ở ốc đảo có một nút bấm. Mỗi lần bấm sẽ đổi trạng thái: ON (bật) thành OFF (tắt), và OFF thành ON.",task:"Đọc trạng thái ban đầu <var>s</var> của đèn (<b>1</b> là ON, <b>0</b> là OFF) và số lần bấm <var>p</var>. In ra <b>ON</b> hoặc <b>OFF</b>: trạng thái sau tất cả các lần bấm.",inp:"Hai dòng: <var>s</var>, rồi đến <var>p</var>.",out:"ON hoặc OFF.",lim:"s là 0 hoặc 1, 0 ≤ p ≤ 10⁹",hints:["Bấm hai lần thì đèn trở về như lúc đầu. Vậy chỉ có một điều quan trọng: <var>p</var> chẵn hay lẻ?",["Bấm một số chẵn lần thì không có gì thay đổi. Bấm một số lẻ lần thì trạng thái ban đầu bị đảo ngược.",`if p % 2 == 0:
    state = s
else:
    state = 1 - s
# giờ in ra ON hoặc OFF`]]},b3:{t:"Chia dưa hấu",tag:"số chẵn, có bẫy",story:"Hai anh em mua một quả dưa hấu nặng <var>w</var> ký. Cả hai đều rất thích số chẵn. (Nếu <var>w</var> bằng 0 thì ai đó đã ăn hết quả dưa rồi.)",task:"Đọc <var>w</var>. In ra <b>YES</b> nếu có thể cắt quả dưa thành hai phần mà mỗi phần đều nặng một số chẵn ký (mỗi phần phải nặng hơn 0). Nếu không, in ra <b>NO</b>.",inp:"Một số nguyên <var>w</var>.",out:"YES hoặc NO.",lim:"0 ≤ w ≤ 100",hints:["Chẵn cộng chẵn luôn ra số chẵn. Vậy <var>w</var> lẻ thì không bao giờ được.",["Có phải cân nặng chẵn nào cũng được không? Thử <var>w</var> = 2: cách chia duy nhất là 1 + 1.",`if w % 2 == 0 and w > ...:
    print("YES")
else:
    print("NO")`]]},b4:{t:"Làm tròn hàng chục",tag:"% 10",story:"Chợ sa mạc chỉ có những đồng xu mệnh giá 10, nên mọi giá tiền đều được làm tròn đến hàng chục gần nhất. Giá âm nghĩa là bạn được trả lại tiền.",task:"Đọc một giá tiền <var>n</var> và làm tròn nó đến bội số gần nhất của 10. Giá tận cùng bằng 5 thì được làm tròn <b>lên</b>, tới số lớn hơn (25 thành 30, còn −25 thành −20). In ra giá đã làm tròn.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"−10000 ≤ n ≤ 10000",hints:["Nhìn vào chữ số cuối: <code>n % 10</code>. Dưới 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.","Trong Python, <code>n % 10</code> cho biết <var>n</var> cách hàng chục ngay bên dưới nó bao xa, kể cả với số âm: <code>-43 % 10</code> bằng 7, vì −43 lớn hơn −50 đúng 7. Vậy quy tắc trên cũng đúng với số âm!",["Làm tròn xuống là bớt đi <code>r</code>. Làm tròn lên thì đi tiếp đến hàng chục kế tiếp.",`r = n % 10
if r < 5:
    print(n - r)
else:
    print(...)`]]},b6:{t:"Ít đồng xu nhất",tag:"// và % từng bước",story:"Cửa hàng ở ốc đảo trả tiền thối bằng các đồng xu mệnh giá 5, 2 và 1. Lạc đà ghét túi nặng!",task:"Đọc số tiền <var>n</var>. In ra số đồng xu ít nhất (mệnh giá 5, 2 hoặc 1) cộng lại vừa đúng <var>n</var>.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên: số đồng xu.",lim:"0 ≤ n ≤ 10⁹",hints:["Dùng càng nhiều đồng 5 càng tốt: <code>n // 5</code> đồng. Phần còn lại, <code>n % 5</code>, nhỏ hơn 5.",["Trả phần còn lại bằng đồng 2, và kết thúc bằng nhiều nhất một đồng 1.",`fives = n // 5
rest = n % 5
twos = rest // 2
ones = ...
print(fives + twos + ones)`]]},b5:{t:"Gương của thần đèn",tag:"chữ số với // và %",story:"Một thần đèn sa mạc đọc mọi con số theo chiều ngược lại. Hãy giúp Bit nói ngôn ngữ của thần đèn.",task:"Đọc một số có ba chữ số <var>n</var> và in các chữ số của nó theo thứ tự ngược lại, dưới dạng một số. Các số 0 bị đưa lên đầu sẽ biến mất: 120 viết ngược là 21. Dấu trừ vẫn đứng đầu: −123 thành −321.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"100 ≤ n ≤ 999 hoặc −999 ≤ n ≤ −100",hints:["Lấy các chữ số: hàng trăm <code>n // 100</code>, hàng chục <code>n // 10 % 10</code>, hàng đơn vị <code>n % 10</code>.","Với số âm, <code>//</code> và <code>%</code> cho kết quả khác: trong Python, <code>-123 % 10</code> bằng 7. Vì vậy hãy lấy các chữ số từ <code>abs(n)</code>, rồi trả lại dấu trừ ở cuối.",["Ghép số mới từ các chữ số. Chữ số hàng đơn vị giờ có giá trị hàng trăm!",`m = abs(n)
h = m // 100
t = m // 10 % 10
o = m % 10
back = o * 100 + ...
if n < 0:
    back = -back
print(back)`]]},b7:{t:"Người chia bài",tag:"// và % cùng nhau",story:"Câu lạc bộ bài sa mạc chia <var>n</var> lá bài, mỗi lần một lá: cho người chơi 1, người chơi 2, …, người chơi <var>p</var>, rồi lại đến người chơi 1, cứ thế tiếp tục.",task:"Đọc <var>n</var>, <var>p</var> và số thứ tự người chơi <var>x</var>. In ra số lá bài mà người chơi <var>x</var> nhận được.",inp:"Ba dòng: <var>n</var>, <var>p</var>, <var>x</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 1000, 1 ≤ x ≤ p ≤ 50",hints:["Mỗi vòng đầy đủ cho mỗi người chơi một lá, và có <code>n // p</code> vòng đầy đủ.","<code>n % p</code> lá còn dư được chia cho người chơi 1, 2, 3, … theo thứ tự. Người chơi <var>x</var> có nhận được một lá trong số đó không?",["Ghép hai phần lại với nhau:",`cards = n // p
if x <= ...:
    cards = cards + 1
print(cards)`]]},b8:{t:"Vòng tròn kẹo",tag:"đếm theo vòng tròn",story:"<var>k</var> bạn nhỏ ngồi thành vòng tròn, được đánh số từ 1 đến <var>k</var>. Bit phát kẹo lần lượt: bạn 1, bạn 2, …, bạn k, rồi lại đến bạn 1.",task:"Đọc <var>k</var> và <var>n</var>. In ra số thứ tự của bạn nhận được viên kẹo thứ <var>n</var>.",inp:"Hai dòng: <var>k</var>, rồi đến <var>n</var>.",out:"Một số nguyên: số thứ tự của bạn đó.",lim:"1 ≤ k ≤ 1000, 1 ≤ n ≤ 10⁹",hints:["Thử với <var>k</var> = 3: kẹo 1, 2, 3 đến tay các bạn 1, 2, 3, và kẹo 4 lại đến tay bạn 1. Với mỗi viên đó, <code>n % k</code> bằng bao nhiêu?",["<code>n % k</code> gần như đúng. Nhưng khi nó bằng 0, viên kẹo đến tay bạn cuối cùng, bạn <var>k</var>.",`r = n % k
if r == 0:
    print(...)
else:
    print(r)`]]},b9:{t:"Ghế tàu hỏa",tag:"đếm từ 1",story:"Tàu tốc hành sa mạc có nhiều toa, mỗi toa <var>s</var> ghế. Các ghế được đánh số 1, 2, 3, … suốt cả đoàn tàu.",task:"Đọc <var>s</var> và số ghế <var>t</var> ghi trên vé. In ra số toa (đếm từ 1) và số ghế trong toa đó (cũng đếm từ 1).",inp:"Hai dòng: <var>s</var>, rồi đến <var>t</var>.",out:"Hai số nguyên trên một dòng: số toa và số ghế.",lim:"1 ≤ s ≤ 100, 1 ≤ t ≤ 10⁶",hints:["Nếu các ghế được đánh số từ 0, đáp án sẽ là <code>t // s</code> và <code>t % s</code>. Vậy hãy đếm từ 0 trước: dùng <code>t - 1</code>.",["Rồi cộng lại 1 vào cả hai đáp án.",`z = t - 1
car = z // s + 1
seat = ...
print(car, seat)`]]},b10:{t:"Ba anh em",tag:"chia công bằng",story:"Ba anh em chia <var>n</var> thỏi vàng công bằng nhất có thể. Thỏi vàng thì không cắt được!",task:"Đọc <var>n</var>. Phần của ba người chênh nhau nhiều nhất 1 thỏi. In ra ba phần, từ lớn nhất đến nhỏ nhất.",inp:"Một số nguyên <var>n</var>.",out:"Ba số nguyên trên một dòng.",lim:"0 ≤ n ≤ 10⁹",hints:["Ai cũng được ít nhất <code>n // 3</code> thỏi. Phần dư, <code>n % 3</code>, là 0, 1 hoặc 2 thỏi.",["Đưa mỗi thỏi dư cho một người khác nhau, bắt đầu từ người thứ nhất.",`q = n // 3
r = n % 3
if r == 0:
    print(q, q, q)
elif r == 1:
    print(q + 1, q, q)
else:
    ...`]]},b11:{t:"Bẻ thanh sô-cô-la",tag:"câu đố chia hết",story:"Bit có một thanh sô-cô-la gồm <var>n</var> hàng và <var>m</var> cột ô vuông, và muốn lấy một miếng có đúng <var>k</var> ô.",task:"Mỗi lần bẻ đi thẳng qua cả thanh, dọc theo một rãnh giữa hai hàng hoặc giữa hai cột. Đọc <var>n</var>, <var>m</var> và <var>k</var>. In ra <b>YES</b> nếu chỉ một lần bẻ là tách được một miếng có đúng <var>k</var> ô, nếu không thì in <b>NO</b>.",inp:"Ba dòng: <var>n</var> (số hàng), <var>m</var> (số cột), <var>k</var>.",out:"YES hoặc NO.",lim:"1 ≤ n, m ≤ 100, 1 ≤ k &lt; n × m",hints:["Bẻ giữa hai hàng thì tách ra vài hàng đầy đủ: một bội số của <var>m</var> ô. Bẻ giữa hai cột thì tách ra một bội số của <var>n</var> ô.",["Vậy đáp án là YES khi <var>k</var> chia hết cho một trong hai số đó.",`if k % m == 0 or ...:
    print("YES")
else:
    print("NO")`]]},b12:{t:"Ếch nhảy",tag:"lần nhảy lẻ và chẵn",story:"Một chú ếch sa mạc nhảy tới <var>a</var> bước, rồi lùi lại <var>b</var> bước, rồi lại nhảy tới, cứ thế tiếp tục.",task:"Chú ếch xuất phát từ 0. Các lần nhảy 1, 3, 5, … đi tới <var>a</var> bước, còn các lần nhảy 2, 4, 6, … lùi lại <var>b</var> bước. Nếu <var>a</var> hoặc <var>b</var> âm thì những lần nhảy đó đi theo hướng ngược lại. Đọc <var>a</var>, <var>b</var> và <var>k</var>, rồi in ra vị trí của chú ếch sau <var>k</var> lần nhảy.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>k</var>.",out:"Một số nguyên (có thể âm).",lim:"−10⁹ ≤ a, b ≤ 10⁹, 0 ≤ k ≤ 10⁹",hints:["Đếm số lần nhảy của mỗi loại. Trong <var>k</var> lần nhảy có <code>(k + 1) // 2</code> lần nhảy tới và <code>k // 2</code> lần lùi lại.",["<var>k</var> có thể lên tới một tỉ, nên hãy cộng tất cả lại một lần thay vì nhảy từng bước:",`forward = (k + 1) // 2
back = k // 2
print(forward * a - ...)`]]},b13:{t:"Số đối xứng",tag:"chữ số và elif",story:"Thần đèn rất thích những số đọc xuôi hay đọc ngược đều như nhau, như 7, 44, 121 và 2332.",task:"Đọc một số <var>n</var> có nhiều nhất bốn chữ số. In ra <b>YES</b> nếu đọc ngược nó vẫn như cũ, nếu không thì in <b>NO</b>. Dấu trừ cũng được tính: −121 đọc ngược sẽ là 121−, nên với số âm câu trả lời luôn là <b>NO</b>.",inp:"Một số nguyên <var>n</var>.",out:"YES hoặc NO.",lim:"−9999 ≤ n ≤ 9999",hints:["Xử lý số âm trước, rồi xử lý riêng từng độ dài: một chữ số, hai chữ số (dưới 100), ba chữ số (dưới 1000) và bốn chữ số.","Số có ba chữ số chỉ cần <code>n // 100 == n % 10</code>. Chữ số ở giữa là gì cũng được! Số có bốn chữ số cần hai phép kiểm tra: hai chữ số ngoài và hai chữ số trong.",["Bắt đầu như thế này:",`if n < 0:
    print("NO")
elif n < 10:
    print("YES")
elif n < 100:
    if n // 10 == n % 10:
        print("YES")
    else:
        print("NO")
elif n < 1000:
    ...`]]},b14:{t:"Xáo trộn lớn nhất",tag:"chữ số với min và max",story:"Thần đèn cho phép bạn xáo trộn các chữ số của một số có ba chữ số. Hãy làm cho nó lớn nhất có thể!",task:"Đọc một số có ba chữ số <var>n</var>. In ra số lớn nhất mà bạn có thể tạo ra từ đúng ba chữ số đó. Dấu trừ phải đứng yên ở đầu, và khi đó số 0 được phép đứng trước: từ −201 bạn tạo được −012, tức là −12.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"100 ≤ n ≤ 999 hoặc −999 ≤ n ≤ −100",hints:["Lấy ba chữ số bằng <code>//</code> và <code>%</code>. Chữ số lớn nhất đứng đầu và chữ số nhỏ nhất đứng cuối.","Với số âm thì ngược lại: −123 lớn hơn −321. Dùng <code>abs(n)</code> để lấy các chữ số của nó.",["Chữ số ở giữa bằng tổng trừ đi chữ số lớn nhất và chữ số nhỏ nhất.",`m = abs(n)
a = m // 100
b = m // 10 % 10
c = m % 10
hi = max(a, b, c)
lo = min(a, b, c)
mid = a + b + c - hi - lo
if n > 0:
    print(...)
else:
    print(-(...))`]]},b15:{t:"Ngày nghỉ trên sao Hỏa",tag:"nhỏ nhất và lớn nhất",story:"Một năm trên sao Hỏa có <var>n</var> ngày. Người sao Hỏa làm việc 5 ngày, rồi nghỉ 2 ngày, cứ lặp đi lặp lại như thế. Nhưng không ai biết năm mới bắt đầu vào ngày nào trong tuần của họ!",task:"Đọc <var>n</var>. In ra số ngày nghỉ ít nhất và nhiều nhất có thể có trong một năm sao Hỏa.",inp:"Một số nguyên <var>n</var>.",out:"Hai số nguyên trên một dòng: số nhỏ nhất, rồi đến số lớn nhất.",lim:"0 ≤ n ≤ 10⁶",hints:["Mỗi tuần đầy đủ 7 ngày có đúng 2 ngày nghỉ, và có <code>n // 7</code> tuần đầy đủ.","<code>n % 7</code> ngày dư quyết định phần còn lại. Trường hợp tốt nhất: chúng bắt đầu bằng các ngày nghỉ. Trường hợp tệ nhất: chúng bắt đầu bằng 5 ngày làm việc.",["Với số ngày dư <code>r = n % 7</code>:",`r = n % 7
weeks = n // 7
most = weeks * 2 + min(r, 2)
least = weeks * 2 + max(0, r - ...)
print(least, most)`]]},b16:{t:"Xương rồng nguyên tố",tag:"thám tử chia hết",story:"Cây xương rồng nguyên tố chỉ mọc ở những vị trí mang số nguyên tố. Số nguyên tố là số lớn hơn 1 và chỉ chia hết cho 1 và chính nó.",task:"Đọc một số nguyên <var>n</var>. In ra <b>YES</b> nếu <var>n</var> là số nguyên tố, nếu không thì in <b>NO</b>.",inp:"Một số nguyên <var>n</var>.",out:"YES hoặc NO.",lim:"−100 ≤ n ≤ 100",hints:["Một bí mật: một số không quá 100 mà không phải số nguyên tố thì luôn chia hết cho 2, 3, 5 hoặc 7. (Vì sao? 11 × 11 đã lớn hơn 100 rồi.)","Cẩn thận: 2, 3, 5 và 7 chia hết cho chính chúng, và chúng LÀ số nguyên tố. Còn 1, 0 và các số âm thì không phải, vì số nguyên tố phải lớn hơn 1.",["Đặt các trường hợp đặc biệt lên trước:",`if n < 2:
    print("NO")
elif n in (2, 3, 5, 7):
    print("YES")
elif n % 2 == 0 or ...:
    print("NO")
else:
    print("YES")`]]},b17:{t:"Năm nhuận kế tiếp",tag:"bước nhảy 4, có bẫy",story:"Lễ hội sa mạc chỉ diễn ra vào năm nhuận. Khi nào thì đến lễ hội tiếp theo? Trước năm 1 là các năm 0, −1, −2, …",task:"Đọc một năm <var>y</var>. In ra năm nhuận đầu tiên đến hẳn <b>sau</b> <var>y</var>. (Năm nhuận là năm chia hết cho 4 nhưng không chia hết cho 100, hoặc chia hết cho 400.)",inp:"Một số nguyên <var>y</var>.",out:"Một số nguyên.",lim:"−10⁶ ≤ y ≤ 10⁶",hints:["Trước hết tìm bội số tiếp theo của 4 sau <var>y</var>: <code>y + 4 - y % 4</code>.","Phần lớn trường hợp đó là đáp án. Nhưng một năm như 1900 chia hết cho 100 mà không chia hết cho 400, nên bị bỏ qua: khi đó cộng thêm 4 nữa.",["Viết bằng code:",`c = y + 4 - y % 4
if c % 100 == 0 and c % 400 != 0:
    c = ...
print(c)`]]},b18:{t:"Bài đồng ca cộng trừ",tag:"ghép cặp",story:"Dàn đồng ca sa mạc hát: “trừ 1, cộng 2, trừ 3, cộng 4, …”. Bit ghi lại tổng sau mỗi câu hát.",task:"Đọc <var>n</var> và in ra giá trị của −1 + 2 − 3 + 4 − … ± <var>n</var>. (Số lẻ thì bị trừ, số chẵn thì được cộng. Nếu <var>n</var> bằng 0 thì không ai hát và tổng là 0.)",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹",hints:["Ghép các số thành từng cặp: (−1 + 2) + (−3 + 4) + … Mỗi cặp cộng thêm đúng 1!","Nếu <var>n</var> chẵn, có <code>n // 2</code> cặp. Nếu nó lẻ, còn một số <code>−n</code> lẻ loi ở cuối.",["Một vòng lặp sẽ quá chậm với một tỉ số. Hãy dùng các cặp:",`if n % 2 == 0:
    print(n // 2)
else:
    print(... - n)`]]},b19:{t:"Câu đố số dư",tag:"tìm kiếm với %",story:"Một con nhân sư hỏi: “Số nhỏ nhất, không nhỏ hơn <var>n</var>, mà chia cho <var>k</var> dư <var>r</var> là số nào?”",task:"Đọc <var>n</var>, <var>k</var> và <var>r</var>. In ra số nguyên nhỏ nhất <var>x</var> sao cho x ≥ n và x % k == r.",inp:"Ba dòng: <var>n</var>, <var>k</var>, <var>r</var>.",out:"Một số nguyên.",lim:"−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 1000, 0 ≤ r &lt; k",hints:["Một vòng lặp nhỏ là đủ: bắt đầu từ <var>n</var> và tăng dần từng 1 cho đến khi số dư đúng. Nhiều nhất chỉ mất <var>k</var> bước!","Trong Python, số dư ở đây không bao giờ âm: <code>-10 % 7</code> bằng 4, vì −10 lớn hơn −14 đúng 4.",["Vòng lặp <code>while</code> lặp lại chừng nào điều kiện của nó còn đúng:",`x = n
while ...:   # sai số dư?
    x = x + 1
print(x)`]]},b20:{t:"Tuần lễ mọt sách",tag:"làm tròn lên và chu kỳ",story:"Bit bắt đầu đọc một cuốn sách <var>n</var> trang vào một ngày Thứ Hai, và mỗi ngày đọc <var>p</var> trang (hoặc ít hơn vào ngày cuối, nếu chỉ còn bấy nhiêu).",task:"Đọc <var>n</var> và <var>p</var>. In ra số ngày Bit cần để đọc xong cuốn sách, và thứ của ngày cuối cùng dưới dạng một số: 1 = Thứ Hai, 2 = Thứ Ba, …, 7 = Chủ Nhật.",inp:"Hai dòng: <var>n</var>, rồi đến <var>p</var>.",out:"Hai số nguyên trên một dòng: số ngày và thứ trong tuần.",lim:"1 ≤ n ≤ 10⁶, 1 ≤ p ≤ 1000",hints:["Số ngày là <var>n</var> ÷ <var>p</var> làm tròn lên, giống như những con lạc đà trong màn Đoàn lạc đà.","Ngày 1 là Thứ Hai và ngày 8 lại là Thứ Hai. Ngày <var>d</var> ứng với thứ <code>(d - 1) % 7 + 1</code>.",["Hai bước:",`days = n // p
if n % p != 0:
    days = days + 1
wd = ...
print(days, wd)`]]},c1:{t:"Những hòn đá tiếp theo",tag:"tìm bước nhảy",story:"Hai hòn đá kê chân nhô lên khỏi mặt nước, lần lượt mang số <var>a</var> và <var>b</var>. Mọi bước nhảy trên con đường đều dài bằng nhau.",task:"Đọc <var>a</var> và <var>b</var>, hai số hạng đầu tiên của một cấp số cộng. In ra hai số hạng tiếp theo.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"Hai số nguyên trên một dòng.",lim:"−1000 ≤ a, b ≤ 1000",hints:["Bước nhảy là <code>d = b - a</code>. Nó có thể âm, hoặc thậm chí bằng 0.",["Mỗi hòn đá tiếp theo cộng thêm bước nhảy một lần nữa.",`d = b - a
c = b + d
print(c, ...)`]]},c2:{t:"Cột hàng rào",tag:"đếm một cấp số cộng",story:"Bit dựng một hàng rào dọc theo bãi biển dài <var>L</var> mét. Các cột được đặt ở 0, <var>d</var>, 2d, 3d, … mét, và luôn có một cột ở ngay điểm cuối.",task:"Đọc <var>L</var> và <var>d</var>. In ra số cột Bit cần.",inp:"Hai dòng: <var>L</var>, rồi đến <var>d</var>.",out:"Một số nguyên.",lim:"0 ≤ L ≤ 10⁹, 1 ≤ d ≤ 10⁹",hints:["Các cột ở 0, d, 2d, … đến <var>L</var>: đó là <code>L // d + 1</code> cột. Đừng quên cột ở 0!",["Nếu <var>L</var> không phải bội số của <var>d</var>, cột ở điểm cuối là một cột thêm.",`posts = L // d + 1
if L % d != 0:
    posts = ...
print(posts)`]]},c3:{t:"Giữa đoàn diễu hành",tag:"số hạng thứ n",story:"<var>n</var> chú rùa diễu hành, mang các số <var>a</var>, a + d, a + 2d, … Chú rùa đánh trống đi ngay chính giữa.",task:"<var>n</var> là số lẻ, nên có đúng một chú rùa ở giữa. Đọc <var>a</var>, <var>d</var> và <var>n</var>, rồi in ra số của chú rùa ở giữa.",inp:"Ba dòng: <var>a</var>, <var>d</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−1000 ≤ a, d ≤ 1000, 1 ≤ n ≤ 999, n là số lẻ",hints:["Chú rùa ở giữa trong <var>n</var> chú rùa là chú rùa thứ <code>(n + 1) // 2</code>.",["Chú rùa thứ <var>k</var> mang số <code>a + (k - 1) * d</code>.",`k = (n + 1) // 2
print(a + ...)`]]},c4:{t:"Tìm bước nhảy",tag:"cấp số cộng ngược",story:"Hòn đá đầu tiên của một con đường mang số <var>a</var>, và hòn đá thứ <var>n</var> mang số <var>b</var>. Mọi bước nhảy đều bằng nhau.",task:"Đọc <var>a</var>, <var>b</var> và <var>n</var>. In ra độ dài bước nhảy <var>d</var>. Nó luôn là một số nguyên.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−10⁶ ≤ a, b ≤ 10⁶, 2 ≤ n ≤ 1000",hints:["Từ hòn đá 1 đến hòn đá <var>n</var> có <var>n − 1</var> bước nhảy, và cộng lại chúng leo được <code>b - a</code>.",["Chia đều quãng leo cho các bước nhảy. Dùng <code>//</code> để in ra một số nguyên, chứ không phải 3.0.",`d = (b - a) // ...
print(d)`]]},c5:{t:"Đếm ngược",tag:"cấp số cộng đi xuống",story:"Một lần đếm ngược phóng tên lửa bắt đầu từ <var>a</var> và mỗi giây giảm đi <var>d</var>: a, a − d, a − 2d, … Nó dừng lại trước khi chạm tới 0 hoặc nhỏ hơn.",task:"Đọc <var>a</var> và <var>d</var>. In ra có bao nhiêu số được đọc trong lần đếm ngược (tất cả đều lớn hơn 0), và số cuối cùng được đọc.",inp:"Hai dòng: <var>a</var>, rồi đến <var>d</var>.",out:"Hai số nguyên trên một dòng.",lim:"1 ≤ a ≤ 10⁹, 1 ≤ d ≤ 10⁹",hints:["Ví dụ: a = 10, d = 3 đọc 10, 7, 4, 1. Đó là 4 số, và 4 là 10 ÷ 3 làm tròn lên.",["Đếm trước. Khi đó số cuối cùng là số hạng thứ <var>count</var> của cấp số.",`count = (a + d - 1) // d   # a ÷ d, làm tròn lên
last = a - (count - 1) * ...
print(count, last)`]]},c6:{t:"Ghế nhà hát",tag:"số hạng và tổng",story:"Nhà hát trên đảo có hình cánh quạt: hàng 1 có <var>a</var> ghế, và mỗi hàng phía sau có nhiều hơn hàng phía trước <var>d</var> ghế. (Nếu <var>d</var> âm thì mỗi hàng có ít ghế hơn hàng phía trước.)",task:"Đọc <var>a</var>, <var>d</var> và <var>n</var>. In ra số ghế ở hàng <var>n</var>, và tổng số ghế từ hàng 1 đến hàng <var>n</var>.",inp:"Ba dòng: <var>a</var>, <var>d</var>, <var>n</var>.",out:"Hai số nguyên trên một dòng.",lim:"1 ≤ a ≤ 1000, −1000 ≤ d ≤ 1000, 1 ≤ n ≤ 1000, và hàng nào cũng có ít nhất 1 ghế",hints:["Hàng <var>n</var> có <code>a + (n - 1) * d</code> ghế.","Để tính tổng, hãy ghép cặp các hàng như Gauss: (hàng đầu + hàng cuối) × n ÷ 2.",["Nhân trước rồi mới chia, để đáp án luôn là số nguyên:",`last = ...
total = (a + last) * n // 2
print(last, total)`]]},c7:{t:"Tháp số lẻ",tag:"tìm quy luật",story:"Bit xếp các khối gỗ: hàng trên cùng có 1 khối, hàng tiếp theo có 3, rồi 5, 7, … Mỗi hàng có nhiều hơn hàng phía trên 2 khối.",task:"Đọc <var>n</var>, số hàng. In ra tổng số khối: 1 + 3 + 5 + … (<var>n</var> số lẻ đầu tiên).",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹",hints:["Tự tính vài tổng đầu tiên: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. Bạn có thấy quy luật không?",["Chúng là 1, 4, 9, 16: các số chính phương! Một vòng lặp sẽ quá chậm với một tỉ hàng, nhưng dùng quy luật thì có ngay đáp án.","print(n * ...)"]]},c8:{t:"Mẹo của Gauss",tag:"tổng cấp số cộng",story:"Cậu bé Carl Gauss đã cộng các số từ 1 đến 100 chỉ trong vài giây bằng cách ghép cặp: 1 + 100, 2 + 99, 3 + 98, … Cặp nào cũng bằng 101!",task:"Đọc <var>a</var> và <var>b</var> (với a ≤ b). In ra tổng tất cả các số nguyên từ <var>a</var> đến <var>b</var>, tính cả hai đầu.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"Một số nguyên.",lim:"−10⁹ ≤ a ≤ b ≤ 10⁹",hints:["Có <code>b - a + 1</code> số, và mỗi cặp Gauss (đầu + cuối, thứ hai + áp chót, …) đều có tổng bằng <code>a + b</code>.",["Vậy tổng là (a + b) × số lượng ÷ 2. Nhân trước rồi mới chia, để giữ số nguyên:",`count = b - a + 1
total = ...   # dùng các cặp của Gauss
print(total)`]]},c9:{t:"Chồng cốc",tag:"cấp số cộng có giới hạn",story:"Một quán cà phê bãi biển xếp chồng các cốc giấy. Một cốc cao <var>h</var> mm, và mỗi cốc xếp thêm lên chồng làm nó cao thêm <var>e</var> mm.",task:"Đọc <var>h</var>, <var>e</var> và chiều cao của kệ <var>H</var>. Một chồng k cốc cao h + (k − 1) × e mm. In ra số cốc nhiều nhất mà chồng cốc vẫn lọt dưới kệ (cao không quá <var>H</var> mm). In ra 0 nếu ngay cả một cốc cũng không lọt.",inp:"Ba dòng: <var>h</var>, <var>e</var>, <var>H</var>.",out:"Một số nguyên.",lim:"1 ≤ e ≤ h ≤ 1000, 1 ≤ H ≤ 10⁶",hints:["Nếu <var>h</var> &gt; <var>H</var>, ngay cả một cốc cũng không lọt. Nếu không, cốc đầu tiên chiếm <var>h</var> mm, và còn lại <code>H - h</code> mm.",["Mỗi cốc thêm cần thêm <var>e</var> mm.",`if h > H:
    print(0)
else:
    extra = (H - h) // e
    print(...)`]]},c10:{t:"Kho báu bội số",tag:"tổng các bội số",story:"Cô cướp biển Polly cộng tất cả các bội số của <var>k</var> mà cô tìm được từ 1 đến <var>n</var>: k, 2k, 3k, …",task:"Đọc <var>n</var> và <var>k</var>. In ra tổng tất cả các bội số của <var>k</var> từ 1 đến <var>n</var> (tính cả hai đầu).",inp:"Hai dòng: <var>n</var>, rồi đến <var>k</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",hints:["Có <code>m = n // k</code> bội số: k, 2k, …, m × k. Tổng của chúng là k × (1 + 2 + … + m).",["Và 1 + 2 + … + m bằng <code>m * (m + 1) // 2</code>.",`m = n // k
print(k * ...)`]]},c11:{t:"Hình vuông que diêm",tag:"quy luật cấp số cộng",story:"Bit xếp một hàng hình vuông bằng que diêm. 1 hình vuông cần 4 que, 2 hình vuông cần 7 que, 3 hình vuông cần 10 que: mỗi hình vuông mới thêm 3 que.",task:"Đọc số que diêm <var>m</var>. In ra số hình vuông Bit có thể xếp thành một hàng, và số que còn dư.",inp:"Một số nguyên <var>m</var>.",out:"Hai số nguyên trên một dòng.",lim:"0 ≤ m ≤ 10⁹",hints:["Một hàng <var>k</var> hình vuông dùng <code>3 * k + 1</code> que: một que để bắt đầu, rồi mỗi hình vuông 3 que.",["Với ít hơn 4 que thì không có hình vuông nào. Nếu không, đặt que đầu tiên xuống rồi đếm các nhóm 3 que.",`if m < 4:
    print(0, m)
else:
    k = (m - 1) // 3
    print(k, ...)`]]},c12:{t:"Hai manh mối",tag:"tìm a1 và d",story:"Hai manh mối kho báu nói rằng: “Hòn đá thứ <var>i</var> mang số <var>x</var>” và “Hòn đá thứ <var>j</var> mang số <var>y</var>”. Các hòn đá tạo thành một cấp số cộng.",task:"Đọc <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var> (với i &lt; j). In ra số hạng đầu <var>a1</var> và bước nhảy <var>d</var>. Cả hai đều là số nguyên.",inp:"Bốn dòng: <var>i</var>, <var>x</var>, <var>j</var>, <var>y</var>.",out:"Hai số nguyên trên một dòng: a1 và d.",lim:"1 ≤ i &lt; j ≤ 1000, −10⁶ ≤ x, y ≤ 10⁶",hints:["Từ hòn đá <var>i</var> đến hòn đá <var>j</var> có <code>j - i</code> bước nhảy, và chúng leo được <code>y - x</code>.",["Khi đã biết <var>d</var>, hãy đi lùi từ hòn đá <var>i</var> về hòn đá 1: đó là <code>i - 1</code> bước nhảy lùi.",`d = (y - x) // (j - i)
a1 = x - ...
print(a1, d)`]]},c13:{t:"Hòn đá bị mất",tag:"tìm chỗ trống",story:"Năm hòn đá tạo thành một cấp số cộng, nhưng một chú cua đã tha mất một trong ba hòn ở giữa. Hòn đầu tiên và hòn cuối cùng vẫn còn đó.",task:"Đọc bốn hòn đá còn lại, theo thứ tự ban đầu của chúng. In ra số trên hòn đá bị mất.",inp:"Bốn dòng, mỗi dòng một số, theo thứ tự.",out:"Một số nguyên.",lim:"−10⁶ ≤ mỗi số ≤ 10⁶, và bước nhảy là một số nguyên",hints:["Hòn đầu và hòn cuối cách nhau 4 bước nhảy, nên bước nhảy là <code>d = (last - first) // 4</code>.","Đi dọc theo các hòn đá. Chỗ nào khoảng cách giữa hai hòn kề nhau là 2 bước nhảy thay vì 1, thì hòn bị mất nằm ở giữa chỗ đó.",["Kiểm tra từng khoảng cách một:",`d = (e - a) // 4
if b - a == 2 * d:
    print(a + d)
elif ...:
    print(b + d)
else:
    print(c + d)`]]},c14:{t:"Kế hoạch luyện tập",tag:"số hạng đầu tiên ≥ T",story:"Huấn luyện viên Rùa chạy <var>a</var> vòng vào ngày 1, và mỗi ngày sau đó chạy thêm <var>d</var> vòng.",task:"Đọc <var>a</var>, <var>d</var> và mục tiêu <var>T</var>. In ra ngày đầu tiên mà huấn luyện viên Rùa chạy được ít nhất <var>T</var> vòng.",inp:"Ba dòng: <var>a</var>, <var>d</var>, <var>T</var>.",out:"Một số nguyên: số thứ tự của ngày.",lim:"1 ≤ a ≤ 1000, 1 ≤ d ≤ 1000, 1 ≤ T ≤ 10⁵",hints:["Ở đây dùng vòng lặp rất hợp: bắt đầu từ ngày 1 với <var>a</var> vòng, rồi cứ cộng thêm <var>d</var> cho đến khi đạt <var>T</var>.",["Vòng lặp <code>while</code> lặp lại chừng nào điều kiện của nó còn đúng:",`day = 1
laps = a
while laps < T:
    day = day + 1
    laps = ...
print(day)`]]},c15:{t:"Mục tiêu heo đất",tag:"tổng cấp số cộng ≥ P",story:"Bit để dành <var>a</var> xu trong tuần 1, và mỗi tuần để dành nhiều hơn tuần trước <var>d</var> xu.",task:"Đọc <var>a</var>, <var>d</var> và giá <var>P</var> của một món đồ chơi. In ra tuần đầu tiên mà sau tuần đó, tổng số tiền để dành của Bit ít nhất là <var>P</var>.",inp:"Ba dòng: <var>a</var>, <var>d</var>, <var>P</var>.",out:"Một số nguyên: số thứ tự của tuần.",lim:"1 ≤ a ≤ 100, 0 ≤ d ≤ 100, 1 ≤ P ≤ 10⁵",hints:["Giữ hai số trong một vòng lặp: số tiền Bit để dành tuần này, và tổng số tiền đến lúc này.",["Mỗi tuần, số tiền để dành tăng thêm <var>d</var>, và tổng tăng thêm số tiền của tuần đó.",`week = 1
save = a
total = a
while total < P:
    week = week + 1
    save = save + d
    total = ...
print(week)`]]},c16:{t:"Ốc sên leo giếng",tag:"suy nghĩ kỹ",story:"Một chú ốc sên ở đáy một cái giếng sâu <var>h</var> mét. Mỗi ngày nó leo lên <var>u</var> mét và mỗi đêm lại tụt xuống <var>v</var> mét.",task:"Đọc <var>h</var>, <var>u</var> và <var>v</var>. In ra ngày mà ốc sên lên tới miệng giếng. Một khi đã lên tới miệng giếng trong ngày, nó ra ngoài và không bao giờ tụt xuống nữa.",inp:"Ba dòng: <var>h</var>, <var>u</var>, <var>v</var>.",out:"Một số nguyên: số thứ tự của ngày.",lim:"0 ≤ v &lt; u ≤ 1000, 1 ≤ h ≤ 10⁵",hints:["Hãy mô phỏng! Mỗi ngày: leo lên <var>u</var>. Nếu ốc sên đã lên tới miệng giếng thì dừng. Nếu không, ban đêm nó tụt xuống <var>v</var>.",["Cẩn thận thứ tự: kiểm tra miệng giếng ngay sau khi leo, trước khi tụt.",`pos = 0
day = 0
while True:
    day = day + 1
    pos = pos + u
    if pos >= h:
        break
    pos = ...
print(day)`]]},c17:{t:"Tam giác số",tag:"tổng 1 + 2 + …",story:"Bit viết các số 1, 2, 3, … thành một tam giác: hàng 1 là “1”, hàng 2 là “2 3”, hàng 3 là “4 5 6”, hàng 4 là “7 8 9 10”, cứ thế tiếp tục.",task:"Đọc số thứ tự hàng <var>n</var>. In ra số đầu tiên và số cuối cùng của hàng đó.",inp:"Một số nguyên <var>n</var>.",out:"Hai số nguyên trên một dòng.",lim:"1 ≤ n ≤ 10⁶",hints:["Hàng <var>k</var> có <var>k</var> số. Vậy các hàng 1 đến <var>n</var> chứa tổng cộng 1 + 2 + … + n số.",["Số cuối cùng của hàng <var>n</var> chính là tổng đó. Hàng <var>n</var> có <var>n</var> số, nên đếm lùi lại để tìm số đầu tiên của nó.",`last = n * (n + 1) // 2
first = last - ...
print(first, last)`]]},c18:{t:"Những hòn đá chẵn",tag:"quy luật chẵn lẻ",story:"Một con đường có <var>n</var> hòn đá mang các số a, a + d, a + 2d, … Chú ếch chỉ đáp xuống những hòn đá mang số chẵn.",task:"Đọc <var>a</var>, <var>d</var> và <var>n</var>. In ra có bao nhiêu hòn trong <var>n</var> hòn đá mang số chẵn.",inp:"Ba dòng: <var>a</var>, <var>d</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−10⁹ ≤ a, d ≤ 10⁹, 1 ≤ n ≤ 10⁹",hints:["Nếu <var>d</var> chẵn, cộng nó vào không bao giờ biến số chẵn thành số lẻ: mọi hòn đá đều giống hòn đầu tiên.","Nếu <var>d</var> lẻ, các hòn đá thay phiên nhau: chẵn, lẻ, chẵn, lẻ, … (hoặc lẻ, chẵn, lẻ, …).",["Khi thay phiên nhau, khoảng một nửa là số chẵn. Khi <var>n</var> lẻ, bên nào được thêm một hòn?",`if d % 2 == 0:
    if a % 2 == 0:
        print(n)
    else:
        print(0)
elif a % 2 == 0:
    print((n + 1) // 2)
else:
    print(...)`]]},c19:{t:"Hòn đá đầu tiên bí mật",tag:"tổng cấp số cộng ngược",story:"Nhà vua của hòn đảo nhớ tổng <var>S</var> của <var>n</var> hòn đá đầu tiên và bước nhảy <var>d</var>, nhưng lại quên mất hòn đá đầu tiên!",task:"Đọc <var>n</var>, <var>d</var> và <var>S</var>. <var>n</var> số hạng đầu tiên của một cấp số cộng có bước nhảy <var>d</var> cộng lại bằng <var>S</var>. In ra số hạng đầu tiên. Nó luôn là một số nguyên.",inp:"Ba dòng: <var>n</var>, <var>d</var>, <var>S</var>.",out:"Một số nguyên.",lim:"1 ≤ n ≤ 1000, −1000 ≤ d ≤ 1000, −10⁹ ≤ S ≤ 10⁹",hints:["Không tính số hạng đầu, riêng các bước nhảy cộng thêm 0 + d + 2d + … + (n − 1) × d, tức là <code>d * n * (n - 1) // 2</code>.",["Lấy <var>S</var> trừ đi phần đó. Phần còn lại là <var>n</var> lần số hạng đầu tiên.",`extra = d * n * (n - 1) // 2
a1 = (S - extra) // ...
print(a1)`]]},c20:{t:"Cuộc đua để dành",tag:"hai tổng",story:"Ann để dành <var>a</var> xu vào ngày 1, và mỗi ngày sau đó để dành nhiều hơn <var>d</var> xu. Ben để dành đúng <var>b</var> xu mỗi ngày. Số xu âm nghĩa là lấy bớt tiền ra.",task:"Đọc <var>a</var>, <var>d</var>, <var>b</var> và <var>n</var>. Sau <var>n</var> ngày, in ra <b>ANN</b> nếu tổng số tiền Ann để dành nhiều hơn, <b>BEN</b> nếu Ben để dành nhiều hơn, hoặc <b>TIE</b> nếu hai bạn để dành bằng nhau.",inp:"Bốn dòng: <var>a</var>, <var>d</var>, <var>b</var>, <var>n</var>.",out:"ANN, BEN hoặc TIE.",lim:"−1000 ≤ a, d, b ≤ 1000, 1 ≤ n ≤ 1000",hints:["Số tiền để dành của Ann tạo thành một cấp số cộng, nên tổng của Ann là <code>n * (2 * a + (n - 1) * d) // 2</code>.",["Tổng của Ben thì đơn giản hơn nhiều!",`ann = n * (2 * a + (n - 1) * d) // 2
ben = ...
if ann > ben:
    print("ANN")
elif ...`]]},d1:{t:"Vi khuẩn vũ trụ",tag:"nhân đôi",story:"Một phòng thí nghiệm vũ trụ nuôi những con vi khuẩn phát sáng thân thiện. Mỗi giờ, mỗi con tách làm đôi, nên cả đàn tăng gấp đôi.",task:"Đàn vi khuẩn bắt đầu với <var>a</var> con. Đọc <var>a</var> và số giờ <var>n</var>, rồi in ra số vi khuẩn sau <var>n</var> giờ.",inp:"Hai dòng: <var>a</var>, rồi đến <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ a ≤ 1000, 0 ≤ n ≤ 60",hints:["Sau 1 giờ có a × 2 con, sau 2 giờ có a × 2 × 2 con, sau 3 giờ có a × 2 × 2 × 2 con …",["Nhân với 2 một lần cho mỗi giờ. Dùng vòng lặp, hoặc toán tử lũy thừa: <code>2 ** 3</code> là 2 × 2 × 2 = 8.",`x = a
for hour in range(n):
    x = ...
print(x)`]]},d2:{t:"Hai ngôi sao tiếp theo",tag:"tìm công bội",story:"Hai ngôi sao liền nhau mang các số <var>a</var> và <var>b</var>. Trong chòm sao này, số của mỗi ngôi sao bằng số của ngôi sao trước nó nhân với cùng một số.",task:"Đọc <var>a</var> và <var>b</var>, hai số hạng đầu tiên của một cấp số nhân. Công bội là một số nguyên, có thể âm hoặc bằng 0. In ra hai số hạng tiếp theo.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"Hai số nguyên trên một dòng.",lim:"−10⁶ ≤ a, b ≤ 10⁶, a ≠ 0, và b chia hết cho a",hints:["Trong cấp số nhân, lần nào bạn cũng <b>nhân</b> với cùng một số. Số đó là công bội <code>q = b // a</code>.",["Mỗi ngôi sao tiếp theo bằng ngôi sao trước nó nhân với <var>q</var>.",`q = b // a
c = b * q
print(c, ...)`]]},d3:{t:"Hạt gạo trên bàn cờ",tag:"lũy thừa của 2",story:"Một truyền thuyết xưa kể rằng: một nhà thông thái xin nhà vua 1 hạt gạo cho ô đầu tiên của bàn cờ, 2 hạt cho ô thứ hai, 4 hạt cho ô thứ ba, cứ mỗi ô lại gấp đôi. Nhà vua bật cười… lúc đầu thôi!",task:"Đọc số thứ tự ô <var>n</var>. In ra số hạt gạo trên ô <var>n</var>, và tổng số hạt gạo trên các ô từ 1 đến <var>n</var>.",inp:"Một số nguyên <var>n</var>.",out:"Hai số nguyên trên một dòng.",lim:"1 ≤ n ≤ 64",hints:["Ô <var>n</var> có <code>2 ** (n - 1)</code> hạt gạo. Ô 1 có 2 ** 0 = 1 hạt.","Hãy nhìn các tổng: 1, 1 + 2 = 3, 1 + 2 + 4 = 7, 1 + 2 + 4 + 8 = 15. Mỗi tổng ít hơn ô tiếp theo đúng 1!",["Vậy tổng cũng có đường tắt. Hoặc bạn có thể cộng các ô lại bằng vòng lặp.",`square = 2 ** (n - 1)
total = ...
print(square, total)`]]},d4:{t:"Xu hướng các ngôi sao",tag:"kiểm tra CSN không cần phân số",story:"Một kính thiên văn đo ba ngôi sao liền nhau. Chúng có tạo thành một cấp số nhân không? Và cấp số đó đang tăng hay đang giảm?",task:"Đọc ba số <var>a</var>, <var>b</var>, <var>c</var>. Nếu chúng không phải cấp số nhân, hoặc nếu có số bằng 0, in ra <b>NONE</b>. Nếu phải, in ra <b>UP</b> nếu các số tăng dần, <b>DOWN</b> nếu chúng giảm dần, <b>SAME</b> nếu tất cả bằng nhau, và <b>ZIGZAG</b> nếu chúng nhảy qua lại giữa số dương và số âm.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.",out:"NONE, UP, DOWN, SAME hoặc ZIGZAG.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶",hints:["Ba số là cấp số nhân khi b ÷ a bằng c ÷ b. Công bội có thể là phân số: 4, 6, 9 là cấp số nhân, vì mỗi số gấp 1,5 lần số trước nó.","Nhân cả hai vế với a × b là phân số biến mất: <code>b * b == a * c</code>. Chỉ toàn số nguyên, nên không lo chuyện làm tròn!","Hai cái bẫy: 0, 0, 5 qua được phép kiểm tra đó, nhưng không có công bội nào biến 0 thành 5. Còn 2, −6, 18 là cấp số nhân với công bội −3, tức là ZIGZAG: <code>a * b</code> là số âm.",["Sau đó so sánh <var>a</var> và <var>b</var> để tìm hướng.",`if b == 0 or b * b != a * c:
    print("NONE")
elif a * b < 0:
    print("ZIGZAG")
elif b > a:
    print("UP")
elif ...`]]},d5:{t:"Cúp Thiên Hà",tag:"chia đôi",story:"<var>n</var> đội vũ trụ thi đấu một giải cúp loại trực tiếp. Mỗi vòng, các đội bắt cặp, mỗi cặp đấu một trận, và đội thua phải về nhà. Đội cuối cùng còn lại giành cúp.",task:"Đọc <var>n</var>. Nó luôn là một lũy thừa của 2: 1, 2, 4, 8, … In ra số vòng đấu và tổng số trận đấu.",inp:"Một số nguyên <var>n</var>.",out:"Hai số nguyên trên một dòng.",lim:"1 ≤ n ≤ 2³⁰, n là một lũy thừa của 2",hints:["Mỗi vòng làm số đội giảm đi một nửa. Đếm xem phải chia đôi bao nhiêu lần mới còn 1 đội.","Với số trận đấu có một đường tắt thông minh: mỗi trận đưa đúng một đội về nhà, và mọi đội trừ đội vô địch đều về nhà một lần.",["Đếm số vòng bằng một vòng lặp:",`rounds = 0
teams = n
while teams > 1:
    teams = teams // 2
    rounds = ...
print(rounds, ...)`]]},d6:{t:"Thám tử lũy thừa",tag:"chia khi còn chia được",story:"Thám tử Bit kiểm tra xem một số có phải là lũy thừa của <var>q</var> không: 1, q, q × q, q × q × q, …",task:"Đọc <var>x</var> và <var>q</var>. Nếu <var>x</var> bằng q<sup>m</sup> với một số nguyên m ≥ 0 nào đó, in ra <b>YES</b> và <var>m</var>. Nếu không, in ra <b>NO</b>.",inp:"Hai dòng: <var>x</var>, rồi đến <var>q</var>.",out:"YES và một số (ví dụ YES 4), hoặc NO.",lim:"−10¹⁸ ≤ x ≤ 10¹⁸, 2 ≤ q ≤ 1000",hints:["Gỡ ngược các lũy thừa: cứ chia <var>x</var> cho <var>q</var> chừng nào còn chia hết, và đếm số lần chia.","Nếu cuối cùng còn đúng 1, thì <var>x</var> là một lũy thừa của <var>q</var>. Nếu còn lại số khác thì không phải. Và nhớ rằng: 1 = q ** 0.","Một cái bẫy: 0 chia hết cho mọi số, nên với x = 0, <code>while x % q == 0</code> sẽ không bao giờ dừng. Chỉ lặp tiếp khi <code>x &gt; 1</code>. Lũy thừa của <var>q</var> không bao giờ bằng 0 và không bao giờ âm.",["Viết bằng code:",`m = 0
while x > 1 and x % q == 0:
    x = x // q
    m = m + 1
if x == 1:
    print("YES", m)
else:
    ...`]]},d7:{t:"Cắt đôi sợi dây",tag:"chừng nào còn chẵn",story:"Một sợi dây vũ trụ dài <var>n</var> mét. Chừng nào độ dài của nó còn là số chẵn, Bit cắt nó ra đúng hai nửa và vứt đi một nửa.",task:"Đọc <var>n</var>. In ra số lần Bit cắt, và độ dài của sợi dây lúc cuối (khi nó là số lẻ).",inp:"Một số nguyên <var>n</var>.",out:"Hai số nguyên trên một dòng.",lim:"1 ≤ n ≤ 10¹⁸",hints:["Dùng một vòng lặp <code>while</code> chạy tiếp chừng nào <code>n % 2 == 0</code>.",["Mỗi lần qua vòng lặp, cắt đôi sợi dây và đếm thêm một lần cắt.",`cuts = 0
while n % 2 == 0:
    n = n // 2
    cuts = ...
print(cuts, n)`]]},d8:{t:"Bữa tiệc vi khuẩn",tag:"lần đầu tiên ≥ T",story:"Phòng thí nghiệm vũ trụ cần ít nhất <var>T</var> con vi khuẩn phát sáng cho một buổi trình diễn ánh sáng. Đàn vi khuẩn bắt đầu với <var>a</var> con và cứ mỗi giờ lại tăng gấp đôi.",task:"Đọc <var>a</var> và <var>T</var>. In ra số giờ ít nhất để đàn vi khuẩn có ít nhất <var>T</var> con.",inp:"Hai dòng: <var>a</var>, rồi đến <var>T</var>.",out:"Một số nguyên.",lim:"1 ≤ a ≤ 1000, 0 ≤ T ≤ 10¹⁸",hints:["Mô phỏng: chừng nào vi khuẩn còn chưa đủ, nhân đôi chúng và đếm thêm một giờ.",["Nếu đàn vi khuẩn đã đủ lớn, đáp án là 0 giờ.",`hours = 0
while a < T:
    a = a * 2
    hours = ...
print(hours)`]]},d9:{t:"Vàng của rồng",tag:"tăng 10%",story:"Một con rồng vũ trụ gửi <var>m</var> đồng tiền vàng ở một ngân hàng cộng thêm 10% mỗi năm, nhưng chỉ tính bằng đồng nguyên: mỗi năm ngân hàng cộng thêm m // 10 đồng. Nếu <var>m</var> âm thì con rồng đang nợ ngân hàng, và khoản nợ tăng theo đúng quy tắc đó.",task:"Đọc <var>m</var> và số năm <var>y</var>. In ra số đồng tiền con rồng có sau <var>y</var> năm.",inp:"Hai dòng: <var>m</var>, rồi đến <var>y</var>.",out:"Một số nguyên.",lim:"−10⁶ ≤ m ≤ 10⁶, 0 ≤ y ≤ 100",hints:["10% được tính lại mỗi năm, từ số tiền mới. Vì vậy ngân hàng không cộng thêm cùng một số mỗi năm!","Trong Python, <code>//</code> luôn làm tròn xuống, nên với số âm thì càng xa số 0: <code>-5 // 10</code> bằng −1, không phải 0.",["Một vòng lặp sẽ lo việc này, mỗi vòng là một năm.",`for year in range(y):
    m = m + ...
print(m)`]]},d10:{t:"Ngược dòng thời gian",tag:"gỡ ngược phép nhân",story:"Một ngôi sao thần kỳ mang một con số, và mỗi đêm nó nhân số đó với <var>q</var>. Vào đêm thứ <var>n</var> nó mang số <var>x</var>. Vào đêm thứ 1 nó mang số nào?",task:"Đọc <var>x</var>, <var>q</var> và <var>n</var>: số hạng thứ <var>n</var> của một cấp số nhân có công bội <var>q</var> là <var>x</var>. In ra số hạng đầu tiên. Nó luôn là một số nguyên.",inp:"Ba dòng: <var>x</var>, <var>q</var>, <var>n</var>.",out:"Một số nguyên.",lim:"−10¹⁸ ≤ x ≤ 10¹⁸, −10 ≤ q ≤ 10, q ≠ 0, 1 ≤ n ≤ 60",hints:["Từ đêm 1 đến đêm <var>n</var>, ngôi sao được nhân với <var>q</var> đúng <code>n - 1</code> lần.",["Gỡ ngược tất cả các phép nhân đó bằng một phép chia. Dùng <code>//</code> để giữ số nguyên.",`a = x // q ** (...)
print(a)`]]},d11:{t:"Tin đồn tên lửa",tag:"tổng cấp số nhân",story:"Trên một trạm vũ trụ, Bit kể một tin đồn vào phút thứ 0. Mỗi phút, mỗi phi hành gia vừa nghe tin đồn trong phút trước lại kể cho <var>q</var> phi hành gia chưa biết.",task:"Đọc <var>q</var> và <var>n</var>. In ra số phi hành gia biết tin đồn sau <var>n</var> phút. Tính cả Bit nữa!",inp:"Hai dòng: <var>q</var>, rồi đến <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ q ≤ 10, 0 ≤ n ≤ 30",hints:["Phút 1 có thêm q phi hành gia mới, phút 2 có thêm q × q, phút 3 có thêm q × q × q …",["Giữ hai số: nhóm mới nhất và tổng đến lúc này.",`new = 1
total = 1
for minute in range(n):
    new = new * q
    total = ...
print(total)`]]},d12:{t:"Hộp lũy thừa lớn nhất",tag:"lũy thừa của 2",story:"Cửa hàng vũ trụ bán những hộp kẹo có 1, 2, 4, 8, 16, … viên: mọi lũy thừa của 2. Bit được lấy một hộp có nhiều nhất <var>n</var> viên kẹo.",task:"Đọc <var>n</var>. In ra lũy thừa lớn nhất của 2 không vượt quá <var>n</var>.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"1 ≤ n ≤ 10¹⁸",hints:["Bắt đầu với <code>p = 1</code> và cứ nhân đôi, nhưng chỉ khi hộp nhân đôi vẫn còn vừa.",["Kiểm tra trước khi nhân đôi: <code>p * 2</code> có còn không vượt quá <var>n</var> không?",`p = 1
while p * 2 <= ...:
    p = p * 2
print(p)`]]},d14:{t:"Dấu của ngôi sao",tag:"lũy thừa chẵn và lẻ",story:"Năng lượng của một ngôi sao kỳ lạ tuân theo một cấp số nhân có số hạng đầu <var>a</var> và công bội <var>q</var>. Cả hai đều có thể âm, và cả hai đều có thể bằng 0!",task:"Đọc <var>a</var>, <var>q</var> và <var>n</var>. Số hạng thứ <var>n</var> là a × q<sup>n−1</sup>. In ra <b>POSITIVE</b> nếu nó dương, <b>NEGATIVE</b> nếu nó âm, hoặc <b>ZERO</b> nếu nó bằng 0.",inp:"Ba dòng: <var>a</var>, <var>q</var>, <var>n</var>.",out:"POSITIVE, NEGATIVE hoặc ZERO.",lim:"−1000 ≤ a, q ≤ 1000, 1 ≤ n ≤ 10⁹",hints:["Khi <var>n</var> là một tỉ, số hạng đó quá lớn để tính ra. Nhưng bạn chỉ cần biết dấu của nó!","Nhân với một số dương thì giữ nguyên dấu. Nhân với một số âm thì đổi dấu. Từ số hạng 1 đến số hạng <var>n</var>, bạn nhân với <var>q</var> đúng <code>n - 1</code> lần.","Nếu <var>a</var> bằng 0 thì mọi số hạng đều bằng 0. Nếu <var>q</var> bằng 0 thì mọi số hạng <b>sau số hạng đầu</b> đều bằng 0. Số hạng 1 luôn là chính <var>a</var>!",["Khi đã xử lý xong các số 0, hãy bắt đầu từ dấu của <var>a</var>. Đổi dấu nếu <var>q</var> âm và số lần đổi dấu là số lẻ.",`negative = a < 0
if q < 0 and (n - 1) % 2 == 1:
    negative = not negative
if negative:
    ...`]]},d13:{t:"Chữ số cuối của 2ⁿ",tag:"quy luật lặp lại",story:"Bit muốn biết chữ số cuối cùng của 2<sup>n</sup>. Nhưng <var>n</var> có thể lên tới một tỉ, và 2 ** 1000000000 có khoảng 300 triệu chữ số!",task:"Đọc <var>n</var> và in ra chữ số cuối cùng của 2<sup>n</sup>.",inp:"Một số nguyên <var>n</var>.",out:"Một chữ số.",lim:"0 ≤ n ≤ 10⁹",hints:["Viết ra các lũy thừa đầu tiên của 2: 2, 4, 8, 16, 32, 64, 128, 256, … Chỉ nhìn vào chữ số cuối cùng. Bạn thấy gì?","Các chữ số cuối lần lượt là 2, 4, 8, 6, 2, 4, 8, 6, … Quy luật lặp lại sau mỗi 4 bước, nên <code>n % 4</code> cho biết bạn đang ở đâu trong quy luật. Chỉ có 2<sup>0</sup> = 1 là khác: nó đứng trước quy luật.",["Ghép mỗi số dư với chữ số của nó. Cẩn thận: số dư 0 nghĩa là vị trí thứ 4 của quy luật.",`r = n % 4
if n == 0:
    print(...)
elif r == 1:
    print(2)
elif r == 2:
    ...`]]},d15:{t:"Hồ hoa súng",tag:"suy nghĩ ngược",story:"Những bông súng vũ trụ trên một hồ nước ở mặt trăng mỗi ngày lại phủ rộng gấp đôi. Vào ngày thứ <var>n</var>, lần đầu tiên chúng phủ kín cả hồ.",task:"Đọc <var>n</var> và <var>m</var>. In ra ngày mà hoa súng phủ đúng 1/<var>m</var> mặt hồ. <var>m</var> là một lũy thừa của 2.",inp:"Hai dòng: <var>n</var>, rồi đến <var>m</var>.",out:"Một số nguyên.",lim:"1 ≤ n ≤ 10⁹, 1 ≤ m ≤ 2³⁰, m là một lũy thừa của 2, và đáp án ít nhất là 1",hints:["Hãy đi ngược lại! Một ngày trước khi hồ được phủ kín, hoa súng phủ một nửa hồ. Hai ngày trước, chúng phủ một phần tư …",["Mỗi bước lùi lại làm phần được phủ giảm một nửa. Vậy hãy đếm xem phải chia đôi bao nhiêu lần để cả hồ thành 1/<var>m</var>: chia đôi <var>m</var> cho đến khi còn 1.",`day = n
while m > 1:
    m = m // 2
    day = ...
print(day)`]]},d16:{t:"Cuộc đua tên lửa",tag:"hai cấp số nhân",story:"Tên lửa A xuất phát ở độ cao <var>a</var> và mỗi phút độ cao của nó tăng gấp đôi. Tên lửa B xuất phát thấp hơn, ở độ cao <var>b</var>, nhưng mỗi phút độ cao của nó tăng gấp ba.",task:"Đọc <var>a</var> và <var>b</var> (b &lt; a). In ra phút đầu tiên mà tên lửa B cao hẳn hơn tên lửa A.",inp:"Hai dòng: <var>a</var>, rồi đến <var>b</var>.",out:"Một số nguyên.",lim:"1 ≤ b &lt; a ≤ 10⁹",hints:["Mô phỏng từng phút: nhân đôi A, nhân ba B, và đếm.",["Cứ tiếp tục chừng nào B còn chưa cao hơn. Bằng nhau thì không tính!",`minute = 0
while b <= a:
    a = a * 2
    b = ...
    minute = minute + 1
print(minute)`]]},d17:{t:"Quả bóng nảy",tag:"chia đôi và cộng dồn",story:"Một quả bóng siêu nảy được thả từ độ cao <var>h</var> mét. Sau mỗi lần nảy, nó lên tới một nửa độ cao lần trước, làm tròn xuống (h // 2). Khi độ cao đó bằng 0, nó dừng lại.",task:"Đọc <var>h</var>. In ra số lần nảy đạt độ cao ít nhất 1 mét, và tổng quãng đường quả bóng đi được, cả lên lẫn xuống, cho đến khi dừng lại.",inp:"Một số nguyên <var>h</var>.",out:"Hai số nguyên trên một dòng.",lim:"0 ≤ h ≤ 10¹⁸",hints:["Với h = 10, quả bóng rơi 10, nảy lên 5 rồi rơi 5, nảy lên 2 rồi rơi 2, nảy lên 1 rồi rơi 1. Đó là 3 lần nảy và 10 + 2 × (5 + 2 + 1) = 26 mét.",["Mỗi lần nảy được tính hai lần vào quãng đường: một lần lên và một lần xuống.",`bounces = 0
dist = h
b = h // 2
while b > 0:
    bounces = bounces + 1
    dist = dist + ...
    b = b // 2
print(bounces, dist)`]]},d18:{t:"Có trong cấp số nhân không?",tag:"đi dọc cấp số nhân",story:"Một tấm bản đồ sao liệt kê cấp số <var>a</var>, a × q, a × q × q, … Bit phát hiện một ngôi sao mang số <var>x</var>. Nó có trong danh sách không?",task:"Đọc <var>a</var>, <var>q</var> và <var>x</var>. Nếu <var>x</var> là một số hạng của cấp số, in ra vị trí của nó (số hạng đầu tiên ở vị trí 1). Nếu không, in ra <b>NO</b>.",inp:"Ba dòng: <var>a</var>, <var>q</var>, <var>x</var>.",out:"Một số chỉ vị trí, hoặc NO.",lim:"1 ≤ a ≤ 1000, 2 ≤ q ≤ 10, −10¹⁸ ≤ x ≤ 10¹⁸",hints:["Đi dọc theo cấp số: bắt đầu từ <var>a</var> và nhân với <var>q</var> cho đến khi đạt tới <var>x</var> hoặc nhảy vượt qua nó.",["Sau vòng lặp, kiểm tra xem bạn có đáp đúng vào <var>x</var> không.",`t = a
pos = 1
while t < x:
    t = t * q
    pos = pos + 1
if t == x:
    ...
else:
    ...`]]},d19:{t:"Đồng xu lũy thừa",tag:"tham lam với lũy thừa của 2",story:"Ngân hàng thiên hà dùng các đồng xu mệnh giá 1, 2, 4, 8, 16, … (mọi lũy thừa của 2). Bit muốn trả đúng <var>n</var> với ít đồng xu nhất có thể.",task:"Đọc <var>n</var> và in ra số đồng xu ít nhất cộng lại vừa đúng <var>n</var>.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹",hints:["Hãy tham lam: luôn trả bằng đồng xu lớn nhất còn vừa, rồi làm tương tự với phần còn lại.","Một đường tắt: <code>n % 2</code> cho biết có cần một đồng 1 hay không. Sau đó, <code>n // 2</code> là cùng câu đố đó nhưng mọi đồng xu đều có giá trị gấp đôi.",["Dùng đường tắt trong một vòng lặp:",`coins = 0
while n > 0:
    coins = coins + n % 2
    n = ...
print(coins)`]]},d20:{t:"Trò chơi nhân đôi",tag:"suy nghĩ ngược",story:"Trong Trò chơi nhân đôi, bạn bắt đầu với số 1. Mỗi lượt, bạn cộng thêm 1 hoặc nhân đôi số đó.",task:"Đọc số đích <var>n</var>. In ra số lượt ít nhất để biến 1 thành đúng <var>n</var>.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"1 ≤ n ≤ 10¹⁸",hints:["Hãy chơi ngược lại, từ <var>n</var> xuống 1! Nếu <var>n</var> lẻ, lượt cuối cùng chắc chắn là “cộng 1”, vì nhân đôi luôn ra số chẵn.","Nếu <var>n</var> chẵn, gỡ ngược một lần nhân đôi (chia đôi) là cách nhanh nhất để đi xuống.",["Đếm số bước đi ngược:",`moves = 0
while n > 1:
    if n % 2 == 1:
        n = n - 1
    else:
        n = ...
    moves = moves + 1
print(moves)`]]},e1:{t:"Người khác biệt",tag:"logic chẵn lẻ",story:"Bốn lính gác lâu đài giơ những tấm khiên có ghi số. Ba số giống nhau ở một điểm: đều chẵn hoặc đều lẻ. Có một lính gác khác biệt!",task:"Đọc bốn số. Có đúng một số là số chẵn trong khi các số khác lẻ, hoặc là số lẻ trong khi các số khác chẵn. In ra vị trí của nó: 1, 2, 3 hoặc 4.",inp:"Bốn dòng, mỗi dòng một số.",out:"Một số nguyên: 1, 2, 3 hoặc 4.",lim:"−1000 ≤ mỗi số ≤ 1000",hints:["Số khác biệt không phải lúc nào cũng là số lẻ! Trong 1, 3, 5, 6, đó là số chẵn 6.","Đếm số lượng số chẵn trước. Nếu chỉ có một, hãy tìm số chẵn. Nếu có ba, hãy tìm số lẻ. Trong Python, <code>-7 % 2</code> bằng 1, nên số âm không cần xử lý gì đặc biệt. Và 0 là số chẵn!",["Đếm số chẵn, rồi tìm kiếm:",`evens = 0
if a % 2 == 0:
    evens = evens + 1
# … tương tự với b, c và d
if evens == 1:
    want = 0   # tìm số chẵn
else:
    want = 1   # tìm số lẻ
if a % 2 == want:
    print(1)
elif ...`]]},e2:{t:"Nước đi của quân xe",tag:"ba trường hợp",story:"Quân xe của lâu đài đi bao nhiêu ô cũng được theo một đường thẳng: dọc theo cột hoặc dọc theo hàng của nó.",task:"Đọc ô của quân xe (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra số nước đi ít nhất để quân xe đến được ô đích.",inp:"Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"Một số nguyên.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",hints:["Chỉ có ba đáp án có thể xảy ra: 0, 1 hoặc 2.",["Đã ở đó rồi? 0 nước. Cùng cột hoặc cùng hàng? 1 nước. Mọi trường hợp khác cần 2 nước: một nước theo hàng và một nước theo cột.",`if x1 == x2 and y1 == y2:
    print(0)
elif x1 == x2 or ...:
    print(1)
else:
    print(2)`]]},e3:{t:"Bước đi của quân vua",tag:"max()",story:"Quân vua của lâu đài mỗi lần đi một ô, theo bất kỳ hướng nào trong 8 hướng, kể cả đường chéo.",task:"Đọc ô của quân vua (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra số bước ít nhất mà quân vua cần.",inp:"Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"Một số nguyên.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",hints:["Một bước chéo đưa quân vua đi một cột <b>và</b> một hàng cùng một lúc.","Giả sử quân vua phải đi 2 cột và 5 hàng. Hai bước chéo lo được 2 cột và 2 hàng, rồi 3 bước thẳng đi nốt số hàng còn lại: tổng cộng 5 bước.",["Vậy đáp án là khoảng cách lớn hơn trong hai khoảng cách.",`dx = abs(x2 - x1)
dy = abs(y2 - y1)
print(...)`]]},e4:{t:"Bước nhảy của quân mã",tag:"and · or với abs()",story:"Quân mã của lâu đài nhảy theo hình chữ L: 2 ô theo một hướng và 1 ô theo hướng kia.",task:"Đọc ô của quân mã (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra <b>YES</b> nếu quân mã có thể đến ô đích chỉ với đúng một bước nhảy, nếu không thì in <b>NO</b>.",inp:"Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"YES hoặc NO.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",hints:["Tính xem ô đích cách bao xa, theo cột và theo hàng. Dùng <code>abs()</code> để trái hay phải (lên hay xuống) đều như nhau.",["Một bước nhảy của quân mã là 1 cột và 2 hàng, hoặc 2 cột và 1 hàng.",`dx = abs(x2 - x1)
dy = abs(y2 - y1)
if (dx == 1 and dy == 2) or ...:
    print("YES")
else:
    print("NO")`]]},e6:{t:"Ba người bạn gặp nhau",tag:"min() và max()",story:"Ba người bạn sống trên con đường thẳng dài của lâu đài, ở các nhà số <var>x1</var>, <var>x2</var> và <var>x3</var>. Họ muốn gặp nhau ở một điểm trên đường. (Bên trái nhà số 0, các nhà mang số âm.)",task:"Đọc vị trí ba ngôi nhà. In ra tổng quãng đường nhỏ nhất mà ba người bạn phải đi để gặp nhau tại một điểm.",inp:"Ba dòng, mỗi dòng một vị trí.",out:"Một số nguyên.",lim:"−1000 ≤ x1, x2, x3 ≤ 1000",hints:["Thử gặp nhau ở nhà của người bạn ở giữa. Người bạn ở giữa đi 0, còn hai người kia đi về phía nhau.",["Dù gặp nhau ở đâu giữa hai người, hai người bạn ở ngoài cùng nhau đi hết cả khoảng cách giữa hai nhà của họ. Vậy tổng là…",`lo = min(x1, x2, x3)
hi = max(x1, x2, x3)
print(...)`]]},e7:{t:"Lát gạch sân",tag:"làm tròn lên hai lần",story:"Sân lâu đài rộng <var>n</var> × <var>m</var> mét. Nó phải được lát bằng những viên gạch vuông <var>a</var> × <var>a</var> mét. Gạch có thể chìa ra ngoài mép sân, nhưng không được cắt.",task:"Đọc <var>n</var>, <var>m</var> và <var>a</var>. In ra số viên gạch ít nhất cần để lát kín cả sân.",inp:"Ba dòng: <var>n</var>, <var>m</var>, <var>a</var>.",out:"Một số nguyên.",lim:"1 ≤ n, m, a ≤ 10⁹",hints:["Đếm riêng số gạch dọc theo mỗi cạnh. Dọc theo một cạnh dài <var>n</var> mét, bạn cần n ÷ a viên, làm tròn <b>lên</b>.",["Làm tròn lên với số nguyên: <code>(n + a - 1) // a</code>. Rồi nhân hai cạnh với nhau.",`across = (n + a - 1) // a
along = ...
print(across * along)`]]},e5:{t:"Nước đi của quân tượng",tag:"màu ô và đường chéo",story:"Quân tượng của lâu đài trượt theo đường chéo, bao nhiêu ô cũng được. Nó không bao giờ rời khỏi màu ô mà nó đang đứng!",task:"Đọc ô của quân tượng (<var>x1</var>, <var>y1</var>) và một ô đích (<var>x2</var>, <var>y2</var>). In ra số nước đi ít nhất để đến ô đích, hoặc <b>NEVER</b> nếu quân tượng không bao giờ đến được đó.",inp:"Bốn dòng: <var>x1</var>, <var>y1</var>, <var>x2</var>, <var>y2</var>.",out:"0, 1, 2 hoặc NEVER.",lim:"1 ≤ x1, y1, x2, y2 ≤ 8",hints:["Hai ô cùng màu khi <code>(x + y) % 2</code> của chúng như nhau (bạn còn nhớ màn Màu ô cờ chứ?). Khác màu nghĩa là NEVER.","Hai ô nằm trên cùng một đường chéo khi khoảng cách theo cột bằng khoảng cách theo hàng: <code>abs(x2 - x1) == abs(y2 - y1)</code>.",["Mọi ô cùng màu khác cần đúng 2 nước. Kiểm tra các trường hợp theo đúng thứ tự:",`if x1 == x2 and y1 == y2:
    print(0)
elif (x1 + y1) % 2 != (x2 + y2) % 2:
    print("NEVER")
elif ...:
    print(1)
else:
    print(2)`]]},e8:{t:"Số ngày trong tháng",tag:"elif với năm nhuận",story:"Người giữ lịch của lâu đài cần biết mỗi tháng có bao nhiêu ngày.",task:"Đọc tháng <var>m</var> (1 đến 12) và năm <var>y</var>. In ra số ngày trong tháng đó. Tháng 2 có 29 ngày vào năm nhuận và 28 ngày vào các năm khác. Các tháng 4, 6, 9 và 11 có 30 ngày, và tất cả các tháng còn lại có 31 ngày.",inp:"Hai dòng: <var>m</var>, rồi đến <var>y</var>.",out:"Một số nguyên.",lim:"1 ≤ m ≤ 12, 1 ≤ y ≤ 9999",hints:["Nhớ lại quy tắc năm nhuận: một năm là năm nhuận nếu nó chia hết cho 4 nhưng không chia hết cho 100, hoặc nếu nó chia hết cho 400.",["Xử lý tháng 2 trước, rồi đến các tháng có 30 ngày.",`if m == 2:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        print(29)
    else:
        print(28)
elif m == 4 or ...:
    print(30)
else:
    print(31)`]]},e9:{t:"Ngày mai là ngày nào",tag:"nhiều trường hợp",story:"Mỗi tối, người truyền tin của lâu đài thông báo ngày của hôm sau. Hãy giúp Bit viết lời cho người truyền tin!",task:"Đọc ngày hôm nay: ngày <var>d</var>, tháng <var>m</var> và năm <var>y</var>. In ra ngày mai theo cùng dạng: ngày, tháng và năm trên một dòng.",inp:"Ba dòng: <var>d</var>, <var>m</var>, <var>y</var>.",out:"Ba số nguyên trên một dòng.",lim:"Ngày đã cho là một ngày có thật, 1 ≤ y ≤ 9998",hints:["Trước hết tính xem tháng này có bao nhiêu ngày, giống như trong màn Số ngày trong tháng. Gọi số đó là <var>last</var>.","Nếu hôm nay không phải ngày cuối tháng, ngày mai đơn giản là <code>d + 1</code>. Nếu là ngày cuối, ngày mai là ngày 1 của tháng sau, và sau tháng 12 là tháng 1 của năm sau.",["Ghép lại với nhau:",`# … tính last trước …
if d < last:
    print(d + 1, m, y)
elif m < 12:
    print(1, ...)
else:
    print(...)`]]},e10:{t:"Vé may mắn",tag:"tổng các chữ số",story:"Vé xe điện của lâu đài có số gồm sáu chữ số. Một tấm vé là may mắn khi tổng ba chữ số đầu bằng tổng ba chữ số cuối.",task:"Đọc số vé <var>n</var> có sáu chữ số. In ra <b>YES</b> nếu vé may mắn, nếu không thì in <b>NO</b>.",inp:"Một số nguyên <var>n</var>.",out:"YES hoặc NO.",lim:"100000 ≤ n ≤ 999999",hints:["Chia tấm vé thành hai nửa: <code>n // 1000</code> cho ba chữ số đầu, và <code>n % 1000</code> cho ba chữ số cuối.",["Mỗi nửa là một số có ba chữ số, và bạn đã biết cách cộng các chữ số của nó rồi!",`left = n // 1000
right = n % 1000
s1 = left // 100 + left // 10 % 10 + left % 10
s2 = ...
if s1 == s2:
    ...`]]},e11:{t:"Các cách gieo xúc xắc",tag:"đếm các trường hợp",story:"Bit gieo một viên xúc xắc đỏ và một viên xúc xắc xanh, mỗi viên ra từ 1 đến 6. Đỏ 1 với xanh 2 là một cách khác với đỏ 2 với xanh 1.",task:"Đọc một số <var>s</var>. In ra có bao nhiêu cách để hai viên xúc xắc ra tổng đúng bằng <var>s</var>.",inp:"Một số nguyên <var>s</var>.",out:"Một số nguyên.",lim:"−15 ≤ s ≤ 15",hints:["Bạn có thể thử mọi giá trị đỏ từ 1 đến 6 với mọi giá trị xanh từ 1 đến 6, rồi đếm các cặp có tổng bằng <var>s</var>. Chỉ có 36 cặp thôi!","Hoặc tìm ra quy luật: các tổng từ 2 đến 7 có 1, 2, 3, 4, 5, 6 cách, rồi giảm dần về 1 cách cho tổng 12.",["Hai vòng lặp, vòng này nằm trong vòng kia:",`ways = 0
for red in range(1, 7):
    for blue in range(1, 7):
        if ...:
            ways = ways + 1
print(ways)`]]},e12:{t:"Tất trong bóng tối",tag:"trường hợp xấu nhất",story:"Tủ quần áo của lâu đài tối om. Ngăn kéo có rất nhiều chiếc tất thuộc <var>k</var> màu khác nhau. Bit cần <var>n</var> chiếc tất cùng màu, nhưng chẳng nhìn thấy gì cả!",task:"Đọc <var>k</var> và <var>n</var>. In ra số chiếc tất ít nhất Bit phải lấy ra để <b>chắc chắn</b> có <var>n</var> chiếc cùng một màu.",inp:"Hai dòng: <var>k</var>, rồi đến <var>n</var>.",out:"Một số nguyên.",lim:"1 ≤ k, n ≤ 1000",hints:["Hãy nghĩ đến lần bốc xui xẻo nhất. Bit có thể lấy ra bao nhiêu chiếc tất mà vẫn CHƯA có <var>n</var> chiếc cùng màu?",["Xui nhất thì Bit lấy được <code>n - 1</code> chiếc của mỗi màu. Khi đó chiếc tất tiếp theo chắc chắn sẽ hoàn thành một bộ.",`worst = k * (n - 1)
print(...)`]]},e14:{t:"Robot về nhà",tag:"abs() trên hai trục",story:"Robot dọn dẹp của lâu đài đã đi <var>n</var> bước về phía bắc, <var>s</var> bước về phía nam, <var>e</var> bước về phía đông và <var>w</var> bước về phía tây, theo một thứ tự nào đó. Giờ nó muốn quay về chỗ xuất phát.",task:"Đọc <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>. Nếu robot đã ở nhà, in ra <b>HOME</b>. Nếu không, in ra số bước ít nhất (bắc, nam, đông hoặc tây) mà nó cần để quay về.",inp:"Bốn dòng: <var>n</var>, <var>s</var>, <var>e</var>, <var>w</var>.",out:"HOME, hoặc một số nguyên.",lim:"0 ≤ n, s, e, w ≤ 10⁹",hints:["Bắc và nam triệt tiêu nhau, đông và tây cũng vậy. Cuối cùng robot ở cách <code>n - s</code> bước về phía bắc và <code>e - w</code> bước về phía đông (số âm nghĩa là hướng ngược lại).",["Nó phải gỡ ngược cả hai phần. Dùng <code>abs()</code>, vì số bước âm thì không có nghĩa.",`ns = abs(n - s)
ew = abs(e - w)
if ns + ew == 0:
    print("HOME")
else:
    print(...)`]]},e13:{t:"Thang bộ hay thang máy?",tag:"so sánh hai kế hoạch",story:"Bit đang ở tầng <var>x</var> của tòa tháp lâu đài và muốn đến tầng <var>y</var>. Thang máy đang đợi ở tầng <var>z</var>, cửa đóng. (Các tầng dưới 0 nằm trong hầm.)",task:"Đi bộ mất <var>t1</var> giây cho mỗi tầng. Thang máy đi một tầng mất <var>t2</var> giây, và mở hoặc đóng cửa mất <var>t3</var> giây. Muốn đi thang máy, thang máy phải chạy đến tầng x, mở cửa, đóng cửa, chạy đến tầng y rồi lại mở cửa. In ra <b>ELEVATOR</b> nếu đi thang máy không chậm hơn đi bộ, nếu không thì in <b>STAIRS</b>.",inp:"Sáu dòng: <var>x</var>, <var>y</var>, <var>z</var>, <var>t1</var>, <var>t2</var>, <var>t3</var>.",out:"ELEVATOR hoặc STAIRS.",lim:"−10 ≤ x, y, z ≤ 1000, x ≠ y, 1 ≤ t1, t2, t3 ≤ 1000",hints:["Thời gian đi bộ: <code>abs(x - y) * t1</code>.","Thời gian đi thang máy: trước hết nó chạy từ z đến x, rồi từ x đến y, và cửa đóng mở 3 lần (mở, đóng, mở).",["So sánh hai thời gian. Nếu bằng nhau thì chọn thang máy!",`walk = abs(x - y) * t1
lift = (abs(z - x) + abs(x - y)) * t2 + ...
if lift <= walk:
    print("ELEVATOR")
else:
    print("STAIRS")`]]},e15:{t:"Những cặp chẵn",tag:"đếm theo chẵn lẻ",story:"Phù thủy của lâu đài viết các số từ 1 đến <var>n</var> lên những tấm thẻ. Bit chọn hai tấm thẻ khác nhau, và phù thủy mỉm cười nếu tổng của chúng là số chẵn.",task:"Đọc <var>n</var>. In ra có bao nhiêu cặp hai tấm thẻ khác nhau có tổng chẵn. (Cặp 1 và 3 cũng chính là cặp 3 và 1.)",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹",hints:["Tổng là số chẵn khi cả hai số đều chẵn, hoặc cả hai đều lẻ. Một cặp lẫn lộn cho tổng lẻ.","Từ 1 đến <var>n</var> có <code>n // 2</code> số chẵn và <code>(n + 1) // 2</code> số lẻ.",["Từ <var>k</var> tấm thẻ bạn có thể tạo ra <code>k * (k - 1) // 2</code> cặp khác nhau.",`ev = n // 2
od = (n + 1) // 2
print(ev * (ev - 1) // 2 + ...)`]]},e16:{t:"Bí ẩn tủ đồ",tag:"cặp ước số",story:"Trường học của lâu đài có <var>n</var> tủ đồ, tất cả đều đóng. Học sinh 1 lật mọi tủ, học sinh 2 lật mỗi tủ thứ 2, học sinh 3 lật mỗi tủ thứ 3, cứ thế cho đến học sinh <var>n</var>. Lật nghĩa là mở một tủ đang đóng và đóng một tủ đang mở.",task:"Đọc <var>n</var>. In ra có bao nhiêu tủ đang mở lúc cuối.",inp:"Một số nguyên <var>n</var>.",out:"Một số nguyên.",lim:"0 ≤ n ≤ 10⁹",hints:["Tủ 12 được lật bởi các học sinh 1, 2, 3, 4, 6 và 12: mỗi ước số của 12 một lần. Nó chỉ mở lúc cuối nếu được lật một số lẻ lần.","Các ước số đi theo cặp: 12 = 1 × 12 = 2 × 6 = 3 × 4. Nhưng trong 16 = 4 × 4, số 4 không có bạn đồng hành! Chỉ số chính phương mới có số ước số là số lẻ.",["Vậy hãy đếm các số chính phương 1, 4, 9, 16, … cho đến <var>n</var>.",`k = 1
while k * k <= n:
    k = k + 1
print(...)`]]},e17:{t:"Năm đối xứng",tag:"tìm kiếm bằng vòng lặp",story:"Lâu đài tổ chức một bữa tiệc lớn vào mỗi năm đối xứng: năm đọc ngược vẫn như cũ, như năm 2112.",task:"Đọc một năm có bốn chữ số <var>y</var>. In ra năm đối xứng tiếp theo sau <var>y</var>.",inp:"Một số nguyên <var>y</var>.",out:"Một số nguyên.",lim:"1000 ≤ y ≤ 9998",hints:["Thử lần lượt các năm y + 1, y + 2, …, và dừng lại ở năm đối xứng đầu tiên.","Một năm có bốn chữ số là đối xứng khi chữ số đầu bằng chữ số cuối <b>và</b> chữ số thứ hai bằng chữ số thứ ba.",["Viết bằng code:",`z = y + 1
while not (z // 1000 == z % 10 and ...):
    z = z + 1
print(z)`]]},e18:{t:"Ma phương",tag:"tám tổng",story:"Một bức tường của lâu đài có một lưới 3 × 3 viên gạch số. Truyền thuyết kể rằng cánh cửa bí mật chỉ mở ra nếu lưới đó là một ma phương.",task:"Đọc chín số của lưới, theo từng hàng. In ra <b>YES</b> nếu mọi hàng, mọi cột và cả hai đường chéo đều có cùng một tổng. Nếu không, in ra <b>NO</b>.",inp:"Chín dòng, mỗi dòng một số, theo từng hàng (code ban đầu cho thấy lưới).",out:"YES hoặc NO.",lim:"−100 ≤ mỗi số ≤ 100",hints:["Có 8 đường cần kiểm tra: 3 hàng, 3 cột và 2 đường chéo. Tính tổng của hàng đầu tiên, rồi so sánh mọi đường khác với nó.",["Lưu tổng mục tiêu, rồi kiểm tra vài đường một lúc bằng <code>and</code>.",`s = a + b + c
ok = d + e + f == s and g + h + i == s
ok = ok and a + d + g == s and ...
ok = ok and a + e + i == s and ...
if ok:
    print("YES")
else:
    print("NO")`]],code:`# lưới số là:
#   a b c
#   d e f
#   g h i
a = int(input())
b = int(input())
c = int(input())
d = int(input())
e = int(input())
f = int(input())
g = int(input())
h = int(input())
i = int(input())
`},e19:{t:"Câu đố của Tôn Tử",tag:"các số dư cùng lúc",story:"Một câu đố cổ trên cổng lâu đài: “Đếm quân lính của ta theo nhóm ba thì dư <var>a</var>. Theo nhóm năm thì dư <var>b</var>. Theo nhóm bảy thì dư <var>c</var>. Ta có bao nhiêu quân lính?”",task:"Đọc <var>a</var>, <var>b</var> và <var>c</var>. In ra số dương nhỏ nhất chia cho 3 dư <var>a</var>, chia cho 5 dư <var>b</var>, và chia cho 7 dư <var>c</var>.",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.",out:"Một số nguyên.",lim:"0 ≤ a &lt; 3, 0 ≤ b &lt; 5, 0 ≤ c &lt; 7",hints:["Đáp án không bao giờ lớn hơn 3 × 5 × 7 = 105. Vậy bạn chỉ cần thử 1, 2, 3, … cho đến khi cả ba số dư đều đúng!",["Nối ba phép kiểm tra bằng <code>and</code>:",`x = 1
while not (x % 3 == a and x % 5 == b and ...):
    x = x + 1
print(x)`]]},e20:{t:"Quả cầu pha lê",tag:"CSC hay CSN?",story:"Quả cầu pha lê của lâu đài hiện lên ba con số. Nếu chúng là một cấp số cộng hoặc một cấp số nhân, quả cầu có thể đoán trước số tiếp theo.",task:"Đọc ba số. Nếu chúng tạo thành một cấp số cộng, in ra số hạng tiếp theo của nó. Nếu không, mà chúng tạo thành một cấp số nhân, in ra số hạng tiếp theo của nó (luôn là số nguyên). Nếu không phải cả hai, in ra <b>NONE</b>. (Ba số trong đó có số 0 thì không được tính là cấp số nhân.)",inp:"Ba dòng: <var>a</var>, <var>b</var>, <var>c</var>.",out:"Một số nguyên, hoặc NONE.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶",hints:["Kiểm tra cấp số cộng: <code>b - a == c - b</code>. Khi đó số hạng tiếp theo là <code>c + (c - b)</code>.","Kiểm tra cấp số nhân không cần phân số: <code>b * b == a * c</code>, giống như trong màn Xu hướng các ngôi sao. Công bội là c ÷ b, nên số hạng tiếp theo là c × c ÷ b. Hãy kiểm tra <var>b</var> khác 0 trước, vì không thể chia cho 0.",["Dùng <code>//</code> cho số hạng của cấp số nhân để nó được in ra dưới dạng số nguyên.",`if b - a == c - b:
    print(c + (c - b))
elif b != 0 and b * b == a * c:
    print(...)
else:
    print("NONE")`]]}};Object.assign(SOLS,{1:"CikiT1JFWiIodG5pcnAgICAgCjplc2xlCikiRVZJVEFHRU4iKHRuaXJwICAgIAo6MCA8IG4gZmlsZQopIkVWSVRJU09QIih0bmlycCAgICAKOjAgPiBuIGZpCikpKHR1cG5pKHRuaSA9IG4=",a1:"Cik2KHRuaXJwICAgIAo6ZXNsZQopMDEodG5pcnAgICAgCjo5NSA9PCBlZ2EgZmlsZQopNSh0bmlycCAgICAKOjIxID08IGVnYSBmaWxlCikwKHRuaXJwICAgIAo6NSA8IGVnYSBmaQopKSh0dXBuaSh0bmkgPSBlZ2E=",a2:"CikiRU5JRiIodG5pcnAgICAgCjplc2xlCikiR05JTlJBVyIodG5pcnAgICAgCjowMSA9PCBMIC0gcyBmaWxlCikiS08iKHRuaXJwICAgIAo6TCA9PCBzIGZpCikpKHR1cG5pKHRuaSA9IHMKKSkodHVwbmkodG5pID0gTA==",2:"CikiRERPIih0bmlycCAgICAKOmVzbGUKKSJORVZFIih0bmlycCAgICAKOjAgPT0gMiAlIG4gZmkKKSkodHVwbmkodG5pID0gbg==",a3:"CikiRUlUIih0bmlycCAgICAKOmVzbGUKKSJETk9DRVMiKHRuaXJwICAgIAo6YWQgPCBiZCBmaWxlCikiVFNSSUYiKHRuaXJwICAgIAo6YmQgPCBhZCBmaQopMDAxIC0gYihzYmEgPSBiZAopMDAxIC0gYShzYmEgPSBhZAopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",a4:"CikiWUFUUyIodG5pcnAgICAgCjplc2xlCiliIC0gYSAsIk5XT0QiKHRuaXJwICAgIAo6YSA8IGIgZmlsZQopYSAtIGIgLCJQVSIodG5pcnAgICAgCjphID4gYiBmaQopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",a5:"CikiTk1VVFVBIih0bmlycCAgICAKOmVzbGUKKSJSRU1NVVMiKHRuaXJwICAgIAo6OCA9PCBtIGZpbGUKKSJHTklSUFMiKHRuaXJwICAgIAo6NSA9PCBtIGZpbGUKKSJSRVROSVciKHRuaXJwICAgIAo6MiA9PCBtIHJvIDIxID09IG0gZmlsZQopIkVOT04iKHRuaXJwICAgIAo6MjEgPiBtIHJvIDEgPCBtIGZpCikpKHR1cG5pKHRuaSA9IG0=",3:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjowID09IGIgJSBhIGZpCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gYQ==",4:"CikiRiIodG5pcnAgICAgCjplc2xlCikiRCIodG5pcnAgICAgCjowNSA9PiBzIGZpbGUKKSJDIih0bmlycCAgICAKOjU2ID0+IHMgZmlsZQopIkIiKHRuaXJwICAgIAo6MDggPT4gcyBmaWxlCikiQSIodG5pcnAgICAgCjowOSA9PiBzIGZpCikpKHR1cG5pKHRuaSA9IHM=",a7:"CiljKHRuaXJwICAgIAo6ZXNsZQopYSh0bmlycCAgICAKOmIgPCBhIDwgYyBybyBjIDwgYSA8IGIgZmlsZQopYih0bmlycCAgICAKOmEgPCBiIDwgYyBybyBjIDwgYiA8IGEgZmkKKSkodHVwbmkodG5pID0gYwopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",a8:"CikiRE5PQ0VTIih0bmlycCAgICAKOmVzbGUKKSJUU1JJRiIodG5pcnAgICAgCjopMiA9PSBiIGRuYSAzID09IGEoIHJvICkxID09IGIgZG5hIDIgPT0gYSggcm8gKTMgPT0gYiBkbmEgMSA9PSBhKCBmaWxlCikiV0FSRCIodG5pcnAgICAgCjpiID09IGEgZmkKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",a16:"CikiRVRJSFciKHRuaXJwICAgIAo6ZXNsZQopIktDQUxCIih0bmlycCAgICAKOjAgPT0gMiAlIClyICsgYyggZmkKKSkodHVwbmkodG5pID0gcgopKSh0dXBuaSh0bmkgPSBj",5:"CikwMSAlICluKHNiYSh0bmlycAopKSh0dXBuaSh0bmkgPSBu",a6:"CikiVEhHSU4iICx0KHRuaXJwICAgIAo6ZXNsZQopIkdOSU5FVkUiICx0KHRuaXJwICAgIAo6MTIgPTwgdCA9PCA4MSBmaWxlCikiTk9PTlJFVEZBIiAsdCh0bmlycCAgICAKOjcxID08IHQgPTwgMjEgZmlsZQopIkdOSU5ST00iICx0KHRuaXJwICAgIAo6MTEgPTwgdCA9PCA1IGZpCjQyICUgKWsgKyBoKCA9IHQKKSkodHVwbmkodG5pID0gawopKSh0dXBuaSh0bmkgPSBo",a11:"CikzKHRuaXJwICAgICAgICAKOmVzbGUgICAgCikyKHRuaXJwICAgICAgICAKOjAgPiB5IGZpICAgIAo6ZXNsZQopNCh0bmlycCAgICAgICAgCjplc2xlICAgIAopMSh0bmlycCAgICAgICAgCjowID4geSBmaSAgICAKOjAgPiB4IGZpbGUKKSJTSVhBIih0bmlycCAgICAKOjAgPT0geSBybyAwID09IHggZmkKKSkodHVwbmkodG5pID0geQopKSh0dXBuaSh0bmkgPSB4",a12:"CikiRURJU05JIih0bmlycCAgICAKOmVzbGUKKSJSRURST0IiKHRuaXJwICAgIAo6SCA9PSB5IHJvIDAgPT0geSBybyBXID09IHggcm8gMCA9PSB4IGZpbGUKKSJFRElTVFVPIih0bmlycCAgICAKOkggPiB5IHJvIDAgPCB5IHJvIFcgPiB4IHJvIDAgPCB4IGZpCikpKHR1cG5pKHRuaSA9IHkKKSkodHVwbmkodG5pID0geAopKSh0dXBuaSh0bmkgPSBICikpKHR1cG5pKHRuaSA9IFc=",a9:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjphID4gYyArIGIgZG5hIGIgPiBjICsgYSBkbmEgYyA+IGIgKyBhIGZpCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",a10:"CikiRU5FTEFDUyIodG5pcnAgICAgCjplc2xlCikiU0VMRUNTT1NJIih0bmlycCAgICAKOmMgPT0gYSBybyBjID09IGIgcm8gYiA9PSBhIGZpbGUKKSJMQVJFVEFMSVVRRSIodG5pcnAgICAgCjpjID09IGIgPT0gYSBmaWxlCikiRU5PTiIodG5pcnAgICAgCjopYSA+IGMgKyBiIGRuYSBiID4gYyArIGEgZG5hIGMgPiBiICsgYSggdG9uIGZpCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",a13:"CikiTElBRiIodG5pcnAgICAgCjplc2xlCikiU1NBUCIodG5pcnAgICAgCjowMyA9PiB3b2wgZG5hIDA1MSA9PiBsYXRvdCBmaWxlCikiU1JPTk9IIih0bmlycCAgICAKOjA5ID0+IHdvbCBmaQopYyAsYiAsYShuaW0gPSB3b2wKYyArIGIgKyBhID0gbGF0b3QKKSkodHVwbmkodG5pID0gYwopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",a18:"CillcmFmKHRuaXJwCjIgKiBlcmFmID0gZXJhZiAgICAKOjYgPCBydW9oIHJvIDIyID0+IHJ1b2ggZmkKKTIgLSBtayggKiAyICsgMyA9IGVyYWYgICAgCjplc2xlCjMgPSBlcmFmICAgIAo6MiA9PCBtayBmaQopKSh0dXBuaSh0bmkgPSBydW9oCikpKHR1cG5pKHRuaSA9IG1r",a14:"CikiR05JSFRPTiIodG5pcnAgICAgCjplc2xlCikiVEhHSUFSVFMiKHRuaXJwICAgIAo6MiA9PSApYyAsYiAsYShuaW0gLSApYyAsYiAsYSh4YW0gZmlsZQopIlJJQVAiKHRuaXJwICAgIAo6YyA9PSBhIHJvIGMgPT0gYiBybyBiID09IGEgZmlsZQopIkVMUElSVCIodG5pcnAgICAgCjpjID09IGIgPT0gYSBmaQopKSh0dXBuaSh0bmkgPSBjCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gYQ==",a17:"CilpaCAsZGltICxvbCh0bmlycAppaCAtIG9sIC0gYyArIGIgKyBhID0gZGltCiljICxiICxhKHhhbSA9IGloCiljICxiICxhKG5pbSA9IG9sCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",a19:"CikxKHRuaXJwICAgIAo6ZXNsZQopMih0bmlycCAgICAKOmMgPT0gYSBmaWxlCikzKHRuaXJwICAgIAo6YiA9PSBhIGZpbGUKKSJFTk9OIih0bmlycCAgICAKOmMgPT0gYiA9PSBhIGZpCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",a15:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjopYyA8IGIgZG5hIGQgPCBhKCBybyApZCA8IGIgZG5hIGMgPCBhKCBmaQopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",a20:"CikiRU1BUyIodG5pcnAgICAgCjplc2xlCikiTkVCIih0bmlycCAgICAKOm5uYSA+IG5lYiBmaWxlCikiTk5BIih0bmlycCAgICAKOm5lYiA+IG5uYSBmaQpiICogYyA9IG5lYgpkICogYSA9IG5uYQopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",6:"CiluKHRuaXJwICAgIAo6ZXNsZQopInp6dUIiKHRuaXJwICAgIAo6MCA9PSA1ICUgbiBmaWxlCikienppRiIodG5pcnAgICAgCjowID09IDMgJSBuIGZpbGUKKSJ6enVCenppRiIodG5pcnAgICAgCjowID09IDUxICUgbiBmaQopKSh0dXBuaSh0bmkgPSBu",b1:"CilrICUgbiAsayAvLyBuKHRuaXJwCikpKHR1cG5pKHRuaSA9IGsKKSkodHVwbmkodG5pID0gbg==",b2:"CikiRkZPIih0bmlycCAgICAKOmVzbGUKKSJOTyIodG5pcnAgICAgCjoxID09IHMgZmkKcyAtIDEgPSBzICAgIAo6MSA9PSAyICUgcCBmaQopKSh0dXBuaSh0bmkgPSBwCikpKHR1cG5pKHRuaSA9IHM=",b3:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjoyID4gdyBkbmEgMCA9PSAyICUgdyBmaQopKSh0dXBuaSh0bmkgPSB3",7:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjowID09IDAwNCAlIHkgcm8gKTAgPSEgMDAxICUgeSBkbmEgMCA9PSA0ICUgeSggZmkKKSkodHVwbmkodG5pID0geQ==",b4:"CikwMSArIHIgLSBuKHRuaXJwICAgIAo6ZXNsZQopciAtIG4odG5pcnAgICAgCjo1IDwgciBmaQowMSAlIG4gPSByCikpKHR1cG5pKHRuaSA9IG4=",8:"CikxICsgayAvLyBuKHRuaXJwICAgIAo6ZXNsZQopayAvLyBuKHRuaXJwICAgIAo6MCA9PSBrICUgbiBmaQopKSh0dXBuaSh0bmkgPSBrCikpKHR1cG5pKHRuaSA9IG4=",b6:"CikyICUgdHNlciArIDIgLy8gdHNlciArIHNldmlmKHRuaXJwCjUgJSBuID0gdHNlcgo1IC8vIG4gPSBzZXZpZgopKSh0dXBuaSh0bmkgPSBu",b5:"CilrY2FiKHRuaXJwCmtjYWItID0ga2NhYiAgICAKOjAgPCBuIGZpCmggKyAwMSAqIHQgKyAwMDEgKiBvID0ga2NhYgowMSAlIG0gPSBvCjAxICUgMDEgLy8gbSA9IHQKMDAxIC8vIG0gPSBoCiluKHNiYSA9IG0KKSkodHVwbmkodG5pID0gbg==",9:"CilrICUgbiAtIGsgKyBuKHRuaXJwICAgIAo6ZXNsZQopbih0bmlycCAgICAKOjAgPT0gayAlIG4gZmkKKSkodHVwbmkodG5pID0gawopKSh0dXBuaSh0bmkgPSBu",b7:"CilzZHJhYyh0bmlycAoxICsgc2RyYWMgPSBzZHJhYyAgICAKOnAgJSBuID08IHggZmkKcCAvLyBuID0gc2RyYWMKKSkodHVwbmkodG5pID0geAopKSh0dXBuaSh0bmkgPSBwCikpKHR1cG5pKHRuaSA9IG4=",10:"CikiRU5PTiIodG5pcnAgICAgCjplc2xlCikiRE5PQ0VTIih0bmlycCAgICAKOjAgPT0gYiAlIG4gZmlsZQopIlRTUklGIih0bmlycCAgICAKOjAgPT0gYSAlIG4gZmlsZQopIkhUT0IiKHRuaXJwICAgIAo6MCA9PSBiICUgbiBkbmEgMCA9PSBhICUgbiBmaQopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGEKKSkodHVwbmkodG5pID0gbg==",b8:"CikxICsgayAlICkxIC0gbigodG5pcnAKKSkodHVwbmkodG5pID0gbgopKSh0dXBuaSh0bmkgPSBr",b9:"CikxICsgcyAlIHogLDEgKyBzIC8vIHoodG5pcnAKMSAtIHQgPSB6CikpKHR1cG5pKHRuaSA9IHQKKSkodHVwbmkodG5pID0gcw==",b10:"CilxICwxICsgcSAsMSArIHEodG5pcnAgICAgCjplc2xlCilxICxxICwxICsgcSh0bmlycCAgICAKOjEgPT0gciBmaWxlCilxICxxICxxKHRuaXJwICAgIAo6MCA9PSByIGZpCjMgJSBuID0gcgozIC8vIG4gPSBxCikpKHR1cG5pKHRuaSA9IG4=",11:"CildNyAlICkxIC0gZChbc3lhZCh0bmlycApdInlhZG51UyIgLCJ5YWRydXRhUyIgLCJ5YWRpckYiICwieWFkc3J1aFQiICwieWFkc2VuZGVXIiAsInlhZHNldVQiICwieWFkbm9NIlsgPSBzeWFkCikpKHR1cG5pKHRuaSA9IGQ=",b11:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjowID09IG4gJSBrIHJvIDAgPT0gbSAlIGsgZmkKKSkodHVwbmkodG5pID0gawopKSh0dXBuaSh0bmkgPSBtCikpKHR1cG5pKHRuaSA9IG4=",b12:"CiliICogMiAvLyBrIC0gYSAqIDIgLy8gKTEgKyBrKCh0bmlycAopKSh0dXBuaSh0bmkgPSBrCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gYQ==",b13:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjprbyBmaQowMSAlIDAxIC8vIG4gPT0gMDEgJSAwMDEgLy8gbiBkbmEgMDEgJSBuID09IDAwMDEgLy8gbiA9IGtvICAgIAo6ZXNsZQowMSAlIG4gPT0gMDAxIC8vIG4gPSBrbyAgICAKOjAwMDEgPCBuIGZpbGUKMDEgJSBuID09IDAxIC8vIG4gPSBrbyAgICAKOjAwMSA8IG4gZmlsZQpldXJUID0ga28gICAgCjowMSA8IG4gZmlsZQplc2xhRiA9IGtvICAgIAo6MCA8IG4gZmkKKSkodHVwbmkodG5pID0gbg==",b14:"CikpaWggKyAwMSAqIGRpbSArIDAwMSAqIG9sKC0odG5pcnAgICAgCjplc2xlCilvbCArIDAxICogZGltICsgMDAxICogaWgodG5pcnAgICAgCjowID4gbiBmaQpvbCAtIGloIC0gYyArIGIgKyBhID0gZGltCiljICxiICxhKG5pbSA9IG9sCiljICxiICxhKHhhbSA9IGloCjAxICUgbSA9IGMKMDEgJSAwMSAvLyBtID0gYgowMDEgLy8gbSA9IGEKKW4oc2JhID0gbQopKSh0dXBuaSh0bmkgPSBu",b15:"CikpMiAscihuaW0gKyAyICogc2tlZXcgLCk1IC0gciAsMCh4YW0gKyAyICogc2tlZXcodG5pcnAKNyAlIG4gPSByCjcgLy8gbiA9IHNrZWV3CikpKHR1cG5pKHRuaSA9IG4=",b16:"CikiU0VZIih0bmlycCAgICAKOmVzbGUKKSJPTiIodG5pcnAgICAgCjowID09IDcgJSBuIHJvIDAgPT0gNSAlIG4gcm8gMCA9PSAzICUgbiBybyAwID09IDIgJSBuIGZpbGUKKSJTRVkiKHRuaXJwICAgIAo6KTcgLDUgLDMgLDIoIG5pIG4gZmlsZQopIk9OIih0bmlycCAgICAKOjIgPCBuIGZpCikpKHR1cG5pKHRuaSA9IG4=",b17:"CiljKHRuaXJwCjQgKyBjID0gYyAgICAKOjAgPSEgMDA0ICUgYyBkbmEgMCA9PSAwMDEgJSBjIGZpCjQgJSB5IC0gNCArIHkgPSBjCikpKHR1cG5pKHRuaSA9IHk=",b18:"CiluIC0gMiAvLyApMSAtIG4oKHRuaXJwICAgIAo6ZXNsZQopMiAvLyBuKHRuaXJwICAgIAo6MCA9PSAyICUgbiBmaQopKSh0dXBuaSh0bmkgPSBu",b19:"Cil4KHRuaXJwCjEgKyB4ID0geCAgICAKOnIgPSEgayAlIHggZWxpaHcKbiA9IHgKKSkodHVwbmkodG5pID0gcgopKSh0dXBuaSh0bmkgPSBrCikpKHR1cG5pKHRuaSA9IG4=",b20:"CikxICsgNyAlICkxIC0gc3lhZCggLHN5YWQodG5pcnAKMSArIHN5YWQgPSBzeWFkICAgIAo6MCA9ISBwICUgbiBmaQpwIC8vIG4gPSBzeWFkCikpKHR1cG5pKHRuaSA9IHAKKSkodHVwbmkodG5pID0gbg==",12:"CikifWQyMDptbXs6fWQyMDpoeyJmKHRuaXJwCjA2ICUgbSA9IG1tCjA2IC8vIG0gPSBoCjA0NDEgJSApKSh0dXBuaSh0bmkgPSBt",13:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjpiIC0gYyA9PSBhIC0gYiBmaQopKSh0dXBuaSh0bmkgPSBjCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gYQ==",c1:"CilkICogMiArIGIgLGQgKyBiKHRuaXJwCmEgLSBiID0gZAopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",14:"CilkICogKTEgLSBuKCArIDFhKHRuaXJwCikpKHR1cG5pKHRuaSA9IG4KKSkodHVwbmkodG5pID0gZAopKSh0dXBuaSh0bmkgPSAxYQ==",c2:"CilzdHNvcCh0bmlycAoxICsgc3Rzb3AgPSBzdHNvcCAgICAKOjAgPSEgZCAlIEwgZmkKMSArIGQgLy8gTCA9IHN0c29wCikpKHR1cG5pKHRuaSA9IGQKKSkodHVwbmkodG5pID0gTA==",c3:"CilkICogKTEgLSBrKCArIGEodG5pcnAKMiAvLyApMSArIG4oID0gawopKSh0dXBuaSh0bmkgPSBuCikpKHR1cG5pKHRuaSA9IGQKKSkodHVwbmkodG5pID0gYQ==",c4:"CikpMSAtIG4oIC8vIClhIC0gYigodG5pcnAKKSkodHVwbmkodG5pID0gbgopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",15:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopMiAvLyApYyArIGEoKHRuaXJwICAgIAo6MCA9PSAyICUgKWMgKyBhKCBmaQopKSh0dXBuaSh0bmkgPSBjCikpKHR1cG5pKHRuaSA9IGE=",c5:"CilkICogKTEgLSB0bnVvYyggLSBhICx0bnVvYyh0bmlycApkIC8vICkxIC0gZCArIGEoID0gdG51b2MKKSkodHVwbmkodG5pID0gZAopKSh0dXBuaSh0bmkgPSBh",c6:"CikyIC8vIG4gKiApdHNhbCArIGEoICx0c2FsKHRuaXJwCmQgKiApMSAtIG4oICsgYSA9IHRzYWwKKSkodHVwbmkodG5pID0gbgopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGE=",c7:"CiluICogbih0bmlycAopKSh0dXBuaSh0bmkgPSBu",16:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjpiICsgYSA9PSBjICogMiBybyBjICsgYSA9PSBiICogMiBybyBjICsgYiA9PSBhICogMiBmaQopKSh0dXBuaSh0bmkgPSBjCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gYQ==",c8:"CikyIC8vICkxICsgYSAtIGIoICogKWIgKyBhKCh0bmlycAopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",c9:"CikxICsgZSAvLyApaCAtIEgoKHRuaXJwICAgIAo6ZXNsZQopMCh0bmlycCAgICAKOkggPiBoIGZpCikpKHR1cG5pKHRuaSA9IEgKKSkodHVwbmkodG5pID0gZQopKSh0dXBuaSh0bmkgPSBo",c10:"CikyIC8vICkxICsgbSggKiBtICogayh0bmlycAprIC8vIG4gPSBtCikpKHR1cG5pKHRuaSA9IGsKKSkodHVwbmkodG5pID0gbg==",c11:"CikpMSArIGsgKiAzKCAtIG0gLGsodG5pcnAgICAgCjMgLy8gKTEgLSBtKCA9IGsgICAgCjplc2xlCiltICwwKHRuaXJwICAgIAo6NCA8IG0gZmkKKSkodHVwbmkodG5pID0gbQ==",17:"CikiT04iKHRuaXJwICAgICAgICAKOmVzbGUgICAgCikxICsgZCAvLyBmZmlkICwiU0VZIih0bmlycCAgICAgICAgCjowID0+IGQgLy8gZmZpZCBkbmEgMCA9PSBkICUgZmZpZCBmaSAgICAKMWEgLSB4ID0gZmZpZCAgICAKOmVzbGUKKSJPTiIodG5pcnAgICAgICAgIAo6ZXNsZSAgICAKKSIxIFNFWSIodG5pcnAgICAgICAgIAo6MWEgPT0geCBmaSAgICAKOjAgPT0gZCBmaQopKSh0dXBuaSh0bmkgPSB4CikpKHR1cG5pKHRuaSA9IGQKKSkodHVwbmkodG5pID0gMWE=",c12:"CilkICxkICogKTEgLSBpKCAtIHgodG5pcnAKKWkgLSBqKCAvLyApeCAtIHkoID0gZAopKSh0dXBuaSh0bmkgPSB5CikpKHR1cG5pKHRuaSA9IGoKKSkodHVwbmkodG5pID0geAopKSh0dXBuaSh0bmkgPSBp",c13:"CilkICsgYyh0bmlycCAgICAKOmVzbGUKKWQgKyBiKHRuaXJwICAgIAo6ZCAqIDIgPT0gYiAtIGMgZmlsZQopZCArIGEodG5pcnAgICAgCjpkICogMiA9PSBhIC0gYiBmaQo0IC8vIClhIC0gZSggPSBkCikpKHR1cG5pKHRuaSA9IGUKKSkodHVwbmkodG5pID0gYwopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",c14:"Cil5YWQodG5pcnAKZCArIHNwYWwgPSBzcGFsICAgIAoxICsgeWFkID0geWFkICAgIAo6VCA8IHNwYWwgZWxpaHcKYSA9IHNwYWwKMSA9IHlhZAopKSh0dXBuaSh0bmkgPSBUCikpKHR1cG5pKHRuaSA9IGQKKSkodHVwbmkodG5pID0gYQ==",c15:"CilrZWV3KHRuaXJwCmV2YXMgKyBsYXRvdCA9IGxhdG90ICAgIApkICsgZXZhcyA9IGV2YXMgICAgCjEgKyBrZWV3ID0ga2VldyAgICAKOlAgPCBsYXRvdCBlbGlodwphID0gbGF0b3QKYSA9IGV2YXMKMSA9IGtlZXcKKSkodHVwbmkodG5pID0gUAopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGE=",c16:"Cil5YWQodG5pcnAKdiAtIHNvcCA9IHNvcCAgICAKa2FlcmIgICAgICAgIAo6aCA9PiBzb3AgZmkgICAgCnUgKyBzb3AgPSBzb3AgICAgCjEgKyB5YWQgPSB5YWQgICAgCjpldXJUIGVsaWh3CjAgPSB5YWQKMCA9IHNvcAopKSh0dXBuaSh0bmkgPSB2CikpKHR1cG5pKHRuaSA9IHUKKSkodHVwbmkodG5pID0gaA==",c17:"Cil0c2FsICwxICsgbiAtIHRzYWwodG5pcnAKMiAvLyApMSArIG4oICogbiA9IHRzYWwKKSkodHVwbmkodG5pID0gbg==",c18:"CikyIC8vIG4odG5pcnAgICAgCjplc2xlCikyIC8vICkxICsgbigodG5pcnAgICAgCjowID09IDIgJSBhIGZpbGUKKTAodG5pcnAgICAgICAgIAo6ZXNsZSAgICAKKW4odG5pcnAgICAgICAgIAo6MCA9PSAyICUgYSBmaSAgICAKOjAgPT0gMiAlIGQgZmkKKSkodHVwbmkodG5pID0gbgopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGE=",c19:"CiluIC8vIClhcnR4ZSAtIFMoKHRuaXJwCjIgLy8gKTEgLSBuKCAqIG4gKiBkID0gYXJ0eGUKKSkodHVwbmkodG5pID0gUwopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IG4=",c20:"CikiRUlUIih0bmlycCAgICAKOmVzbGUKKSJORUIiKHRuaXJwICAgIAo6bm5hID4gbmViIGZpbGUKKSJOTkEiKHRuaXJwICAgIAo6bmViID4gbm5hIGZpCmIgKiBuID0gbmViCjIgLy8gKWQgKiApMSAtIG4oICsgYSAqIDIoICogbiA9IG5uYQopKSh0dXBuaSh0bmkgPSBuCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gZAopKSh0dXBuaSh0bmkgPSBh",18:"CikyIC8vIClkICogKTEgLSBuKCArIDFhICogMiggKiBuKHRuaXJwCikpKHR1cG5pKHRuaSA9IG4KKSkodHVwbmkodG5pID0gZAopKSh0dXBuaSh0bmkgPSAxYQ==",19:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjpjICogYSA9PSBiICogYiBkbmEgMCA9ISBiIGZpCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",d1:"Cil4KHRuaXJwCjIgKiB4ID0geCAgICAKOiluKGVnbmFyIG5pIHJ1b2ggcm9mCmEgPSB4CikpKHR1cG5pKHRuaSA9IG4KKSkodHVwbmkodG5pID0gYQ==",d2:"CilxICogYyAsYyh0bmlycApxICogYiA9IGMKYSAvLyBiID0gcQopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",20:"CikpMSAtIG4oICoqIHEgKiAxYSh0bmlycAopKSh0dXBuaSh0bmkgPSBuCikpKHR1cG5pKHRuaSA9IHEKKSkodHVwbmkodG5pID0gMWE=",d3:"CilsYXRvdCAsc25pYXJnKHRuaXJwCnNuaWFyZyArIGxhdG90ID0gbGF0b3QgICAgCjIgKiBzbmlhcmcgPSBzbmlhcmcgICAgCjopMSArIG4gLDIoZWduYXIgbmkgZXJhdXFzIHJvZgoxID0gbGF0b3QKMSA9IHNuaWFyZwopKSh0dXBuaSh0bmkgPSBu",d4:"CikiRU1BUyIodG5pcnAgICAgCjplc2xlCikiTldPRCIodG5pcnAgICAgCjphIDwgYiBmaWxlCikiUFUiKHRuaXJwICAgIAo6YSA+IGIgZmlsZQopIkdBWkdJWiIodG5pcnAgICAgCjowIDwgYiAqIGEgZmlsZQopIkVOT04iKHRuaXJwICAgIAo6YyAqIGEgPSEgYiAqIGIgcm8gMCA9PSBiIGZpCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",d5:"CikxIC0gbiAsc2RudW9yKHRuaXJwCjEgKyBzZG51b3IgPSBzZG51b3IgICAgCjIgLy8gc21hZXQgPSBzbWFldCAgICAKOjEgPiBzbWFldCBlbGlodwpuID0gc21hZXQKMCA9IHNkbnVvcgopKSh0dXBuaSh0bmkgPSBu",21:"CikpMSAtIHEoIC8vICkxIC0gbiAqKiBxKCAqIDFhKHRuaXJwICAgIAo6ZXNsZQopbiAqIDFhKHRuaXJwICAgIAo6MSA9PSBxIGZpCikpKHR1cG5pKHRuaSA9IG4KKSkodHVwbmkodG5pID0gcQopKSh0dXBuaSh0bmkgPSAxYQ==",d6:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopbSAsIlNFWSIodG5pcnAgICAgCjoxID09IHggZmkKMSArIG0gPSBtICAgIApxIC8vIHggPSB4ICAgIAo6MCA9PSBxICUgeCBkbmEgMSA+IHggZWxpaHcKMCA9IG0KKSkodHVwbmkodG5pID0gcQopKSh0dXBuaSh0bmkgPSB4",d7:"CiluICxzdHVjKHRuaXJwCjEgKyBzdHVjID0gc3R1YyAgICAKMiAvLyBuID0gbiAgICAKOjAgPT0gMiAlIG4gZWxpaHcKMCA9IHN0dWMKKSkodHVwbmkodG5pID0gbg==",22:"CikiRU5PTiIodG5pcnAgICAgCjplc2xlCikiUEciKHRuaXJwICAgIAo6cGcgZmlsZQopIlBBIih0bmlycCAgICAKOnBhIGZpbGUKKSJIVE9CIih0bmlycCAgICAKOnBnIGRuYSBwYSBmaQpjICogYSA9PSBiICogYiBkbmEgMCA9ISBiID0gcGcKYiAtIGMgPT0gYSAtIGIgPSBwYQopKSh0dXBuaSh0bmkgPSBjCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gYQ==",d8:"CilzcnVvaCh0bmlycAoxICsgc3J1b2ggPSBzcnVvaCAgICAKMiAqIGEgPSBhICAgIAo6VCA8IGEgZWxpaHcKMCA9IHNydW9oCikpKHR1cG5pKHRuaSA9IFQKKSkodHVwbmkodG5pID0gYQ==",d9:"CiltKHRuaXJwCjAxIC8vIG0gKyBtID0gbSAgICAKOil5KGVnbmFyIG5pIHJhZXkgcm9mCikpKHR1cG5pKHRuaSA9IHkKKSkodHVwbmkodG5pID0gbQ==",d10:"Cil4KHRuaXJwCnEgLy8geCA9IHggICAgCjopMSAtIG4oZWduYXIgbmkgdGhnaW4gcm9mCikpKHR1cG5pKHRuaSA9IG4KKSkodHVwbmkodG5pID0gcQopKSh0dXBuaSh0bmkgPSB4",23:"CikiT04iKHRuaXJwICAgICAgICAKOmVzbGUgICAgCiliKHRuaXJwICAgICAgICAKOnAgPT0gYiAqIGIgZmkgICAgCilwKHRycXNpLmh0YW0gPSBiICAgIAo6ZXNsZQopIk9OIih0bmlycCAgICAKOjAgPTwgcCBmaQpjICogYSA9IHAKKSkodHVwbmkodG5pID0gYwopKSh0dXBuaSh0bmkgPSBhCmh0YW0gdHJvcG1p",d11:"CilsYXRvdCh0bmlycAp3ZW4gKyBsYXRvdCA9IGxhdG90ICAgIApxICogd2VuID0gd2VuICAgIAo6KW4oZWduYXIgbmkgZXR1bmltIHJvZgoxID0gbGF0b3QKMSA9IHdlbgopKSh0dXBuaSh0bmkgPSBuCikpKHR1cG5pKHRuaSA9IHE=",d12:"CilwKHRuaXJwCjIgKiBwID0gcCAgICAKOm4gPTwgMiAqIHAgZWxpaHcKMSA9IHAKKSkodHVwbmkodG5pID0gbg==",d14:"CikiRVZJVElTT1AiKHRuaXJwICAgIAo6ZXNsZQopIkVWSVRBR0VOIih0bmlycCAgICAKOmV2aXRhZ2VuIGZpbGUKKSJPUkVaIih0bmlycCAgICAKOikxID4gbiBkbmEgMCA9PSBxKCBybyAwID09IGEgZmkKZXZpdGFnZW4gdG9uID0gZXZpdGFnZW4gICAgCjoxID09IDIgJSApMSAtIG4oIGRuYSAwIDwgcSBmaQowIDwgYSA9IGV2aXRhZ2VuCikpKHR1cG5pKHRuaSA9IG4KKSkodHVwbmkodG5pID0gcQopKSh0dXBuaSh0bmkgPSBh",d13:"Cik2KHRuaXJwICAgIAo6ZXNsZQopOCh0bmlycCAgICAKOjMgPT0gciBmaWxlCik0KHRuaXJwICAgIAo6MiA9PSByIGZpbGUKKTIodG5pcnAgICAgCjoxID09IHIgZmlsZQopMSh0bmlycCAgICAKOjAgPT0gbiBmaQo0ICUgbiA9IHIKKSkodHVwbmkodG5pID0gbg==",d15:"Cil5YWQodG5pcnAKMSAtIHlhZCA9IHlhZCAgICAKMiAvLyBtID0gbSAgICAKOjEgPiBtIGVsaWh3Cm4gPSB5YWQKKSkodHVwbmkodG5pID0gbQopKSh0dXBuaSh0bmkgPSBu",d16:"CilldHVuaW0odG5pcnAKMSArIGV0dW5pbSA9IGV0dW5pbSAgICAKMyAqIGIgPSBiICAgIAoyICogYSA9IGEgICAgCjphID08IGIgZWxpaHcKMCA9IGV0dW5pbQopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",d17:"Cil0c2lkICxzZWNudW9iKHRuaXJwCjIgLy8gYiA9IGIgICAgCmIgKiAyICsgdHNpZCA9IHRzaWQgICAgCjEgKyBzZWNudW9iID0gc2VjbnVvYiAgICAKOjAgPiBiIGVsaWh3CjIgLy8gaCA9IGIKaCA9IHRzaWQKMCA9IHNlY251b2IKKSkodHVwbmkodG5pID0gaA==",d18:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopc29wKHRuaXJwICAgIAo6eCA9PSB0IGZpCjEgKyBzb3AgPSBzb3AgICAgCnEgKiB0ID0gdCAgICAKOnggPCB0IGVsaWh3CjEgPSBzb3AKYSA9IHQKKSkodHVwbmkodG5pID0geAopKSh0dXBuaSh0bmkgPSBxCikpKHR1cG5pKHRuaSA9IGE=",d19:"CilzbmlvYyh0bmlycAoyIC8vIG4gPSBuICAgIAoyICUgbiArIHNuaW9jID0gc25pb2MgICAgCjowID4gbiBlbGlodwowID0gc25pb2MKKSkodHVwbmkodG5pID0gbg==",d20:"CilzZXZvbSh0bmlycAoxICsgc2V2b20gPSBzZXZvbSAgICAKMiAvLyBuID0gbiAgICAgICAgCjplc2xlICAgIAoxIC0gbiA9IG4gICAgICAgIAo6MSA9PSAyICUgbiBmaSAgICAKOjEgPiBuIGVsaWh3CjAgPSBzZXZvbQopKSh0dXBuaSh0bmkgPSBu",24:"CikiRUlUIih0bmlycCAgICAKOmVzbGUKKSJCIih0bmlycCAgICAKOkEgPiBCIGZpbGUKKSJBIih0bmlycCAgICAKOkIgPiBBIGZpCikxIC0gbiggKiogcSAqIGIgPSBCCmQgKiApMSAtIG4oICsgYSA9IEEKKSkodHVwbmkodG5pID0gbgopKSh0dXBuaSh0bmkgPSBxCikpKHR1cG5pKHRuaSA9IGIKKSkodHVwbmkodG5pID0gZAopKSh0dXBuaSh0bmkgPSBh",e1:"Cik0KHRuaXJwICAgIAo6ZXNsZQopMyh0bmlycCAgICAKOnRuYXcgPT0gMiAlIGMgZmlsZQopMih0bmlycCAgICAKOnRuYXcgPT0gMiAlIGIgZmlsZQopMSh0bmlycCAgICAKOnRuYXcgPT0gMiAlIGEgZmkKMSA9IHRuYXcgICAgCjplc2xlCjAgPSB0bmF3ICAgIAo6MSA9PSBzbmV2ZSBmaQoxICsgc25ldmUgPSBzbmV2ZSAgICAKOjAgPT0gMiAlIGQgZmkKMSArIHNuZXZlID0gc25ldmUgICAgCjowID09IDIgJSBjIGZpCjEgKyBzbmV2ZSA9IHNuZXZlICAgIAo6MCA9PSAyICUgYiBmaQoxICsgc25ldmUgPSBzbmV2ZSAgICAKOjAgPT0gMiAlIGEgZmkKMCA9IHNuZXZlCikpKHR1cG5pKHRuaSA9IGQKKSkodHVwbmkodG5pID0gYwopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",e2:"CikyKHRuaXJwICAgIAo6ZXNsZQopMSh0bmlycCAgICAKOjJ5ID09IDF5IHJvIDJ4ID09IDF4IGZpbGUKKTAodG5pcnAgICAgCjoyeSA9PSAxeSBkbmEgMnggPT0gMXggZmkKKSkodHVwbmkodG5pID0gMnkKKSkodHVwbmkodG5pID0gMngKKSkodHVwbmkodG5pID0gMXkKKSkodHVwbmkodG5pID0gMXg=",25:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjowID09IHMgJSBuIGRuYSAwID0hIHMgZmkKMDEgJSBtICsgMDEgJSAwMSAvLyBtICsgMDAxIC8vIG0gPSBzCiluKHNiYSA9IG0KKSkodHVwbmkodG5pID0gbg==",e3:"CikpKTF5IC0gMnkoc2JhICwpMXggLSAyeChzYmEoeGFtKHRuaXJwCikpKHR1cG5pKHRuaSA9IDJ5CikpKHR1cG5pKHRuaSA9IDJ4CikpKHR1cG5pKHRuaSA9IDF5CikpKHR1cG5pKHRuaSA9IDF4",e4:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjopMSA9PSB5ZCBkbmEgMiA9PSB4ZCggcm8gKTIgPT0geWQgZG5hIDEgPT0geGQoIGZpCikxeSAtIDJ5KHNiYSA9IHlkCikxeCAtIDJ4KHNiYSA9IHhkCikpKHR1cG5pKHRuaSA9IDJ5CikpKHR1cG5pKHRuaSA9IDJ4CikpKHR1cG5pKHRuaSA9IDF5CikpKHR1cG5pKHRuaSA9IDF4",e6:"CikpM3ggLDJ4ICwxeChuaW0gLSApM3ggLDJ4ICwxeCh4YW0odG5pcnAKKSkodHVwbmkodG5pID0gM3gKKSkodHVwbmkodG5pID0gMngKKSkodHVwbmkodG5pID0gMXg=",e7:"Cilnbm9sYSAqIHNzb3JjYSh0bmlycAphIC8vICkxIC0gYSArIG0oID0gZ25vbGEKYSAvLyApMSAtIGEgKyBuKCA9IHNzb3JjYQopKSh0dXBuaSh0bmkgPSBhCikpKHR1cG5pKHRuaSA9IG0KKSkodHVwbmkodG5pID0gbg==",26:"CilrIC8vICkxIC0gTCggLSBrIC8vIFIodG5pcnAKKSkodHVwbmkodG5pID0gawopKSh0dXBuaSh0bmkgPSBSCikpKHR1cG5pKHRuaSA9IEw=",e5:"CikyKHRuaXJwICAgIAo6ZXNsZQopMSh0bmlycCAgICAKOikxeSAtIDJ5KHNiYSA9PSApMXggLSAyeChzYmEgZmlsZQopIlJFVkVOIih0bmlycCAgICAKOjIgJSApMnkgKyAyeCggPSEgMiAlICkxeSArIDF4KCBmaWxlCikwKHRuaXJwICAgIAo6MnkgPT0gMXkgZG5hIDJ4ID09IDF4IGZpCikpKHR1cG5pKHRuaSA9IDJ5CikpKHR1cG5pKHRuaSA9IDJ4CikpKHR1cG5pKHRuaSA9IDF5CikpKHR1cG5pKHRuaSA9IDF4",e8:"CikxMyh0bmlycCAgICAKOmVzbGUKKTAzKHRuaXJwICAgIAo6MTEgPT0gbSBybyA5ID09IG0gcm8gNiA9PSBtIHJvIDQgPT0gbSBmaWxlCik4Mih0bmlycCAgICAgICAgCjplc2xlICAgIAopOTIodG5pcnAgICAgICAgIAo6MCA9PSAwMDQgJSB5IHJvICkwID0hIDAwMSAlIHkgZG5hIDAgPT0gNCAlIHkoIGZpICAgIAo6MiA9PSBtIGZpCikpKHR1cG5pKHRuaSA9IHkKKSkodHVwbmkodG5pID0gbQ==",e9:"CikxICsgeSAsMSAsMSh0bmlycCAgICAKOmVzbGUKKXkgLDEgKyBtICwxKHRuaXJwICAgIAo6MjEgPCBtIGZpbGUKKXkgLG0gLDEgKyBkKHRuaXJwICAgIAo6dHNhbCA8IGQgZmkKMTMgPSB0c2FsICAgIAo6ZXNsZQowMyA9IHRzYWwgICAgCjoxMSA9PSBtIHJvIDkgPT0gbSBybyA2ID09IG0gcm8gNCA9PSBtIGZpbGUKODIgPSB0c2FsICAgICAgICAKOmVzbGUgICAgCjkyID0gdHNhbCAgICAgICAgCjowID09IDAwNCAlIHkgcm8gKTAgPSEgMDAxICUgeSBkbmEgMCA9PSA0ICUgeSggZmkgICAgCjoyID09IG0gZmkKKSkodHVwbmkodG5pID0geQopKSh0dXBuaSh0bmkgPSBtCikpKHR1cG5pKHRuaSA9IGQ=",e10:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjoycyA9PSAxcyBmaQowMSAlIHRoZ2lyICsgMDEgJSAwMSAvLyB0aGdpciArIDAwMSAvLyB0aGdpciA9IDJzCjAxICUgdGZlbCArIDAxICUgMDEgLy8gdGZlbCArIDAwMSAvLyB0ZmVsID0gMXMKMDAwMSAlIG4gPSB0aGdpcgowMDAxIC8vIG4gPSB0ZmVsCikpKHR1cG5pKHRuaSA9IG4=",27:"CilrICUgdCAsIk9OIih0bmlycCAgICAKOmVzbGUKKWsgLy8gdCAsIlNFWSIodG5pcnAgICAgCjowID09IGsgJSB0IGZpCjIgLy8gKTEgKyBuKCAqIG4gPSB0CikpKHR1cG5pKHRuaSA9IGsKKSkodHVwbmkodG5pID0gbg==",e11:"CikwKHRuaXJwICAgIAo6ZXNsZQopcyAtIDMxKHRuaXJwICAgIAo6MjEgPTwgcyA9PCA4IGZpbGUKKTEgLSBzKHRuaXJwICAgIAo6NyA9PCBzID08IDIgZmkKKSkodHVwbmkodG5pID0gcw==",e12:"CikxICsgKTEgLSBuKCAqIGsodG5pcnAKKSkodHVwbmkodG5pID0gbgopKSh0dXBuaSh0bmkgPSBr",e14:"Cil3ZSArIHNuKHRuaXJwICAgIAo6ZXNsZQopIkVNT0giKHRuaXJwICAgIAo6MCA9PSB3ZSArIHNuIGZpCil3IC0gZShzYmEgPSB3ZQopcyAtIG4oc2JhID0gc24KKSkodHVwbmkodG5pID0gdwopKSh0dXBuaSh0bmkgPSBlCikpKHR1cG5pKHRuaSA9IHMKKSkodHVwbmkodG5pID0gbg==",e13:"CikiU1JJQVRTIih0bmlycCAgICAKOmVzbGUKKSJST1RBVkVMRSIodG5pcnAgICAgCjprbGF3ID08IHRmaWwgZmkKM3QgKiAzICsgMnQgKiApKXkgLSB4KHNiYSArICl4IC0geihzYmEoID0gdGZpbAoxdCAqICl5IC0geChzYmEgPSBrbGF3CikpKHR1cG5pKHRuaSA9IDN0CikpKHR1cG5pKHRuaSA9IDJ0CikpKHR1cG5pKHRuaSA9IDF0CikpKHR1cG5pKHRuaSA9IHoKKSkodHVwbmkodG5pID0geQopKSh0dXBuaSh0bmkgPSB4",e15:"CikyIC8vICkxIC0gZG8oICogZG8gKyAyIC8vICkxIC0gdmUoICogdmUodG5pcnAKMiAvLyApMSArIG4oID0gZG8KMiAvLyBuID0gdmUKKSkodHVwbmkodG5pID0gbg==",28:"CikiUkVWRU4iKHRuaXJwICAgICAgICAKOmVzbGUgICAgCilkZWVwcyAvLyBwYWcodG5pcnAgICAgICAgIAo6MCA9PiBkZWVwcyAvLyBwYWcgZG5hIDAgPT0gZGVlcHMgJSBwYWcgZmkgICAgCmUgLSBkID0gZGVlcHMgICAgCmEgLSBiID0gcGFnICAgIAo6ZXNsZQopIlJFVkVOIih0bmlycCAgICAgICAgCjplc2xlICAgIAopMCh0bmlycCAgICAgICAgCjpiID09IGEgZmkgICAgCjplID09IGQgZmkKKSkodHVwbmkodG5pID0gZQopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGQKKSkodHVwbmkodG5pID0gYQ==",e16:"CikxIC0gayh0bmlycAoxICsgayA9IGsgICAgCjpuID08IGsgKiBrIGVsaWh3CjEgPSBrCikpKHR1cG5pKHRuaSA9IG4=",e17:"Cil6KHRuaXJwCjEgKyB6ID0geiAgICAKOikwMSAlIDAxIC8vIHogPT0gMDEgJSAwMDEgLy8geiBkbmEgMDEgJSB6ID09IDAwMDEgLy8geiggdG9uIGVsaWh3CjEgKyB5ID0gegopKSh0dXBuaSh0bmkgPSB5",e18:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjprbyBmaQpzID09IGcgKyBlICsgYyBkbmEgcyA9PSBpICsgZSArIGEgZG5hIGtvID0ga28KcyA9PSBpICsgZiArIGMgZG5hIHMgPT0gaCArIGUgKyBiIGRuYSBzID09IGcgKyBkICsgYSBkbmEga28gPSBrbwpzID09IGkgKyBoICsgZyBkbmEgcyA9PSBmICsgZSArIGQgPSBrbwpjICsgYiArIGEgPSBzCikpKHR1cG5pKHRuaSA9IGkKKSkodHVwbmkodG5pID0gaAopKSh0dXBuaSh0bmkgPSBnCikpKHR1cG5pKHRuaSA9IGYKKSkodHVwbmkodG5pID0gZQopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",29:"CikiT04iKHRuaXJwICAgIAo6ZXNsZQopIlNFWSIodG5pcnAgICAgCjopMCA9PSAzICUgKTAxIC0gbiggZG5hIDAxID0+IG4oIHJvICkwID09IDMgJSApNSAtIG4oIGRuYSA1ID0+IG4oIHJvICkwID09IDMgJSBuIGRuYSAwID0+IG4oIGZpCikpKHR1cG5pKHRuaSA9IG4=",e19:"Cil4KHRuaXJwCjEgKyB4ID0geCAgICAKOiljID09IDcgJSB4IGRuYSBiID09IDUgJSB4IGRuYSBhID09IDMgJSB4KCB0b24gZWxpaHcKMSA9IHgKKSkodHVwbmkodG5pID0gYwopKSh0dXBuaSh0bmkgPSBiCikpKHR1cG5pKHRuaSA9IGE=",e20:"CikiRU5PTiIodG5pcnAgICAgCjplc2xlCiliIC8vIGMgKiBjKHRuaXJwICAgIAo6YyAqIGEgPT0gYiAqIGIgZG5hIDAgPSEgYiBmaWxlCikpYiAtIGMoICsgYyh0bmlycCAgICAKOmIgLSBjID09IGEgLSBiIGZpCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh",30:"CikiRU5PTiIodG5pcnAgICAgCjplc2xlCikiUEciKHRuaXJwICAgIAo6cGcgZmlsZQopIlBBIih0bmlycCAgICAKOnBhIGZpbGUKKSJIVE9CIih0bmlycCAgICAKOnBnIGRuYSBwYSBmaQpiICogYiAqIGIgPT0gZCAqIGEgKiBhIGRuYSBiICogYiA9PSBjICogYSA9IHBnICAgIAo6ZXNsZQowID09IGQgZG5hIDAgPT0gYyBkbmEgMCA9PSBiID0gcGcgICAgCjowID09IGEgZmkKYyAtIGQgPT0gYiAtIGMgPT0gYSAtIGIgPSBwYQopKSh0dXBuaSh0bmkgPSBkCikpKHR1cG5pKHRuaSA9IGMKKSkodHVwbmkodG5pID0gYgopKSh0dXBuaSh0bmkgPSBh"});const OLDL=[{t:"Sign Spotter",tag:"if · elif · else",story:"Bit the robot guards the meadow gate. Every number that walks in needs a label.",task:"Read a whole number <var>n</var>. Print <b>POSITIVE</b> if <var>n</var> is greater than 0, <b>NEGATIVE</b> if it is less than 0, and <b>ZERO</b> if it is exactly 0.",inp:"One line with the integer <var>n</var>.",out:"One word: POSITIVE, NEGATIVE or ZERO.",lim:"−10⁹ ≤ n ≤ 10⁹",ex:["5 is greater than 0.","−3 is less than 0."],hints:["You need three branches: <code>if</code>, <code>elif</code> and <code>else</code>.","The <code>else</code> branch catches whatever is left. Here that can only be 0."],code:`n = int(input())
if n > 0:
    print("POSITIVE")
# add an elif for negative numbers
# and an else for zero
`},{t:"Even Steven",tag:"remainder %",story:"Steven the snail only steps on even-numbered stones. Help him check each stone.",task:"Read an integer <var>n</var>. Print <b>EVEN</b> if <var>n</var> is divisible by 2, otherwise print <b>ODD</b>.",inp:"One integer <var>n</var>.",out:"EVEN or ODD.",lim:"−10¹⁸ ≤ n ≤ 10¹⁸",ex:["4 ÷ 2 = 2 with remainder 0.","7 ÷ 2 = 3 with remainder 1."],hints:["<code>n % 2</code> is the remainder when <var>n</var> is divided by 2.","Is 0 even? Yes! <code>0 % 2</code> is 0."],code:`n = int(input())
# n % 2 is the remainder after dividing by 2
`},{t:"Divisible Door",tag:"remainder %",story:"This door only opens if the first number can be split into equal groups of the second number.",task:"Read integers <var>a</var> and <var>b</var>. Print <b>YES</b> if <var>a</var> is divisible by <var>b</var> (the remainder is 0), otherwise print <b>NO</b>.",inp:"Two lines: <var>a</var>, then <var>b</var>.",out:"YES or NO.",lim:"−10⁹ ≤ a, b ≤ 10⁹ and b ≠ 0",ex:["12 = 3 groups of 4.","7 ÷ 3 leaves 1 over."],hints:["<var>a</var> is divisible by <var>b</var> when <code>a % b == 0</code>.","Watch the order: <var>a</var> divided by <var>b</var>, not the other way round. And 0 is divisible by every number."],code:`a = int(input())
b = int(input())
# YES if a is divisible by b
`},{t:"Grade Robot",tag:"elif chains",story:"The school robot turns test scores into grades, but its program fell into a puddle.",task:"Read a score <var>s</var>. Print <b>A</b> if s ≥ 90, <b>B</b> if s ≥ 80, <b>C</b> if s ≥ 65, <b>D</b> if s ≥ 50, otherwise <b>F</b>. Wrong answers cost points, so a score can be below 0.",inp:"One integer <var>s</var>.",out:"One capital letter.",lim:"−100 ≤ s ≤ 100",ex:["95 is at least 90.","72 is at least 65 but less than 80."],hints:["Check the best grade first. Once an <code>if</code> is true, every <code>elif</code> below it is skipped.","Exactly 90 is an A. Use <code>&gt;=</code> (greater than or equal), not <code>&gt;</code>."],code:`s = int(input())
`},{t:"Last Digit",tag:"negatives",story:"The meadow message-bird can carry only one digit. Send it the last digit of each number.",task:"Read an integer <var>n</var> and print its last digit. For a negative number, use the digit you see at its end: the last digit of −123 is 3.",inp:"One integer <var>n</var>.",out:"One digit from 0 to 9.",lim:"−10¹⁸ ≤ n ≤ 10¹⁸",ex:["1234 ends with 4.","−56 ends with 6."],hints:["<code>n % 10</code> gives the last digit of a positive number.","In Python <code>-123 % 10</code> is 7, not 3! Make the number positive first with <code>abs(n)</code>."],code:`n = int(input())
`},{t:"FizzBuzz Gate",tag:"boss · order matters",boss:1,story:"The meadow’s last gate speaks a strange language. Learn its words to pass!",task:"Read an integer <var>n</var>. Print <b>FizzBuzz</b> if it is divisible by both 3 and 5, <b>Fizz</b> if only by 3, <b>Buzz</b> if only by 5. Otherwise print the number itself.",inp:"One integer <var>n</var>.",out:"FizzBuzz, Fizz, Buzz or the number.",lim:"−10⁹ ≤ n ≤ 10⁹",ex:["9 is divisible by 3 but not by 5.","15 is divisible by 3 and by 5."],hints:["Order matters! 15 is divisible by 3 too, so check “both” before “only 3”.","Divisible by 3 and by 5 means divisible by 15. Zero is divisible by everything."],code:`n = int(input())
`},{t:"Leap Year Oasis",tag:"and · or",story:"The desert calendar adds a bonus day, February 29, in leap years. Which years get it? Before year 1 come the years 0, −1, −2 and so on.",task:"Read a year <var>y</var>. Print <b>YES</b> if it is a leap year, otherwise <b>NO</b>. A leap year is divisible by 4 but not by 100 — or it is divisible by 400.",inp:"One integer <var>y</var>.",out:"YES or NO.",lim:"−10⁹ ≤ y ≤ 10⁹",ex:["2024 is divisible by 4 and not by 100.","2023 is not divisible by 4."],hints:["Join conditions with <code>and</code> and <code>or</code>. Brackets help: <code>(A and B) or C</code>.","1900 is divisible by 4 and by 100 but not by 400, so it is NOT a leap year. 2000 is."],code:`y = int(input())
`},{t:"Camel Caravan",tag:"rounding up",story:"<var>n</var> travelers want to cross the desert, and one camel carries at most <var>k</var> of them.",task:"Read <var>n</var> and <var>k</var>. Print the smallest number of camels that can carry all the travelers.",inp:"Two lines: <var>n</var>, then <var>k</var>.",out:"One integer.",lim:"0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",ex:["3 full camels carry 9; the 10th traveler needs a 4th camel.","3 camels carry exactly 12."],hints:["<code>n // k</code> camels are completely full. If someone is left over (<code>n % k</code> is not 0) you need one more.","No travelers means no camels!"],code:`n = int(input())
k = int(input())
`},{t:"Next Oasis",tag:"multiples",story:"Oases appear every <var>k</var> kilometres: at 0, k, 2k, 3k… and on the other side of 0 at −k, −2k, −3k… You are at kilometre <var>n</var>.",task:"Read <var>n</var> and <var>k</var>. Print the smallest multiple of <var>k</var> that is greater than or equal to <var>n</var>.",inp:"Two lines: <var>n</var>, then <var>k</var>.",out:"One integer.",lim:"−10⁹ ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",ex:["Oases at 15, 20, 25… The first one from 17 on is 20.","20 is already an oasis."],hints:["If <var>n</var> is already a multiple of <var>k</var>, you are standing at an oasis: the answer is <var>n</var>.","Otherwise walk <code>k - n % k</code> more kilometres. In Python that works for negative numbers, too: <code>-17 % 5</code> is 3, because −17 is 3 above −20."],code:`n = int(input())
k = int(input())
`},{t:"Double Check",tag:"combined conditions",story:"The desert guards check every camel number twice: once with <var>a</var>, once with <var>b</var>.",task:"Read <var>n</var>, <var>a</var> and <var>b</var>. Print <b>BOTH</b> if <var>n</var> is divisible by a and by b, <b>FIRST</b> if only by a, <b>SECOND</b> if only by b, and <b>NONE</b> if by neither.",inp:"Three lines: <var>n</var>, <var>a</var>, <var>b</var>.",out:"BOTH, FIRST, SECOND or NONE.",lim:"−10⁹ ≤ n ≤ 10⁹, 1 ≤ a, b ≤ 10⁹",ex:["12 is divisible by 3 and by 4.","9 is divisible by 3 but not by 4."],hints:["Check BOTH first. Otherwise FIRST would also catch numbers divisible by both.","Save answers in variables: <code>da = n % a == 0</code>, then use <code>if da and db:</code>."],code:`n = int(input())
a = int(input())
b = int(input())
`},{t:"Calendar Wizard",tag:"cycles with %",story:"In the desert kingdom, day 1 of the year is always a Monday. The day before it is day 0, and before that come the days −1, −2 and so on.",task:"Read a day number <var>d</var>. Print its weekday: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday or Sunday.",inp:"One integer <var>d</var>.",out:"The weekday name, with a capital first letter.",lim:"−10⁹ ≤ d ≤ 10⁹",ex:["Day 1 is a Monday.","Day 8 is Monday again, so day 10 is Wednesday."],hints:["The week repeats every 7 days. Look at the remainder <code>(d - 1) % 7</code>: 0 means Monday, 1 means Tuesday…","Write an if/elif chain with 7 branches, or keep the names in a list."],code:`d = int(input())
`},{t:"Digital Sundial",tag:"boss · formatting",boss:1,story:"The desert sundial counts minutes since midnight of day 1, and it never resets! Before that midnight, its minutes are negative.",task:"Read <var>m</var>, the minutes since midnight. Print the time on a 24-hour clock as <b>HH:MM</b>, always with two digits for the hours and two for the minutes.",inp:"One integer <var>m</var>.",out:"The time, like 07:05 or 23:59.",lim:"−10⁹ ≤ m ≤ 10⁹",ex:["754 minutes = 12 hours and 34 minutes.","65 minutes = 1 hour and 5 minutes."],hints:["A day has 1440 minutes, so first use <code>m % 1440</code>. In Python, that works for negative minutes, too: <code>-1 % 1440</code> is 1439. Then hours are <code>m // 60</code> and minutes <code>m % 60</code>.",'One-digit numbers need a 0 in front. Use an <code>if h &lt; 10</code>, or <code>f"{h:02d}"</code>.'],code:`m = int(input())
`},{t:"Stepping Stones",tag:"what is an AP?",story:"Stones in the archipelago are numbered so every jump is the same size. That is an <b>arithmetic progression</b> (AP).",task:"Read three integers <var>a</var>, <var>b</var>, <var>c</var>. Print <b>YES</b> if they form an arithmetic progression in this order, which means <var>b − a</var> equals <var>c − b</var>. Otherwise print <b>NO</b>.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>c</var>.",out:"YES or NO.",lim:"−10⁹ ≤ a, b, c ≤ 10⁹",ex:["Jumps of +2 and +2.","Jumps of +1 and +2."],hints:["Compare the two jumps: <code>b - a == c - b</code>.","A progression may go down (5, 3, 1) or stand still (7, 7, 7). Both count!"],code:`a = int(input())
b = int(input())
c = int(input())
`},{t:"The N-th Stone",tag:"AP formula",story:"The first stone shows <var>a1</var> and each next stone adds <var>d</var>.",task:"Read <var>a1</var>, <var>d</var> and <var>n</var>. Print the number on stone <var>n</var>: the n-th term of a1, a1 + d, a1 + 2d, …",inp:"Three lines: <var>a1</var>, <var>d</var>, <var>n</var>.",out:"One integer.",lim:"−10⁹ ≤ a1, d ≤ 10⁹, 1 ≤ n ≤ 10⁹",ex:["2, 5, 8, 11 → stone 4 is 11.","10, 8, 6 → stone 3 is 6."],hints:["From stone 1 to stone <var>n</var> you make <var>n − 1</var> jumps.","So the answer is <code>a1 + (n - 1) * d</code>. Python handles giant numbers for you."],code:`a1 = int(input())
d = int(input())
n = int(input())
`},{t:"The Missing Middle",tag:"even sums",story:"A wave washed away the middle of three stones. The first showed <var>a</var>, the last showed <var>c</var>.",task:"Read <var>a</var> and <var>c</var>. If a whole number <var>b</var> makes <var>a, b, c</var> an arithmetic progression, print <var>b</var>. Otherwise print <b>NO</b>.",inp:"Two lines: <var>a</var>, then <var>c</var>.",out:"One integer, or NO.",lim:"−10⁹ ≤ a, c ≤ 10⁹",ex:["1, 3, 5 jumps by 2.","The middle would be 2.5, which is not whole."],hints:["The middle of an AP is the average: <code>(a + c) / 2</code>.","That is whole only when <code>a + c</code> is even. Use <code>//</code> so you print 3, not 3.0."],code:`a = int(input())
c = int(input())
`},{t:"Shuffled Stones",tag:"any order",story:"A storm shuffled three stones. Can they go back in an order that makes an AP?",task:"Read three integers. Print <b>YES</b> if they can be arranged in some order to form an arithmetic progression, otherwise <b>NO</b>.",inp:"Three lines, one integer on each.",out:"YES or NO.",lim:"−10⁹ ≤ each number ≤ 10⁹",ex:["Put them as 1, 3, 5.","No order of 1, 2, 4 has equal jumps."],hints:["In a 3-term AP the middle number is the average: <code>2 * middle == first + last</code>.","Any of the three could be the middle. Test all three, joined with <code>or</code>."],code:`a = int(input())
b = int(input())
c = int(input())
`},{t:"Is X on the Path?",tag:"zero step trap",story:"The path starts at <var>a1</var> and every stone adds <var>d</var>, forever. Is the treasure number <var>x</var> on it?",task:"Read <var>a1</var>, <var>d</var> and <var>x</var>. If <var>x</var> is a term of a1, a1 + d, a1 + 2d, …, print <b>YES</b> and its position <var>k</var> (the first stone is position 1). Otherwise print <b>NO</b>.",inp:"Three lines: <var>a1</var>, <var>d</var>, <var>x</var>.",out:"YES and k separated by a space, or NO.",lim:"−10⁹ ≤ a1, d, x ≤ 10⁹",ex:["2, 5, 8, 11: 11 is stone 4.","12 falls between 11 and 14."],hints:["<var>x</var> is on the path when <code>x - a1</code> is a multiple of <var>d</var> and the number of jumps <code>(x - a1) // d</code> is 0 or more.","When <var>d</var> is 0, dividing crashes! Give that case its own <code>if</code> first."],code:`a1 = int(input())
d = int(input())
x = int(input())
`},{t:"Sum of the Path",tag:"boss · giant numbers",boss:1,story:"The island king pays one coin for every number written on the first <var>n</var> stones.",task:"Read <var>a1</var>, <var>d</var> and <var>n</var>. Print a1 + (a1 + d) + … + (a1 + (n − 1)·d), the sum of the first <var>n</var> terms.",inp:"Three lines: <var>a1</var>, <var>d</var>, <var>n</var>.",out:"One integer.",lim:"−10⁹ ≤ a1, d ≤ 10⁹, 1 ≤ n ≤ 10⁹",ex:["1 + 2 + … + 100 = 5050.","2 + 5 + 8 + 11 = 26."],hints:["<var>n</var> can be a billion, so a loop is far too slow. Use the formula <code>n * (2 * a1 + (n - 1) * d) // 2</code>.","Use <code>// 2</code>, not <code>/ 2</code>. The <code>/</code> sign makes a decimal number, and decimals lose digits on giant values."],code:`a1 = int(input())
d = int(input())
n = int(input())
`},{t:"Star Ladder",tag:"what is a GP?",story:"In the galaxy each star is the previous one times the same number <var>q</var>. That is a <b>geometric progression</b> (GP).",task:"Read three integers <var>a</var>, <var>b</var>, <var>c</var>. Print <b>YES</b> if they form a geometric progression in this order (b ÷ a equals c ÷ b), otherwise <b>NO</b>. With a 0 among them they never do, because you cannot divide by 0.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>c</var>.",out:"YES or NO.",lim:"−10⁹ ≤ a, b, c ≤ 10⁹",ex:["Times 2, then times 2.","Times 2, then times 1.5."],hints:["<code>b / a == c / b</code> means the same as <code>b * b == a * c</code>. Multiplying avoids decimals. But watch out for zeros: 0, 0, 5 is no GP, although 0 × 0 equals 0 × 5. So check <code>b != 0</code> first.","The ratio may be a fraction: 4, 6, 9 is a GP with ratio 1.5. And <code>//</code> would round 3 // 2 down to 1!"],code:`a = int(input())
b = int(input())
c = int(input())
`},{t:"Rocket Boost",tag:"GP formula",story:"Each boost multiplies the rocket’s speed by <var>q</var>. At stage 1 the speed is <var>a1</var>.",task:"Read <var>a1</var>, <var>q</var> and <var>n</var>. Print the speed at stage <var>n</var>: the n-th term of a1, a1·q, a1·q², …",inp:"Three lines: <var>a1</var>, <var>q</var>, <var>n</var>.",out:"One integer.",lim:"−100 ≤ a1, q ≤ 100, 1 ≤ n ≤ 30",ex:["3, 6, 12, 24, 48.","5, −5, 5, −5."],hints:["From stage 1 to stage <var>n</var> there are n − 1 boosts: <code>a1 * q ** (n - 1)</code>.","In Python <code>0 ** 0</code> is 1, so the formula even works when q is 0."],code:`a1 = int(input())
q = int(input())
n = int(input())
`},{t:"Galaxy Sum",tag:"divide-by-zero trap",story:"Every planet holds <var>q</var> times as many crystals as the one before. Count the crystals on the first <var>n</var> planets.",task:"Read <var>a1</var>, <var>q</var> and <var>n</var>. Print a1 + a1·q + a1·q² + … + a1·q<sup>n−1</sup>.",inp:"Three lines: <var>a1</var>, <var>q</var>, <var>n</var>.",out:"One integer.",lim:"−100 ≤ a1 ≤ 100, −20 ≤ q ≤ 20, 1 ≤ n ≤ 30",ex:["5 + 10 + 20 = 35.","3 + 3 + 3 + 3 = 12."],hints:["The formula is <code>a1 * (q**n - 1) // (q - 1)</code>, but when q is 1 that divides by zero! Then every term is a1, so the sum is <code>a1 * n</code>.","Use <code>//</code> instead of <code>/</code> so the answer stays an exact whole number."],code:`a1 = int(input())
q = int(input())
n = int(input())
`},{t:"AP or GP?",tag:"two flags",story:"Space scientists caught three signals. Arithmetic, geometric, both, or neither?",task:"Read three integers <var>a</var>, <var>b</var>, <var>c</var>. Print <b>BOTH</b> if they form an AP and a GP, <b>AP</b> if only an AP, <b>GP</b> if only a GP, and <b>NONE</b> otherwise. Three numbers with a 0 among them are never a GP.",inp:"Three lines: <var>a</var>, <var>b</var>, <var>c</var>.",out:"BOTH, AP, GP or NONE.",lim:"−10⁶ ≤ a, b, c ≤ 10⁶",ex:["Jumps of +1, but ratios 2 and 1.5.","Ratios of 2, but jumps +1 and +2."],hints:["Work out two True/False values first: <code>ap = b - a == c - b</code> and <code>gp = b != 0 and b * b == a * c</code>.","Which numbers are both? Try 5, 5, 5."],code:`a = int(input())
b = int(input())
c = int(input())
`},{t:"The Geometric Mean",tag:"square roots",story:"A space bridge needs a middle tower <var>b</var> so that a, b, c is a GP. Its ends may lie below 0, but the tower <var>b</var> has to be a positive whole number.",task:"Read two integers <var>a</var> and <var>c</var>. If a positive whole number <var>b</var> makes a, b, c a geometric progression, print <var>b</var>. Otherwise print <b>NO</b>.",inp:"Two lines: <var>a</var>, then <var>c</var>.",out:"One integer, or NO.",lim:"−10⁶ ≤ a, c ≤ 10⁶",ex:["2, 4, 8 multiplies by 2.","b × b would have to be 6."],hints:["In a GP, <code>b * b == a * c</code>, so <var>b</var> is the square root of a × c.","Roots are decimals. Turn the root into a whole number with <code>int()</code>, then check that b × b really equals a × c. (<code>math.isqrt</code> works too.)","No number times itself is negative, so a negative a × c has no root: <code>math.isqrt(-16)</code> stops with an error. And if a × c is 0, then <var>b</var> would be 0, which is not positive."],code:`a = int(input())
c = int(input())
`},{t:"Plan A vs Plan B",tag:"boss · AP meets GP",boss:1,story:"Plan A: start with <var>a</var> coins and get <var>d</var> more each day. Plan B: start with <var>b</var> coins and multiply by <var>q</var> each day. A negative number of coins is a debt.",task:"Read <var>a</var>, <var>d</var>, <var>b</var>, <var>q</var>, <var>n</var>. On day <var>n</var> Plan A has a + (n − 1)·d coins and Plan B has b·q<sup>n−1</sup>. Print <b>A</b> if Plan A has more, <b>B</b> if Plan B has more, or <b>TIE</b>.",inp:"Five lines: <var>a</var>, <var>d</var>, <var>b</var>, <var>q</var>, <var>n</var>.",out:"A, B or TIE.",lim:"−10⁹ ≤ a, d, b ≤ 10⁹, 0 ≤ q ≤ 10, 1 ≤ n ≤ 60",ex:["Day 4: A has 14, B has 8.","Day 3: A has 3, B has 4."],hints:["Work out both amounts first, then compare them with if / elif / else. Below 0, the smaller debt is more: −1 is greater than −9.","Plan B can grow to a 60-digit number. Python whole numbers never overflow, so that is fine — just avoid decimals."],code:`a = int(input())
d = int(input())
b = int(input())
q = int(input())
n = int(input())
`},{t:"Harshad Treasure",tag:"digits with // and %",story:"A Harshad number is divisible by the sum of its own digits. The treasure room opens only for them.",task:"Read <var>n</var>. Print <b>YES</b> if <var>n</var> is divisible by the sum of its digits, otherwise <b>NO</b>. Leave out the minus sign of a negative number. Nothing can be divided by 0, so the answer for 0 is <b>NO</b>.",inp:"One integer <var>n</var>.",out:"YES or NO.",lim:"−999 ≤ n ≤ 999",ex:["1 + 8 = 9, and 18 = 2 × 9.","1 + 9 = 10, and 19 is not divisible by 10."],hints:["Digits with // and %: hundreds <code>n // 100</code>, tens <code>n // 10 % 10</code>, ones <code>n % 10</code>.","With a negative number, <code>//</code> and <code>%</code> do not give the digits you see, so start with <code>m = abs(n)</code>. And check that the digit sum is not 0 before you divide by it.","For small numbers the missing digits are simply 0, so the same formula works for 7 and for 42."],code:`n = int(input())
`},{t:"Multiples in Range",tag:"counting without loops",story:"Castle guards stand on every <var>k</var>-th step of a staircase, starting at step 0. It goes 10¹⁸ steps up and 10¹⁸ steps down into the cellar: −1, −2, −3, …",task:"Read <var>L</var>, <var>R</var> and <var>k</var>. Print how many numbers from <var>L</var> to <var>R</var> (both included) are divisible by <var>k</var>.",inp:"Three lines: <var>L</var>, <var>R</var>, <var>k</var>.",out:"One integer.",lim:"−10¹⁸ ≤ L ≤ R ≤ 10¹⁸, 1 ≤ k ≤ 10¹⁸",ex:["3, 6 and 9.","6, 9 and 12."],hints:["From 1 to R there are exactly <code>R // k</code> multiples of k. Now remove the ones below L.","“Below L” means from 1 to L − 1. A loop over 10¹⁸ numbers would never finish!","Below 0 it works as well, because <code>//</code> rounds down. Number the multiples: 0 is number 0, k is number 1, −k is number −1. Then <code>R // k</code> is the number of the last multiple up to R, even if R is negative."],code:`L = int(input())
R = int(input())
k = int(input())
`},{t:"Pyramid of Coins",tag:"AP sum + remainders",story:"A coin pyramid has 1 coin in row 1, 2 in row 2, … and <var>n</var> in row <var>n</var>. The <var>k</var> pirates share it equally.",task:"Read <var>n</var> and <var>k</var>. The pile holds 1 + 2 + … + n coins. If they can be shared equally, print <b>YES</b> and each pirate’s share. Otherwise print <b>NO</b> and how many coins are left over.",inp:"Two lines: <var>n</var>, then <var>k</var>.",out:"YES s or NO r (a word, a space, a number).",lim:"0 ≤ n ≤ 10⁹, 1 ≤ k ≤ 10⁹",ex:["10 coins, 5 pirates get 2 each.","10 coins, 3 pirates get 3 each and 1 is left."],hints:["1 + 2 + … + n is an arithmetic progression: its sum is <code>n * (n + 1) // 2</code>.","Stay with whole numbers, // and %. A decimal number cannot hold all 18 digits exactly."],code:`n = int(input())
k = int(input())
`},{t:"Meeting Day",tag:"two progressions",story:"Two knights walk along the castle wall. Knight A starts at <var>a</var> and moves <var>d</var> steps a minute; knight B starts at <var>b</var> and moves <var>e</var>. Negative moves go left.",task:"At minute <var>t</var>, A is at a + t·d and B is at b + t·e. Print the first minute t ≥ 0 when they stand on the same spot, or <b>NEVER</b>.",inp:"Four lines: <var>a</var>, <var>d</var>, <var>b</var>, <var>e</var>.",out:"One integer, or NEVER.",lim:"−10⁹ ≤ a, d, b, e ≤ 10⁹",ex:["At minute 10 both are at 20.","B runs faster and is already ahead."],hints:["They meet when <code>t * (d - e) == b - a</code>. If d equals e they move together, so they meet (at minute 0) only if a equals b.","Otherwise t = (b − a) / (d − e) must be a whole number, and not negative."],code:`a = int(input())
d = int(input())
b = int(input())
e = int(input())
`},{t:"Packing Crates",tag:"puzzle",story:"The castle toy factory has boxes that hold exactly 3 toys and boxes that hold exactly 5. Every box must be full.",task:"Read <var>n</var>. Print <b>YES</b> if exactly <var>n</var> toys can be packed using any number of 3-boxes and 5-boxes, otherwise <b>NO</b>. Nobody can pack a negative number of toys, so then the answer is <b>NO</b>, too.",inp:"One integer <var>n</var>.",out:"YES or NO.",lim:"−10¹⁸ ≤ n ≤ 10¹⁸",ex:["8 = 3 + 5.","No mix of 3s and 5s makes 7."],hints:["Checking 0, 1 or 2 boxes of 5 is enough: what is left must then be divisible by 3 and not negative. (<code>-3 % 3</code> is 0, so the remainder alone is not enough.)","Try small numbers on paper first: which of 0, 1, 2 … 12 can be packed?"],code:`n = int(input())
`},{t:"Sequence Oracle",tag:"final boss",boss:1,story:"The Oracle at the top of the highest tower shows four numbers. Name their pattern to win the crown!",task:"Read four integers <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>. They form an AP if b − a = c − b = d − c. They form a GP if some number <var>q</var> (it may be 0 or a fraction) gives b = a·q, c = b·q and d = c·q. Print <b>BOTH</b>, <b>AP</b>, <b>GP</b> or <b>NONE</b>.",inp:"Four lines: <var>a</var>, <var>b</var>, <var>c</var>, <var>d</var>.",out:"BOTH, AP, GP or NONE.",lim:"−10⁶ ≤ a, b, c, d ≤ 10⁶",ex:["Jumps of +2 each time.","Times 2 each time."],hints:["Zeros are tricky! If a is 0, then b, c and d must all be 0 as well for a GP.","If a is not 0 the ratio is q = b / a. Without decimals: <code>a*c == b*b</code> and <code>a*a*d == b*b*b</code>."],code:`a = int(input())
b = int(input())
c = int(input())
d = int(input())
`}],OLD_CODE={1:["The full shape of an if / elif / else chain:",`if n > 0:
    print("POSITIVE")
elif ...:
    print("NEGATIVE")
else:
    print(...)`],2:["Compare the remainder with 0:",`if n % 2 == 0:
    print("EVEN")
else:
    ...`],3:["One <code>if</code> and one <code>else</code> are enough:",`if a % b == 0:
    ...
else:
    ...`],4:["Start with the best grade and work your way down:",`if s >= 90:
    print("A")
elif s >= 80:
    print("B")
elif ...`],5:["Make the number positive first, then take the remainder:",`n = abs(n)
print(n % ...)`],6:["Put the “both” check at the very top:",`if n % 15 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    ...
elif ...:
    ...
else:
    print(n)`],7:["The whole rule fits in one condition:",`if (y % 4 == 0 and y % 100 != 0) or ...:
    print("YES")
else:
    print("NO")`],8:["Count the full camels, then add one more if anybody is left over:",`camels = n // k
if n % k != 0:
    camels = ...
print(camels)`],9:["Two cases:",`r = n % k
if r == 0:
    print(n)
else:
    print(n + ...)`],10:["Save both answers first, then check BOTH before the others:",`da = n % a == 0
db = n % b == 0
if da and db:
    print("BOTH")
elif da:
    ...`],11:["A list can do the naming for you:",`names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
print(names[...])`],12:["Step by step:",`m = m % 1440
h = m // 60
mi = m % 60
print(f"{h:02d}:{...}")`],13:["Compare the two jumps:",`if b - a == c - b:
    print("YES")
else:
    ...`],14:["One line does it:","print(a1 + (n - 1) * ...)"],15:["Check that the sum is even before you halve it:",`if (a + c) % 2 == 0:
    print((a + c) // 2)
else:
    ...`],16:["Try each number as the middle one:",`if 2 * a == b + c or 2 * b == a + c or ...:
    print("YES")
else:
    print("NO")`],17:["Handle d = 0 first:",`if d == 0:
    if x == a1:
        print("YES", 1)
    else:
        print("NO")
elif (x - a1) % d == 0 and (x - a1) // d >= 0:
    print("YES", ...)
else:
    print("NO")`],18:["The formula in Python:","print(n * (2 * a1 + (n - 1) * d) // ...)"],19:["Multiply instead of dividing:",`if b != 0 and b * b == a * c:
    ...
else:
    ...`],20:["The power operator is <code>**</code>:","print(a1 * q ** ...)"],21:["Give q = 1 its own branch:",`if q == 1:
    print(a1 * n)
else:
    print(a1 * (q ** n - 1) // ...)`],22:["Two True/False flags, four answers:",`ap = b - a == c - b
gp = b != 0 and b * b == a * c
if ap and gp:
    print("BOTH")
elif ap:
    ...`],23:["Use <code>math.isqrt</code>, then check the answer:",`import math
p = a * c
if p <= 0:
    print(...)
else:
    b = math.isqrt(p)
    if b * b == p:
        print(b)
    else:
        ...`],24:["Work out both amounts, then compare:",`A = a + (n - 1) * d
B = b * q ** (n - 1)
if A > B:
    print("A")
elif ...`],25:["Add up the digits, then test divisibility:",`m = abs(n)
s = m // 100 + m // 10 % 10 + m % 10
if s != 0 and ...:
    ...`],26:["Multiples up to R, minus the multiples up to L − 1:","print(R // k - ...)"],27:["Work out the pile, then share it:",`total = n * (n + 1) // 2
if total % k == 0:
    print("YES", total // k)
else:
    print("NO", ...)`],28:["Deal with equal speeds first:",`if d == e:
    if a == b:
        print(0)
    else:
        print("NEVER")
elif (b - a) % (d - e) == 0 and (b - a) // (d - e) >= 0:
    print(...)
else:
    print("NEVER")`],29:["Try 0, 1 or 2 boxes of 5:",`ok = False
for fives in range(3):
    rest = n - 5 * fives
    if rest >= 0 and rest % 3 == 0:
        ok = True
if ok:
    ...`],30:["Two flags again, with the zeros handled first:",`ap = b - a == c - b == d - c
if a == 0:
    gp = b == 0 and c == 0 and d == 0
else:
    gp = a * c == b * b and ...
if ap and gp:
    print("BOTH")
elif ...`]};fillLevels(TESTS,NEWL,VI,OLDL,OLD_CODE);
