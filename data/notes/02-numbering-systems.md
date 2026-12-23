## Number Systems and Place Value {#t2-place-value}

> [!source] **Source:** IFT 211 Class 1 recording (Dr. E. Fasina) working through Mano & Ciletti, _Digital Design_, 5th ed., Sections 1.2–1.4; Mano Section 1.7 (binary codes); topic note _"Decimal to Gray Code Conversion"_.

> [!def] **Number system (base-r system):** A method of representing numbers using a set of _r_ distinct digits, ranging from 0 to _r_ − 1, in which each digit is multiplied by a power of _r_ determined by its position. The value _r_ is called the **base** or **radix** of the number system.

**Simpler definition:** A number system is a way of writing and representing numerical values using a specific collection of digits. The base tells us how many different digits are available and determines the value of each position.

**Examples:**

- Base 2 uses two digits: 0 and 1.
- Base 8 uses eight digits: 0 to 7.
- Base 10 uses ten digits: 0 to 9.
- Base 16 uses sixteen symbols: 0 to 9 and A to F.

The base determines the positional weights used when calculating the value of a number.

### Positional notation

The decimal number 7,392 means **7 thousands + 3 hundreds + 9 tens + 2 units**. The thousands, hundreds, etc. are **powers of 10 implied by the position** of the coefficients (symbols). So 7,392 is shorthand for:

**7 × 10³ + 3 × 10² + 9 × 10¹ + 2 × 10⁰**

The convention is to write **only the coefficients** and work out the powers of 10 from their position. The position of a digit decides the power of the base it is multiplied by.

Powers increase from **right to left**, starting at 0 immediately to the left of the radix point. Digits to the right of the radix point are multiplied by negative powers (10⁻¹, 10⁻², …).

In general, a base-_r_ number:

aₙ aₙ₋₁ … a₁ a₀ . a₋₁ a₋₂ … a₋ₘ

has the value:

**aₙ × rⁿ + … + a₁ × r¹ + a₀ × r⁰ + a₋₁ × r⁻¹ + … + a₋ₘ × r⁻ᵐ**

The digits aⱼ can only take values from **0 to r − 1**. The subscript _j_ gives the **place value** – the power of the base by which the coefficient is multiplied.

For 7,392:

- a₃ = 7
- a₂ = 3
- a₁ = 9
- a₀ = 2

**Explanation of positional weights:**

Consider the decimal number 583.

| Digit | Position | Weight    | Contribution  |
| ----- | -------- | --------- | ------------- |
| 5     | Hundreds | 10² = 100 | 5 × 100 = 500 |
| 8     | Tens     | 10¹ = 10  | 8 × 10 = 80   |
| 3     | Units    | 10⁰ = 1   | 3 × 1 = 3     |

Therefore:

583 = 500 + 80 + 3

583 = 5 × 10² + 8 × 10¹ + 3 × 10⁰

**Important:** The same principle applies to every positional number system. Only the base and the available digits change.

> [!def] **Radix point:** The point that separates the integer part of a number from its fractional part. It separates positive powers of the base on the left from negative powers on the right. In the decimal system, it is called the decimal point.

- The decimal system is **base (radix) 10** because it uses **10 digits** and multiplies them by **powers of 10**.
- In the **binary** system, the coefficients have only **two possible values, 0 and 1**; each is multiplied by a power of 2 (2ʲ), and the results are added to obtain the decimal equivalent.
- To show the base, the coefficients are put in **parentheses** with the base as a **subscript**, e.g. (4021.2)₅. For decimal, the subscript is often left out when the context makes it obvious.
- When the base is **less than 10**, the required digits are borrowed from the decimal system. When it is **more than 10**, letters of the alphabet are added to the ten decimal digits.

### The four systems used in this course

| System      | Base | Digits allowed                                        |
| ----------- | ---- | ----------------------------------------------------- |
| Binary      | 2    | 0, 1                                                  |
| Octal       | 8    | 0 – 7                                                 |
| Decimal     | 10   | 0 – 9                                                 |
| Hexadecimal | 16   | 0 – 9, A (10), B (11), C (12), D (13), E (14), F (15) |

> [!exam] The digits 8 and 9 **cannot** appear in an octal number. In general, a base-_r_ number can only use digits less than _r_ – e.g. base 5 uses only **0, 1, 2, 3, 4**.

**Why are different number systems used in computers?**

Computers operate internally using binary because their electronic circuits can conveniently represent two distinct states. However, binary numbers can become very long and difficult for humans to read.

Octal and hexadecimal provide shorter ways of representing binary values.

- **Binary:** Used internally by digital systems for representing information and performing operations.
- **Octal:** Provides a shorter representation of binary numbers by grouping three bits together.
- **Decimal:** Used by humans for everyday calculations and numerical input/output.
- **Hexadecimal:** Commonly used by computer designers and programmers to represent long binary strings, addresses, instructions and data.

In hexadecimal, **A, B, C, D, E, F** stand for **10, 11, 12, 13, 14, 15**.

Example:

(B65F)₁₆ represents:

1011 0110 0101 1111₂

Designers use hexadecimal because it provides a compact and readable representation of binary information.

### Bits, bytes and powers of two

- A binary digit is called a **bit** (binary digit).
- A group of **8 bits** is called a **byte**.
- A byte can represent one character in common 8-bit character encodings.
- Computer memory and storage capacities are commonly expressed in bytes.

The following powers of two are particularly important in computing:

| Power |             Value | Common name |
| ----- | ----------------: | ----------- |
| 2¹⁰   |             1,024 | 1K          |
| 2²⁰   |         1,048,576 | 1M          |
| 2³⁰   |     1,073,741,824 | 1G          |
| 2⁴⁰   | 1,099,511,627,776 | 1T          |

Therefore:

- 4K = 2¹² = 4,096
- 16M = 2²⁴ = 16,777,216.
- 4 GB, using the textbook's binary convention, represents 2³² bytes.
- A terabyte in this convention equals 1,024 gigabytes.

> [!note] In modern storage terminology, decimal prefixes (KB, MB, GB) and binary prefixes (KiB, MiB, GiB) are distinguished. The textbook uses the traditional computer convention of powers of 2.

**Why are powers of two important?**

A binary system has only two possible values for each bit: 0 and 1.

When additional bits are introduced, the number of possible combinations doubles.

| Number of bits | Calculation | Number of combinations |
| -------------- | ----------- | ---------------------: |
| 1              | 2¹          |                      2 |
| 2              | 2²          |                      4 |
| 3              | 2³          |                      8 |
| 4              | 2⁴          |                     16 |
| 5              | 2⁵          |                     32 |
| 6              | 2⁶          |                     64 |
| 7              | 2⁷          |                    128 |
| 8              | 2⁸          |                    256 |
| 10             | 2¹⁰         |                  1,024 |
| 16             | 2¹⁶         |                 65,536 |

**General formula:**

Number of possible combinations = 2ⁿ

Where:

- n = number of bits.
- 2 = the two possible states of each bit.

**Example: How many different values can be represented using 5 bits?**

Step 1: Identify the number of bits.

n = 5

Step 2: Apply the formula.

Number of combinations = 2⁵

Step 3: Calculate.

2 × 2 × 2 × 2 × 2 = 32

**Answer: 32 different combinations.**

**Memory addressing application:**

A computer with 16-bit memory addresses can represent:

2¹⁶ = 65,536 different addresses.

These addresses range from:

0000₁₆ to FFFF₁₆.

> [!exam] **Test question:** _"A small process-control computer uses hexadecimal codes to represent its 16-bit memory addresses. How many memory locations are there?"_ A 16-bit address gives 2¹⁶ = **65,536** locations.

