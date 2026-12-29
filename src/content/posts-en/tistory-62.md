---
title: "Python Functions"
description: "A program that performs specific functions."
pubDate: "2022-06-12T14:43:49+09:00"
category: "Language/Python"
tistoryId: 62
---

<h4>The command?</h4>

<p>A program that performs specific functions.</p>

<p>Functions in Python are divided into customized and built-in functions.</p>

<h4>Statement and calling.</h4>

```python
# 함수 선언
def a ():
  print("hello") # 들여쓰기 주의
  
a() # 함수 호출

# "hello"
```

<p>At Python, the point of attention is declared. Proclamation of the function and the code that is included in the function is written using input.</p>

<p>As in other languages, but functional definitions and calls are different.</p>

<p>If the function def ~~ is done, it creates a function, declares, does not run. </p>

<p>To perform the declared function you need to call, how to call. <span>The Name (</span> is .</p>

<h4>Use of the person.</h4>

<p>Basic people are used below.</p>

```python
# 리턴이 있는 함수 선언
def add(a, b):
  return a + b
  
result = add(3, 2) # 결과를 result에 저장
print(result) # 5
```

<p>You can also set a basic factor value if the factor value does not exceed.</p>

```python
def self (name = "피노"):
  return "안녕하세요! 저의 이름은 " + name + " 입니다. "
  
# 인자가 없는 호출
print(self()) # 안녕하세요! 저의 이름은 피노 입니다. 

# 인자가 있는 호출
print(self("감자")) # 안녕하세요! 저의 이름은 감자 입니다.
```

<p>The order of the person is possible.</p>

```python
def self (name, dream):
  return name + "의 꿈은 " + dream + " 입니다."

print(self(dream = "개발자", name = "피노"))
# 피노의 꿈은 개발자 입니다.
```

<h4>The variable *args</h4>

<p>The variable is that the number of people can be changed or misleading.</p>

<p>When the variable factor is used, the person passes to a tub.</p>

```python
def student(*names):
    for a in names:
        print("팀원 : " + a)

student("피노")
print("---------------")
student("철수", "영희")
print("---------------")
student(*["철수","영희", "맹구"])

# 팀원 : 피노
# ---------------
# 팀원 : 철수
# 팀원 : 영희
# ---------------
# 팀원 : 철수
# 팀원 : 영희
# 팀원 : 맹구
```

<p>* means dissolving a tube or list and changing it into the form of variable factor, if you want to get the variable factor in the function declaration, then when calling the function, if you want to put it into the list factor, then add * before the list.</p>

<h4>The random keyword factor **kwargs</h4>

<p>Use it when you want to get the Dixon.</p>

```python
# 딕셔너리를 받는 함수 sports
def sports(**sports):
    for key in sports:
    	# key를 기준으로 순회하며, key를 이용한 value 추출도 가능
        print(key + " : " + sports[key])


sportsList = {"구기" : "축구", "격투기" : "복싱", "맨몸" : "수영"}

sports(**sportsList)

# 구기 : 축구
# 격투기 : 복싱
# 맨몸 : 수영
```

<h4>Local and local variables.</h4>

<p>A local variable means a function declared inside the function and is not used outside the function.</p>

```python
name = "피노" # 전역 변수 name

def hello ():
  name = "김인후" # 지역 변수 name
  print(name)
  
hello() # 김인후
```
