---
title: "The Observer Pattern"
description: "Understand the Observer pattern and how subscribers respond to changes in a subject."
pubDate: "2024-06-02T01:17:14+09:00"
category: "CS/자료구조"
tistoryId: 163
---

<p>The data.</p>

<blockquote>https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%EC%98%B5%EC%A0%80%EB%B2%84Observer-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90<br/><br/>https://velog.io/@octo__/%EC%98%B5%EC%A0%80%EB%B2%84-%ED%8C%A8%ED%84%B4Observer-Pattern</blockquote>

<h3><b>00. Before entering</b></h3>

<p> I knew about the Observer Pattern originally, but recently I have learned that this is actually the Observer Pattern and I’m trying to study and write properly when I’m using Spring Boot and NestJS’ EventListner functions that can separate interests and reduce connections by making logic!</p>

<h3><b>01. Observer Pattern</b></h3>

<p>The Observer pattern is a pattern of behavior that the objects are observing every time there is a change in the state, the objects are notified to each observer on the list and the observers are notified and take action.</p>

<p>It seems difficult to see, but it’s a pub/sub model that we often use.</p>

<figure class="alignCenter">
        <img alt="Observer Pattern — image 1" decoding="async" loading="lazy" src="/tistory/163/1.png"/>
</figure>

<p>The pub/sub model means the model that the Publisher receives and processes the Event when the Event is published by the Subscriber, and the current server system uses Kafka, RabbitMQ, Redis, etc.</p>

<p>Then the Observer pattern is difficult to say, when the status of the Publisher (Publisher) that the Observer (Suppliers) are observing changes (Event publishing), it is the way to notify the Observers (Subscriers) on each list and process the event.</p>

<p>The Observer pattern is used to implement a distributed event handling system to become one-to-many dependent, unlike other design patterns.</p>

<p>The text is based on Java.</p>

<h3><b>02. Pattern is</b></h3>

<figure class="alignCenter">
        <img alt="Observer Pattern — Image 2" decoding="async" loading="lazy" src="/tistory/163/2.png"/>
</figure>

<p>Now I will create the observer’s interface Observer and the implementation Subscriber, the observation subject’s interface Subject, and the implementation Publisher.</p>

```java
public interface Observer {
    void update();
}

class SubscriberA implements Observer {
    @Override
    public void update() {
        System.out.println("Publisher has been updated.");
    }
}

class SubscriberB implements Observer {
    @Override
    public void update() {
        System.out.println("Publisher has been updated.");
    }
}
```

<p>The Observer Interface declares the update method and creates the implementation chains SubscriberA and SubscriberB. In fact, the observer’s example is not different.</p>

<p>In the business form, you need to make a business logic.</p>

```java
interface Subject {
    void registerObserver(Observer observer);

    void removeObserver(Observer observer);

    void notifyObservers();
}

class Publisher implements Subject {
    List<Observer> observer;

    @Override
    public void registerObserver(Observer observer) {
        this.observer.add(observer);
    }

    @Override
    public void removeObserver(Observer observer) {
        this.observer.remove(observer);
    }

    @Override
    public void notifyObservers() {
        for (Observer observer : this.observer) {
            observer.update();
        }
    }
}
```

<p>And in the Subject interface it declares registerObserver to add observers, removeObserer to remove, notifyObservers to issue events and creates a implementation system Publisher.</p>

<p>When you check the code, you can see that the implementation chain Publisher is managing the observer as a List.</p>

```java
class Run {
    public static void main(String[] args) {
        Publisher publisher = new Publisher();
        Observer subscriberA = new SubscriberA();
        Observer subscriberB = new SubscriberB();

        publisher.registerObserver(subscriberA);
        publisher.registerObserver(subscriberB);

        publisher.notifyObservers();
    }
}
```

<p>Now, when you run the Observer pattern, you can create subscribers and Observer implementation instances, then create and put SubscriberA, SubscriberB instances in Publisher, and call NotifyObservers to send events to the Observer.</p>

<h3><b>03. The Objective Pattern.</b></h3>

<p>First, there are two great advantages of the Observer pattern.</p>

<ul>
<li>In real time, the changes of one object can be disclosed to another object.</li>
<li>It can make a favorable system with a smooth connection and eliminate the dependency between objects.</li>
</ul>

<p>The writer feels a big advantage in two of these. When using the EventListener features used by Spring Boot or NestJS, it seems great to feel that you can configure useful systems and remove dependence.</p>

<p>For example, when I say that I save log data in a particular business logic, I use EventListenr to separate interests from business logic and eliminate dependence. We do not want to make any impact on the business logic in the process of collecting log data.</p>

<p>There are two big points.</p>

<ul>
<li>If you use too much, the state management is difficult and instead the system becomes complicated.</li>
<li>Data distribution can cause a big problem.</li>
</ul>

<p>The Observer pattern makes a flexible system configuration, but if too much is written, it should be clear on which day the logic will go to what event, and that would rather be better to use within conventions, as appropriate, because the system becomes complex and the state management may be difficult.</p>

<h3><b>04. Finished...</b></h3>

<p>We will also have to check out the Event Listener in Express and the Spring Boot.</p>

<p>You will also use the Decorator Pattern to implement EventListener.</p>
