---
title: "Baekjoon 1110: Finding a New Number"
description: "When I saw the problem, I thought it would be done soon, and it took a little time to make a lot of good mistakes."
pubDate: "2022-08-26T15:51:12+09:00"
category: "CS/알고리즘 문제"
tistoryId: 101
tags: ["java", "The algorithm", "Repeated", "Conditions", "The Hundred."]
---

<blockquote>If the number is larger or equal to 0 or less than 99 or the same number is given, you can do the following calculations. <br/>If the first given number is smaller than 10, then add the number of each place and make a two-point number with the front of 0. <br/>Then, if you follow the rightest number of a given number and the rightest number of the agreement you have sought in front, you can create a new number. <br/>Let’s see the next example.<br/><br/>Start from 26. 2 + 6 = 8 The new number is 68. 6 + 8 = 14 The new number is 84. 8 + 4 = 12 The new number is 42. 4 + 2 = 6 The new number is 26.<br/>The above example can only return to the original number by four times. The length of the 26 cycle is 4.<br/>When the N is given, make a program that saves the length of the cycle of N.<br/><b></b></blockquote>

<p>When I saw the problem, I thought it would be done soon, and it took a little time to make a lot of good mistakes.</p>

<p>First, in the main method, using the scanner to receive the user's input value, if not the exact number of 0 - 99, the program was closed.</p>

<p>If you enter a value of 0 to 99, send and run the value that has been entered in the cycle method.<b></b></p>

```java
// 메인 메서드
public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int num = sc.nextInt();
    if(num<0 || num > 99){
        System.out.println("다시 입력하세요. 숫자가 0보다 작거나 99보다 큽니다.");
    } else{
        cycle(num);
    }
}
```

<p>The method cycle receives the correct number of 0 to 99 that the user enters.</p>

```java
 public static void cycle(int start){
        int a, b, value;
        if(start < 10){
            b = start;
            a = 0;
        } else{
            b = start % 10;
            a = (start - b)/10;
        }
        value = a + b ;
        System.out.println(a + "+" + b + "=" + value);
        for (int i = 1; i > 0; i++) {
            if(start == b * 10 + value){
                System.out.println("Cycle : " + i);
                break;
            }
            a = b;
            if(value  > 9) value = value % 10;
            b = value;
            value = a + b;
            System.out.println(a + "+" + b + "=" + value);
        }
    }
```

<p>First, we declared the value to continue adding as a + b = value to be used as a variable, and under the condition that if the user's input value is smaller than 10, there was a condition that the number should be attached to 0 before it, if using the letter to process the quarter in case not smaller than 10 and borrowed the value to a and b.</p>

<p>If you enter 5 smaller than 10, think that it is 05 and to create a structure named 0 + 5 = 5, the initial value of a is 0 and b, and if it is not smaller than 10, each number is required.</p>

<p>As the rest of the operator, the remaining value that divides 10 in two numbers becomes a number of points, and if you divide 10 except for the remaining number just out in the number, it becomes a number of points.</p>

```java
// 두 자릿수의 각 자릿값 구하기
// 25를 입력 받으면, 2와 5로
int num = 25
int b = num % 10; // b = 5
int a = (num - a)/10; // a = 2
```

<p>Repeat the code until the value entered comes out.</p>

<p>For 26 days, 2 + 6 = 8 new numbers 68, 6 + 8 = 14 new numbers 84 ... As such, the new number and the input number must be equal to the number that is received after the repeat word and the repeat number must be issued, the new number is not used in calculation, not declared as a variable, but expressed in way and created a new number with each place number as it was previously saved each number.</p>

<p>ex) a = 2, b = 6 -&gt; a * 10 + b -&gt; 26</p>

```java
if(start == b * 10 + value){
    System.out.println("Cycle : " + i);
    break;
}
```

<p>And if a + b = value, then the next form should be the number of points of 1 of b + value, a to b, and b to value.</p>

<p>If the value is above 10, if there is a condition to use the number of points of 1.</p>

<p>If you repeat this, the results will be good.</p>

<h3><b>and code</b></h3>

```java
import java.util.Scanner;

public class NumberCycle {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int num = sc.nextInt();
        if(num<0 || num > 99){
            System.out.println("다시 입력하세요. 숫자가 0보다 작거나 99보다 큽니다.");
        } else{
            cycle(num);
        }
    }
    
    public static void cycle(int start){
        int a, b, value;
        if(start < 10){
            b = start;
            a = 0;
        } else{
            b = start % 10;
            a = (start - b)/10;
        }
        value = a + b ;
        System.out.println(a + "+" + b + "=" + value);
        for (int i = 1; i > 0; i++) {
            if(start == b * 10 + value){
                System.out.println("Cycle : " + i);
                break;
            }
            a = b;
            if(value  > 9) value = value % 10;
            b = value;
            value = a + b;
            System.out.println(a + "+" + b + "=" + value);
        }
    }
}
```
