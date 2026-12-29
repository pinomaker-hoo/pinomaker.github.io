---
title: "[Python] 람다 함수"
description: "람다 함수는 임시적으로 사용하는 것이기에, 정의가 되지 않지만 변수에 저장하여 사용할 수도 있고, 선언하자마자 호출이 가능하다."
pubDate: "2022-06-12T15:21:06+09:00"
category: "Language/Python"
tistoryId: 63
---

<h4>람다 함수란?</h4>

<p>작고, 이름이 없는 함수를 말한다. </p>

<h4>람다  함수 선언 및 사용</h4>

<p>람다 함수는 임시적으로 사용하는 것이기에, 정의가 되지 않지만 변수에  저장하여 사용할 수도 있고, 선언하자마자 호출이 가능하다.</p>

```python
# lambda 인자 : 실행식
lamda a, b : a + b
 
# 즉시 호출
print((lambda a, b : a + b)(3,  5)) # 8

# 변수에 람다 함수 저장
add = lamda a, b : a + b
print(add(3, 6)) # 9
```
