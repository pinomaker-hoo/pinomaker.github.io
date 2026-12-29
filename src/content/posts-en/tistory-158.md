---
title: "The State Pattern"
description: "The state pattern is a pattern in which the object itself does not act according to its state in situations where it must act according to the state of an object, but objectivizes the state and assigns the state to act."
pubDate: "2024-04-13T18:29:17+09:00"
category: "CS/자료구조"
tistoryId: 158
---

<h3><b>State Pattern (State Pattern)</b></h3>

<p> The state pattern is a pattern in which the object itself does not act according to its state in situations where it must act according to the state of an object, but objectivizes the state and assigns the state to act.</p>

<figure class="alignCenter">
        <img alt="" decoding="async" loading="lazy" src="/tistory/158/1.png"/>
    <figcaption>Source: https://pharokeepers.github.io/pharo/2019/08/02/State-Design-Pattern.html</figcaption>
</figure>

<p> In a simple word, it is not the way that class has the status as value in Class, but the way that class declares the status as Class and defines the behavior that the class of that state should do as methods and calls it after capturing it into an interface.</p>

<h3><b>Used by Yes.</b></h3>

<p>Then let us use the Person Class to listen.</p>

<p> The age is distinguished by child (child), adult (adult) and senior (old). The method that moves according to the state is available and when you move, let’s look at the settings that age and return to child again.</p>

```java
public class Person {
    public static final String CHILD = "CHILD";
    public static final String ADULT = "ADULT";
    public static final String SENIOR = "SENIOR";

    public String age;

    public Person() {
        this.age = CHILD;
    }

    public void setAge(String age) {
        this.age = age;
    }

    public void run() {
        if (this.age.equals(CHILD)) {
            System.out.println("아이는 달립니다.");
            setAge(ADULT);
        } else if (this.age.equals(ADULT)) {
            System.out.println("어른은 빨리 달립니다.");
            setAge(SENIOR);
        } else if (this.age.equals(SENIOR)) {
            System.out.println("노인은 느리게 달립니다.");
            setAge(CHILD);
        }
    }
}
```

<p>The above code is a code composed of Java, and the Person Class has age status, and the method called run is composed.</p>

<p>In the run methods, you can see that it is possible to use the if for quarter-treatment depending on the state of age, which is a disadvantage that the code becomes more and more complicated when the state increases or the action according to the state needs to be added.</p>

<p>This can be solved using the State Pattern.</p>

```java
public interface PersonState {
    void run();
}
```

```java
public class ChildState implements PersonState {
    @Override
    public void run() {
        System.out.println("아이는 달립니다.");
    }
}

public class AdultState implements PersonState {
    @Override
    public void run() {
        System.out.println("어른은 빨리 달립니다.");
    }
}


public class Senior implements PersonState {
    @Override
    public void run() {
        System.out.println("노인은 느리게 달립니다.");
    }
}
```

```java
public class PersonContext {
    PersonState personState;

    void changeState(PersonState state) {
        this.personState = state;
    }

    void run() {
        this.personState.run();
        changeState(new AdultState());
    }
}
```

<p>If you see the above code, you can see that it is not to manage the status as a value unlike the existing code, but to manage it as a class. The class to call the action has PersonState as a value, and the run method can be seen to manage it as calling the current state of run method.</p>