| n   | 2ⁿ  | n   | 2ⁿ         | n   | 2ⁿ             |
| --- | --- | --- | ---------- | --- | -------------- |
| 0   | 1   | 6   | 64         | 12  | 4,096 (4K)     |
| 1   | 2   | 7   | 128        | 13  | 8,192          |
| 2   | 4   | 8   | 256        | 14  | 16,384         |
| 3   | 8   | 9   | 512        | 15  | 32,768         |
| 4   | 16  | 10  | 1,024 (1K) | 16  | 65,536         |
| 5   | 32  | 11  | 2,048      | 20  | 1,048,576 (1M) |

## Converting Any Base to Decimal {#t2-to-decimal}

> [!def] **Base-r to decimal conversion:** A method of converting a number from any base to decimal by expanding the number into a sum of its digits multiplied by their corresponding powers of the original base.

**Simpler definition:** Multiply each digit by its place value, then add all the results together.

**General rule:**

1. Identify the base of the given number.
2. Assign the appropriate powers of the base to each digit, starting from the right.
3. Multiply each digit by its corresponding power.
4. Add all the resulting values.
5. The final result is the decimal equivalent.

**Examples (from the textbook and class):**

| Number      | Expansion                                        | Decimal    |
| ----------- | ------------------------------------------------ | ---------- |
| (11010.11)₂ | 1×2⁴ + 1×2³ + 0×2² + 1×2¹ + 0×2⁰ + 1×2⁻¹ + 1×2⁻² | **26.75**  |
| (4021.2)₅   | 4×5³ + 0×5² + 2×5¹ + 1×5⁰ + 2×5⁻¹                | **511.4**  |
| (127.4)₈    | 1×8² + 2×8¹ + 7×8⁰ + 4×8⁻¹                       | **87.5**   |
| (B65F)₁₆    | 11×16³ + 6×16² + 5×16¹ + 15×16⁰                  | **46,687** |

> [!example] **Worked example (book):** (4021.2)₅

Step 1: Expand the number using powers of 5.

= 4 × 5³ + 0 × 5² + 2 × 5¹ + 1 × 5⁰ + 2 × 5⁻¹

Step 2: Calculate the powers.

= 4 × 125 + 0 × 25 + 2 × 5 + 1 × 1 + 2 × 0.2

Step 3: Multiply.

= 500 + 0 + 10 + 1 + 0.4

Step 4: Add the results.

= 511.4

**Answer: (4021.2)₅ = (511.4)₁₀.**

The fractional digit is multiplied by **5⁻¹ = 1/5 = 0.2**.

### Understanding fractional positional values

The digits to the right of the radix point represent fractions of the base.

For example, in decimal:

0.25 = (2 × 10⁻¹) + (5 × 10⁻²)

= 0.2 + 0.05

= 0.25

In binary, the fractional positions are:

| Position        | Power | Decimal value |
| --------------- | ----- | ------------: |
| First position  | 2⁻¹   |           0.5 |
| Second position | 2⁻²   |          0.25 |
| Third position  | 2⁻³   |         0.125 |
| Fourth position | 2⁻⁴   |        0.0625 |

**Example: Convert (0.101)₂ to decimal.**

= (1 × 2⁻¹) + (0 × 2⁻²) + (1 × 2⁻³)

= 0.5 + 0 + 0.125

= 0.625

**Answer: (0.101)₂ = (0.625)₁₀.**

### Shortcut for binary

A bit that is 0 contributes nothing, so just **add the powers of two where the bit is 1**.

Example:

(110101)₂ = 32 + 16 + 4 + 1

= **53₁₀**

This shortcut is particularly useful when converting binary integers to decimal.

## Converting Decimal to Any Base {#t2-from-decimal}

A number with a radix point is split into an **integer part** and a **fraction part**, because each is converted differently.

> [!def] **Equivalent numbers:** Two numbers expressed in different bases are equivalent when they represent the same numerical value.

For example:

(0011)₈ = (1001)₂ = 9₁₀.

Although their representations differ, their numerical values are identical.

There are two major methods used when converting decimal numbers into another base:

1. Repeated division – used for the integer part.
2. Repeated multiplication – used for the fractional part.

### Integer part – repeated division

> [!def] **Repeated division method:** A number conversion technique in which the decimal integer is repeatedly divided by the required base. The remainders obtained are recorded, and the final digits are read from the last remainder to the first.

**Simpler definition:** Keep dividing the number by the new base until the quotient becomes zero. Record the remainders and read them from bottom to top.

**Example 1.1 – Convert 41₁₀ to binary**

Since the required base is 2, divide repeatedly by 2.

| Division | Quotient | Remainder   |
| -------- | -------- | ----------- |
| 41 ÷ 2   | 20       | 1 (a₀, LSB) |
| 20 ÷ 2   | 10       | 0           |
| 10 ÷ 2   | 5        | 0           |
| 5 ÷ 2    | 2        | 1           |
| 2 ÷ 2    | 1        | 0           |
| 1 ÷ 2    | 0        | 1 (a₅, MSB) |

Reading the remainders from bottom to top:

**41₁₀ = (101001)₂**

**Why it works:**

When a number is divided by 2, the remainder can only be 0 or 1.

- A remainder of 0 means the number is even.
- A remainder of 1 means the number is odd.

The first remainder represents the least significant bit (LSB), while the final remainder represents the most significant bit (MSB).

Each successive division determines the next binary digit.

The **same procedure works for any base r** – divide by r instead of 2.

**Example 1.2 – Convert 153₁₀ to octal**

Since the required base is 8, divide repeatedly by 8.

153 ÷ 8 = 19 remainder **1**

19 ÷ 8 = 2 remainder **3**

2 ÷ 8 = 0 remainder **2**

Read the remainders from bottom to top:

**153₁₀ = (231)₈**

### Fraction part – repeated multiplication

> [!def] **Repeated multiplication method:** A conversion technique in which the decimal fractional part is repeatedly multiplied by the required base. The integer part of each product becomes the next digit of the converted number. The process continues until the remaining fraction becomes zero or the required degree of accuracy is achieved.

**Simpler definition:** Multiply the fraction by the new base, record the whole-number part of the result, and continue multiplying the remaining fraction.

**Important:** Unlike repeated division, the digits obtained through repeated multiplication are read from top to bottom.

**Example 1.3 – Convert 0.6875₁₀ to binary**

Since the required base is 2, multiply repeatedly by 2.

| Multiplication | Integer | Fraction |
| -------------- | ------- | -------- |
| 0.6875 × 2     | 1 (a₋₁) | 0.3750   |
| 0.3750 × 2     | 0       | 0.7500   |
| 0.7500 × 2     | 1       | 0.5000   |
| 0.5000 × 2     | 1 (a₋₄) | 0.0000   |

Read the integer parts from top to bottom:

**0.6875₁₀ = (0.1011)₂**

**Explanation:**

- The first multiplication produces 1.375. Record 1 and retain 0.375.
- Multiply 0.375 by 2 to obtain 0.75. Record 0.
- Multiply 0.75 by 2 to obtain 1.5. Record 1.
- Multiply 0.5 by 2 to obtain 1.0. Record 1.
- The remaining fraction is now zero, so the conversion stops.

The process **stops** when the fraction becomes **0** or when there are **enough digits** for the accuracy needed.

For base r, multiply by r; the integers obtained can be anything from **0 to r − 1**.

**Example 1.4 – Convert 0.513₁₀ to octal:**

Since the required base is 8, multiply the fraction repeatedly by 8.

| Multiplication    | Integer |
| ----------------- | ------- |
| 0.513 × 8 = 4.104 | **4**   |
| 0.104 × 8 = 0.832 | **0**   |
| 0.832 × 8 = 6.656 | **6**   |
| 0.656 × 8 = 5.248 | **5**   |
| 0.248 × 8 = 1.984 | **1**   |
| 0.984 × 8 = 7.872 | **7**   |

Therefore:

**(0.513)₁₀ = (0.406517…)₈**

