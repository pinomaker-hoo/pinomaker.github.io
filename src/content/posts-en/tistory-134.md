---
title: "Dart Functions"
description: "I’m learning about Dart first for Flutter learning, and the more I learn Dart, the more I get to know how much JavaScript and Java are mixed, so I’m surprised and satisfied that it’s easy to learn."
pubDate: "2023-01-09T23:27:08+09:00"
category: "F.E/Dart, Flutter"
tistoryId: 134
---

<h3><b>Before entering</b></h3>

<p><b>I’m learning about Dart first for Flutter learning, and the more I learn Dart, the more I get to know how much JavaScript and Java are mixed, so I’m surprised and satisfied that it’s easy to learn.</b></p>

<p><b>Flutter’s function is the same as Java and Javascript combined.</b></p>

<h3><b>Function, Function</b></h3>

<p>Functions in Dart, like other languages, help to re-execute one logic and enhance the re-use of code. </p>

<h4><b>Method of declaration.</b></h4>

<p>The way to declare a function in Dart should specify the return type of that function, as is the way to declare the Method in Java, and void can also be used if there are no returning values.</p>

```javascript
void printName(Sring name){
  print("Hello $name");
}

void main() {
  printName("Pino");
}
```

<p>It is not different from the other languages as it appears above. The main function can declare the function outside, and the function can receive the return type and the name and parameters of the function.</p>

```javascript
String getName(String name) => "My name is $name";

void main() {
  print(getName("pino");
}
```

<p>The unusual point is that if the code of the function is a line like JavaScript, it is possible to write as you see above.</p>

<h4><b>Named Parameters</b></h4>

<p>Named Parameters is an amazing but convenient feature supported by Dart. When calling the declared function, it is not possible to put Parameters in order, and it can be called in Key, Value format.</p>

```javascript
String text(String name, int age) => "My name is $name and age is $age";

void main() {
  print(text("pino", 23));
}
```

<p>The way to declare and call the existing functions is very common, not different from other languages as above. But the example below is called Named Parameters when it comes to a pair of key and value, not to put in order.</p>

```javascript
String text({String name, int age}) => "My name is $name and age is $age";

void main() {
  print(text(name : "pino", age : 23));
}
```

<p>Named Parameters is Null Safety, which allows users to offer two options when null enters the parameter, one is Default Value, and set the Default Value to declare the function to make null enters no problem and set the required.</p>

```javascript
// Default Value
String text(String name = "pino", int age = 0) => "My name is $name and age is $age";

void main() {
  print(text("pino", 23));
}

// Required
String text(required String name,required int age) => "My name is $name and age is $age";

void main() {
  print(text("pino", 23));
}
```

<h4><b>Optional Positional Parameters</b></h4>

<p>Optional Positional Parameters is set to ensure that you do not have to transfer the desired parameters to parameters when calling a function, and can be easily set as below.</p>

```javascript
String text(required String name,[int? age=23]) => "My name is $name and age is $age";

void main() {
  print(text("pino"));
}
```
