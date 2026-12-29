---
title: "JavaScript Regular Expressions"
description: "It is a pattern for finding specific combinations of characters in the string. JavaScript is a regular format object, and you can use the methods such as exec in RegExp."
pubDate: "2022-08-14T00:26:23+09:00"
category: "F.E/JavaScript"
tistoryId: 77
---

<h3><b>Ordinary (Regular Expression)</b></h3>

<p>It is a pattern for finding specific combinations of letters in the string. JavaScript is a regular mode object, and you can use the methods such as exec in RegExp.</p>

<h4><b>Create a regular expression.</b></h4>

```javascript
const re1 = /ab+c/

const re2 = new RegExp('ab+c')

//정규식은 // 안에 찾고자 하는 패턴을 작성하고 여러가지 옵션을 준다.
```

<h4><b>Groups and ranges</b></h4>

<p><span> | </span>It means or.</p>

```javascript
const reg = /HI|HELLO/ // HI or HELLO
```

<p><span> () </span>It means a group.<span></span></p>

```javascript
const reg1 = /(HI|HELLO) | (BYE)/ // HI거나 HEllO를 찾거나 혹은 BYE
const reg2 = /gr(e|a)y/ //grey 혹은 gray 탐색
```

<p><span> (?:)</span> But they don’t identify the group.</p>

```javascript
const reg2 = /gr(?:e|a)y/ //grey 혹은 gray 탐색하지만 그룹으로 기억하진 않는다.
```

<p><span> [], [^]</span> Find any of the letters in the bar.</p>

```javascript
const reg1 = /[abcd]/ //a,b,c,d든 중 하나라도 탐색
const reg2 = /[a-zA-Z0-9]/ //a~z, A~Z, 0~9이 들어오는 것을 탐색
const reg3 = /[^a-zA-Z0-9]/ //이것들을 제외한 것을 탐색
```

<h4><b>Quantifiers</b></h4>

<p><span> ?</span> No or there.</p>

```javascript
const reg = /gra?y/ //a가 있거나 없거나 -> gry or gray
```

<p><span> *</span> No or many.</p>

```javascript
const reg = /gra*y/ //a가 있거나 없거나 많거나 -> gry or gray or 많음
```

<p><span> +</span> One or many.</p>

```javascript
const reg = /gra+y/ //a가 있거나 많거나 -> gray, graay, graaay....
```

<p><span>{min, max}</span> Minimum and maximum. </p>

```javascript
const reg1 = /gra{1}y/ // 최소 a가 한 개
const reg2 = /gra{1, 5}y/ // 최소 a가 한 개, 최대 5개
```

<h4><b>Number of phone regular.</b></h4>

<p>Change the phone number 01012345678 to 010-6305-7848</p>

```javascript
const number1 = "01012345678"
const number2 = number.replace.replace(/^(\d{0,3})(\d{0,4})(\d{0,4})$/g, '$1-$2-$3')
const number3 = number2.replace(/[^0-9]/g, '')

//number1 : 전화번호
//number2 : -를 넣은 전화 번호
//number3 : 숫자가 아닌 것을 없앤 전화번호
```

<p>Check if the phone number is in the format 000-0000-0000</p>

```javascript
const number1 = '010-1234-5678'
const number2 = '01012345678'
const patten = /(\d{3})-(\d{4})-(\d{4})$/

console.log(patten.test(number1)) // true
console.log(patten.test(number2)) // false
```

<h4><b>Email regularly.</b></h4>

<p>Check if you enter the email.</p>

```javascript
const email = 'pino@gmail.com'
const patten = /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])/
console.log(patten.test(email)) //true
```
