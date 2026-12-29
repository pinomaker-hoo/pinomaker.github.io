---
title: "Python Lambda Functions"
description: "The Ramda function is temporarily used, not defined but can be stored and used in the variable, and calls are possible as soon as declared."
pubDate: "2022-06-12T15:21:06+09:00"
category: "Language/Python"
tistoryId: 63
---

<h4>The Ramadan?</h4>

<p>Small and no name. </p>

<h4>Ramsay’s declaration and use.</h4>

<p>The Ramda function is temporarily used, not defined but can be stored and used in the variable, and calls are possible as soon as declared.</p>

```python
# lambda 인자 : 실행식
lamda a, b : a + b
 
# 즉시 호출
print((lambda a, b : a + b)(3,  5)) # 8

# 변수에 람다 함수 저장
add = lamda a, b : a + b
print(add(3, 6)) # 9
```