The answer is given to **six fractional digits**, as the book does; the fraction never reaches exactly 0.

> [!note] Some decimal fractions produce non-terminating representations in another base. In such cases, the conversion is approximated to a specified number of digits.

### Combining both parts

When converting a decimal number containing both an integer and fractional part:

1. Convert the integer part using repeated division.
2. Convert the fractional part using repeated multiplication.
3. Join both results using the radix point.

Examples:

- (41.6875)₁₀ = (101001.1011)₂
- (153.513)₁₀ = (231.406517…)₈

> [!exam] Convert the integer part and the fraction part **separately**, then join them with the radix point.

> [!exam] **Past question (2016/2017):** _"What is the binary equivalent of the decimal number 368?"_ Using repeated division, 368₁₀ = **101110000₂** (256 + 64 + 32 + 16). Check the options carefully – see the Past Questions section.

## Binary, Octal and Hexadecimal {#t2-octal-hex}

Because **2³ = 8** and **2⁴ = 16**:

- Each **octal** digit corresponds to exactly **3 bits**.
- Each **hexadecimal** digit corresponds to exactly **4 bits**.

This relationship makes it possible to convert binary numbers into octal or hexadecimal without performing repeated division or multiplication.

It also explains why designers use hexadecimal (or octal) to write long bit strings such as memory addresses compactly.

- A person can **think in octal or hex** and convert **by inspection** when communicating with the computer.
- Example: **111111111111** (12 bits) = octal **7777** (4 digits) = hex **FFF** (3 digits).
- Most computer manuals use octal or hexadecimal numbers.
- **Hex tends to win**, because it represents a byte using only two digits.

### Binary → octal / hex

Group the bits **starting from the binary point**, moving left for the integer part and right for the fraction part.

For octal, arrange the bits into groups of three.

For hexadecimal, arrange the bits into groups of four.

If the number of bits is insufficient to complete a group, add zeros to the outside of the number:

- Add leading zeros to the left of the integer part.
- Add trailing zeros to the right of the fractional part.

Never insert zeros in the middle of the original number.

**Example 1: Binary to octal**

Convert (101101)₂ to octal.

Step 1: Group the binary digits into sets of three, starting from the right.

101 101

Step 2: Convert each group into its octal equivalent.

101₂ = 5₈

101₂ = 5₈

Step 3: Combine the digits.

**Answer: (101101)₂ = (55)₈.**

**Example 2: Binary to hexadecimal**

Convert (10111100)₂ to hexadecimal.

Step 1: Group into sets of four.

1011 1100

Step 2: Convert each group.

1011₂ = B₁₆

1100₂ = C₁₆

**Answer: (10111100)₂ = (BC)₁₆.**

**Examples from the textbook:**

- (10 110 001 101 011 . 111 100 000 110)₂ = **(26153.7406)₈**
- (10 1100 0110 1011 . 1111 0010)₂ = **(2C6B.F2)₁₆**

### Octal / hex → binary

Replace each digit with its 3-bit (octal) or 4-bit (hexadecimal) pattern.

Every octal digit must be represented by exactly three binary digits.

Every hexadecimal digit must be represented by exactly four binary digits.

**Example 1: Octal to binary**

Convert (673.124)₈ to binary.

6 = 110

7 = 111

3 = 011

1 = 001

2 = 010

4 = 100

Therefore:

**(673.124)₈ = (110 111 011.001 010 100)₂**

**Example 2: Hexadecimal to binary**

Convert (306.D)₁₆ to binary.

3 = 0011

0 = 0000

6 = 0110

D = 1101

Therefore:

**(306.D)₁₆ = (0011 0000 0110.1101)₂**

### Conversion reference table

| Decimal | Binary | Octal | Hex |
| ------- | ------ | ----- | --- |
| 0       | 0000   | 00    | 0   |
| 1       | 0001   | 01    | 1   |
| 2       | 0010   | 02    | 2   |
| 3       | 0011   | 03    | 3   |
| 4       | 0100   | 04    | 4   |
| 5       | 0101   | 05    | 5   |
| 6       | 0110   | 06    | 6   |
| 7       | 0111   | 07    | 7   |
| 8       | 1000   | 10    | 8   |
| 9       | 1001   | 11    | 9   |
| 10      | 1010   | 12    | A   |
| 11      | 1011   | 13    | B   |
| 12      | 1100   | 14    | C   |
| 13      | 1101   | 15    | D   |
| 14      | 1110   | 16    | E   |
| 15      | 1111   | 17    | F   |

> [!example] **Worked example (CSC 313 test, Q1):** Convert 01111101100101001.0010101001₂ to hexadecimal (digits as read from the photographed paper).

Group in fours **from the binary point** – leftwards for the integer part, rightwards for the fraction, padding with zeros:

Integer:

0000 1111 1011 0010 1001

= F B 2 9

Fraction:

0010 1010 0100

= 2 A 4

**Answer: FB29.2A4₁₆**

A common mistake is to group the fraction from the right-hand end – the fraction must be grouped starting at the binary point.

> [!exam] **Past question (2016/2017):** 65₁₀ in binary, octal and hexadecimal = **1000001₂, 101₈, 41₁₆**.

## Binary Codes: BCD {#t2-bcd}

> [!def] **Binary code:** A group or arrangement of binary digits used to represent discrete elements of information. An n-bit binary code can represent up to **2ⁿ distinct combinations**.

**Simpler definition:** A binary code is an arrangement of 0s and 1s used to represent information such as numbers, letters, symbols or instructions.

- Most bits inside a computer represent **coded information** rather than binary numbers.
- Codes must be binary because digital circuits are designed to handle two distinct states, 0 and 1.
- An n-digit binary number can be stored by **n binary circuit elements**, each with an output of 0 or 1.
- To code a set of **2ⁿ** elements, you need at least n bits.
- Examples: 4 elements → 2 bits; 8 → 3 bits; 16 → 4 bits.
- Each element must get a **unique** combination – otherwise the code is **ambiguous**.
- If the number of elements is **not a power of 2**, some combinations are **unassigned**.

For example, ten decimal digits require four bits because:

2³ = 8, which is insufficient.

2⁴ = 16, which is sufficient.

Therefore, four bits are needed to represent the ten decimal digits, leaving six combinations unused.

> [!def] **BCD (Binary-Coded Decimal):** A binary code in which **each decimal digit** is represented separately by its own **4-bit** binary pattern using the 8421 weighting system. It is the **most common** decimal code.

**Simpler definition:** BCD converts every individual decimal digit into a four-bit binary representation instead of converting the entire decimal number into pure binary.

### BCD representation table

| Decimal digit | BCD  |
| ------------- | ---- |
| 0             | 0000 |
| 1             | 0001 |
| 2             | 0010 |
| 3             | 0011 |
| 4             | 0100 |
| 5             | 0101 |
| 6             | 0110 |
| 7             | 0111 |
| 8             | 1000 |
| 9             | 1001 |

The patterns **1010 to 1111 are not used** in standard 8421 BCD.

They are invalid BCD combinations because BCD represents only the decimal digits 0 through 9.

### Understanding the difference between BCD and pure binary

BCD and pure binary both use 0s and 1s, but they represent numbers differently.

In pure binary, the entire decimal value is converted into a single binary number.

In BCD, each decimal digit is converted independently into a four-bit group.

**Example: Convert 396₁₀ to BCD and pure binary.**

**BCD conversion:**

Separate the decimal digits:

3, 9 and 6.

Convert each digit independently:

3 = 0011

9 = 1001

6 = 0110

Join the groups:

**396₁₀ = 0011 1001 0110 (BCD)**

**Pure binary conversion:**

Convert the entire number 396 into binary.

396 ÷ 2 = 198 remainder 0

198 ÷ 2 = 99 remainder 0

