---
title: "[Python] 파이썬의 자료형과 주석"
description: "파이썬에서에는 문자 하나나, 문자가 모인 단어나 문장 등을 문자열이라고 한다."
pubDate: "2022-04-20T16:50:53+09:00"
category: "Language/Python"
tistoryId: 11
---

<h3>문자열</h3>

<h4>01. 문자열의 표현</h4>

<p>파이썬에서에는 문자 하나나, 문자가 모인 단어나 문장 등을 문자열이라고 한다. </p>

<p>문자열은 따옴표로 감싸서 표현한다.</p>

```python
str = "Hello world"
print(str)
```

<h4>02. 문자열 연산자 '+'</h4>

<p>문자열 연산자 '+'와 '*' 는 문자열을 연결해주는 데 역할을 한다.</p>

```python
//+ 연산자
str1 = "Hello "
str2 = "Python"

print(str1 + str2) // Hello Python

//* 연산자
str3 = "Hello"
print(str3 * 3) // Hello Hello Hello
```

<h4>03. 삼중 따옴표</h4>

<p>문자열이 길거나 여러 줄에 걸쳐 문자열을 처리하기 위해서는 삼중 따옴표를 사용할 수도 있다.</p>

```python
print('''Hello world My
name is Kiminhoo''')

//Hello world My
//name is Kiminhoo
```

<h3>숫자형</h3>

<h4>01. 정수형</h4>

<p>정수형은 0과 양의 정수, 음의 정수를 합친 것이다.</p>

<h4>02. 실수형</h4>
