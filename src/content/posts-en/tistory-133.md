---
title: "Dart Data Types"
description: "Learning any language or having knowledge of the data type for that language is a good application, especially if you build a server or communicate with a server."
pubDate: "2023-01-08T18:49:38+09:00"
category: "F.E/Dart, Flutter"
tistoryId: 133
---

<p>Whether you learn any language, you need to have knowledge of the data form for your language. Especially when it comes to building a server or communicating with a server.</p>

<p>The purpose of this post is to understand Dart's data form.</p>

<h3><b>1. Basic data.</b></h3>

<p>Dart has a string of the string, a number-like num, an int, double which he is inherited, and a bool that means true and false.</p>

<p><b>String</b></p>

```javascript
void main() {
  String name = "김인후";
  var job = "developer"
}
```

<p>In Dart, to use a string, you should use the keyword String as shown above, or if you declare a string as var and assign it, the variable becomes a string variable.</p>

<h4><b>int, double, num</b></h4>

```javascript
void main() {
  int age = 22;
  double height = "172.1"
}
```

<p>The number type in Dart is the number type and the int and double type derived from the num type. Num is not actually used, int is the exact number, and double is the data possible to a minority.</p>

<p>Dart is a basic data form.</p>

<h4><b>bool</b></h4>

```javascript
void main() {
  bool isHappy = true;
  bool isFemale = false;
}
```

<p>In Dart, the data format for reference and false representation is bool, which is used in the same way as JavaScript’s boolean.</p>

<h3><b>2. Listed</b></h3>

<p><b>Like the layout of JavaScript, Dart also has list forms of data in List, Map, Set etc.</b></p>

<h4><b>List</b></h4>

<p>The list of Dart is the same as the list of other languages. It is characteristic that it can only be configured in the same type, and there is a way to create List using var to borrow List data or declare List as a keyword.<b></b><b></b></p>

```javascript
void main() {
  var list = [1, 2, 3, 4];
}
```

<p>If the above example uses var to assign List to a variable as a way to create List, the variable becomes List type. As I said before, the number in the list will be list &lt;int&gt;.</p>

```javascript
void main() {
  List<String> fruitList = ["사과", "배", "수박"];
}
```

<p>In other words, it is possible to declare as List &lt;type&gt; like Java.</p>

<p>List offers the features of colletion if and collection for, which is a very convenient feature when dealing with lists.</p>

<h4><b>collection if</b></h4>

```javascript
void main () {
  bool isLoginned = true;
  List<String> menuList = ["Main", "Board", if(isLoginned) "MyPage"];
}
```

<p>Collection if is a very convenient feature that can put conditions in List data and process the data quarter according to it, and is very convenient when doing functions such as showing the menu according to whether logging or not when developing the Web or App.</p>

<h4><b>String Interpolation</b></h4>

<p>To understand the collection for, you need to know about String Interpolation. This feature performs the function that allows you to easily place variables within a string like Template Literals in JavaScript.</p>

```javascript
void main() {
  String name = "pino";
  String text = "Hello My Name is $name"; // Hello My Name is pino
}
```

<p>As above, the keyword '$' within a string is used to insert the variable within a string for free use, and even using as below, it is also possible to calculate.</p>

```javascript
void main() {
  int age = 23;
  String text = "1년 후 나의 나이는 {age + 1}이야";
}
```

<h4><b>collection for</b></h4>

<p>Collection for is easy when adding data in List and it’s like joining JavaScript’s Map and ...arr.</p>

```javascript
void main() {
  List<String> oldFruits = ["apple", "pear"];
  List<String> newFruits = ["banana", "tomato", for(var item in oldFruits) "good $item"
}
```

<p>If you see the example above, you can edit each element like for of, not just adding oldFruits to newFruits.</p>

<h3><b>3. Map and Set</b></h3>

<h4><b>Map</b></h4>

<p>Map means data consisting of key and value, such as the dictionaries of Python, the objects of Javascript. Map can also be used in two ways to declare using the map keyword, or to declare as var and assign Map data.</p>

```javascript
void main() {
  Map<String, String> person = {
    "name" : "inhoo",
    "job" : "developer"
  }
  
  var data = {
    "age" : 23,
  }
}
```

<p>If you see above, there is an unusual point that key and value should be specified or used to specify as the type and only use as the type.</p>

<h4><b>Set</b></h4>

<p>Set is a data type that all the elements in the list must be unique, and it can easily be generated as below in Dart.</p>

```javascript
void main() {
  Set<int> pk = {1,2,3,4};
}
```