99 ÷ 2 = 49 remainder 1

49 ÷ 2 = 24 remainder 1

24 ÷ 2 = 12 remainder 0

12 ÷ 2 = 6 remainder 0

6 ÷ 2 = 3 remainder 0

3 ÷ 2 = 1 remainder 1

1 ÷ 2 = 0 remainder 1

Reading the remainders upward:

**396₁₀ = 110001100₂**

Therefore:

- BCD = 0011 1001 0110 (12 bits).
- Pure binary = 110001100 (9 bits).

A decimal number with **k digits** needs **4k bits** in BCD.

**Book example:**

(185)₁₀ = **(0001 1000 0101)BCD = (10111001)₂**

BCD needs 12 bits, while pure binary needs only 8 bits.

BCD requires more bits than pure binary, but it is convenient because computer input and output are generated by people who use decimal.

> [!exam] **Important examination distinction:** BCD numbers are decimal numbers, not binary numbers – only the symbols differ.

Examples:

| Decimal value | BCD       | Pure binary |
| ------------- | --------- | ----------- |
| 10            | 0001 0000 | 1010        |
| 12            | 0001 0010 | 1100        |
| 15            | 0001 0101 | 1111        |
| 25            | 0010 0101 | 11001       |
| 39            | 0011 1001 | 100111      |

Decimal 10 = **0001 0000** in BCD (8 bits), but **1010** in pure binary (4 bits).

Decimal 15 = **0001 0101** in BCD, but **1111** in pure binary.

### BCD addition (Mano Section 1.7)

BCD addition is the process of adding decimal numbers that are represented in BCD format.

The addition is initially performed using ordinary binary addition, but a correction is required whenever the resulting four-bit group is not a valid BCD digit.

**Important principles:**

- Adding two BCD digits plus a previous carry can never give more than **9 + 9 + 1 = 19**.
- Add the two digits **in binary**.
- If the binary sum is **≤ 1001** and there is no carry, it is already a correct BCD digit.
- If the sum is **≥ 1010** (10 or more) or produces a carry out of the four-bit group, **add 6 (0110)**.
- This correction converts the invalid binary result into a valid BCD digit and generates the required decimal carry.

**Why do we add 6?**

A four-bit binary group can represent values from 0 to 15.

However, a valid BCD digit can represent only 0 to 9.

The difference between the binary carry value and the decimal carry value is:

16 − 10 = 6.

Therefore, adding 6 corrects the result and produces the proper decimal carry.

**BCD addition procedure:**

1. Align the BCD digits according to their decimal positions.
2. Add the corresponding four-bit groups as ordinary binary numbers.
3. Check whether the result is greater than 1001 or produces a carry.
4. If correction is required, add 0110.
5. Transfer the resulting decimal carry to the next digit.
6. Repeat the procedure for all remaining digits.

| Example | Binary sum           | Correction                  | BCD result         |
| ------- | -------------------- | --------------------------- | ------------------ |
| 4 + 5   | 0100 + 0101 = 1001   | None (≤ 9)                  | **1001** = 9       |
| 4 + 8   | 0100 + 1000 = 1100   | 1100 + 0110 = 1 0010        | **0001 0010** = 12 |
| 8 + 9   | 1000 + 1001 = 1 0001 | 0001 + 0110 = 0111, carry 1 | **0001 0111** = 17 |

### Detailed worked example: 184 + 576 = 760

Convert both decimal numbers into BCD.

184:

0001 1000 0100

576:

0101 0111 0110

Arrange the numbers according to their decimal positions.

|                           | Hundreds | Tens     | Units    |
| ------------------------- | -------- | -------- | -------- |
| 184                       | 0001     | 1000     | 0100     |
| 576                       | 0101     | 0111     | 0110     |
| Binary sum (with carries) | 0111     | 1 0000   | 1010     |
| Add 6                     | –        | 0110     | 0110     |
| **Result**                | **0111** | **0110** | **0000** |

**Detailed explanation:**

**Units column:**

0100 + 0110 = 1010

1010 is invalid in BCD because it represents 10.

Add the correction value:

1010 + 0110 = 1 0000

The four-bit result becomes 0000, and a carry of 1 is transferred to the tens column.

**Tens column:**

1000 + 0111 + 1 = 1 0000

The result produces a carry and therefore requires correction.

Add 6 to the lower four bits:

0000 + 0110 = 0110

The resulting BCD digit is 0110, and a carry of 1 is transferred to the hundreds column.

**Hundreds column:**

0001 + 0101 + 1 = 0111

0111 represents decimal 7, so no correction is necessary.

**Final result:**

0111 0110 0000

= 7 6 0

**Answer: 184 + 576 = 760.**

> [!exam] **Common examination mistake:** Do not add 6 to every BCD column. Correction is required only when the binary sum is greater than 1001 or a carry is produced.

### Signed BCD (decimal arithmetic)

Signed BCD is used to represent positive and negative decimal values in BCD form.

The sign of a decimal number is represented using an additional four-bit group in the convention used in this section:

- Plus sign = 0000
- Minus sign = 1001

Signed decimal arithmetic can use the **10's complement** method.

> [!def] **10's complement:** The 10's complement of a decimal number is obtained by finding its 9's complement and adding 1 to the result.

**Example: Find the 10's complement of 240.**

Step 1: Find the 9's complement.

Subtract each digit from 9.

9 − 2 = 7

9 − 4 = 5

9 − 0 = 9

Therefore:

9's complement = 759.

Step 2: Add 1.

759 + 1 = 760.

**Answer: The 10's complement of 240 is 760.**

**Example: (+375) + (−240)**

Using the signed BCD convention:

0 375 + 9 760 = 1 0 135

Discard the end carry:

0 135 = +135

**Answer: +135.**

Subtraction can be performed by adding the 10's complement of the subtrahend.

> [!note] The sign-nibble arrangement is a representation convention. Different signed-decimal formats may use different sign encodings.

### Other decimal codes (Mano Table 1.5)

BCD is not the only way of representing decimal digits using four binary bits.

Other decimal codes include:

- 2421 code.
- Excess-3 code.
- 8, 4, −2, −1 code.

| Decimal | BCD 8421 | 2421 | Excess-3 | 8, 4, −2, −1 |
| ------- | -------- | ---- | -------- | ------------ |
| 0       | 0000     | 0000 | 0011     | 0000         |
| 1       | 0001     | 0001 | 0100     | 0111         |
| 2       | 0010     | 0010 | 0101     | 0110         |
| 3       | 0011     | 0011 | 0110     | 0101         |
| 4       | 0100     | 0100 | 0111     | 0100         |
| 5       | 0101     | 1011 | 1000     | 1011         |
| 6       | 0110     | 1100 | 1001     | 1010         |
| 7       | 0111     | 1101 | 1010     | 1001         |
| 8       | 1000     | 1110 | 1011     | 1000         |
| 9       | 1001     | 1111 | 1100     | 1111         |

> [!def] **Weighted code:** A binary code in which each bit position is assigned a specific numerical weight. The value represented by a code is obtained by adding the weights of all positions containing 1.

**Simpler definition:** Each bit has a numerical value, and the digit represented is calculated by adding the values of the positions containing 1.

BCD (8421), 2421 and 8, 4, −2, −1 are weighted codes.

> [!def] **Unweighted code:** A code in which the bit positions do not have fixed positional weights that can simply be added to obtain the represented decimal digit.

Excess-3 is an example of an unweighted code.

### Understanding the different decimal codes

**1. BCD 8421**

The weights are:

8, 4, 2, 1.

Example:

0101

= (0 × 8) + (1 × 4) + (0 × 2) + (1 × 1)

= 4 + 1

= 5.

**2. 2421 code**

The weights are:

2, 4, 2, 1.

Example:

1011

= (1 × 2) + (0 × 4) + (1 × 2) + (1 × 1)

