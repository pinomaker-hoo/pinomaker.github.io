---
title: "JavaScript: map, filter, and reduce"
description: "Access to the layout and callback function defines it as a new value, creating a new layout and returning it is mainly used when rotating the layout."
pubDate: "2022-08-19T13:59:00+09:00"
category: "F.E/JavaScript"
tistoryId: 84
---

<h3><b>MAP()</b></h3>

<p>Access to the layout and callback function defines it as a new value, creating a new layout and returning it is mainly used when rotating the layout.</p>

<p>The method of use is arr.map(() =&gt; {}), which can be saved in a new variable, or show an event connection or UI such as log.</p>

```javascript
const arr = [1, 2, 3]

// 배열 arr의 값을 2배로 곱한 새로운 배열 반환해 mapArr에 저장
const mapArr = arr.map(item => item*2)
console.log(mapArr) // [2, 4, 6]
```

<p>The parameters of map() are value, index, and source, each value is the value of each element, index is order, source is a rotating layout, and all parameters do not need to be used.</p>

<ul>
<li>value: element value</li>
<li>Index: The index of the element</li>
<li>Source: The Circuit</li>
</ul>

```javascript
const arr = [1, 2, 3]

arr.map((value, index, source) => {
    console.log(`value : ${value}, index : ${index}, source : ${source}`)
})

// value : 1, index : 0, source : 1,2,3
// value : 2, index : 1, source : 1,2,3
// value : 3, index : 2, source : 1,2,3
```

<h4><b>Use the map() in iterable.</b></h4>

<p>In the Iterable object, map() is created and used as below.</p>

```javascript
// 학생 리스트
const students = [
    {name : "철수", age : 19},
    {name : "영희", age : 18},
    {name : "미영", age : 17},
]

// Map 함수 직접 생성
const map = (f, item) => {
    let res = []
    for(const a of item) res.push(f(a))
    return res
}

// Map 함수 사용
    
console.log(map(item => item.name, students)) // [ '철수', '영희', '미영' ]
```

<p>The function map receives the callback function and the rotating iterable as parameters for what conditions will be defined as a new value, and returns the new order res.</p>

<h3><b>Filter()</b></h3>

<p>Filter is used when the data, such as the name, finds an object that meets a specific condition, and also returns a new order that gathers all the elements that pass the test of a given function when it approaches the arrangement to evaluate the condition.</p>

```javascript
// 학생 리스트
const students = [
    {name : "철수", age : 19},
    {name : "영희", age : 18},
    {name : "미영", age : 17},
]

// Filter 함수 사용
const data = students.filter(item => item.age>17)
console.log(data) // [{ name: '철수', age: 19 }, { name: '영희', age: 18 }]
```

<h4><b>Use the filter() in iterable.</b></h4>

<p>Filter() is created and used as below.</p>

```javascript
// Filter 함수 직접 생성
const filter = (f, item) => {
    const res = []
    for(const a of item) f(a) && res.push(a)
    return res
}

// 학생 리스트
const students = [
    {name : "철수", age : 19},
    {name : "영희", age : 18},
    {name : "미영", age : 17},
]

// Filter 함수 사용
const filterStudent = filter(item => item.age>17, students)
console.log(filterStudent) // [{ name: '철수', age: 19 }, { name: '영희', age: 18 }]
```

<h3><b>Reduce()</b></h3>

<p>When rotating the order, it is a function that executes the reduser function and returns one result.<b></b></p>

```javascript
const arr = [1, 2, 3]
const sum = arr.reduce((total, val) => total + val, 0)
console.log(sum) // 6
```

<p>The parameters of Reduce() are total, value, index, and source, each total is accumulated value, value is current value, index is order, source is rounded arrangement, and all the parameters are not required to be used.</p>

<ul>
<li>Total: the amount of value</li>
<li>Value: Current value</li>
<li>Index: The index of the element</li>
<li>Source: The Circuit</li>
</ul>

<h4><b>Use the filter() in iterable.</b></h4>

<p>Filter() is created and used as below.</p>

```javascript
const reduce = (f, acc, item) => {
    for(const a of item){
        acc = f(acc, a)
    }
    return acc
}

const add = (a,b) => a + b

const reduceValue = reduce(add, 0, [1, 2, 3, 4, 5])
console.log(reduceValue) // 15
```
