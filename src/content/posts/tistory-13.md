---
title: "[Python] 기본 함수 정리"
description: "실행 가능한 연산식 문자열을 실행한 결과를 반환"
pubDate: "2022-04-20T17:33:54+09:00"
category: "Language/Python"
tistoryId: 13
---

<h4>01. print()</h4>

<p>여러 자료 출력을 하는 함수이다.</p>

```python
print("Hello " + "world") //Hello world

print("Hello ", "world") //Hello world
```

<h4>02. eval()</h4>

<p>실행 가능한 연산식 문자열을 실행한 결과를 반환</p>

```python
eval("3+12") //15

eval("3/2") //1.5
```

<h4>03. type()</h4>

<p>매개 변수로 넣은 값의 자료형을 알 수 있다.</p>

```python
type(3) //<class 'int'>

type(3.14) //<class 'float'>

type("Hello") //<class "str">
```

<h4>04. divmod()</h4>

<p>divmod(a,b)는 몫 연산과 나머지 연산을 함께 수행한다.</p>

```python
28 // , 28 % 3 // 9, 1

divmod(28, 3) // 9, 1

num1, num2 = divmod(28/3)
print(num1, num2) //9, 1
```

<h4>05. input()</h4>

<p>입력 값을 <span>문자열</span>로 받는 함수이다.</p>

```python
abc = input()
>>> 김인후
print(abc) // 김인후

def = input("Enter ur name")
>>> Enter ur name 김인후
print(def) //김인후
```

<h4>06. 자료 변환 함수 str(), int(), float()</h4>

<p>str()은 문자열로, int()는 정수로, float()는 실수로 자료형을 변환한다.</p>

```python
str(235) // "235"

int("235") //235

float(123) //123.0
```

<h4>07. 10진수 변환 함수 bin(), oct(), hex()</h4>

<p>16진수로 변환은 bin(), 8진수로 변환은 oct(), 2진수는 hex()</p>
