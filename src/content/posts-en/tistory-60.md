---
title: "The JavaScript Map Object"
description: "Map is a standard built-in object in JavaScript, a collection of keys and values in pair."
pubDate: "2022-06-11T22:43:23+09:00"
category: "F.E/JavaScript"
tistoryId: 60
---

<h4>The map?</h4>

<p>Map is a standard built-in object in JavaScript, a collection of keys and values in pair.</p>

<p>Specificity of Map.</p>

<ul>
<li>You can use any value including the object.</li>
<li>Objects are not iterable, but maps are iterable.</li>
<li>Key value is unique.</li>
</ul>

<p>Map created.</p>

```javascript
const map = new Map([["key", "value"], ["key1", "value1"]])
console.log(map) // Map(2) {'key' => 'value', 'key1' => 'value1'}
```

<p>Additional elements used by set()</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"]])
map.set("해산물", "오징어")
map.set("캐릭터", "짱구").set("물고기", "금붕어") //중복 키는 추가 안 됨

console.log(map)
// Map(4) {'고기' => '삼겹살', '물고기' => '금붕어', '해산물' => '오징어', '캐릭터' => '짱구'}
```

<p>Use the key to get.</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"]])

console.log(map.get("고기")) // "삼겹살"
```

<p>Identify the key that has.</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"]])

console.log(map.has("물고기")) // true
console.log(map.has("닭고기")) // false
```

<p>Delete (key) and clear (clear)</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"], ["닭고기", "치킨"]])

map.delete("고기")
console.log(map) // Map(2) {'물고기' => '금붕어', '닭고기' => '치킨'}

map.clear()
console.log(map) //Map(0) {}
```

<p>Use of forEach.</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"], ["닭고기", "치킨"]])

//매개 변수는 3개, (value, key, Map 객체)

map.forEach((v, k, map) => console.log(v, k, map))

// 삼겹살 고기 Map(3) {'고기' => '삼겹살', '물고기' => '금붕어', '닭고기' => '치킨'}
// 금붕어 물고기 Map(3) {'고기' => '삼겹살', '물고기' => '금붕어', '닭고기' => '치킨'}
// 치킨 닭고기 Map(3) {'고기' => '삼겹살', '물고기' => '금붕어', '닭고기' => '치킨'}
```

<p>for the use of</p>

```javascript
const map = new Map([["고기", "삼겹살"], ["물고기", "금붕어"], ["닭고기", "치킨"]])

for( i of map ){
  console.log(i)
}

// ['고기', '삼겹살']
// ['물고기', '금붕어']
// ['닭고기', '치킨']
```
