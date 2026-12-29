---
title: "NestJS Pipes"
description: "It provides the opportunity to convert the request object before it is sent to the router handler."
pubDate: "2022-11-14T13:47:50+09:00"
category: "B.E/Nest JS"
tistoryId: 121
---

<h3><b><span>Pipe</span></b><span></span></h3>

<p><span>It provides the opportunity to convert the request object before it is sent to the router handler.</span></p>

<p><span>Pipe is mainly used for conversion and validity testing.</span></p>

<ul>
<li>Transformation: Convert input data to the desired format</li>
<li>Validation: Exception processing if the input data is not valid according to the criteria defined by the user</li>
</ul>

<p>@nest/common Module has a built-in pipe.</p>

<ul>
<li>ValidationPipe</li>
<li>ParseIntPipe</li>
<li>ParseBoolPipe</li>
<li>ParseArrayPipe</li>
<li>ParseUUIDPipe</li>
<li>DefaultValuePipe</li>
</ul>

<p>Among them ParseIntPipe, ParseBoolPipe, ParseArrayPipe, ParseUUIDPipe are used to check the type of the transmitted factor, /board/:id requiring parameter id is the type string, if it was using it as a number from inside in Controller or Service etc. In order to create unnecessary duplicate codes that need to be converted into string and used, if you write like the code below, you can use a pip to bind it.</p>

```typescript
@Get('/:id')
findOne(@Param('id', ParseIntPipe) id: number) {
  return this.usersService.findOne(id);
}

// param id는 string이지만, ParseIntPipe를 이용하여 number로 변환
```

<p>DefaultValuePipe can set the default values to the value of a factor, and is used if the query parameter is missed. </p>

<p>The example below has set the default values to receive offset and limit as a query parameter when searching for a user list, in case they are missed by DefaultValuePipe.</p>

```typescript
@Get()
findAll(
  @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
  @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
) {
  console.log(offset, limit);

  return this.usersService.findAll();
}
```