= 2 + 2 + 1

= 5.

In 2421, some digits can be coded in two ways (e.g. 4 = 0100 or 1010); the table uses one of them.

**3. Excess-3 code**

Excess-3 is obtained by adding 3 to the decimal digit and then converting the result into four-bit binary.

Example: Convert decimal 5 into Excess-3.

Step 1: Add 3.

5 + 3 = 8.

Step 2: Convert 8 to four-bit binary.

8 = 1000.

**Answer: Excess-3 representation of 5 = 1000.**

Another example:

Decimal 7:

7 + 3 = 10

10 in binary = 1010.

Therefore, Excess-3 representation of 7 = 1010.

**4. 8, 4, −2, −1 code**

This code contains both positive and negative weights.

The weights are:

8, 4, −2, −1.

Example:

0110

= (0 × 8) + (1 × 4) + (1 × −2) + (0 × −1)

= 0 + 4 − 2 + 0

= 2.

Therefore, 0110 represents decimal 2.

> [!def] **Self-complementing code:** A decimal code in which the bitwise complement of a code word represents the 9's complement of the original decimal digit.

**Simpler definition:** If every 0 is changed to 1 and every 1 is changed to 0, the resulting code represents the decimal digit obtained by subtracting the original digit from 9.

**2421 and Excess-3** are self-complementing codes.

Example in Excess-3:

395 = 0110 1100 1000.

Its 9's complement is 604.

Flip every bit:

0110 → 1001

1100 → 0011

1000 → 0111

Therefore:

604 = 1001 0011 0111.

> [!exam] **Test question:** _"What is the largest decimal value that can be represented in BCD using two bytes?"_

Step 1: Convert bytes to bits.

2 bytes × 8 bits = 16 bits.

Step 2: Determine the number of BCD digits.

Each decimal digit requires 4 bits.

16 ÷ 4 = 4 digits.

Step 3: Find the largest four-digit decimal number.

9999.

**Answer: 9999.**

## Binary Codes: Gray Code {#t2-gray}

> [!source] **Sources:** Topic note _"Decimal to Gray Code Conversion"_; Mano Section 1.7 (Table 1.6).

> [!def] **Gray code:** A binary numeral system in which two successive values differ in only one bit.

**Simpler definition:** Gray code is a special arrangement of binary numbers where only one bit changes when moving from one number to the next.

### Why Gray code is important (topic note and Mano)

- **Error-prone systems:** In digital systems, errors can happen during the transition from one state to another, especially when several bits change at the same time.
- **Rotary encoders / shaft position:** Gray code ensures only one bit changes at a time, reducing reading errors.
- **Mano's example of the problem:** Going from 7 (0111) to 8 (1000) in binary changes all four bits. If the rightmost bit takes longer to change, the circuit may briefly show 1001 – a wrong value.
- In Gray code, the transition from 7 to 8 is 0100 → 1100. Only one bit changes.
- Gray code is convenient for digital data converted from analog data (by an analog-to-digital converter).
- The same one-bit-change idea is used to label the rows and columns of a Karnaugh map (Topic 7).

### Decimal → Gray (method from the topic note)

To convert a decimal number to Gray code, first convert the decimal number into binary. Then apply the binary-to-Gray conversion procedure.

**Procedure:**

1. Write the binary representation of the decimal number.
2. The MSB stays the same.
3. XOR each binary bit with the binary bit immediately to its left.
4. The resulting bits form the Gray code.

**What is XOR?**

XOR means Exclusive OR.

It is a logical operation that produces 1 when the two input bits are different and 0 when they are the same.

| A   | B   | A XOR B |
| --- | --- | ------- |
| 0   | 0   | 0       |
| 0   | 1   | 1       |
| 1   | 0   | 1       |
| 1   | 1   | 0       |

**Example: Convert decimal 3 to Gray code.**

Step 1: Convert decimal 3 to binary.

3₁₀ = 11₂.

Step 2: Copy the MSB.

The first Gray bit = 1.

Step 3: XOR the remaining binary bits.

1 XOR 1 = 0.

Step 4: Combine the results.

Gray code = 10.

**Answer: Gray(3) = 10.**

