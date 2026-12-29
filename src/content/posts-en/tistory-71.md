---
title: "JavaScript Symbols"
description: "JavaScript has six primary types (Number, String, null, undefined, Boolean, Symbol) and one object type (Object), and the symbol type is also added to ES6 as one of six primary types."
pubDate: "2022-08-09T11:15:00+09:00"
category: "F.E/JavaScript"
tistoryId: 71
---

<p>JavaScript has six primary types (Number, String, null, undefined, Boolean, Symbol) and one object type (Object), and the symbol type is also added to ES6 as one of six primary types.</p>

<h4>The symbol?</h4>

<p>The property key of the object is set unilaterally to prevent conflict of the property key.</p>

<h4>Creation of Symbol</h4>

<p>The symbol is generated through the function Symbol().</p>

```javascript
const symbol1 = Symbol()
const symbol2 = Symbol("Hello") 

console.log(symbol1) //Symbol()
console.log(symbol2) //Symbol(Hello)
```

<p>The symbol is the data type that guarantees uniqueity, and if you put the same string, a different value comes out.</p>

```javascript
const a = Symbol()
const b = Symbol() 
a == b ? console.log("true") : console.log("false") //false

const c = Symbol("Hello")
const d = Symbol("Hello")
c == d ? console.log("true") : console.log("false") //false
```

<h4>Use of symbols.</h4>

<p>The key of an object must have a uniqueity, so the symbol that guarantees its uniqueity can be used as a key value.</p>

```javascript
const obj = {}
 
const a = Symbol()
const b = Symbol()

obj.a = "Hello"
obj.b = "GoodBye"
 
console.log(obj) // {Symbol(): 'Hello', Symbol(): 'GoodBye'}
console.log(obj.a) // Hello
console.log(obj.b) // GoodBye
```
