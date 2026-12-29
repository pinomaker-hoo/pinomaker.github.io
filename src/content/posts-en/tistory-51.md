---
title: "Making HTTP Requests in Python with requests and JSON"
description: "Communicate with Python requests and JSON."
pubDate: "2022-06-04T22:49:30+09:00"
category: "Language/Python"
tistoryId: 51
---

```python
#모듈 추출
import requests, json

#URL 설정
url = "http://localhost:8080/..."

#보낼 데이터를 json.dumps()를 이용하여 json으로 변환
body = json.dumps({
    "id" : 3,
    "name" : "감자",
    "weight" : 320
})

#header 설정으로, json 통신 셋팅
header = {
    "Content-Type" : "application/json"
}

#.content를 이용한 요청 후 응답을 res에 저장
res = requests.post(url, body, headers=header ).content

#응답 출력
print(res)
```
