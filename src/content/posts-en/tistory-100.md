---
title: "Baekjoon 2480: Three Dice"
description: "When I saw that problem, once using the if word, if three of the same eyes are, if two, if not, I wanted to make each methods and calculate the quarterly processing and prize according to the case."
pubDate: "2022-08-26T12:52:53+09:00"
category: "CS/알고리즘 문제"
tistoryId: 100
tags: ["java", "The algorithm", "The Hundred.", "Code Testing"]
---

<div>
<blockquote>There is a game that throws three injections with eyes from 1 to 6 and receives prizes according to the following rules.<br/><br/><br/>- If three of the same eyes come out, you will receive a prize of 10,000 yuan + (the same eye) x 1,000 yuan. <br/>- If two of the same eyes come out, you will receive a prize of $1,000 + (equal eye) x $100. <br/>- If all the eyes are different, you will receive a prize of x100.  <br/><br/>For example, if three eyes 3, 3, 6 are given, the prize is calculated as 1,000+3×100 and you will receive 1,300 yuan. <br/>If three other eyes are given as 2, 2, 2, they will be calculated as 10,000+2×1,000 and receive 12,000 yuan. <br/>If three eyes are given in 6, 2, 5, the greatest of them is 6 so it is calculated as 6×100 and you will receive 600 yuan as a prize.<br/>When the outlook of three injections is given, make a program to calculate the prize.</blockquote>
</div>

<hr/>

<p>When I saw that problem, once using the if word, if three of the same eyes are, if two, if not, I wanted to make each methods and calculate the quarterly processing and prize according to the case.</p>

<p>Thus, the field generates a variable (dice1, dice2, dice2) that contains three injective eye values, and if the three values are all the same in the main method, using logical operator &amp;&amp;, and if two values are the same, it is logical operator &lt;unk&gt; &lt;unk&gt; for quarterly processing.</p>

```java
public class Dice {
    private static int dice1 = 2;
    private static int dice2 = 3;
    private static int dice3 = 1;
    public static void main(String args[]) {
        if(dice1 == dice2 && dice2 == dice3){
		  // 같은 눈이 3개
        } else if(dice1 == dice2 || dice2 == dice3 || dice1 == dice3){
		  // 같은 눈이 2개
        } else{
          // 같은 눈이 없음
        }       
    }

	// 같은 눈이 3개
    public static int triple(int a){
        return 10000 + a * 1000;
    }
    
    // 같은 눈이 2개
    public static int two(int a){
        return 1000 + a * 100;
    }
    
    // 같은 눈이 없음
    public static int one(int a){
        return a * 100;
    }
}
```

<p>I also implemented the award method to run in each quarter, but I thought that if two of the same eyes were three, it should be a little more logical.</p>

<p>If the three eyes are equal, simply, any value of any of the three injections may be used, but if two is equal, one should have the same value of two injections, and the prize should be calculated by the respective eye value, and when it is not equal, one should have the greatest value of the injections.</p>

<p>This logic could also be implemented as a method, but I wanted to put one function in one method, and I didn't want to implement too many methods so I used the if text by spinning into the main method.</p>

```java
// 1. 눈이 2개가 같을 때, 같은 눈 값 구하기
if(dice1 == dice2){
     System.out.print(two(dice1));
} else if(dice2 == dice3){
     System.out.print(two(dice2));
} else{
     System.out.print(two(dice3));
}

// 눈이 같지 않을 때, 큰 눈 값 구하기
if(dice1 > dice2 && dice1 > dice3){
    System.out.print(one(dice1));
} else if(dice2 > dice1 && dice2 > dice3){
    System.out.print(one(dice2));
} else{
    System.out.print(one(dice3));
}
```

<h3><b>and code</b></h3>

```java
public class Dice {
    private static int dice1 = 2;
    private static int dice2 = 3;
    private static int dice3 = 1;
    public static void main(String args[]) {
        if(dice1 == dice2 && dice2 == dice3){
            System.out.print(triple(dice1));
        } else if(dice1 == dice2 || dice2 == dice3 || dice1 == dice3){
            if(dice1 == dice2){
                 System.out.print(two(dice1));
            } else if(dice2 == dice3){
                 System.out.print(two(dice2));
            } else{
                 System.out.print(two(dice3));
            }
        } else{
            if(dice1 > dice2 && dice1 > dice3){
                System.out.print(one(dice1));
            } else if(dice2 > dice1 && dice2 > dice3){
                System.out.print(one(dice2));
            } else{
                System.out.print(one(dice3));
            }
        }       
    }
    
    public static int triple(int a){
        return 10000 + a * 1000;
    }
    
    public static int two(int a){
        return 1000 + a * 100;
    }
    
    public static int one(int a){
        return a * 100;
    }
}
```
