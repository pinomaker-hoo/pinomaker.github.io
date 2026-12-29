---
title: "Python Lists, Part 1"
description: "How to create an empty list, add items, and save length is as below."
pubDate: "2022-06-06T13:02:09+09:00"
category: "Language/Python"
tistoryId: 53
---

<h4>A list is a composite data type in Python, much like an array or object in JavaScript.</h4>

<p>The list is used below.</p>

```python
# 변수명 = [항목1, 항목2, 항목3]
menu = ["coffee", "coke", "tea"]
```

<p>How to create an empty list, add items, and save length is as below.</p>

```python
student = []
student.append("철수")
student.append("영희")

print(student) #["철수", "영희"]
print(len(student)) #2
```

<p>The way you can see the list is below.</p>

```python
student = [1,2,3,4,5]
print(student[0]) # 1
print(student[3]) # 4

#역순 첨자
print(student[-1]) # 5
print(student[-5]) # 1
```

<p>Number of methods in the list, index</p>

```python
#count, 리스트의 같은 값이 몇 개 있는 지 반환
student = [1,2,3,1,1,1]
print(student.count(1)) #4

#index 인자 값의 위치 반환, 동일 값 존재 시 첫번째 반환
student = [1,2,3,1]
print(student.index(1)) #0
```

<p>The list can be modified below.</p>

```python
menu = ["coffee", "juice", "pumkin"]
menu[0]= "water"

print(menu) # ["water", "juice", "pumkin"]
```

<p>You can put a list in the list, and use it as below.</p>

```python
animal = [["사자", "호랑이"], "물고기", "참새"]

print(animal[0][1]) # "호랑이"
```
