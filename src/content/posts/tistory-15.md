---
title: "[Python] 내장 함수"
description: "len()은 리스트의 길이를 반환하는 함수다."
pubDate: "2022-04-27T10:30:33+09:00"
category: "Language/Python"
tistoryId: 15
---

<h3>len()</h3>

<p>len()은 리스트의 길이를 반환하는 함수다.</p>

```python
def=[1,2,3]
print(len(def))
# 3
```

<h3>슬라이스</h3>

<p>슬라이스는 리스트를 슬라이스한다.</p>

```python
def = "python"
print(def[0:3]) // 0<=def <3
#pyt

print(def[0:3:2]) //0 <= def < 3 && 한 개씩 띄우기
#pt

print(def[1:-1])
#ytho

#def[start : end : step]
```

<h3>아스키 코드 변환</h3>

<p>ord()는 문자를 아스키코드로, chr()은 아스키코드를 문자로 변환한다.</p>

```python
print(ord('a'))
#97

print(chr(97))
#a
```
