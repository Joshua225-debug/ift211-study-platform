## Binary Arithmetic {#t3-binary-arithmetic}

> [!source] **Source:** IFT 211 Class 1 recording (Dr. E. Fasina – complements worked in class), Mano & Ciletti Sections 1.2, 1.5, 1.6; lecture note _Combinational Logic Circuits Note Three_ (binary subtraction).

> [!def] **Binary arithmetic:** Binary arithmetic refers to the mathematical operations of addition, subtraction, multiplication and division performed on binary numbers using the base-2 number system.

**Simpler definition:** Binary arithmetic is the process of performing mathematical calculations using only two digits: 0 and 1.

### Understanding binary arithmetic

The decimal number system uses ten digits (0–9), while the binary number system uses only two digits (0 and 1).

Every binary digit represents a value determined by its position. These positions correspond to powers of 2.

For example:

1011₂

The positional values are:

| Position      |  2³ |  2² |  2¹ |  2⁰ |
| ------------- | --: | --: | --: | --: |
| Binary digit  |   1 |   0 |   1 |   1 |
| Decimal value |   8 |   0 |   2 |   1 |

Therefore:

1011₂ = 8 + 0 + 2 + 1 = 11₁₀

Binary arithmetic follows the same fundamental principles as decimal arithmetic. However, because only two digits are available, carrying and borrowing occur differently.

Binary arithmetic is important in digital computers because electronic circuits operate using two distinguishable states, commonly represented as 0 and 1.

### Binary addition

> [!def] **Binary addition:** Binary addition is the process of adding two or more binary numbers according to the rules of the base-2 number system.

Binary addition follows four fundamental rules:

| A   | B   | Sum | Carry |
| --- | --- | --- | ----- |
| 0   | 0   | 0   | 0     |
| 0   | 1   | 1   | 0     |
| 1   | 0   | 1   | 0     |
| 1   | 1   | 0   | 1     |

**Explanation of the rules:**

1. 0 + 0 = 0: Adding two zeros produces zero.
2. 0 + 1 = 1: Adding zero and one produces one.
3. 1 + 0 = 1: The result is one.
4. 1 + 1 = 10₂: The result is two in decimal, which is written as 10 in binary. Write 0 in the current column and carry 1 to the next column.

When three binary ones are added:

1 + 1 + 1 = 11₂

This is equivalent to 3 in decimal. Write 1 and carry 1.

**Understanding the carry**

A carry occurs when the result of adding binary digits is greater than the largest digit allowed in the current position.

Since binary only permits 0 and 1, a result of 2 must be carried into the next column.

**Example 1: Add 101101₂ and 100111₂.**

Working:

```text
      101101
    + 100111
    --------
     1010100
```

Step-by-step:

Starting from the rightmost column:

- Column 1: 1 + 1 = 10. Write 0, carry 1.
- Column 2: 0 + 1 + 1 = 10. Write 0, carry 1.
- Column 3: 1 + 1 + 1 = 11. Write 1, carry 1.
- Column 4: 1 + 0 + 1 = 10. Write 0, carry 1.
- Column 5: 0 + 0 + 1 = 1.
- Column 6: 1 + 1 = 10. Write 0, carry 1 into a new column.

Therefore:

101101₂ + 100111₂ = 1010100₂

Verification:

101101₂ = 45₁₀

100111₂ = 39₁₀

45 + 39 = 84

1010100₂ = 84₁₀

The answer is correct.

### Binary subtraction

> [!def] **Binary subtraction:** Binary subtraction is the process of finding the difference between two binary numbers by subtracting corresponding digits, using borrowing whenever necessary.

**Simpler definition:** Binary subtraction means taking one binary number away from another using only 0 and 1.

> [!source] Lecture note _Combinational Logic Circuits Note Three_ (Binary Subtractor) and Mano Section 1.2.

Subtraction involves two important terms:

- **Minuend:** The number from which another number is subtracted.
- **Subtrahend:** The number being subtracted from the minuend.
- **Difference:** The result obtained after subtraction.

For example, in 15 − 7 = 8:

- 15 is the minuend.
- 7 is the subtrahend.
- 8 is the difference.

Subtraction works on the same idea as ordinary decimal subtraction. When the subtrahend digit is greater than the minuend digit, borrowing becomes necessary.

**Decimal reminder:**

In 123 − 78, we cannot directly subtract 8 from 3. Therefore, we borrow 10 from the next column and perform:

13 − 8 = 5.

The borrowed value reduces the next column by one.

**Rules of binary subtraction:**

| Minuend − Subtrahend | Difference | Borrow |
| -------------------- | ---------- | ------ |
| 0 − 0                | 0          | 0      |
| 1 − 0                | 1          | 0      |
| 1 − 1                | 0          | 0      |
| 0 − 1                | 1          | 1      |

**Understanding binary borrowing**

Binary has only two digits, so borrowing works differently from decimal subtraction.

In decimal, borrowing adds 10 to the current column. In binary, borrowing adds 2.

Therefore:

0 − 1

Since 0 cannot directly subtract 1, borrow 1 from the next column.

The borrowed 1 represents 2 in the current column because binary is base 2.

Therefore:

10₂ − 1₂ = 1₂

The current column produces 1, while the next column is reduced by the borrowed amount.

**Example: Subtract 100111₂ from 101101₂.**

```text
      101101
    - 100111
    --------
      000110
```

Verification:

101101₂ = 45₁₀

100111₂ = 39₁₀

45 − 39 = 6

000110₂ = 6₁₀

Therefore, the answer is correct.

> [!note] If the borrow is ignored, the difference bit of a one-bit subtraction is the same as an Exclusive-OR (XOR) operation.
>
> 0 XOR 0 = 0
>
> 1 XOR 0 = 1
>
> 1 XOR 1 = 0
>
> 0 XOR 1 = 1
>
> This relationship is important when studying the half subtractor circuit in Topic 8.

### Binary multiplication

> [!def] **Binary multiplication:** Binary multiplication is the process of multiplying binary numbers using the multiplication rules of the base-2 number system.

**Simpler definition:** Binary multiplication involves multiplying binary digits and adding the resulting partial products.

Binary multiplication follows four basic rules:

| A   | B   | Product |
| --- | --- | ------- |
| 0   | 0   | 0       |
| 0   | 1   | 0       |
| 1   | 0   | 0       |
| 1   | 1   | 1       |

Unlike decimal multiplication, binary multiplication is relatively simple because each multiplier digit is either 0 or 1.

- Multiplying by 0 produces 0.
- Multiplying by 1 produces the multiplicand itself.

**Partial products**

A partial product is an intermediate result obtained when the multiplicand is multiplied by an individual digit of the multiplier.

Each partial product is either zero or a shifted copy of the multiplicand.

A left shift by one binary position is equivalent to multiplying a binary number by 2.

A left shift by two positions is equivalent to multiplying by 4.

**Example: Multiply 1011₂ by 101₂.**

```text
        1011
      ×  101
      ------
        1011
       0000
      1011
      ------
      110111
```

Explanation:

1. Multiply 1011 by the rightmost digit 1. The result is 1011.
2. Multiply 1011 by the next digit 0. The result is 0000, shifted one position.
3. Multiply 1011 by the final digit 1. Shift the result two positions to the left, producing 101100.
4. Add the partial products.

Therefore:

