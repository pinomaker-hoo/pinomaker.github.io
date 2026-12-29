---
title: "Python Lists, Part 2"
description: "The way to modify the list is below."
pubDate: "2022-06-06T13:40:27+09:00"
category: "Language/Python"
tistoryId: 54
---

<h4>The list can be used with slides.</h4>

```python
# 리스트[start : stop : step]

alp = list("abcdefghij")
print(alp) #["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"]

print(alp[:]) # ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"]
print(alp[: :]) # ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"]
print(alp[::-1]) # ["j", "i", "h", "g", "f", "e", "d", "c", "b", "a"]
```

<p>The way to modify the list is below.</p>

```python
sports = ["축구", "야구", "볼링", "농구", "배구", "골프"]

sports[0:2] = ["하키"] # ["하키", "하키", "볼링", "농구", "배구", "골프"]

menu = []
menu.insert(0, "감자")
menu.insert(0, "토마토")

#menu = ["토마토", "감자"]
menu.insert(1,  "김")
#menu = ["토마토","김", "감자"]
```

<p>Remove the list methods.</p>

```python
sports = ["축구", "야구", "볼링", "농구", "배구", "골프"]

#remove
sports.remove("축구")
print(sports) #["야구", "볼링", "농구", "배구", "골프"]

#pop
sports.pop(0) # 0번째인 야구 삭제
sports.pop() #마지막 첨자인 골프 삭제
print(sports) # ["볼링", "농구", "배구"]

#del
del sports[0] # 0번째, 볼링 삭제
print(sports) # ["농구", "배구"]

#clear
kpop.clear() 
print(sports) #[]
```

<p>Add, connect, repeat using the list methods</p>

```python
#extend : 리스트 연결
sports = ["축구", "야구", "볼링"]
sports2 = ["농구", "배구", "골프"]

sports.extend(sports2)
print(sports) #["축구", "야구", "볼링", "농구", "배구", "골프"]

# +연산자, * 연산자
korean = ["불고기", "김치"]
japanese = ["초밥", "덮밥"]
food = korean + japanese
print(food) # ["불고기", "김치", "초밥", "덮밥"]
```

<p>Use of the list methods.</p>

```python
# reverse를 이용한 뒤집기
menu = ["불고기", "김치",  "소고기", "떡볶이"]
print(menu.reverse()) #["떡볶이", "소고기", "김치", "불고기"]

# sort를 이용한 정렬
menu.sort()
print(menu) #['김치', '떡볶이', '불고기', '소고기']

menu.sort(reverse = True)
print(menu) #['소고기', '불고기', '떡볶이', '김치']

# sorted를 이용한 정렬 리스트 반환
menuList = sorted(menu) 
print(menuList) # ['김치', '떡볶이', '불고기', '소고기']
```
