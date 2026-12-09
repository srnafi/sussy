/*
 * c-basics.c - C practice companion for the Algo et Prog course (S16).
 *
 * One worked example, then twelve exercises. Each exercise is a complete,
 * runnable solution: read the comment above the function, run it, then change
 * one thing and run it again to see what happens.
 *
 * Build:
 *   gcc -std=c11 -Wall -Wextra -O2 -o c-basics c-basics.c
 * Run:
 *   ./c-basics              (Windows: c-basics.exe)
 *
 * The menu reads a number, runs the matching function, then comes back here.
 * Type q (or close the input) to quit.
 */
#include <stdio.h>

#define G          9.81f    /* gravity, m/s^2            */
#define VAT_RATE   0.20f    /* Tunisian VAT used in S16  */
#define ARRAY_SIZE 10

/* ====================================================================== */
/* Worked example: sum and average of three integers                      */
/* ====================================================================== */
/*
 * Sample run:
 *   Three integers: 4 7 10
 *   sum = 21
 *   average = 7.00
 *
 * What to notice:
 *   - scanf takes the ADDRESS of each variable: &a, &b, &c.
 *   - sum is an int; average must be a float, so one operand is cast.
 *   - %.2f prints two digits after the decimal point.
 */
static void example_average(void)
{
    int a, b, c;
    int sum;
    float average;

    printf("Three integers: ");
    if (scanf("%d %d %d", &a, &b, &c) != 3) {
        printf("Invalid input.\n");
        return;
    }

    sum = a + b + c;
    average = (float)sum / 3.0f;

    printf("sum = %d\n", sum);
    printf("average = %.2f\n", average);
}

/* ====================================================================== */
/* Exercise 1 - square of an integer                                      */
/* ====================================================================== */
/*
 * Statement: read an integer and print its square.
 * Sample run: 7 -> square = 49
 */
static void ex01_square(void)
{
    int a, square;

    printf("Integer: ");
    if (scanf("%d", &a) != 1) {
        printf("Invalid input.\n");
        return;
    }

    square = a * a;
    printf("square = %d\n", square);
}

/* ====================================================================== */
/* Exercise 2 - area of a rectangle                                       */
/* ====================================================================== */
/*
 * Statement: read the width and the length, print the area.
 * Sample run: 3 5 -> area = 15
 */
static void ex02_rectangle(void)
{
    int width, length, area;

    printf("Width and length: ");
    if (scanf("%d %d", &width, &length) != 2) {
        printf("Invalid input.\n");
        return;
    }

    area = width * length;
    printf("area = %d\n", area);
}

/* ====================================================================== */
/* Exercise 3 - weight of a mass                                          */
/* ====================================================================== */
/*
 * Statement: read a mass in kg, print its weight P = m * g.
 * Sample run: 10 -> weight = 98.10 N
 */
static void ex03_weight(void)
{
    float mass, weight;

    printf("Mass in kg: ");
    if (scanf("%f", &mass) != 1) {
        printf("Invalid input.\n");
        return;
    }

    weight = mass * G;
    printf("weight = %.2f N\n", weight);
}

/* ====================================================================== */
/* Exercise 4 - invoice: HT, VAT, TTC                                     */
/* ====================================================================== */
/*
 * Statement: read a quantity and a unit price, then print the amount
 * before tax (HT), the VAT (20%), and the amount including tax (TTC).
 * Sample run: 3 100 -> HT = 300.00 / TVA = 60.00 / TTC = 360.00
 */
static void ex04_invoice(void)
{
    int quantity;
    float unit_price, ht, vat, ttc;

    printf("Quantity and unit price: ");
    if (scanf("%d %f", &quantity, &unit_price) != 2) {
        printf("Invalid input.\n");
        return;
    }

    ht = (float)quantity * unit_price;
    vat = ht * VAT_RATE;
    ttc = ht + vat;

    printf("HT  = %.2f\n", ht);
    printf("TVA = %.2f\n", vat);
    printf("TTC = %.2f\n", ttc);
}

/* ====================================================================== */
/* Exercise 5 - seconds to days, hours, minutes, seconds                  */
/* ====================================================================== */
/*
 * Statement: read a duration in seconds and convert it.
 * Sample run: 90061 -> 1 d 1 h 1 min 1 s
 *
 * 1 day = 86400 s, 1 hour = 3600 s, 1 minute = 60 s.
 */
static void ex05_seconds(void)
{
    int total, days, hours, minutes, seconds;

    printf("Total seconds: ");
    if (scanf("%d", &total) != 1) {
        printf("Invalid input.\n");
        return;
    }

    days    = total / 86400;
    hours   = (total % 86400) / 3600;
    minutes = (total % 3600) / 60;
    seconds = total % 60;

    printf("%d s = %d d %d h %d min %d s\n",
           total, days, hours, minutes, seconds);
}

/* ====================================================================== */
/* Exercise 6 - maximum of three integers                                 */
/* ====================================================================== */
/*
 * Statement: read three integers and print the largest one.
 * Sample run: 3 9 5 -> max = 9
 */
static void ex06_max3(void)
{
    int a, b, c, max;

    printf("Three integers: ");
    if (scanf("%d %d %d", &a, &b, &c) != 3) {
        printf("Invalid input.\n");
        return;
    }

    max = a;
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }

    printf("max = %d\n", max);
}

/* ====================================================================== */
/* Exercise 7 - even or odd                                               */
/* ====================================================================== */
/*
 * Statement: read an integer and say whether it is even or odd.
 * Sample run: 7 -> 7 is odd
 */
static void ex07_even_odd(void)
{
    int n;

    printf("Integer: ");
    if (scanf("%d", &n) != 1) {
        printf("Invalid input.\n");
        return;
    }

    if (n % 2 == 0) {
        printf("%d is even\n", n);
    } else {
        printf("%d is odd\n", n);
    }
}

