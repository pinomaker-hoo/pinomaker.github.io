---
title: "Dart Variables"
description: "In the second half of 2022, all held at the Credit Guarantee Foundation and Giro Youth Room, I participated as a server developer in Hardcary 3, using NestJS to build a server of Stamp Map Service, which was the Burdle Market Activation Room, and then assigned mentor was Flutter Developer, who..."
pubDate: "2023-01-08T15:56:01+09:00"
category: "F.E/Dart, Flutter"
tistoryId: 132
---

<figure class="alignCenter">
        <img alt="[Dart] Let&#x27;s see about the variable — image 1" decoding="async" loading="lazy" src="/tistory/132/1.png"/>
</figure>

<h3><b>1. Before entering</b></h3>

<p>In the second half of 2022, all held at the Credit Guarantee Foundation and Giro Youth Room, I participated as a server developer in Hardcary 3, using NestJS to build a server of Stamp Map Services, which was the Burdle Market Activation Room, and then assigned mentor was Flutter Developer, and then there was interest in Flutter. </p>

<p>And I learned more about Flutter through developing youtuber such as Nomadcoder, and Flutter, which was often compared to him from me who used React Native for application development, was the subject of learning. This time, the school graduates will start learning about Flutter with an activity that gives opportunities to a side project.</p>

<h3><b>2. Variations of Dart</b></h3>

<p>There are two ways to declare a variable in Dart. One is using the keyword var to declare the variable, and the other has a way to specify the type of material.</p>

```javascript
void main() {
    var name = "김인후"; // var 사용
    String job = "developer"; // 타입 지정
}
```

<p>When using var, Dart makes a type argument according to the data entered, where important is that even if it uses var to declare variables, it cannot change the type and re-distribute the value. This means that the name has a string in, and it is only necessary to enter the string.</p>

<p>Typically, var is used as a regional variable within the function or method, and typing is used when declaring the variable within the Class or speciating properties. </p>

<h4><b>(1) Dynamic</b></h4>

<p>As mentioned above, Dart seems to have to absolute type protection such as Java or Typescriipt but there is a dynamic type that doesn’t have to keep the type for situations like JSON.</p>

```javascript
// var 이용
void main() {
  var name; // 변수를 선언만 하고 할당 X
  name = "김인후";
  name = 100;
}

// dynamic 이용
void main() {
  dynamic name;
  name = "김인후";
  name = 100;
}
```

<p>There are two ways to use Dynamic, such as how to use var and how to use dynamic type.</p>

<p>The variable is declared using var, but if you don’t assign the value at first, the variable will become a dynamic type and then you can put a number in a string.</p>

<p>And if the declaration is declared dynamic, it can also be used freely in the type.</p>

<h4><b>(2) Null</b></h4>

<p>In Dart, it is necessary to make sure that Null is processed if Null enters, it is necessary to make sure that Null is processed because there will be a runtime error with problems in the service.</p>

```javascript
bool isEmpty(String string) => string.length == 0;

main() {
  isEmpty(null);
}
```

<p>In the above example, a code that has not been processed for null occurs with a runtime error. </p>

<p>The way to process null in Dart is relatively simple and you can use the type '?' similarly to Typescript.</p>

```javascript
void main() {
  String? name = "김인후";
  name = null; // null도 허용
  
  name?.isEmpty;
}
```

<p>If you see the above example, when you declare a variable, you can see that the keyword is attached to '?', and when you use the method of the variable, you can see that the '?' is used only if the name is not null.</p>

<h4><b>3) The method of declaration, final</b></h4>

<p>The way to declare the equivalent that cannot be modified, such as the const of JavaScript or the final of Java, is to use the final.</p>

```javascript
void main() {
  final name = "인후";
  name = "민우"; // Error
}
```

<p>As above, you can use the keyword ‘final’ as using const in Javascript, and it is also possible to specify the type directly as below.</p>

```javascript
void main() {
 final String name = "김인후";
}
```

<h4><b>(4) late</b></h4>

<p>Late is to allow you to make the allocation later when declaring the value, not to allocate the value immediately. Unlike Java’s final or JavaScript’s const, Dart’s late lets you defer initialization. That is useful when the data arrives later, for example over the network.</p>

```javascript
void main() {
  late final String name;
  name = "인후";
}
```
