---
title: "Common Python Functions"
description: "Return the results executed by possible operational string."
pubDate: "2022-04-20T17:33:54+09:00"
category: "Language/Python"
tistoryId: 13
---

<h4>01. print()</h4>

<p>A number of data output.</p>

```python
print("Hello " + "world") //Hello world

print("Hello ", "world") //Hello world
```

<h4>02. eval()</h4>

<p>Return the results executed by possible operational string.</p>

```python
eval("3+12") //15

eval("3/2") //1.5
```

<h4>03. type()</h4>

<p>You can find the value of the variable.</p>

```python
type(3) //<class 'int'>

type(3.14) //<class 'float'>

type("Hello") //<class "str">
```

<h4>04. divmod()</h4>

<p>Divmod (a, b) performs the share and the rest of the share together.</p>

```python
28 // , 28 % 3 // 9, 1

divmod(28, 3) // 9, 1

num1, num2 = divmod(28/3)
print(num1, num2) //9, 1
```

<h4>05. input()</h4>

<p>Input value. <span>The letter.</span>The receiving.</p>

```python
abc = input()
>>> 김인후
print(abc) // 김인후

def = input("Enter ur name")
>>> Enter ur name 김인후
print(def) //김인후
```

<h4>06. Data conversion functions str(), int(), float()</h4>

<p>Str() is a string, int() is a correct number, float() erroneously converts the data type.</p>

```python
str(235) // "235"

int("235") //235

float(123) //123.0
```

<h4>07. 10Digital conversion functions bin(), oct(), hex()</h4>

<p>16 transition to bin(), 8 transition to oct(), 2 transition to hex()</p>