/* ====================================================================== */
/* Exercise 8 - sum from 1 to n                                           */
/* ====================================================================== */
/*
 * Statement: read n, compute 1 + 2 + ... + n with a for loop.
 * Sample run: 5 -> sum 1..5 = 15
 */
static void ex08_sum_to_n(void)
{
    int n, i, sum = 0;

    printf("n: ");
    if (scanf("%d", &n) != 1) {
        printf("Invalid input.\n");
        return;
    }

    for (i = 1; i <= n; i++) {
        sum = sum + i;
    }

    printf("sum 1..%d = %d\n", n, sum);
}

/* ====================================================================== */
/* Exercise 9 - multiplication table                                      */
/* ====================================================================== */
/*
 * Statement: read n, print the n x n multiplication table with nested loops.
 * Sample run (n = 3):
 *      1   2   3
 *      2   4   6
 *      3   6   9
 */
static void ex09_table(void)
{
    int n, i, j;

    printf("Table size: ");
    if (scanf("%d", &n) != 1 || n < 1) {
        printf("Need a positive integer.\n");
        return;
    }

    for (i = 1; i <= n; i++) {
        for (j = 1; j <= n; j++) {
            printf("%4d", i * j);
        }
        printf("\n");
    }
}

/* ====================================================================== */
/* Exercise 10 - statistics of an array                                   */
/* ====================================================================== */
/*
 * Statement: read 10 integers into an array, then print the sum, the
 * average, the maximum and the minimum.
 * Sample run (10 20 30 40 50 60 70 80 90 100):
 *   sum = 550 / average = 55.00 / max = 100 / min = 10
 */
static void ex10_array_stats(void)
{
    int t[ARRAY_SIZE];
    int i, sum = 0, max, min;
    float average;

    printf("Enter %d integers: ", ARRAY_SIZE);
    for (i = 0; i < ARRAY_SIZE; i++) {
        if (scanf("%d", &t[i]) != 1) {
            printf("Invalid input.\n");
            return;
        }
    }

    max = t[0];
    min = t[0];

    for (i = 0; i < ARRAY_SIZE; i++) {
        sum += t[i];
        if (t[i] > max) {
            max = t[i];
        }
        if (t[i] < min) {
            min = t[i];
        }
    }

    average = (float)sum / ARRAY_SIZE;

    printf("sum = %d\n", sum);
    printf("average = %.2f\n", average);
    printf("max = %d\n", max);
    printf("min = %d\n", min);
}

/* ====================================================================== */
/* Exercise 11 - prime test                                               */
/* ====================================================================== */
/*
 * Statement: read an integer n >= 2 and say whether it is prime.
 * Sample run: 29 -> 29 is prime
 *
 * A number is prime when it has no divisor between 2 and its square root.
 * Testing i * i <= n avoids a floating-point sqrt call.
 */
static void ex11_prime(void)
{
    int n, i, is_prime = 1;

    printf("Integer >= 2: ");
    if (scanf("%d", &n) != 1 || n < 2) {
        printf("Need an integer >= 2.\n");
        return;
    }

    for (i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            is_prime = 0;
            break;
        }
    }

    if (is_prime) {
        printf("%d is prime\n", n);
    } else {
        printf("%d is not prime\n", n);
    }
}

/* ====================================================================== */
/* Exercise 12 - reverse the digits of an integer                         */
/* ====================================================================== */
/*
 * Statement: read a non-negative integer and print its digits reversed.
 * Sample run: 1204 -> reversed = 4021
 *
 * n % 10 gives the last digit; n / 10 removes it.
 */
static void ex12_reverse_digits(void)
{
    int n, digit, reversed = 0;

    printf("Non-negative integer: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Need a non-negative integer.\n");
        return;
    }

    while (n > 0) {
        digit = n % 10;
        reversed = reversed * 10 + digit;
        n = n / 10;
    }

    printf("reversed = %d\n", reversed);
}

/* ====================================================================== */
/* Menu                                                                   */
/* ====================================================================== */
static void print_menu(void)
{
    printf("\nC basics - practice menu\n");
    printf("  0  worked example: sum and average of three integers\n");
    printf("  1  square of an integer\n");
    printf("  2  area of a rectangle\n");
    printf("  3  weight of a mass\n");
    printf("  4  invoice: HT, VAT, TTC\n");
    printf("  5  seconds to days, hours, minutes, seconds\n");
    printf("  6  maximum of three integers\n");
    printf("  7  even or odd\n");
    printf("  8  sum from 1 to n\n");
    printf("  9  multiplication table\n");
    printf(" 10  statistics of an array\n");
    printf(" 11  prime test\n");
    printf(" 12  reverse the digits of an integer\n");
    printf("  q  quit\n");
    printf("Choice: ");
}

int main(void)
{
    int choice;

    for (;;) {
        print_menu();

        if (scanf("%d", &choice) != 1) {
            break;              /* q or end of input */
        }

        printf("\n");
        switch (choice) {
        case 0:  example_average();    break;
        case 1:  ex01_square();        break;
        case 2:  ex02_rectangle();     break;
        case 3:  ex03_weight();        break;
        case 4:  ex04_invoice();       break;
        case 5:  ex05_seconds();       break;
        case 6:  ex06_max3();          break;
        case 7:  ex07_even_odd();      break;
        case 8:  ex08_sum_to_n();      break;
        case 9:  ex09_table();         break;
        case 10: ex10_array_stats();   break;
        case 11: ex11_prime();         break;
        case 12: ex12_reverse_digits(); break;
        default: printf("No exercise %d. Choose 0-12.\n", choice); break;
        }
    }

    printf("Done.\n");
    return 0;
}
