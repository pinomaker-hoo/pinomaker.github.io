---
title: "Handling Exceptions with node-optional"
description: "Use node-optional to handle missing values and exceptions explicitly."
pubDate: "2024-10-18T15:10:47+09:00"
category: "B.E/Nest JS"
tistoryId: 164
---

<blockquote>The text was written according to the NestJS + TypeORM standard.</blockquote>

<p><a href="https://www.npmjs.com/package/node-optional" rel="noopener" target="_blank">node-optional</a> — A utility class for handling optional values. Latest version: 1.0.2, last published: 24 days ago. Start using node-optional in your project by running `npm i node-optional`. There are no other projects in the npm registry using node-optional.</p>

<h3>node-optional</h3>

<p>The node-optional package is a way that can be processed similarly to the Optional in Java, even in the node.</p>

<p>I like the NestJS, TypeORM to use Repository patterns among them. Backend studies began with Express, but it seems that there is something like Spring boot first than NestJS.</p>

<p>If you are implementing the API, you will only find one data, and if you do not throw the Exception in a considerable number of cases, generally as below.</p>

```typescript
  /**
   * 유저 데이터를 조회합니다.
   * @param {number} userId
   * @returns {Promise<User>}
   */
  public async findOne(userId: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('유저를 찾을 수 없습니다.');
    }

    return user;
  }
```

<p>In userRepository to search the user based on the ID, there are no searched data that may exceed null and if there is No Exception it returns the user data.</p>

<p>I really remembered the code that I thought about hundreds of times, using Java’s Optional to throw it into one line.</p>

```java
    public User findOneById(Integer userId) {
        return userJpaRepository.findUserByUserId(userId).orElseThrow(() -> new NotFoundException("유저를 찾을 수 없습니다."));
    }
```

<p>In Java, you can use the Optional Class to reduce and write the code written in multiple lines in TS to one line. Node-optional offers similar features as Optional in Java.</p>

<h3>node-optional </h3>

```typescript
import Optional from 'node-optional';

  /**
   * 유저 데이터를 조회합니다.
   * @param {number} userId
   * @returns {Promise<User>}
   */
  public async findOne(userId: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    return Optional.of(user).orElseThrow(
      NotFoundException,
      '유저를 찾을 수 없습니다.',
    );
  }
```

<p>Node-optional provides the ability to throw the same exception using orElseThrow method if there is no value that enters Optional.of(), as above.</p>

<p>This is a benefit that it can be written a little more conveniently than the code you wrote before.</p>
