---
title: "[JavaScript] JS 표준 내장 객체, Map"
description: "Map은 JavaScript의 표준 내장 객체로, 키와 값이 쌍으로 이루어진 콜렉션이다."
pubDate: "2022-06-11T22:43:23+09:00"
category: "F.E/JavaScript"
tistoryId: 60
---

<h4>Map이란?</h4>

<p>Map은 JavaScript의 표준 내장 객체로, 키와 값이 쌍으로 이루어진 콜렉션이다.</p>

<p>Map 객체의 특징</p>

<ul>
<li>객체를  포함한 모든 값을 키로 사용 할 수 있다.</li>
<li>객체는 이터러블이 아니지만, Map은 이터러블이다.</li>
<li>키 값이 고유하다.</li>
</ul>

<p>Map 생성</p>

```javascript
const map = new Map([["key", "value"], ["key1", "value1"]])
console.log(map) // Map(2) {'key' => 'value', 'key1' => 'value1'}
```

<p>set()를 이용한 요소 추가</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"]])
map.set("해산물", "오징어")
map.set("캐릭터", "짱구").set("물고기", "금붕어") //중복 키는 추가 안 됨

console.log(map)
// Map(4) {'고기' => '삼겹살', '물고기' => '금붕어', '해산물' => '오징어', '캐릭터' => '짱구'}
```

<p>get(key)를 이용한 요소 추출</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"]])

console.log(map.get("고기")) // "삼겹살"
```

<p>has(key)를 이용한 요소 존재 확인</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"]])

console.log(map.has("물고기")) // true
console.log(map.has("닭고기")) // false
```

<p>delete(key), clear()를 이용한 요소 삭제</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"], ["닭고기", "치킨"]])

map.delete("고기")
console.log(map) // Map(2) {'물고기' => '금붕어', '닭고기' => '치킨'}

map.clear()
console.log(map) //Map(0) {}
```

<p>forEach를 이용한 순회</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"], ["닭고기", "치킨"]])

//매개 변수는 3개, (value, key, Map 객체)

map.forEach((v, k, map) => console.log(v, k, map))

// 삼겹살 고기 Map(3) {'고기' => '삼겹살', '물고기' => '금붕어', '닭고기' => '치킨'}
// 금붕어 물고기 Map(3) {'고기' => '삼겹살', '물고기' => '금붕어', '닭고기' => '치킨'}
// 치킨 닭고기 Map(3) {'고기' => '삼겹살', '물고기' => '금붕어', '닭고기' => '치킨'}
```

<p>for of를 이용한 순회</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"], ["닭고기", "치킨"]])

for( i of map ){
  console.log(i)
}

// ['고기', '삼겹살']
// ['물고기', '금붕어']
// ['닭고기', '치킨']
```