1011₂ × 101₂ = 110111₂

Verification:

1011₂ = 11₁₀

101₂ = 5₁₀

11 × 5 = 55

110111₂ = 55₁₀

### Hexadecimal addition

> [!def] **Hexadecimal addition:** Hexadecimal addition is the process of adding hexadecimal numbers using base-16 arithmetic, with a carry generated whenever a column total reaches or exceeds 16.

**Simpler definition:** Hexadecimal addition works like ordinary addition, but each column can represent values from 0 to 15 before carrying.

The hexadecimal number system contains sixteen symbols:

| Hexadecimal | Decimal |
| ----------- | ------: |
| 0–9         |     0–9 |
| A           |      10 |
| B           |      11 |
| C           |      12 |
| D           |      13 |
| E           |      14 |
| F           |      15 |

**Rules for hexadecimal addition:**

1. Add corresponding digits starting from the rightmost position.
2. Convert alphabetic hexadecimal digits to their decimal equivalents when calculating.
3. If the sum is less than 16, write the hexadecimal equivalent.
4. If the sum is 16 or greater, subtract 16 and carry 1 to the next column.

**Example (2016/2017 past question): Add A6₁₆ and 3A₁₆.**

Working:

```text
       A6
     + 3A
     ----
       E0
```

Step 1: Add the rightmost digits.

6 + A = 6 + 10 = 16

16 in hexadecimal is 10.

Write 0 and carry 1.

Step 2: Add the leftmost digits, including the carry.

A + 3 + 1 = 10 + 3 + 1 = 14.

14 in hexadecimal is E.

Write E.

Therefore:

A6₁₆ + 3A₁₆ = E0₁₆

---

## Complements of Numbers {#t3-complements}

> [!def] **Complement:** A complement is a value used in digital computers to simplify subtraction operations and perform logical manipulation. Complement systems make arithmetic operations easier to implement using digital circuits.

**Simpler definition:** A complement is a number obtained by subtracting the original number from a particular value determined by the number system. It allows subtraction to be performed using addition.

### Why complements are important in digital systems

In digital computers, arithmetic operations must be performed using electronic circuits.

Building separate hardware for addition and subtraction would require additional components and increase circuit complexity.

Complements provide a more efficient solution.

Instead of directly subtracting one number from another, a computer can:

1. Find the complement of the number being subtracted.
2. Add that complement to the first number.
3. Interpret the resulting carry or absence of carry.

This approach simplifies arithmetic hardware because addition and subtraction can share the same adder circuit.

Each base-r number system has two types of complements:

