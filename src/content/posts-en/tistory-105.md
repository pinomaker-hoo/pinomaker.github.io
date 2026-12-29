---
title: "Baekjoon 1712: Break-Even Point"
description: "The original hand profit quarter point is also the concept of date, but in that matter the focus is focused on production. that is, what is produced becomes just sale, so how many products you need to make can be seen as exceeding the hand profit quarter point."
pubDate: "2022-08-29T09:57:02+09:00"
category: "CS/알고리즘 문제"
tistoryId: 105
---

<blockquote>The problem<br/>World Electronics is a company that manufactures and sells laptops. Regardless of the lot of laptops sales, each year rental fees, property taxes, insurance fees, salaries etc. have a fixed cost of A,000,000, and one laptop production has a total variable cost of B,000,000, such as material costs and human resources.<br/>For example, let’s say A = 1,000, B = 70. In this case, the total cost of producing a laptop is 1,070,000 yuan, and the total cost of producing a laptop is 1,700,000 yuan. <br/>Generally, if the production volume increases, at some point the total income (sales costs) will be greater than the total cost (= fixed costs + shift costs). <br/>First, the total revenue is greater than the total cost and the point where profit occurs is called the BREAK-EVEN POINT.When A, B, C are given, make a program to get the BREAK-EVEN POINT.<br/><br/>[ the entry ]<br/>In the first line, A, B and C are placed between the empty canyons and given in order. A, B and C are less than 2.1 billion natural numbers.<br/><br/>and output.<br/>In the first line, the profit point, which is the first amount of sales that generates profits. If there is no point of touch, you will get 1 out.</blockquote>

<p>The original hand-winning quarter point is also the concept of date, but in that issue focus on production. That is, what is produced is just a sale, so you can see how many of the production must be done beyond the profit quarter point.</p>

<p>That means sales - (fixed cost + variable cost) means when it exceeds 0.</p>

<p>Use the scanner to receive fixed costs, variable costs, sales prices and transfer them to the getBreakEventPoint factor method.</p>

```java
public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int fixCost = sc.nextInt();
    int variableCost = sc.nextInt();
    int laptopPrice = sc.nextInt();
    int point = getBreakEvenPoint(fixCost, variableCost, laptopPrice);
    System.out.println(point);
}
```

<p>And simply, when you make a hand-winning quarter point as a point variable, get the profit when one is sold and share fixed costs with that value, the point that exceeds 0 is the hand-winning quarter point.</p>

<p>Therefore, using fixed cost/ (laptop price - variable cost) to get the hand-to-hand quarter point and if the hand-to-hand quarter point comes out and doesn't come out, I made two quarter processes. As stated in the issue, if a hand-to-hand quarter point does not come out, return -1 and if it comes out, add 1 to considering the physical time of the value from the above form.</p>

```java
public static int getBreakEvenPoint(int fixCost, int variableCost, int laptopPrice) {
    int point = fixCost / (laptopPrice - variableCost);
    if(point < 0){
        return -1;
    }
    return point + 1;
}
```

<h3><b>and code</b></h3>

```java
import java.util.Scanner;

public class BreakEvenPoint {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int fixCost = sc.nextInt();
        int variableCost = sc.nextInt();
        int laptopPrice = sc.nextInt();
        int point = getBreakEvenPoint(fixCost, variableCost, laptopPrice);
        System.out.println(point);
    }

    public static int getBreakEvenPoint(int fixCost, int variableCost, int laptopPrice) {
        int point = fixCost / (laptopPrice - variableCost);
        if(point < 0){
            return -1;
        }
        return point + 1;
    }
}
```
