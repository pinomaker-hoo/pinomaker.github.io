---
title: "Python Dictionaries"
description: "Dixarner means a sequence listed with a pair of keys and value."
pubDate: "2022-06-12T11:14:01+09:00"
category: "Language/Python"
tistoryId: 61
---

<h4>The Dixar?</h4>

<p>Dixarner means a sequence listed with a pair of keys and value.</p>

```python
car = {"A" : "소나타", "B" : "그랜저, "C" : "재네시스"}
```

<h4>Create and add the empty dictionaries.</h4>

<p>User = {} In this way you can open a empty midcode to create an empty dictionary.</p>

<p>user["1" ] = "PINO" can add items to the dictionary in this way.</p>

```python
user = {}
user["1"] = "PINO"
print(user["1"])

# >>> PINO
```

<h4>The key value of the dictioner should be used as an unmodified object.</h4>

<p>Dixarnery key is possible for all unmodified objects.</p>

<p>Therefore, correct numbers, errors, tubes can be used, and the list is impossible.</p>

<h4>The Dixarner's Circuit</h4>

<p>To turn the dictionary items, use keys() and values(), items().</p>

```python
# dict()를 이용한 딕셔너리 생성
days = dict(월 = "monday", 화 = "tuesday", 수 = "wednesday")
print(days) # {"월" : "monday", "화" : "tuesday", "수" : "wednesday"}

# keys()는 딕셔너리의 키로 구성된 리스트를 반환하다.
print(days.keys()) # dict_keys(["월", "화", "수"])

# items()는 딕셔너리의 키와 값으로 이뤄진 튜플이 들어간 리스트 반환
print(days.items()) # dict_items([("월", "monday"), ("화", "tuesday"), ("수", "wednesday")])

# values()는 딕셔너리의 값으로 구성된 리스트를 반환한다.
print(days.values()) # dict_values(["monday", "tuesday", "wednesday"])
```

<h4>Remove and remove Dixon.</h4>

<p>Create the Dixon of Days.</p>

```python
days = dict(월 = "monday", 화 = "tuesday", 수 = "wednesday")
print(days) # {"월" : "monday", "화" : "tuesday", "수" : "wednesday"}
```

<p>get (key) receives the key and returns the value.</p>

```python
# get(key)은 딕셔너리의 키를 입력 받아 값을 반환한다.
print(days.get("월")) # monday
```

<p>pop (key) enters the key and removes the value, and returns the value to be removed.</p>

```python
# pop(key)는 딕셔너리의 키를 입력 받아 값을 제거하고 제거되는 값을 반환한다.
print(days.pop("월")) # monday
print(days) # {"화" : "tuesday", "수" : "wednesday"}

#만약에 key 값이 없는 분기 처리를 하고 싶다면 pop(key, (키가 없을 때 출력할 값))
print(days.pop("목", "없습니다.") # 없습니다.
```

<p>popitem() returns the random (key, value) tube and deletes it from the dictionary.</p>

```python
# popitem() 임의의 (키, 값) 튜플을 반환하고 딕셔너리에서 삭제한다.
print(days.popitem()) # ("수", "wednesday")
```

<p>Del can delete the item and complete removal, clear() can be completely removed. </p>

```python
# 딕셔너리 생성
days2 = dict(월 = "monday", 화 = "tuesday", 수 = "wednesday")

# del를 이용한 삭제
del days1["화"]
print(days1) # {"월" : "monday", "수" : "wednesday"}

#clear()를 이용한 배열 비우기
days1.clear()
print(days1) # {}

# del를 이용한 변수  삭제
del days(1)
print(days1) #Error 찾을 수 없다.
```

<p>Update() is a method that connects the dictionary.</p>

```python
a = {1 : "철수", 2 : "영희", 3 : "짱구"}
b = {3 : "맹구", 4 : "훈이"} # 중복 되는 키가 있으면 Value가 덮어짐

a.update(b) 
print(a) # {1: '철수', 2: '영희', 3: '맹구', 4: '훈이'}
```

<p>Use of key value test.</p>

```python
a = {1 : "철수", 2 : "영희", 3 : "짱구"}

print(1 in a) # true
```
