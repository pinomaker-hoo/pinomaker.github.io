---
title: "JavaScript Conditionals: if and switch"
description: "Conditional text is a grammar that runs the code progress according to specific conditions, in Javascript it uses much if and switch, and can also be used as logical operators and triangular operators."
pubDate: "2022-10-03T11:46:34+09:00"
category: "F.E/JavaScript"
tistoryId: 7
tags: ["Of", "and", "If", "JavaScript", "The Logical", "Third-sectionist", "js", "Conditions", "else if", "ifelse"]
---

<h3><b>Conditions</b></h3>

<p>Conditional text is a grammar that runs the code progress according to specific conditions, in Javascript it uses much if and switch, and can also be used as logical operators and triangular operators.</p>

<h4><b>Conditional if</b></h4>

<p>If the word is true when the conditional form in the reader is true, it executes the code in the reader.</p>

```javascript
const age = 21

if(age >= 20){
  console.log("성인 입니다.")
}

// 성인 입니다.
```

<h4><b>If otherwise.</b></h4>

<p>If you just want a quarter treatment not only when you are over 20 years of age, but also when you are not 20 years of age, use else as below.</p>

<p>If all the conditions of if are not met, the rest of the cases will be performed in the else interim.</p>

```javascript
const age = 18

if(age >= 20){
  console.log("성인 입니다.")
} else {
  console.log("미성년자 입니다.")
}

// 미성년자 입니다.
```

<h4><b>Other if the door</b></h4>

<p>If you want to divide children and adolescents, not adults, if you want to be adults, use else if to use if again.</p>

<p>The point to pay attention is that it is best to check from the above conditions, logically thinking about order and writing.</p>

```javascript
const age = 5

if(age < 8){
  console.log("어린이 입니다.")
} else if(age < 20) {
  console.log("청소년 입니다.")
} else {
  console.log("성인 입니다.")
}

// 어린이 입니다.
```

<h4><b>Conditions of Logical Operator.</b></h4>

<p>If logical operator &amp;&amp;(AND) is true, the right side also has a characteristic that makes true, if it is possible to write the letter in one line using logical operator &amp;&amp;(AND).</p>

```javascript
const age = 21

if(age >= 20){
  console.log("성인 입니다.")
}

// 성인 입니다.

age >= 20 && console.log("성인 입니다.")
// 성인 입니다.
```

<p>It is possible to use the logical operator &lt;unk&gt; &lt;unk&gt; (OR) for the conditional form of no such as below.</p>

```javascript
const age = 19

age >= 20 || console.log('미성년자 입니다.')

// 미성년자 입니다.
```

<h4><b>3 Conditions of use.</b></h4>

<p>If you use the 3 paragraph operator, you can make a simple if else letter to write the code as a three-paragraph operator.</p>

```javascript
const age = 18

if(age >= 20){
  console.log("성인 입니다.")
} else {
  console.log("미성년자 입니다.")
}

// 미성년자 입니다.

age >= 20 ? console.log("성인 입니다.") : console.log("미성년자 입니다.")
// 미성년자 입니다.
```

<h3><b>Conditional switch</b></h3>

<p>When there are many cases when using else if a lot is the addiction falls, and switching the door increases some more addiction.</p>

```javascript
const food = '사과'

switch (food) {
  case '사과':
    log('사과가 맛있어!')
    break
  case '바나나':
    log('바나나 맛있어!')
    break
  default:
    log('전부다 맛있어!')
    break
}

// 사과가 맛있어!
```

<h3><b>Repeat in the form.</b></h3>

<p>F1 and f2 are both the numbers a, b and returning the line, and if using the letter to write, but else makes the code longer and the addictive decreases.</p>

<p>Therefore, when you meet return, use the feature that the function ends to write else and only if.</p>

```javascript
const f1 = (a, b) => {
  if (a > b) {
    return a - b
  } else {
    return b - a
  }
}
log(f1(5,2))
// 3

const f2 = (a, b) => {
  if (a > b) return a - b
  return b - a
}

log(f2(5, 2))
// 3
```