**Formal definition (topic note's notation, bits counted from the MSB as position 0):**

- **G₀ = B₀**
- **Gᵢ = Bᵢ ⊕ Bᵢ₋₁** for i = 1, 2, …, n − 1.

Where:

- Gᵢ is the i-th Gray bit.
- Bᵢ is the i-th binary bit.
- ⊕ represents XOR.
- n is the number of bits.

> [!note] Because this notation numbers the bits from the MSB, Bᵢ₋₁ is the bit immediately to the left. Some books number from the LSB and write Gᵢ = Bᵢ ⊕ Bᵢ₊₁ – it is the same rule: XOR each bit with its left neighbour when reading from left to right.

### Worked examples, decimal 0 to 3 (2-bit)

| Decimal | Binary | G₀ = B₀ | G₁ = B₁ ⊕ B₀ | Gray   |
| ------- | ------ | ------- | ------------ | ------ |
| 0       | 00     | 0       | 0 ⊕ 0 = 0    | **00** |
| 1       | 01     | 0       | 1 ⊕ 0 = 1    | **01** |
| 2       | 10     | 1       | 0 ⊕ 1 = 1    | **11** |
| 3       | 11     | 1       | 1 ⊕ 1 = 0    | **10** |

### Detailed 4-bit example

Convert binary 1011 to Gray code.

Step 1: Copy the MSB.

The first Gray bit is 1.

Step 2: XOR the first and second binary bits.

1 ⊕ 0 = 1.

Step 3: XOR the second and third binary bits.

0 ⊕ 1 = 1.

Step 4: XOR the third and fourth binary bits.

1 ⊕ 1 = 0.

Combine the results:

**1011₂ = 1110 (Gray code).**

### Gray → Binary

Gray-to-binary conversion reverses the binary-to-Gray procedure.

**Procedure:**

1. The MSB of the binary number is the same as the MSB of the Gray code.
2. XOR the previous binary bit with the current Gray bit.
3. Continue until all bits have been converted.

**Formal rules:**

- B₀ = G₀
- Bᵢ = Bᵢ₋₁ ⊕ Gᵢ

**Example: Gray 1110 → Binary**

Step 1: Copy the first bit.

B₀ = 1.

Step 2: XOR the previous binary bit with the next Gray bit.

1 ⊕ 1 = 0.

Step 3: Continue.

0 ⊕ 1 = 1.

Step 4: Continue again.

1 ⊕ 0 = 1.

Combine the results:

**1110 (Gray) = 1011₂.**

### 4-bit Gray code table (topic note, with derivation)

The derivation column shows the three XORs after the MSB is copied: B₃⊕B₂, B₂⊕B₁, B₁⊕B₀.

| Decimal | Binary | Gray | Derivation (MSB copied, then XORs) |
| ------- | ------ | ---- | ---------------------------------- |
| 0       | 0000   | 0000 | 0, 0⊕0, 0⊕0, 0⊕0                   |
| 1       | 0001   | 0001 | 0, 0⊕0, 0⊕0, 0⊕1                   |
| 2       | 0010   | 0011 | 0, 0⊕0, 0⊕1, 1⊕0                   |
| 3       | 0011   | 0010 | 0, 0⊕0, 0⊕1, 1⊕1                   |
| 4       | 0100   | 0110 | 0, 0⊕1, 1⊕0, 0⊕0                   |
| 5       | 0101   | 0111 | 0, 0⊕1, 1⊕0, 0⊕1                   |
| 6       | 0110   | 0101 | 0, 0⊕1, 1⊕1, 1⊕0                   |
| 7       | 0111   | 0100 | 0, 0⊕1, 1⊕1, 1⊕1                   |
| 8       | 1000   | 1100 | 1, 1⊕0, 0⊕0, 0⊕0                   |
| 9       | 1001   | 1101 | 1, 1⊕0, 0⊕0, 0⊕1                   |
| 10      | 1010   | 1111 | 1, 1⊕0, 0⊕1, 1⊕0                   |
| 11      | 1011   | 1110 | 1, 1⊕0, 0⊕1, 1⊕1                   |
| 12      | 1100   | 1010 | 1, 1⊕1, 1⊕0, 0⊕0                   |
| 13      | 1101   | 1011 | 1, 1⊕1, 1⊕0, 0⊕1                   |
| 14      | 1110   | 1001 | 1, 1⊕1, 1⊕1, 1⊕0                   |
| 15      | 1111   | 1000 | 1, 1⊕1, 1⊕1, 1⊕1                   |

**Key points from the topic note:**

1. **MSB unchanged** – the Gray MSB always equals the binary MSB.
2. **XOR for the rest** – each next Gray bit = current binary bit XOR previous (left) binary bit.
3. **Error minimisation** – consecutive numbers differ by only one bit, reducing transition errors.

> [!exam] Gray code appears in almost every paper: _"Derive the complete four-bit Gray code"_ (2025/2026), _"Convert the following n-bit values to Gray code"_ (2025/2026), _"List the Gray code equivalent of the 3-bit binary code"_ (test), _"The Gray code for decimal 9"_ (2016/2017 → **1101**).

> [!note] **Reflection method:** The n-bit Gray code can be built by writing the (n−1)-bit code, then writing it again in reverse order (mirror image), and putting 0 in front of the first half and 1 in front of the second half. This produces the same table as above.

**Example: Constructing a 3-bit Gray code using reflection**

Start with the 1-bit Gray code:

0
1

For the 2-bit code, reflect the sequence:

00
01
11
10

For the 3-bit code, reflect the 2-bit sequence:

000
001
011
010
110
111
101
100

This produces the standard 3-bit Gray code sequence.

## Binary Codes: ASCII and Parity {#t2-ascii-parity}

> [!def] **Alphanumeric character set:** A set of symbols consisting of the ten decimal digits, the 26 letters of the alphabet and additional special characters such as $, +, = and other symbols.

- Capitals only: **36 to 64** elements → **6 bits**.
- Upper and lower case: **64 to 128** elements → **7 bits**.

> [!def] **ASCII (American Standard Code for Information Interchange):** The standard **7-bit** code for representing **128 characters**, consisting of **94 graphic (printing)** characters and **34 control (non-printing)** characters, as presented in Mano's textbook.

**Simpler definition:** ASCII is a character-encoding system that assigns a unique binary code to letters, numbers, symbols and control instructions so computers can store and communicate text.

### ASCII representation

- ASCII uses 7 bits to represent 128 characters.
- The seven bits are designated b₁ through b₇, with b₇ being the most significant bit.
- Examples:
  - 'A' = 100 0001 (41₁₆).
  - 'a' = 110 0001 (61₁₆).
  - '0' = 011 0000 (30₁₆).

### Graphic characters

Graphic characters are characters that can be printed or displayed.

They include:

- 26 uppercase letters.
- 26 lowercase letters.
- 10 numerals.
- 32 special printable characters, such as %, \*, and $.

### Control characters

Control characters are non-printing characters used to control the arrangement, transmission and handling of information.

They are divided into three major categories:

| Kind                                 | Job                                                     | Examples                                                  |
| ------------------------------------ | ------------------------------------------------------- | --------------------------------------------------------- |
| **Format effectors**                 | Control the layout of printing                          | BS (backspace), HT (horizontal tab), CR (carriage return) |
| **Information separators**           | Divide data into divisions such as paragraphs and pages | RS (record separator), FS (file separator)                |
| **Communication-control characters** | Used when text is sent between terminals                | STX (start of text), ETX (end of text)                    |

**Understanding the three categories:**

1. Format effectors control how information is arranged on a page or screen.
2. Information separators divide information into organised sections or records.
3. Communication-control characters help identify and manage messages transmitted between devices.

### ASCII and the 8-bit byte

ASCII is a 7-bit code, but characters are commonly stored in an 8-bit byte.

The additional bit can be used for other purposes, including parity in some systems.

Historically, 8-bit character encodings also extended the original ASCII character set to include additional symbols and characters. These extensions are not part of standard 7-bit ASCII.

> [!note] Do not confuse standard ASCII with Unicode. ASCII is a 7-bit character code, while Unicode supports a much larger range of characters from different writing systems.

### Parity bit

> [!def] **Parity bit:** An additional bit attached to a binary code word to make the total number of 1s either even or odd. It is used for simple error detection during data transmission.

**Simpler definition:** A parity bit is an extra bit added to transmitted data so that the receiving device can check whether the data may have been corrupted.

### Types of parity

There are two main types:

**1. Even parity**

The parity bit is selected so that the total number of 1s in the transmitted code word is even.

Example:

Data = 1000001

Number of 1s = 2.

Since the number of 1s is already even, the parity bit is 0.

Transmitted code:

01000001

Total number of 1s = 2.

**2. Odd parity**

The parity bit is selected so that the total number of 1s in the transmitted code word is odd.

Example:

Data = 1000001

Number of 1s = 2.

Since the number of 1s is even, the parity bit must be 1 to make the total odd.

Transmitted code:

11000001

Total number of 1s = 3.

### Parity examples

| Data (7 bits) | With even parity | With odd parity |
| ------------- | ---------------- | --------------- |
| 1000001       | **0**1000001     | **1**1000001    |
| 1010100       | **1**1010100     | **0**1010100    |

The parity bit is placed in the **leftmost (MSB) position** in these examples.

Either parity may be used; **even parity is more common**.

### How parity checking works

Parity checking involves two main devices:

1. **Sender:** Generates the parity bit and attaches it to the data before transmission.
2. **Receiver:** Checks the received data to determine whether the expected parity condition is satisfied.

**Example:**

Suppose a sender transmits the following 8-bit code using even parity:

01000001

The receiver counts the number of 1s.

There are two 1s, so the parity is even.

The receiver accepts the parity check.

Now suppose one bit changes during transmission:

01000000

There is now only one 1.

The parity is odd, which violates the expected even-parity condition.

The receiver detects that an error has occurred.

### Error detection limitations of parity

Parity detects:

- One-bit errors.
- Three-bit errors.
- Any other odd number of bit errors.

However, parity does not detect every possible error.

**Important limitation:**

An even number of bit changes may go undetected because the overall parity may remain unchanged.

For example, if two bits change during transmission, the total number of 1s may still satisfy the original parity condition.

Therefore, parity is an error-detection technique, not an error-correction technique.

It cannot identify exactly which bit is incorrect or automatically correct the corrupted data.

### Acknowledgement and retransmission

In communication systems, acknowledgement signals can be used to indicate whether data has been received correctly.

- **ACK:** Acknowledgement. Indicates successful receipt.
- **NAK:** Negative acknowledgement. Indicates that the receiver has detected a problem and requests retransmission.

In the textbook's examples:

- NAK (even-parity code) = **10010101**.
- ACK = **00000110**.

After receiving a NAK, the sender retransmits the data.

If errors continue after several attempts, the system may notify the operator to investigate the communication channel.

(Parity is covered further in Topic 9.)

> [!exam] **Past question (2016/2017, Q49):** "A simple form of redundancy" → **parity bit**.

## Revision Summary {#t2-summary}

- Base-_r_ number: digits 0 … r−1, each multiplied by a power of r determined by its position.
- **Positional notation:** The value of each digit depends on its position and the power of the base assigned to that position.
- **Radix point:** Separates the integer part from the fractional part.
- **To decimal:** Expand and add the weighted digits.
- **From decimal:** Integer → repeated **division** (read remainders upward); fraction → repeated **multiplication** (read integer parts downward).
- 1 octal digit = 3 bits, 1 hexadecimal digit = 4 bits – group from the binary point.
- 1K = 2¹⁰, 1M = 2²⁰, 1G = 2³⁰; 1 byte = 8 bits; n address bits → 2ⁿ locations.
- **BCD:** Each decimal digit → 4 bits; 1010–1111 invalid; (185)₁₀ = 0001 1000 0101 (12 bits) versus 10111001 (8 bits).
- **BCD addition:** Add 6 when the sum ≥ 1010 or when a carry is produced. Example: 184 + 576 = 760.
- **Signed BCD:** Uses a sign representation and 10's complement arithmetic.
- Other decimal codes: **2421** and **Excess-3** (self-complementing), **8, 4, −2, −1** (negative weights). Excess-3 = decimal digit + 3, expressed in binary.
- **Gray code:** Successive values differ by one bit; MSB copied, then XOR each bit with its left neighbour. Used in rotary encoders and K-map labelling.
- **ASCII:** 7 bits, 128 characters (94 graphic, 34 control in Mano's classification). Stored commonly in one byte.
- **Parity bit:** An additional bit used for error detection. Even parity is more common. Parity detects odd numbers of bit errors but cannot detect every error.

## Deep Study: Number Systems, Conversion Strategy and Codes {#t2-deep-practice}

> [!source] **Source:** Mano & Ciletti, Sections 1.2–1.4 and 1.7, alongside the class examples and the uploaded Gray-code topic note. Definitions below are faithful paraphrases of the textbook's treatment.

### What a base really tells you

> [!def] **Textbook-based definition — positional number system:** A number representation in which each digit contributes its value multiplied by a power of the system's base, with the power determined by the digit's position.

**Simpler definition:** The base tells you how many different digit symbols are available and what numerical value each position represents.

For a base-r number, each digit must be from 0 through r−1.

The position immediately left of the radix point has weight r⁰ = 1. Moving left multiplies the weight by r. Moving right divides the weight by r.

For example, in (101.1)₂, the place values are 4, 2, 1, and one-half.

Therefore:

(101.1)₂ = 4 + 0 + 1 + 0.5

= 5.5₁₀.

### A reliable conversion decision guide

| Conversion                 | Best method                      | Direction to read                        |
| -------------------------- | -------------------------------- | ---------------------------------------- |
| Any base to decimal        | Expand using positional weights  | Add all weighted digits                  |
| Decimal integer to base r  | Repeated division by r           | Remainders bottom to top                 |
| Decimal fraction to base r | Repeated multiplication by r     | Integer parts top to bottom              |
| Binary to octal            | Group bits in threes             | Each group becomes one octal digit       |
| Binary to hexadecimal      | Group bits in fours              | Each group becomes one hexadecimal digit |
| Octal/hex to binary        | Replace each digit with 3/4 bits | Keep groups in their original order      |

### Four fully worked conversion examples

**Example 1 — Easy: binary to decimal.**

Convert (10110)₂ to decimal.

1. Write the place values from right to left: 1, 2, 4, 8, 16.
2. Multiply each bit by its place value:

   1(16) + 0(8) + 1(4) + 1(2) + 0(1).

3. Add:

   16 + 4 + 2 = 22.

**Answer: (10110)₂ = (22)₁₀.**

**Example 2 — Easy: decimal integer to binary.**

Convert 45₁₀ to binary.

| Division | Quotient | Remainder |
| -------- | -------- | --------- |
| 45 ÷ 2   | 22       | 1         |
| 22 ÷ 2   | 11       | 0         |
| 11 ÷ 2   | 5        | 1         |
| 5 ÷ 2    | 2        | 1         |
| 2 ÷ 2    | 1        | 0         |
| 1 ÷ 2    | 0        | 1         |

Read the remainders upward:

101101.

Check:

32 + 8 + 4 + 1 = 45.

**Answer: (45)₁₀ = (101101)₂.**

**Example 3 — Examination style: convert a number with a fractional part.**

Convert (73.625)₁₀ to binary.

_Integer part:_

Divide 73 repeatedly by 2:

73 → 36 r1

36 → 18 r0

18 → 9 r0

9 → 4 r1

4 → 2 r0

2 → 1 r0

1 → 0 r1

Read upward:

1001001.

_Fractional part:_

Repeatedly multiply 0.625 by 2.

| Step | Product          | Next bit | Remaining fraction |
| ---- | ---------------- | -------- | ------------------ |
| 1    | 0.625 × 2 = 1.25 | 1        | 0.25               |
| 2    | 0.25 × 2 = 0.5   | 0        | 0.5                |
| 3    | 0.5 × 2 = 1.0    | 1        | 0                  |

Read the fractional bits downward:

.101

Join both parts:

**Answer: (73.625)₁₀ = (1001001.101)₂.**

**Example 4 — Examination style: hexadecimal to decimal and binary.**

Convert (3A.F)₁₆ to decimal and binary.

1. Replace A with 10 and F with 15.
2. Decimal value:

   3(16¹) + 10(16⁰) + 15(16⁻¹).

3. Calculate:

   48 + 10 + 15/16 = 58.9375.

4. Binary groups:

   3 = 0011

   A = 1010

   F = 1111

5. Preserve the radix point:

   0011 1010.1111

**Answer: (3A.F)₁₆ = (58.9375)₁₀ = (00111010.1111)₂.**

### Binary codes: distinguish the purpose of the code

> [!def] **Textbook-based definition — binary code:** An assignment of binary combinations to represent the members of a set of discrete information.

**Simpler definition:** A code is an agreed pattern of bits that stands for something.

A code is not automatically a number for arithmetic.

- BCD represents each decimal digit separately.
- ASCII represents characters.
- Gray code is arranged so consecutive values differ in one bit.
- Parity adds a bit to support simple error detection.

### BCD, binary and Gray code: do not mix them up

| Decimal value | Pure binary | 8421 BCD  |
| ------------: | ----------- | --------- |
|             5 | 0101        | 0101      |
|             9 | 1001        | 1001      |
|            12 | 1100        | 0001 0010 |
|            25 | 11001       | 0010 0101 |

For 12, pure binary is one four-bit number. BCD is two four-bit groups, one for decimal 1 and one for decimal 2.

**Gray conversion rule:** Binary-to-Gray keeps the most significant bit and XORs each pair of adjacent binary bits.

Gray-to-binary keeps the first bit and then XORs the previous binary bit with the current Gray bit.

### Quick self-checks before submitting a conversion

- Is every digit legal in the stated base?
- Did you read division remainders in reverse order?
- Did you read multiplication integer parts in forward order?
- Did you pad binary groups on the outside, not in the middle?
- Did you keep the radix point in the same position between grouped digits?
- Did you label BCD separately from pure binary?
- Did you use the correct number of bits for each octal or hexadecimal digit?
- Did you check the final answer by converting it back to the original base?

## Examination Practice: Number Systems and Binary Codes {#t2-examination-practice}

The following questions are designed to test understanding, application and examination-level problem-solving. The first two questions are introductory, while Questions 3–5 require more detailed calculations and reasoning.

### Section A: Basic Understanding Questions

**Question 1 — Number-system conversion**

Convert the following numbers:

a. (11011)₂ to decimal.

b. (75)₁₀ to binary.

c. (347)₈ to decimal.

d. (2D)₁₆ to decimal.

**Solution:**

a. Binary to decimal:

(11011)₂

= (1 × 2⁴) + (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰)

= 16 + 8 + 0 + 2 + 1

= **27₁₀**

b. Decimal to binary:

75 ÷ 2 = 37 r1

37 ÷ 2 = 18 r1

18 ÷ 2 = 9 r0

9 ÷ 2 = 4 r1

4 ÷ 2 = 2 r0

2 ÷ 2 = 1 r0

1 ÷ 2 = 0 r1

Read upward:

**75₁₀ = 1001011₂**

c. Octal to decimal:

(347)₈

= (3 × 8²) + (4 × 8¹) + (7 × 8⁰)

= 192 + 32 + 7

= **231₁₀**

d. Hexadecimal to decimal:

2D₁₆

D = 13.

= (2 × 16¹) + (13 × 16⁰)

= 32 + 13

= **45₁₀**

---

**Question 2 — BCD and Gray code**

a. Convert decimal 59 into BCD.

b. Convert binary 1101 into Gray code.

c. Convert Gray code 1011 into binary.

**Solution:**

a. Convert each decimal digit separately.

5 = 0101

9 = 1001

Therefore:

**59 = 0101 1001 (BCD).**

b. Binary = 1101.

Copy the MSB:

1

Perform the XOR operations:

1 ⊕ 1 = 0

1 ⊕ 0 = 1

0 ⊕ 1 = 1

Combine:

**1101₂ = 1011 (Gray code).**

c. Gray = 1011.

Copy the MSB:

B₀ = 1.

Next:

1 ⊕ 0 = 1.

Next:

1 ⊕ 1 = 0.

Next:

0 ⊕ 1 = 1.

Combine:

**1011 (Gray) = 1101₂.**

### Section B: Challenging University Examination Questions

**Question 3 — Multiple-base conversion and fractional representation**

A digital system receives the hexadecimal value (A7.C)₁₆.

a. Convert the hexadecimal number into binary.

b. Convert the hexadecimal number into decimal.

c. Convert the decimal equivalent into octal.

d. Verify that the octal result represents the same numerical value.

**Solution:**

**Part (a): Hexadecimal to binary**

Replace each hexadecimal digit with four binary bits.

A = 1010

7 = 0111

C = 1100

Therefore:

**(A7.C)₁₆ = (10100111.1100)₂**

**Part (b): Hexadecimal to decimal**

Expand using powers of 16.

= (10 × 16¹) + (7 × 16⁰) + (12 × 16⁻¹)

= 160 + 7 + 0.75

= **167.75₁₀**

**Part (c): Decimal to octal**

Separate the integer and fractional parts.

Integer part: 167.

167 ÷ 8 = 20 remainder 7

20 ÷ 8 = 2 remainder 4

2 ÷ 8 = 0 remainder 2

Read upward:

247₈.

Fractional part: 0.75.

0.75 × 8 = 6.0

The fractional digit is 6, and the remaining fraction is zero.

Therefore:

0.75₁₀ = 0.6₈.

Join both parts:

**(167.75)₁₀ = (247.6)₈**

**Part (d): Verification**

Convert (247.6)₈ to decimal.

= (2 × 8²) + (4 × 8¹) + (7 × 8⁰) + (6 × 8⁻¹)

= 128 + 32 + 7 + 0.75

= 167.75.

The result agrees with the original decimal value.

**Final answer:**

(A7.C)₁₆ = (10100111.1100)₂ = (167.75)₁₀ = (247.6)₈.

---

**Question 4 — BCD arithmetic and code interpretation**

A digital accounting system stores decimal values using 8421 BCD.

Given:

A = 685

B = 479

a. Represent A and B in BCD.

b. Perform the addition A + B using BCD arithmetic, showing all necessary corrections and carries.

c. Explain why the BCD representation requires more bits than pure binary.

d. State the number of invalid four-bit combinations in standard 8421 BCD.

**Solution:**

**Part (a): Convert the numbers into BCD.**

685:

6 = 0110

8 = 1000

5 = 0101

A = 0110 1000 0101.

479:

4 = 0100

7 = 0111

9 = 1001

B = 0100 0111 1001.

**Part (b): Perform BCD addition.**

Arrange the digits by their decimal positions.

|     | Hundreds | Tens | Units |
| --- | -------- | ---- | ----- |
| 685 | 0110     | 1000 | 0101  |
| 479 | 0100     | 0111 | 1001  |

**Units:**

0101 + 1001 = 1110.

1110 is greater than 1001, so add 0110.

1110 + 0110 = 1 0100.

Result = 0100.

Carry = 1.

**Tens:**

1000 + 0111 + 1 = 1 0000.

There is a carry, so add 0110 to the lower four bits.

0000 + 0110 = 0110.

Result = 0110.

Carry = 1.

**Hundreds:**

0110 + 0100 + 1 = 1011.

1011 is greater than 1001, so add 0110.

1011 + 0110 = 1 0001.

Result = 0001.

Carry = 1.

The final carry becomes the thousands digit.

**Final BCD result:**

0001 0001 0110 0100

= 1164.

Therefore:

**685 + 479 = 1164.**

**Part (c): Why does BCD require more bits?**

BCD represents every decimal digit independently using four bits.

For a three-digit decimal number, it requires:

3 × 4 = 12 bits.

Pure binary represents the entire number using positional binary notation and generally requires fewer bits.

**Part (d): Invalid BCD combinations**

Four bits provide:

2⁴ = 16 combinations.

BCD uses only ten combinations, from 0000 to 1001.

Therefore:

16 − 10 = 6.

**Answer: Six invalid combinations.**

These are:

1010, 1011, 1100, 1101, 1110 and 1111.

---

**Question 5 — Memory addressing, Gray code and error detection**

A digital control system has the following specifications:

- Memory address width: 12 bits.
- Data representation: 8-bit bytes.
- Position sensor: 4-bit Gray code.
- Communication: even parity.

Answer the following:

a. Determine the total number of memory locations.

b. Determine the highest hexadecimal memory address.

c. Calculate the total memory capacity in bytes if each address refers to one byte.

d. Convert decimal 11 into a 4-bit Gray code.

e. Convert the Gray code obtained in part (d) back into binary and verify the result.

f. A data word contains the seven-bit sequence 1101010. Determine the even-parity bit and the complete transmitted byte.

g. Explain whether a two-bit transmission error can be detected using ordinary parity checking.

**Solution:**

**Part (a): Number of memory locations**

Number of locations = 2ⁿ.

n = 12.

2¹² = 4,096.

**Answer: 4,096 memory locations.**

**Part (b): Highest hexadecimal address**

A 12-bit address has:

000000000000 as its lowest address.

111111111111 as its highest address.

Group the bits into sets of four:

1111 1111 1111.

1111 = F.

Therefore:

**Highest hexadecimal address = FFF₁₆.**

**Part (c): Memory capacity**

Each address stores one byte.

Total capacity:

4,096 × 1 byte

= 4,096 bytes.

**Answer: 4 KB (using the binary convention).**

**Part (d): Convert decimal 11 into Gray code.**

Convert decimal 11 to binary:

11₁₀ = 1011₂.

Copy the MSB:

1.

Perform XOR operations:

1 ⊕ 0 = 1

0 ⊕ 1 = 1

1 ⊕ 1 = 0

Combine:

**Gray code = 1110.**

**Part (e): Convert Gray 1110 back to binary.**

Copy the MSB:

1.

Perform successive XOR operations:

1 ⊕ 1 = 0

0 ⊕ 1 = 1

1 ⊕ 0 = 1

Combine:

**Binary = 1011.**

Verification:

1011₂ = 8 + 0 + 2 + 1 = 11₁₀.

The conversion is correct.

**Part (f): Determine the even-parity bit.**

Data = 1101010.

Count the number of 1s:

There are four 1s.

Four is already even.

Therefore, the parity bit is 0.

The complete transmitted byte, with the parity bit placed at the left, is:

**01101010.**

**Part (g): Can a two-bit error be detected?**

Ordinary parity checking detects an odd number of bit changes.

If two bits change, the overall parity may remain unchanged.

Therefore, a two-bit error cannot always be detected using ordinary parity checking.

**Answer: No. Ordinary parity checking cannot reliably detect an even number of bit errors.**