1. Radix complement (r's complement).
2. Diminished radix complement ((r − 1)'s complement).

| Base             | (r − 1)'s complement | r's complement  |
| ---------------- | -------------------- | --------------- |
| 2 (binary)       | 1's complement       | 2's complement  |
| 10 (decimal)     | 9's complement       | 10's complement |
| 8 (octal)        | 7's complement       | 8's complement  |
| 7                | 6's complement       | 7's complement  |
| 16 (hexadecimal) | 15's complement      | 16's complement |

### Diminished radix ((r − 1)'s) complement

> [!def] **(r − 1)'s complement:** For an n-digit number N in base r, the diminished radix complement is obtained by subtracting N from rⁿ − 1.

Mathematically:

(r − 1)'s complement = (rⁿ − 1) − N

In practice, subtract every digit of the number from (r − 1).

**Simpler explanation:**

To find a diminished radix complement, identify the base of the number system and subtract each digit from one less than that base.

For example:

- Binary: subtract every bit from 1.
- Decimal: subtract every digit from 9.
- Octal: subtract every digit from 7.
- Hexadecimal: subtract every digit from F.

**1. 9's complement (decimal)**

In the decimal system, the base is 10.

Therefore:

r = 10

r − 1 = 9

The 9's complement is obtained by subtracting each digit from 9.

For an n-digit decimal number:

10ⁿ − 1 = a number containing n consecutive 9s.

For example, when n = 4:

10⁴ = 10,000

10,000 − 1 = 9,999

**Book Example 1: Find the 9's complement of 546700.**

Working:

999999 − 546700 = 453299

Therefore:

9's complement = 453299.

**Book Example 2: Find the 9's complement of 012398.**

Working:

999999 − 012398 = 987601

Therefore:

9's complement = 987601.

**2. 1's complement (binary)**

In the binary system:

r = 2

r − 1 = 1

The 1's complement is obtained by subtracting every binary digit from 1.

Since binary has only 0 and 1:

1 − 0 = 1

1 − 1 = 0

Therefore, finding the 1's complement simply means reversing every bit.

This process is also called bit inversion.

Example:

Original number: 101100

1's complement: 010011

**3. Octal and hexadecimal complements**

The same principle applies to other number systems.

For octal:

Base = 8

r − 1 = 7

Therefore, the 7's complement is obtained by subtracting each digit from 7.

For hexadecimal:

Base = 16

r − 1 = 15

Therefore, the 15's complement is obtained by subtracting each hexadecimal digit from F.

### Radix (r's) complement

> [!def] **r's complement:** For an n-digit number N in base r, the radix complement is obtained by subtracting N from rⁿ. For N = 0, the complement is defined as zero.

Mathematically:

r's complement = rⁿ − N

It can also be obtained by adding 1 to the diminished radix complement.

r's complement = (r − 1)'s complement + 1

**Simpler explanation:**

The radix complement is obtained by first calculating the diminished radix complement and then adding 1.

Examples:

**1. 10's complement**

10's complement = 9's complement + 1.

**2. 2's complement**

2's complement = 1's complement + 1.

**Book Example: Find the 2's complement of 101100.**

Step 1: Find the 1's complement.

101100 → 010011

Step 2: Add 1.

```text
  010011
+ 000001
--------
  010100
```

Therefore:

2's complement = 010100.

> [!note] **Shortcut for 10's complement (book):**
>
> 1. Starting from the right, leave all least significant zeros unchanged.
> 2. Subtract the first non-zero digit from 10.
> 3. Subtract all digits to its left from 9.
>
> **Example 1:** Find the 10's complement of 012398.
>
> - The last digit is 8. Subtract 8 from 10: 10 − 8 = 2.
> - Subtract the remaining digits from 9.
>
> Answer: 987602.
>
> **Example 2:** Find the 10's complement of 246700.
>
> - Keep the trailing zeros unchanged.
> - Subtract 7 from 10: 10 − 7 = 3.
> - Subtract 2, 4 and 6 from 9: 7, 5 and 3.
>
> Answer: 753300.

> [!note] **Shortcut for 2's complement:**
>
> Starting from the right:
>
> 1. Copy all bits up to and including the first 1.
> 2. Invert all remaining bits to the left.
>
> **Example:** Find the 2's complement of 1101100.
>
> - Starting from the right, copy 100.
> - Invert the remaining 1101 to obtain 0010.
>
> Answer: 0010100.

### Examples worked in class (Dr. Fasina)

| Number                                      | Working       | Result    |
| ------------------------------------------- | ------------- | --------- |
| 9's complement of 456₁₀ (r = 10, r − 1 = 9) | 999 − 456     | **543**   |
| 10's complement of 456₁₀                    | 1000 − 456    | **544**   |
| 1's complement of 101₂ (r = 2)              | 111 − 101     | **010**   |
| 2's complement of 101₂                      | 1000 − 101    | **011**   |
| 6's complement of 4456₇ (r = 7)             | 6666 − 4456   | **2210₇** |
| 7's complement of 4456₇                     | 10000₇ − 4456 | **2211₇** |

**Detailed explanation of the class examples**

**Example 1: 9's complement of 456**

Since the base is 10 and there are three digits:

10³ − 1 = 999

Subtract:

999 − 456 = 543

**Example 2: 10's complement of 456**

The 10's complement is one greater than the 9's complement.

543 + 1 = 544

Alternatively:

1000 − 456 = 544

**Example 3: 1's complement of 101₂**

The binary number contains three bits.

The maximum three-bit binary number is:

111₂

Subtract:

111 − 101 = 010

Therefore, the 1's complement is 010.

**Example 4: 2's complement of 101₂**

The 2's complement is one greater than the 1's complement.

010 + 001 = 011

Therefore, the 2's complement is 011.

**Example 5: 6's complement of 4456₇**

The base is 7.

Therefore:

r − 1 = 6

The largest four-digit octal-like number in base 7 is:

6666₇

Subtract:

6666₇ − 4456₇ = 2210₇

Therefore, the 6's complement is 2210₇.

**Example 6: 7's complement of 4456₇**

Add 1 to the 6's complement:

2210₇ + 1 = 2211₇

Therefore, the 7's complement is 2211₇.

> [!note] In class, the subtractions were set out column by column in a table, e.g. 1000 − 456: borrowing across the zeros produces 544.
>
> Dr. Fasina's phrase: **"The 1's complement becomes the (r − 1)'s complement, and the 2's complement is the r's complement"** when r = 2.
>
> Leading zeros do not change the numerical value of a number, but they change its number of digits. This is important because the complement depends on n, the number of digits.

### Examples from the textbook

| Number  | 1's complement | 2's complement |
| ------- | -------------- | -------------- |
| 1011000 | 0100111        | 0101000        |
| 0101101 | 1010010        | 1010011        |

**Explanation**

For the first example:

Original number = 1011000

1's complement = 0100111

Add 1:

0100111 + 0000001 = 0101000

Therefore, the 2's complement is 0101000.

For the second example:

Original number = 0101101

1's complement = 1010010

Add 1:

1010010 + 0000001 = 1010011

Therefore, the 2's complement is 1010011.

> [!exam] **Important examination fact:** The complement of the complement produces the original number.
>
> Mathematically:
>
> rⁿ − (rⁿ − N) = N
>
> This means that if you calculate the complement of a number twice, you return to the original number, provided the same base and number of digits are maintained.

**Radix point**

When a number contains a radix point (decimal point or binary point), temporarily remove the point before calculating the complement.

After calculating the complement, restore the radix point in the same relative position.

For example, a binary number containing four fractional positions must retain those four fractional positions after the complement operation.

### Complements of hexadecimal numbers

The same complement principles apply to hexadecimal numbers.

Hexadecimal has a base of 16.

Therefore:

- 15's complement is obtained by subtracting each digit from F.
- 16's complement is obtained by adding 1 to the 15's complement.

For example:

15's complement of A = F − A = 5.

16's complement of A = 5 + 1 = 6.

When a hexadecimal number represents a binary bit pattern, its 16's complement corresponds to the 2's complement of that bit pattern.

> [!example] **2025/2026 exam, Q2(a): Convert to 2's complement (16-bit patterns).**
>
> **Question 1: Find the 2's complement of 6A3D₁₆.**
>
> Step 1: Find the 15's complement.
>
> FFFF − 6A3D = 95C2
>
> Step 2: Add 1.
>
> 95C2 + 0001 = 95C3
>
> Answer: **95C3₁₆**
>
> **Question 2: Find the 2's complement of 92F0₁₆.**
>
> Step 1: Find the 15's complement.
>
> FFFF − 92F0 = 6D0F
>
> Step 2: Add 1.
>
> 6D0F + 0001 = 6D10
>
> Answer: **6D10₁₆**
>
> **Question 3: Find the 2's complement of FFFF₁₆.**
>
> Step 1: Find the 15's complement.
>
> FFFF − FFFF = 0000
>
> Step 2: Add 1.
>
> 0000 + 0001 = 0001
>
> Answer: **0001₁₆**

---

## Subtraction Using Complements {#t3-subtraction}

Subtraction using complements is an important technique in digital arithmetic.

In conventional subtraction, borrowing is required whenever a digit in the minuend is smaller than the corresponding digit in the subtrahend.

Although the borrowing method is convenient for humans performing calculations manually, it is less efficient when implemented directly in digital hardware.

Computers therefore use complements to perform subtraction through addition.

> [!def] **Subtraction using complements:** This is a method of performing subtraction by adding the complement of the subtrahend to the minuend.

**Simpler definition:** Instead of subtracting a number directly, find its complement and add it to the number from which you want to subtract.

### Why subtraction using complements is important

1. It allows subtraction to be performed using an addition circuit.
2. It reduces the need for separate subtraction hardware.
3. It simplifies the design of arithmetic circuits.
4. It is fundamental to the operation of computer arithmetic units.

### Important terminology

Before performing subtraction using complements, understand these terms:

- **Minuend (M):** The number from which another number is subtracted.
- **Subtrahend (N):** The number being subtracted.
- **Complement:** The replacement value used to perform subtraction through addition.
- **End carry:** An extra carry produced beyond the most significant position of the fixed-width number.
- **Least Significant Bit (LSB):** The rightmost bit of a binary number.
- **Most Significant Bit (MSB):** The leftmost bit of a binary number.

### Using the r's complement (e.g. 2's or 10's)

To calculate:

M − N

Where both numbers have n digits in base r:

**Step 1:** Find the r's complement of the subtrahend N.

r's complement = rⁿ − N

**Step 2:** Add the complement to the minuend M.

M + (rⁿ − N)

**Step 3:** Examine the result.

There are two possible situations:

**Case 1: M ≥ N (positive result)**

If the minuend is greater than or equal to the subtrahend, the addition produces an end carry.

Discard the end carry.

The remaining digits represent the positive difference.

**Case 2: M < N (negative result)**

If the minuend is smaller than the subtrahend, no end carry is produced.

The result is the r's complement of the magnitude of the negative answer.

To obtain the answer:

1. Find the r's complement of the sum.
2. Place a negative sign in front of the result.

> [!note] Both numbers must have the same number of digits. Add leading zeros to the shorter number where necessary.
>
> For example:
>
> 3250 becomes 03250 when working with a five-digit number.

### Class example 1 (10's complement): 345 − 123 = 222

**Question:** Use the 10's complement method to subtract 123 from 345.

Step 1: Identify the numbers.

Minuend = 345

Subtrahend = 123

Step 2: Find the 10's complement of 123.

Since there are three digits:

10³ = 1000

10's complement = 1000 − 123

= 877

Step 3: Add the complement to the minuend.

```text
      345
    + 877
    -----
     1222
```

Step 4: Examine the result.

An extra carry is produced.

Discard the leading 1.

Remaining answer = 222.

Therefore:

345 − 123 = 222.

### Class example 2 (negative result): 345 − 541 = −196

**Question:** Use the 10's complement method to subtract 541 from 345.

Step 1: Identify the numbers.

Minuend = 345

Subtrahend = 541

Step 2: Find the 10's complement of 541.

1000 − 541 = 459

Step 3: Add the complement to the minuend.

```text
      345
    + 459
    -----
      804
```

Step 4: Examine the result.

There is no end carry.

Therefore, the result is negative.

Step 5: Find the 10's complement of 804.

1000 − 804 = 196

Step 6: Add the negative sign.

Answer = −196.

Verification:

345 − 541 = −196.

### Textbook Example 1.5: 72532 − 3250

**Question:** Using the 10's complement method, subtract 3250 from 72532.

Step 1: Make both numbers five digits.

72532

03250

Step 2: Find the 10's complement of 03250.

100000 − 03250 = 96750

Step 3: Add the complement to the minuend.

```text
       72532
     + 96750
     -------
      169282
```

Step 4: Discard the end carry.

169282 becomes 69282.

Answer:

72532 − 3250 = 69282.

### Textbook Example 1.6: 3250 − 72532

**Question:** Using the 10's complement method, subtract 72532 from 3250.

Step 1: Make both numbers five digits.

03250

72532

Step 2: Find the 10's complement of 72532.

100000 − 72532 = 27468

Step 3: Add the complement to the minuend.

```text
       03250
     + 27468
     -------
       30718
```

Step 4: Examine the result.

There is no end carry.

Therefore, the result is negative.

Step 5: Find the 10's complement of 30718.

100000 − 30718 = 69282

Step 6: Attach the negative sign.

Answer:

3250 − 72532 = −69282.

> [!note] Mano explains that these numbers are unsigned. When M is smaller than N, there is no non-negative unsigned result. The absence of an end carry identifies the negative difference, which we express using a minus sign.

### Textbook Example 1.7 (binary, 2's complement)

Given:

X = 1010100

Y = 1000011

Perform:

(a) X − Y

(b) Y − X

**Part (a): X − Y**

Step 1: Find the 2's complement of Y.

Original Y:

1000011

Invert every bit:

0111100

Add 1:

```text
  0111100
+ 0000001
---------
  0111101
```

Step 2: Add the complement to X.

```text
      1010100
    + 0111101
    ---------
     10010001
```

Step 3: Discard the end carry.

Answer:

0010001

**Part (b): Y − X**

Step 1: Find the 2's complement of X.

Original X:

1010100

1's complement:

0101011

Add 1:

0101100

Step 2: Add the complement to Y.

```text
      1000011
    + 0101100
    ---------
      1101111
```

Step 3: Examine the result.

There is no end carry.

Therefore, the answer is negative.

Step 4: Find the 2's complement of 1101111.

Invert:

0010000

Add 1:

0010001

Answer:

−0010001

### Using the (r − 1)'s complement (e.g. 1's or 9's)

When subtraction is performed using the diminished radix complement, the procedure is slightly different from using the radix complement.

The important difference is the handling of the end carry.

When an end carry occurs, it must be added back to the least significant position.

This is called the **end-around carry**.

> [!def] **End-around carry:** An end-around carry is the process of adding the carry produced beyond the most significant digit back to the least significant digit of the result when using the (r − 1)'s complement method.

**Simpler definition:** When using 1's or 9's complement, if a carry comes out of the leftmost position, bring it back and add it to the rightmost position.

**Example 1.8(a): X − Y**

Given:

X = 1010100

Y = 1000011

Step 1: Find the 1's complement of Y.

1000011 → 0111100

Step 2: Add it to X.

```text
      1010100
    + 0111100
    ---------
     10010000
```

Step 3: Identify the end carry.

The result is:

1 0010000

The leading 1 is the end carry.

Step 4: Add the end carry to the least significant position.

```text
      0010000
    +       1
    ---------
      0010001
```

Answer:

X − Y = 0010001.

**Example 1.8(b): Y − X**

Given:

Y = 1000011

X = 1010100

Step 1: Find the 1's complement of X.

1010100 → 0101011

Step 2: Add the complement to Y.

```text
      1000011
    + 0101011
    ---------
      1101110
```

Step 3: Examine the result.

There is no end carry.

Therefore, the answer is negative.

Step 4: Find the 1's complement of the result.

1101110 → 0010001

Answer:

Y − X = −0010001.

**Important difference between the two methods**

| Feature            | r's complement                        | (r − 1)'s complement                  |
| ------------------ | ------------------------------------- | ------------------------------------- |
| Binary equivalent  | 2's complement                        | 1's complement                        |
| Decimal equivalent | 10's complement                       | 9's complement                        |
| Positive result    | Discard end carry                     | Add end carry back                    |
| Negative result    | Complement the sum and add minus sign | Complement the sum and add minus sign |

> [!exam] **Test question:**
>
> Perform subtraction on the unsigned binary numbers using the 2's complement of the subtrahend:
>
> 1001 − 110101
>
> If the result is negative, find its 2's complement and affix a minus sign.
>
> **Solution**
>
> Step 1: Make both numbers six bits.
>
> 1001 = 001001
>
> 110101 = 110101
>
> Step 2: Find the 2's complement of 110101.
>
> 1's complement = 001010
>
> Add 1:
>
> 001010 + 000001 = 001011
>
> Step 3: Add to the minuend.
>
> ```text
>       001001
>     + 001011
>     --------
>       010100
> ```
>
> Step 4: There is no end carry.
>
> Therefore, the result is negative.
>
> Step 5: Find the 2's complement of 010100.
>
> 1's complement = 101011
>
> Add 1 = 101100
>
> Final answer:
>
> **−101100₂**
>
> Verification:
>
> 9 − 53 = −44.
>
> 101100₂ = 44₁₀.

> [!exam] **2016/2017 MCQ:**
>
> "In 1's complement, a number to be subtracted is known as the …"
>
> Answer: **Subtrahend.**
>
> The number from which another number is subtracted is called the minuend.

---

## Signed Binary Numbers {#t3-signed}

> [!def] **Signed binary number:** A signed binary number is a binary representation in which one or more bits are used to represent the sign of a number, allowing both positive and negative values to be represented.

**Simpler definition:** A signed binary number is a binary number that can represent positive numbers, negative numbers and zero.

### Understanding signed binary numbers

Ordinary binary numbers are often treated as unsigned numbers.

An unsigned binary number represents only non-negative values.

For example:

11001₂ = 25₁₀

However, computers must also perform operations involving negative numbers.

To represent negative numbers, a system of signed binary representation is required.

In signed binary representation, the leftmost bit is commonly used as the sign bit.

- 0 represents a positive number.
- 1 represents a negative number.

The remaining bits are interpreted according to the particular signed representation being used.

**Important:** The same binary pattern can represent different numerical values depending on whether it is interpreted as unsigned or signed.

For example:

11001₂

As an unsigned number:

11001₂ = 25₁₀

As a five-bit signed-magnitude number:

1 represents a negative sign.

1001₂ = 9.

Therefore:

11001₂ = −9.

Similarly:

01001₂ = +9 in signed-magnitude representation and 9 in unsigned representation.

This demonstrates that the meaning of a binary pattern depends on the representation system being used.

> [!def] **Signed-magnitude system:** A signed-magnitude system represents a number using one bit for its sign and the remaining bits for its magnitude. The sign bit indicates whether the number is positive or negative.
>
> **Simpler definition:** The leftmost bit tells us whether the number is positive or negative, while the remaining bits tell us how large the number is.

> [!def] **Signed-complement system:** A signed-complement system represents negative numbers using the complement of their corresponding positive binary representations.
>
> **Simpler definition:** Instead of simply changing the sign bit, negative numbers are represented by calculating the complement of the positive number.

There are two common signed-complement representations:

1. Signed 1's complement.
2. Signed 2's complement.

The 2's complement representation is the most widely used in modern computer arithmetic.

### Three representations of negative numbers

There are three major methods of representing negative binary numbers.

**1. Signed-magnitude representation**

In signed-magnitude representation, the sign bit is changed while the magnitude remains unchanged.

- 0 indicates positive.
- 1 indicates negative.

**2. Signed 1's complement representation**

In signed 1's complement representation, a negative number is obtained by reversing every bit of its positive equivalent, including the sign bit.

**3. Signed 2's complement representation**

In signed 2's complement representation, a negative number is obtained by taking the 2's complement of its positive equivalent, including the sign bit.

| Representation        | How −N is formed               | −9 in 8 bits |
| --------------------- | ------------------------------ | ------------ |
| Signed-magnitude      | Change only the sign bit of +N | 1000 1001    |
| Signed 1's complement | Invert every bit of +N         | 1111 0110    |
| Signed 2's complement | Invert every bit and add 1     | 1111 0111    |

**Detailed example: Represent −9 using the three methods.**

First, represent positive 9 using eight bits.

+9 = 00001001

**Method 1: Signed-magnitude**

Change the sign bit from 0 to 1.

00001001 → 10001001

Answer: 10001001.

**Method 2: Signed 1's complement**

Invert every bit.

00001001 → 11110110

Answer: 11110110.

**Method 3: Signed 2's complement**

Step 1: Find the 1's complement.

00001001 → 11110110

Step 2: Add 1.

```text
  11110110
+ 00000001
----------
  11110111
```

Answer: 11110111.

### Table of 4-bit signed numbers (Mano Table 1.3)

The following table shows how the same four-bit patterns are interpreted under the three signed representation systems.

| Decimal | Signed 2's comp. | Signed 1's comp. | Signed magnitude |
| ------- | ---------------- | ---------------- | ---------------- |
| +7      | 0111             | 0111             | 0111             |
| +6      | 0110             | 0110             | 0110             |
| +5      | 0101             | 0101             | 0101             |
| +4      | 0100             | 0100             | 0100             |
| +3      | 0011             | 0011             | 0011             |
| +2      | 0010             | 0010             | 0010             |
| +1      | 0001             | 0001             | 0001             |
| +0      | 0000             | 0000             | 0000             |
| −0      | —                | 1111             | 1000             |
| −1      | 1111             | 1110             | 1001             |
| −2      | 1110             | 1101             | 1010             |
| −3      | 1101             | 1100             | 1011             |
| −4      | 1100             | 1011             | 1100             |
| −5      | 1011             | 1010             | 1101             |
| −6      | 1010             | 1001             | 1110             |
| −7      | 1001             | 1000             | 1111             |
| −8      | 1000             | —                | —                |

**Understanding the table**

With four bits, there are 2⁴ = 16 possible binary combinations.

However, the three representation systems interpret these combinations differently.

**Signed-magnitude**

- The first bit represents the sign.
- The remaining three bits represent the magnitude.
- There are eight positive representations and eight negative representations, including two zeros.
- The range is −7 to +7.

**Signed 1's complement**

- Positive numbers are represented normally.
- Negative numbers are obtained by inverting every bit.
- There are two representations of zero.
- The range is −7 to +7.

**Signed 2's complement**

- Negative numbers are obtained by inverting every bit and adding 1.
- There is only one representation of zero.
- The range is −8 to +7.

> [!exam] **Important examination facts:**
>
> - 2's complement has only one zero.
> - Signed-magnitude and 1's complement have positive zero and negative zero.
> - With n bits, signed 2's complement covers −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1).
> - With four bits, the range is −8 to +7.
> - Signed-magnitude requires separate handling of sign and magnitude.
> - 2's complement is used in virtually all computer arithmetic units.
> - 1's complement is seldom used for arithmetic, but its bit inversion operation is useful in logical manipulation.

---

## Signed Arithmetic and Overflow {#t3-overflow}

Signed arithmetic involves performing mathematical operations on signed binary numbers, including positive and negative values.

In computer systems, signed arithmetic is commonly performed using the 2's complement representation because it allows addition and subtraction to be carried out using the same basic binary adder.

### Signed-magnitude addition (ordinary arithmetic)

In signed-magnitude representation, addition follows the rules of ordinary arithmetic.

There are two major cases.

**Case 1: Numbers with the same signs**

When two numbers have the same sign:

1. Add their magnitudes.
2. Retain their common sign.

Examples:

(+5) + (+3) = +8

(−5) + (−3) = −8

**Case 2: Numbers with different signs**

When two numbers have different signs:

1. Compare their magnitudes.
2. Subtract the smaller magnitude from the larger magnitude.
3. Give the answer the sign of the number with the larger magnitude.

Example:

(+25) + (−37)

The magnitudes are 25 and 37.

Subtract:

37 − 25 = 12

Since 37 belongs to the negative number, the answer is negative.

Therefore:

(+25) + (−37) = −12.

**Limitation of signed-magnitude addition**

Signed-magnitude arithmetic requires the computer to:

- Compare the signs.
- Compare the magnitudes.
- Decide whether addition or subtraction is required.
- Determine the sign of the final result.

This makes the hardware implementation more complicated.

Signed-complement addition avoids much of this complexity because the same addition operation can handle positive and negative numbers.

### Addition in signed 2's complement

> [!def] **Rule:** The addition of two signed binary numbers represented in 2's complement form is performed by adding the numbers, including their sign bits. Any carry out of the sign-bit position is discarded.

**Simpler definition:** Add the entire binary numbers normally, including the leftmost sign bit. If an extra carry comes out of the leftmost position, ignore it.

### Understanding signed 2's complement addition

The important advantage of 2's complement arithmetic is that negative numbers can be added directly to positive or negative numbers.

There is no need to separate the sign bits and magnitude bits before performing addition.

**Example 1: (+6) + (+13)**

Using eight bits:

+6 = 00000110

+13 = 00001101

Add:

```text
  00000110
+ 00001101
----------
  00010011
```

00010011₂ = 19₁₀.

Answer: +19.

**Example 2: (−6) + (+13)**

Using eight bits:

+6 = 00000110

To obtain −6:

1's complement = 11111001

Add 1:

11111010

Therefore:

−6 = 11111010.

Now add:

```text
  11111010
+ 00001101
----------
1 00000111
```

Discard the end carry.

Result:

00000111 = +7.

Answer: +7.

**Example 3: (+6) + (−13)**

Using eight bits:

+6 = 00000110

+13 = 00001101

Find the 2's complement of +13:

1's complement = 11110010

Add 1:

11110011

Therefore:

−13 = 11110011.

Add:

```text
  00000110
+ 11110011
----------
  11111001
```

The leftmost bit is 1, so the result is negative.

Find its magnitude:

1's complement of 11111001 = 00000110

Add 1:

00000111 = 7.

Answer: −7.

**Example 4: (−6) + (−13)**

Using eight bits:

−6 = 11111010

−13 = 11110011

Add:

```text
  11111010
+ 11110011
----------
1 11101101
```

Discard the end carry.

Result:

11101101.

The sign bit is 1, so the result is negative.

Find the magnitude:

1's complement:

00010010

Add 1:

00010011 = 19.

Answer: −19.

**Summary table**

| Operation | Working (8 bits)    | Result         |
| --------- | ------------------- | -------------- |
| +6 + 13   | 00000110 + 00001101 | 00010011 = +19 |
| −6 + 13   | 11111010 + 00001101 | 00000111 = +7  |
| +6 − 13   | 00000110 + 11110011 | 11111001 = −7  |
| −6 − 13   | 11111010 + 11110011 | 11101101 = −19 |

### Subtraction in signed 2's complement

> [!def] **Rule:** Subtraction of signed binary numbers represented in 2's complement form is performed by taking the 2's complement of the subtrahend, including its sign bit, and adding it to the minuend. Any carry out of the sign-bit position is discarded.

**Simpler definition:** To subtract a signed binary number, change the sign of the number being subtracted by taking its 2's complement, then add it to the first number.

### Why the method works

Subtraction can be converted into addition by changing the sign of the subtrahend.

Mathematically:

A − B = A + (−B)

Similarly:

A − (−B) = A + B

Therefore, subtraction becomes addition once the sign of the subtrahend is changed.

In 2's complement representation, changing the sign of a number is accomplished by taking its 2's complement.

**Example: (−6) − (−13)**

Using eight bits:

−6 = 11111010

−13 = 11110011

Step 1: Find the 2's complement of the subtrahend (−13).

11110011

Invert:

00001100

Add 1:

00001101

This represents +13.

Step 2: Add it to the minuend.

```text
  11111010
+ 00001101
----------
1 00000111
```

Step 3: Discard the end carry.

Result:

00000111 = +7.

Answer:

(−6) − (−13) = +7.

Because signed-complement and unsigned numbers use the same basic addition and subtraction rules, a computer needs only one common hardware circuit to handle both types of arithmetic.

The programmer or computer system determines how the resulting bit pattern should be interpreted.

The same procedures can be applied to signed 1's complement numbers if the end-around carry is included.

### Overflow

> [!def] **Overflow:** Overflow occurs when the result of an arithmetic operation exceeds the range of values that can be represented using the available number of bits.

**Simpler definition:** Overflow happens when the correct mathematical answer is too large or too small to fit into the fixed number of bits available in a computer register.

### Understanding overflow

Computers use registers with fixed sizes.

For example:

- A 4-bit register stores four bits.
- An 8-bit register stores eight bits.
- A 16-bit register stores sixteen bits.

Every register has a limited range of values it can represent.

When the mathematical result falls outside this range, overflow occurs.

**Example:**

Using four-bit signed 2's complement:

The representable range is:

−8 to +7.

Now consider:

5 + 4 = 9.

However, 9 cannot be represented using four-bit signed 2's complement.

Therefore, overflow occurs.

### Why overflow is a problem in computers

When humans perform calculations on paper, we can simply write additional digits whenever the answer becomes too large.

Computers cannot automatically expand a fixed-size register.

If a result requires more bits than the register provides, the excess information cannot be represented in that register.

This can produce an incorrect interpretation of the result.

### Conditions for signed overflow

For signed 2's complement addition:

- Adding two positive numbers can produce overflow if the result becomes negative.
- Adding two negative numbers can produce overflow if the result becomes positive.
- Adding numbers with different signs cannot produce signed overflow.

This is because adding numbers with different signs produces a result whose magnitude cannot exceed the magnitude of the larger operand.

### Detecting overflow using carry bits

Overflow can be detected by comparing:

1. Carry into the sign bit.
2. Carry out of the sign bit.

If the two carry values are different, overflow has occurred.

Mathematically:

V = C_in ⊕ C_out

Where:

- V = Overflow indicator.
- C_in = Carry entering the sign bit.
- C_out = Carry leaving the sign bit.
- ⊕ = Exclusive-OR operation.

For a four-bit adder:

V = C₃ ⊕ C₄

The values of C₃ and C₄ are compared.

| Carry into sign bit | Carry out of sign bit | Overflow |
| ------------------- | --------------------- | -------- |
| 0                   | 0                     | 0        |
| 0                   | 1                     | 1        |
| 1                   | 0                     | 1        |
| 1                   | 1                     | 0        |

When the carry values are different, V = 1, indicating overflow.

### Example: +70 + 80 in 8 bits

**Question:** Add +70 and +80 using eight-bit signed 2's complement and determine whether overflow occurs.

Step 1: Convert +70 to binary.

70 = 01000110

Step 2: Convert +80 to binary.

80 = 01010000

Step 3: Add the binary numbers.

```text
  01000110
+ 01010000
----------
  10010110
```

Step 4: Interpret the result.

The mathematical answer is:

70 + 80 = 150.

However, the range of eight-bit signed 2's complement is:

−128 to +127.

Since 150 is greater than +127, the result cannot be represented.

The binary result begins with 1, which would ordinarily indicate a negative number.

This is incorrect because two positive numbers were added.

Therefore, overflow has occurred.

The carry into the sign bit is 1.

The carry out of the sign bit is 0.

V = 1 XOR 0 = 1.

**Final answer: Overflow occurs.**

> [!warning] **Important distinction: Carry is not the same as signed overflow.**
>
> - Carry out is a bit that leaves the most significant position during addition. It is important in unsigned arithmetic.
> - Signed overflow occurs when the true mathematical result is outside the representable signed range.
> - A carry out does not automatically mean signed overflow.
>
> For example, −6 + 13 in eight-bit 2's complement produces a carry out, but the correct result +7 is within the allowed range.
>
> Always distinguish between unsigned carry and signed overflow.

---

## Revision Summary {#t3-summary}

- Binary addition follows the rules of base-2 arithmetic. 1 + 1 = 10₂, meaning write 0 and carry 1.
- Binary subtraction uses borrowing. A borrow adds 2 to the current binary position.
- Binary multiplication produces partial products consisting of either zero or shifted copies of the multiplicand.
- Hexadecimal addition uses base 16. A carry occurs whenever a column total reaches 16 or more.
- **(r − 1)'s complement:** Subtract each digit from r − 1. In binary, this is the 1's complement.
- **r's complement:** Add 1 to the (r − 1)'s complement. In binary, this is the 2's complement.
- Class examples: 9's complement of 456 = 543; 10's complement = 544; 1's/2's complement of 101 = 010/011; 6's complement of 4456₇ = 2210₇; 7's complement = 2211₇.
- 345 − 123 = 345 + 877 = 1222. Discard the end carry to obtain 222.
- 345 − 541 = 345 + 459 = 804. No end carry; take the 10's complement of 804 to obtain −196.
- Book: 9's complement of 546700 = 453299; 10's complement of 246700 = 753300; 2's complement of 101100 = 010100.
- **M − N using r's complement:** Add the complement. If an end carry occurs, discard it. If there is no end carry, complement the sum and attach a negative sign.
- **Using (r − 1)'s complement:** Apply the end-around carry when an end carry occurs.
- Signed binary numbers use a sign bit to distinguish positive and negative values.
- Three common representations are signed-magnitude, signed 1's complement and signed 2's complement.
- 2's complement has only one representation of zero.
- Signed-magnitude and 1's complement have both positive zero and negative zero.
- The n-bit signed 2's complement range is −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1).
- Signed 2's complement addition includes the sign bits. Any carry out of the sign bit is discarded.
- Signed subtraction is performed by taking the 2's complement of the subtrahend and adding it to the minuend.
- **Overflow:** Occurs when the mathematical result cannot fit into the available number of bits.
- Overflow can be detected when the carry into the sign bit differs from the carry out of the sign bit.
- V = C_in ⊕ C_out.

---

## Deep Study: Complements, Subtraction and Signed Binary {#t3-deep-worked}

> [!source] **Source:** Mano & Ciletti, Sections 1.5–1.6, and the class complement/subtraction exercises.

### The idea behind complements

> [!def] **Textbook-based definition — radix complement:** For an n-digit number N in base r, the radix complement is the value obtained by subtracting N from rⁿ, for a non-zero number.

Mathematically:

r's complement = rⁿ − N

**Simpler definition:** A complement is a carefully constructed replacement that allows subtraction to be performed using addition.

For binary, the radix complement is the 2's complement, while the diminished-radix complement is the 1's complement.

For decimal, these are the 10's and 9's complements.

### How to form 1's and 2's complement

For a fixed-width binary word:

1. **1's complement:** Change every 0 to 1 and every 1 to 0.
2. **2's complement:** Take the 1's complement and add 1.

The width is essential.

The 2's complement of a value depends on the number of bits used because the modulus is 2ⁿ.

For example, the four-bit and eight-bit representations of a negative number are not interchangeable without proper sign extension.

### Four worked examples

**Example 1 — Easy: Find the 1's and 2's complements of 0101 (4 bits).**

Step 1: Invert each bit.

0101 → 1010.

Step 2: Add 1.

```text
  1010
+ 0001
------
  1011
```

Answer:

1's complement = 1010.

2's complement = 1011.

**Example 2 — Easy: Subtract 5 from 9 using 4-bit 2's complement.**

Step 1: Convert both numbers to four-bit binary.

9 = 1001

5 = 0101

Step 2: Find the 2's complement of 5.

Invert:

0101 → 1010

Add 1:

1010 + 0001 = 1011

Step 3: Add the complement to 9.

```text
  1001
+ 1011
------
1 0100
```

Step 4: Discard the carry beyond the four-bit word.

Remaining result:

100.

Step 5: Interpret the result.

0100₂ = 4₁₀.

Answer:

9 − 5 = 4.

**Example 3 — Exam style: Subtract 13 from 6 using 5-bit 2's complement.**

Step 1: Convert both numbers to five bits.

6 = 00110

13 = 01101

Step 2: Find the 2's complement of 13.

1's complement:

01101 → 10010

Add 1:

10010 + 00001 = 10011

Step 3: Add to 6.

```text
  00110
+ 10011
-------
  11001
```

Step 4: Interpret the result.

There is no carry out.

The sign bit is 1, indicating a negative result.

Step 5: Find the magnitude.

Invert:

11001 → 00110

Add 1:

00110 + 00001 = 00111

00111₂ = 7₁₀.

Answer:

11001₂ represents −7.

Therefore:

6 − 13 = −7.

**Example 4 — Exam style: Detect signed overflow.**

Add +11 and +9 using five-bit signed 2's complement.

Step 1: Determine the representable range.

For five bits:

−2⁴ to +(2⁴ − 1)

Range = −16 to +15.

Step 2: Convert both numbers.

+11 = 01011

+9 = 01001

Step 3: Add.

```text
  01011
+ 01001
-------
  10100
```

Step 4: Interpret the mathematical result.

11 + 9 = 20.

However, 20 is outside the five-bit signed range of −16 to +15.

The result begins with 1, suggesting a negative value.

Two positive numbers have produced a negative-looking result.

Therefore, signed overflow has occurred.

Answer: **Overflow occurs.**

The five-bit pattern 10100 cannot correctly represent +20.

### Signed representation: what the sign bit does

> [!def] **Textbook-based definition — signed binary number:** A signed binary number is a binary representation in which the bits encode both the sign and the numerical value of a signed quantity.

**Simpler definition:** The binary pattern is interpreted as either a positive or negative number, rather than only as an unsigned quantity.

In signed-magnitude representation, the leftmost bit represents the sign, while the remaining bits represent the magnitude.

In 1's complement representation, a negative number is formed by inverting every bit.

In 2's complement representation, a negative number is formed by inverting every bit and adding 1.

The 2's complement system is widely used because it has only one representation of zero and supports addition and subtraction using the same basic binary adder.

### Range formula and the reason for the asymmetry

For an n-bit signed 2's complement number:

−2ⁿ⁻¹ ≤ N ≤ 2ⁿ⁻¹ − 1

There is one more negative value than positive value because zero occupies one of the non-negative patterns.

| Width   | Minimum | Maximum |
| ------- | ------: | ------: |
| 4 bits  |      −8 |      +7 |
| 5 bits  |     −16 |     +15 |
| 6 bits  |     −32 |     +31 |
| 8 bits  |    −128 |    +127 |
| 16 bits |  −32768 |  +32767 |

**Example: Determine the range of a 10-bit signed 2's complement number.**

Step 1: Identify the number of bits.

n = 10.

Step 2: Calculate the minimum.

−2⁹ = −512.

Step 3: Calculate the maximum.

2⁹ − 1 = 511.

Answer:

−512 to +511.

### Carry is not the same as signed overflow

- **Carry out:** A bit that leaves the most significant position during addition. It is particularly important in unsigned arithmetic.
- **Signed overflow:** Occurs when the actual signed mathematical result falls outside the range representable by the available bits.
- For 2's complement addition, overflow occurs when the carry into the sign bit differs from the carry out of the sign bit.
- Another useful test is that adding two positive values must not produce a negative result, and adding two negative values must not produce a positive result.

> [!warning] Do not conclude that signed overflow occurred just because there is a carry out.
>
> Example: −6 + 13 in eight-bit 2's complement produces a carry out, but the correct result is +7, which is within the representable range.

---

## Examination Practice {#t3-exam-practice}

The following questions are designed to test understanding of the topics, not simply memorisation.

There are two foundational questions and three more challenging university examination-style questions.

### Section A: Foundational Questions

**Question 1 — Binary arithmetic (Easy)**

(a) Convert the following decimal numbers to binary:

i. 37

ii. 58

(b) Perform the following binary addition:

101101₂ + 11011₂

(c) Multiply:

1101₂ × 101₂

**Solution**

(a)(i) 37

37 = 32 + 4 + 1.

Therefore:

37₁₀ = 100101₂.

(a)(ii) 58

58 = 32 + 16 + 8 + 2.

Therefore:

58₁₀ = 111010₂.

(b) First make the numbers equal in length.

```text
   101101
 + 011011
 --------
  1001000
```

Answer: 1001000₂.

(c)

```text
       1101
     ×  101
     ------
       1101
      0000
     1101
     ------
     1000001
```

Answer: 1000001₂.

### Question 2 — Complements and subtraction (Easy)

(a) Find the following:

i. 9's complement of 3746.

ii. 10's complement of 3746.

iii. 1's complement of 10110110.

iv. 2's complement of 10110110.

(b) Use the 10's complement method to evaluate:

4256 − 1789.

**Solution**

(a)(i) 9's complement:

9999 − 3746 = 6253.

(a)(ii) 10's complement:

10000 − 3746 = 6254.

(a)(iii) 1's complement:

10110110 → 01001001.

(a)(iv) 2's complement:

01001001 + 00000001 = 01001010.

(b)

Step 1: Identify the numbers.

M = 4256

N = 1789

Step 2: Find the 10's complement of 1789.

10000 − 1789 = 8211.

Step 3: Add to the minuend.

```text
      4256
    + 8211
    ------
     12467
```

Step 4: Discard the end carry.

Remaining answer = 2467.

Answer:

4256 − 1789 = 2467.

### Section B: Advanced Examination Questions

**Question 3 — Complement arithmetic and number systems (Hard)**

(a) Find the 7's complement and 8's complement of 56324₈.

(b) Using the 2's complement method, evaluate:

1011011₂ − 1101101₂.

(c) A student obtains a result without an end carry when performing subtraction using the 2's complement method. Explain what this indicates and describe the additional steps required to obtain the final answer.

**Solution**

(a)

Step 1: Identify the base.

Base = 8.

Therefore:

r − 1 = 7.

Step 2: Find the 7's complement.

77777₈ − 56324₈ = 21453₈.

Step 3: Find the 8's complement.

21453₈ + 1 = 21454₈.

Answers:

7's complement = 21453₈.

8's complement = 21454₈.

(b)

Given:

1011011₂ − 1101101₂.

Step 1: Find the 2's complement of the subtrahend.

1101101 → 0010010.

Add 1:

0010010 + 0000001 = 0010011.

Step 2: Add the complement to the minuend.

```text
      1011011
    + 0010011
    ---------
      1101110
```

Step 3: Examine the result.

There is no end carry.

Therefore, the result is negative.

Step 4: Find the 2's complement of 1101110.

Invert:

10001.

Add 1:

10010.

Answer:

−0010010₂.

Verification:

1011011₂ = 91₁₀.

1101101₂ = 109₁₀.

91 − 109 = −18.

0010010₂ = 18₁₀.

The answer is correct.

(c)

When no end carry is produced using the r's complement method, the result is negative.

The sum represents the r's complement of the magnitude of the negative answer.

To obtain the final result:

1. Take the r's complement of the sum.
2. Attach a negative sign to the resulting magnitude.

### Question 4 — Signed binary representation and arithmetic (Hard)

(a) Represent −37 using eight-bit signed magnitude, signed 1's complement and signed 2's complement.

(b) Using eight-bit signed 2's complement, calculate:

i. (+45) + (−28)

ii. (−45) + (−28)

iii. (+45) − (−28)

(c) Explain why the 2's complement representation is preferred over signed-magnitude representation in computer arithmetic.

**Solution**

(a)

First convert +37 to eight-bit binary.

37 = 00100101.

**Signed magnitude**

Change the sign bit:

10100101.

**Signed 1's complement**

Invert all bits:

00100101 → 11011010.

**Signed 2's complement**

Invert:

11011010.

Add 1:

11011010 + 00000001 = 11011011.

Answers:

| Representation        | −37      |
| --------------------- | -------- |
| Signed magnitude      | 10100101 |
| Signed 1's complement | 11011010 |
| Signed 2's complement | 11011011 |

(b)(i) (+45) + (−28)

Convert +45:

101101.

Convert +28:

11100.

Find −28:

1's complement = 11100011.

Add 1 = 11100100.

Now add:

```text
  00101101
+ 11100100
----------
1 00010001
```

Discard the end carry.

Result = 00010001.

Answer: +17.

(b)(ii) (−45) + (−28)

Find −45:

+45 = 00101101.

Invert = 11010010.

Add 1 = 11010011.

Find −28:

00011100 → 11100011 + 1 = 11100100.

Add:

```text
  11010011
+ 11100100
----------
1 10110111
```

Discard the end carry.

Result = 10110111.

The sign bit is 1.

Find its magnitude:

Invert = 01001000.

Add 1 = 01001001.

01001001₂ = 73₁₀.

Answer: −73.

(b)(iii) (+45) − (−28)

Subtracting a negative number is equivalent to adding its positive equivalent.

Therefore:

(+45) − (−28) = (+45) + (+28).

```text
  00101101
+ 00011100
----------
  01001001
```

01001001₂ = 73₁₀.

Answer: +73.

(c)

The 2's complement representation is preferred because:

1. It has only one representation of zero.
2. Addition and subtraction can be performed using the same basic adder circuit.
3. It does not require separate comparison and magnitude subtraction for signed arithmetic.
4. It simplifies arithmetic hardware.
5. It provides an efficient representation of positive and negative numbers.

### Question 5 — Signed overflow and arithmetic analysis (Hard)

(a) Using eight-bit signed 2's complement, perform the following calculations:

i. (+85) + (+65)

ii. (−85) + (−65)

iii. (+85) + (−65)

(b) For each operation, state whether overflow occurs and explain your reasoning.

(c) Explain the difference between carry out and signed overflow.

(d) An eight-bit signed 2's complement system is used to store an arithmetic result. Determine the minimum and maximum values that can be represented.

**Solution**

(a)(i) (+85) + (+65)

Convert +85:

85 = 01010101.

Convert +65:

65 = 01000001.

Add:

```text
  01010101
+ 01000001
----------
  10010110
```

The mathematical answer is:

85 + 65 = 150.

The eight-bit signed range is −128 to +127.

Since 150 exceeds +127, overflow occurs.

The result begins with 1 even though both operands were positive.

Answer: 10010110, with signed overflow.

(a)(ii) (−85) + (−65)

First, represent −85.

+85 = 01010101.

Invert = 10101010.

Add 1 = 10101011.

Now represent −65.

+65 = 01000001.

Invert = 10111110.

Add 1 = 10111111.

Add:

```text
  10101011
+ 10111111
----------
1 01101010
```

Discard the carry out.

Result = 01101010.

The mathematical answer is:

−85 − 65 = −150.

However, the result pattern begins with 0, suggesting a positive number.

Since −150 is below the minimum allowed value of −128, overflow occurs.

Answer: 01101010, with signed overflow.

(a)(iii) (+85) + (−65)

+85 = 01010101.

−65 = 10111111.

Add:

```text
  01010101
+ 10111111
----------
1 00010100
```

Discard the end carry.

Result = 00010100.

00010100₂ = 20₁₀.

The mathematical result is:

85 − 65 = 20.

This is within the range −128 to +127.

Therefore, no signed overflow occurs.

Answer: +20, no overflow.

(b) Summary:

| Operation     | Mathematical result | Overflow |
| ------------- | ------------------: | -------- |
| (+85) + (+65) |                +150 | Yes      |
| (−85) + (−65) |                −150 | Yes      |
| (+85) + (−65) |                 +20 | No       |

(c)

**Carry out** is the extra bit produced beyond the most significant position during binary addition.

**Signed overflow** occurs when the actual mathematical result cannot be represented using the available signed bits.

A carry out does not necessarily indicate signed overflow.

For signed 2's complement arithmetic, overflow occurs when the carry into the sign bit differs from the carry out of the sign bit.

(d)

For an eight-bit signed 2's complement system:

n = 8.

Minimum:

−2⁷ = −128.

Maximum:

2⁷ − 1 = 127.

Answer:

Minimum = −128.

Maximum = +127.
