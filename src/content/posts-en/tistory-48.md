---
title: "Python Tuples"
description: "Tuples are sequins, list of items such as string, lists, the order or content of the item is impossible to modify and there is no limitation of data entering."
pubDate: "2022-05-30T16:22:56+09:00"
category: "Language/Python"
tistoryId: 48
---

<h4>the tube?</h4>

<p>Tuples are sequins, list of items such as string, lists, the order or content of the item is impossible to modify and there is no limitation of data entering.</p>

<p>Method of creation of tubes</p>

```python
#튜플 예시
singer = ("BTS", "볼사", "반설희", ["태양", "대성", "GD", "탑"])

#튜플 생성 1
bookList = ()

#튜플 생성 2
flowerList = tuple()
```

<p>Tupper and Output.</p>

```python
singer = ("BTS", "볼사", "반설희", ["태양", "대성", "GD", "탑"])
print(singer[1])

# >>> 볼사
```

<p>The tubes are reference and slice is possible, but it is impossible to modify, and it is impossible to modify with additions and slices.</p>

<h4>Tube Connection and Repeat, Setting and Delete</h4>

<p>You can use + and * to connect or repeat the tubes.</p>

```python
# + 연산자
kpop = ("BTS", "블랙핑크")
num = (7,4)
print(kpop + num)

# >>> ("BTS", "블랙핑크", 7, 4)

# * 연산자
grade = ("1학년", "2학년")
print(grade * 2)

# >>> ('1학년', '2학년', '1학년', '2학년')
```

<p>You can use the sorted() to return a list of the tubes.</p>

```python
# 정렬
grade1 = ("2학년", "1학년", "3학년")
grade2 = sorted(grade1)
print(grade2)

# >>> ['1학년', '2학년', '3학년']

# 역순 정렬
grade3 = ("2학년", "1학년", "3학년")
grade4 = sorted(grade1, reverse=True)
print(grade4)

# >>> ['3학년', '2학년', '1학년']
```
