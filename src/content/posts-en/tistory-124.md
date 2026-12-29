---
title: "Template Engines: Mustache Syntax"
description: "Mustache is a Template Engine with control structure, the most simple and multi-language grammatics supports, and there are several template Engine based on Mustache, represented by Handlebars and Hogan.js."
pubDate: "2022-11-17T12:43:09+09:00"
category: "B.E/Spring"
tistoryId: 124
---

<blockquote>Reference site: https://taegon.kim/archives/4910</blockquote>

<figure class="alignCenter">
        <img alt="Templatee Engine, Mustache Grammar — Image 1" decoding="async" loading="lazy" src="/tistory/124/1.png"/>
</figure>

<h3><b>Mustache</b></h3>

<p>Mustache is a Template Engine with control structure, the most simple and multi-language grammatics supports, and there are several template Engine based on Mustache, represented by Handlebars and Hogan.js.</p>

<h3><b>Use of variables.</b></h3>

<p>Use the data below to find out how to use the variables in Mustache</p>

```javascript
// Data
{
  "name" : "Chris",
  "company" : "<b>Github</b>"
}
```

<p>In Mustache, to enter and use the variable name in {{ }} as {{ name }}, a string automatically becomes a HTML scape to get an output but not a scape to extract a string using {{{ }}.</p>

```javascript
// mustache
* {{name}}
* {{age}}
* {{company}}
* {{{company}}}

// 결과
* Chris
*
* &lt;b&gt;Github&lt;/b&gt;
* <b>Github</b>
```

<p>If you are not a simple object, if there is an object within the object or other forms of data are like below, then use the key of the object in the existing Javascript to access Value using .</p>

```javascript
// 예시 데이터
{
  "name" : "Chris",
  "company" : {
    "name" : "Github",
    "address" : {
      "country" : "USA"
    }
  }
}
```

```javascript
// mustache
Country : {{company.address.country}}

// 결과
Country : USA
```

<h3><b>The Section (Section)</b></h3>

<p><b>Section grammatics is used in the place of a conditional or repeated word, starting with {{#variable}} and ending with {{/variable}}. If the variable is ordered as a repetitive word, otherwise it is used as a conditional word, [0, false, null, ''] is considered as a false and does not come out as the content of the section.</b></p>

<h4><b>Conditions</b></h4>

<p>If the value of the variable is order or conditional, even if it is order, empty order is treated as a false conditional and the content of the section is not output.</p>

```javascript
// 데이터
{
  "person" : false
}
```

<p>In the above data, you can see that "not output" is not a output because person is false.</p>

```javascript
// mustache
출력됩니다.
{{#person}}
  출력안됩니다.
{{/person}}

// 결과
출력됩니다.
```

<hr/>

<p>The data can also be used as below, but within the section it is possible to use the properties of the variable, that is, the properties of the object as a variable.</p>

```javascript
// 데이터
{
  "person" : {"name" : "Jon"}
}
```

```javascript
// mustache
{{#person}}
  {{name}}
{{/person}}

// 결과
Jon
```

<h4><b>Repeated</b></h4>

<p>If the value of the variable is arranged, the repetition will be executed rather than a condition.</p>

```javascript
// 데이터
{
  "repo" : [
    { "name" : "resque" },
    { "name" : "hub" },
    { "name" : "rip" }
  ]
}
```

```javascript
// mustache
{{#repo}}
  <b>{{name}}</b>
{{/repo}}

// 결과 
<b>resque</b>
<b>hub</b>
<b>rip</b>
```

<h4><b>The reverse section.</b></h4>

<p>As a block that only comes out in the conditions opposed to section, it is similar to the logical operator's negative operator. If the value of a non-used variable or variable is false, similar to 0 or empty arrangement, it shall be written in the form of {{^variable}} {{/variable}} for the output.</p>

```javascript
// 데이터
{
  "repo": []
}
```

```javascript
// mustache
{{#repo}}
  <b>{{name}}</b>
{{/repo}}
{{^repo}}
  저장소가 없네요. -_-
{{/repo}}

// 결과
저장소가 없네요. -_-
```

<h4><b>Commentary</b></h4>

<p>{{ ! It is possible to put it in the point of view.</p>

```
<h1>Today{{! 여기는 안 나옵니다. }}</h1>
```

```
<h1>Today</h1>
```

<h4><b>Part of Template.</b></h4>

<p>Parts are the function that allows external files to be part of a template.<span> </span>Use the file name.</p>

<p>Part Template, Partials is a feature that allows external files to be called part of the template as {{ &gt; file name}}.</p>

```javascript
// base.mustache
<h2>Names</h2>
{{#names}}
  {{> user}}
{{/names}}

// user.mustache
<strong>{{name}}</strong>
```

<p>The above code is actually unlikely to look at the same template code.</p>

```
<h2>Names</h2>
{{#names}}
  <strong>{{name}}</strong>
{{/names}}
```

<h4><b>Set up.</b></h4>

<p>Starting with Template.<span> </span>and<span> </span>You can change it to another person. When changing the individual<span> </span>I use it as a closed. The second is temporarily.<span> </span>Change to % and return.<span> </span>Changing the template code.</p>

<p>You can change the Template Tag {{ }} to another distinctor. When changing the distinction, it will be used as {{=the distinctive distinction=}}</p>

```javascript
// <% %>로 구분자 태그 변경
{{=<% %>=}}
* <% ERB_스타일_태그 %>

// {{ }}로 구분자 태그 변경
<%={{ }}=%>
* {{ 원래_템플릿_코드 }}
```

<p>The above template code is the second line ({{=&lt;%&gt;&gt;=}}) and the fourth line (&lt;%={{ }}=%&gt;) each.<span> </span>and %<span> </span>We are changing to. Like TeX, two interim numbers are useful when dealing with templates that have a special meaning.</p>
