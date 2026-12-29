---
title: "Baekjoon 4344: Above Average with Arrays"
description: "I think the problem cannot be solved very hard."
pubDate: "2022-08-26T16:27:21+09:00"
category: "CS/알고리즘 문제"
tistoryId: 102
tags: ["Coding", "The algorithm", "by Java", "The Hundred.", "Cottage"]
---

<div>
<div>
<blockquote>90% of college students think they’re over half the average. You have to tell them the sad truth.<br/><br/>[ the entry ]<br/>The first line gives the number C of the test case.<br/>From the second line to each test case, the number of students N (1 ≤ N ≤ 1000, N is the exact number) is given as the first number, and then the score of N is given. <br/>The score is bigger or equal to 0 and smaller than 100 or the same number.<br/><br/>and output.<br/>The percentage of students above the average is rebounded by one line in each case, with a minor point out to the third place.</blockquote>
</div>
</div>

<p>I think the problem cannot be solved very hard.</p>

<p>First, you use the scanner in the main method to enter the student numbers as a correct number. As the exact number is 1 to 1000, if it is smaller than 1, or bigger than 1,000, you will get an error message.</p>

<p>Otherwise, you can generate the order of the entered number size in intype, prepare the data that will receive multiple points, and use the forture to enter a score as much as the order size, i.e. the student number. For example, if there are five students, you can enter only five points with a score of five.</p>

<p>And then transfer the arr order to a parameter in Methodaverage.</p>

```java
public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int num  = sc.nextInt();
    if(num < 1 || num > 1000){
        System.out.println("ERROR 숫자가 너무 크거나 작습니다.");
    } else{
        int[] arr = new int[num];
        for (int i = 0; i < num; i++) {
            arr[i] = sc.nextInt();
        }
        average(arr);
    }
}
```

<p>Method average is inty ordered by arr.</p>

<p>The data we use to solve this problem is the number of students with a total score (the sum of all points), an average score and a score above the average score.</p>

<p>Thus, each declared totalScore (total score), averageScore (medium score) and averageUpStudent (medium over-student number).</p>

<p>The forture is as long as the length of the arrangement, allocating data to the total score, and the total score is divided into the length of the arrangement (student number) and allocating the average score.</p>

<p>And the forture is again as long as the order length, and the number of students with a score higher than the average score is assigned to the number of students over the average.</p>

<p>And float-like data in percent to represent the average exceeding student’s percentage compared to the whole student, the total student number / average exceeding student, and multiplied 100 for the percent mark.</p>

<p>Finally, I used printf to exhibit up to three points.</p>

```java
public static void average(int[] arr){
    int totalScore = 0, averageScore = 0;
    float averageUpStudent = 0;
    for (int i = 0; i <arr.length; i++) {
        totalScore += arr[i];
    }
    averageScore = totalScore/arr.length;
    for (int i = 0; i <arr.length; i++) {
        if(arr[i] > averageScore) averageUpStudent++;
    }
    float percent = averageUpStudent/arr.length * 100;
    System.out.printf("%.3f", percent);
}
```

<h3><b>and code</b></h3>

```java
import java.util.Scanner;

public class AverageScore {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int num  = sc.nextInt();
        if(num < 1 || num > 1000){
            System.out.println("ERROR 숫자가 너무 크거나 작습니다.");
        } else{
            int[] arr = new int[num];
            for (int i = 0; i < num; i++) {
                arr[i] = sc.nextInt();
            }
            average(arr);
        }
    }

    public static void average(int[] arr){
        int totalScore = 0, averageScore = 0;
        float averageUpStudent = 0;
        for (int i = 0; i <arr.length; i++) {
            totalScore += arr[i];
        }
        averageScore = totalScore/arr.length;
        for (int i = 0; i <arr.length; i++) {
            if(arr[i] > averageScore) averageUpStudent++;
        }
        float percent = averageUpStudent/arr.length * 100;
        System.out.printf("%.3f", percent);
    }
}
```
