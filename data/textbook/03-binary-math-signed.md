## 1.5 Complements of Numbers {#m1-5}

> [!source] **Mano & Ciletti, Section 1.5** · book p. 10 · PDF p. 28. Dr. Fasina worked through this section in Class 1.

> [!def] **Complement:** a value used in digital computers to **simplify subtraction** and logical manipulation. Simpler operations lead to **simpler, cheaper circuits**. Each base r has two types: the **radix complement (r's complement)** and the **diminished radix complement ((r − 1)'s complement)**.

### Diminished radix complement

> [!def] **(r − 1)'s complement** of an n-digit number N = **(rⁿ − 1) − N**. In practice: **subtract each digit from r − 1**.

- For decimal, 10ⁿ − 1 is **n 9s** (n = 4: 10⁴ − 1 = 9999), so the 9's complement = subtract each digit from 9.
- For binary, 2ⁿ − 1 is **n 1s** (n = 4: 2⁴ − 1 = 1111). Subtracting a bit from 1 gives 1 − 0 = 1 or 1 − 1 = 0, so each bit simply **flips**.

- **9's complement** (decimal): subtract each digit from 9. 546700 → **453299**; 012398 → **987601**.
- **1's complement** (binary): subtract each bit from 1 – i.e. **change 0s to 1s and 1s to 0s**. 1011000 → **0100111**; 0101101 → **1010010**.
- Octal and hex use 7's and F's (15's) complement in the same way.

### Radix complement

> [!def] **r's complement** of an n-digit number N = **rⁿ − N** for N ≠ 0 (and 0 for N = 0). It equals the **(r − 1)'s complement + 1**.

- Why: rⁿ − N = [(rⁿ − 1) − N] + 1.
- **10's complement:** 2389 → 9's complement 7610, + 1 = **7611**.
- **2's complement:** 101100 → 1's complement 010011, + 1 = **010100**.

**Shortcuts (no adding needed):**

| Complement | Rule | Examples |
|---|---|---|
| **10's** | leave the least significant **0s** unchanged, subtract the **first non-zero** digit from **10**, subtract all higher digits from **9** | 012398 → **987602** (10 − 8 in the last place); 246700 → **753300** (keep the two 0s, 10 − 7, rest from 9) |
| **2's** | leave the least significant **0s and the first 1** unchanged, then **flip all higher bits** | 1101100 → **0010100** (keep "100", flip the other four); 0110111 → **1001001** (keep the last 1, flip the rest) |

- If N has a **radix point**, remove it temporarily, form the complement, then put the point back in the same position.

> [!exam] The complement of the complement gives back the original number: rⁿ − (rⁿ − N) = N.

### Subtraction with complements

The school method uses **borrows**. It suits paper and pencil, but in digital hardware the **complement method is more efficient**.

> [!def] **M − N (n-digit unsigned numbers, base r) using the r's complement:**
> 1. Add M to the r's complement of N: M + (rⁿ − N) = M − N + rⁿ.
> 2. If **M ≥ N**, there is an **end carry** rⁿ – **discard it**; what is left is M − N.
> 3. If **M < N**, there is **no end carry**; the sum is rⁿ − (N − M), the r's complement of (N − M). Take the **r's complement of the sum** and put a **minus sign** in front.

| Example | Working | Answer |
|---|---|---|
| **1.5:** 72532 − 3250 (10's comp.) | 72532 + 96750 = **1**69282 → discard carry | **69282** |
| **1.6:** 3250 − 72532 | 03250 + 27468 = 30718 (no carry) | **−69282** |
| **1.7(a):** X − Y, X = 1010100, Y = 1000011 (2's comp.) | 1010100 + 0111101 = **1**0010001 → discard carry | **0010001** |
| **1.7(b):** Y − X | 1000011 + 0101100 = 1101111 (no carry) | **−0010001** |

- In Example 1.5, both numbers must have the **same number of digits**, so N is written **03250**; its 10's complement starts with 9. The end carry shows **M ≥ N** (positive result).
- In Example 1.6 the numbers are unsigned, so there is really **no unsigned result**; the negative answer is recognised by the **absence of the end carry**.

### Subtraction with the (r − 1)'s complement

The sum is **one less** than the right answer when there is an end carry, so add the carry to the LSB – the **end-around carry**.

- **Example 1.8(a):** X − Y = 1010100 + 0111100 = **1**0010000 → end-around carry → **0010001**
- **Example 1.8(b):** Y − X = 1000011 + 0101011 = 1101110 (no carry) → −(1's complement of 1101110) = **−0010001**
- The negative result uses the **1's complement** of the sum, because that is the complement being used. End-around carry also works for decimal numbers with the **9's complement**.

### Class examples (Dr. Fasina, using the book's method)

| Number | Result |
|---|---|
| 9's complement of 456 | 999 − 456 = **543** |
| 10's complement of 456 | 1000 − 456 = **544** |
| 1's complement of 101₂ | 111 − 101 = **010** |
| 2's complement of 101₂ | 1000 − 101 = **011** |
| 6's complement of 4456₇ | 6666 − 4456 = **2210₇** |
| 7's complement of 4456₇ | 2210 + 1 = **2211₇** |
| 345 − 123 by 10's complement | 345 + 877 = **1**222 → discard carry → **222** |
| 345 − 541 by 10's complement | 345 + 459 = 804, no end carry → −(1000 − 804) = **−196** |

## 1.6 Signed Binary Numbers {#m1-6}

> [!source] **Mano & Ciletti, Section 1.6** · book p. 14 · PDF p. 32.

> [!def] **Signed binary number:** a binary number whose **leftmost bit is the sign bit** – **0 = positive, 1 = negative**.

- Unsigned numbers can only show positive integers and zero. Computers can only use bits, so the sign is a bit in the **leftmost** position.
- Signed and unsigned numbers are both just strings of bits; **the user decides** which they are. If signed, the leftmost bit is the sign; if unsigned, it is the MSB. 01001 = 9 (unsigned) or +9 (signed). **11001 = 25** (unsigned) or **−9** (signed-magnitude: 1 = minus, 1001 = 9).

> [!def] **Signed-magnitude:** a number = a **magnitude** plus a sign symbol or bit – the system of ordinary arithmetic. It negates a number by **changing its sign**.
> **Signed-complement:** a negative number is shown by its **complement**; it negates a number by **taking its complement**. Positive numbers start with 0, so their complements start with 1. It can use 1's or 2's complement – **2's is the most common**.

### Signed-magnitude vs signed-complement

| System | How −N is formed | −9 in 8 bits |
|---|---|---|
| **Signed-magnitude** | change only the sign bit | 10001001 |
| **Signed-1's-complement** | complement every bit of +N | 11110110 |
| **Signed-2's-complement** | 2's complement of +N | 11110111 |

(+9 = 00001001 in all three – all eight bits must have a value, so 0s fill the space after the sign bit.)

**Table 1.3 – all 4-bit signed binary numbers**

| Decimal | Signed-2's complement | Signed-1's complement | Signed magnitude |
|---|---|---|---|
| +7 | 0111 | 0111 | 0111 |
| +6 | 0110 | 0110 | 0110 |
| +5 | 0101 | 0101 | 0101 |
| +4 | 0100 | 0100 | 0100 |
| +3 | 0011 | 0011 | 0011 |
| +2 | 0010 | 0010 | 0010 |
| +1 | 0001 | 0001 | 0001 |
| +0 | 0000 | 0000 | 0000 |
| −0 | — | 1111 | 1000 |
| −1 | 1111 | 1110 | 1001 |
| −2 | 1110 | 1101 | 1010 |
| −3 | 1101 | 1100 | 1011 |
| −4 | 1100 | 1011 | 1100 |
| −5 | 1011 | 1010 | 1101 |
| −6 | 1010 | 1001 | 1110 |
| −7 | 1001 | 1000 | 1111 |
| −8 | 1000 | — | — |

- Positive numbers are the **same** in all three; every negative number has **1 in the leftmost bit**.
- 4 bits give 16 numbers. Signed-magnitude and 1's complement: 8 positive and 8 negative **including two zeros**. 2's complement: 8 positive (**including one zero**) and 8 negative.

> [!exam] Points from the book:
> - **Signed-2's-complement has only one zero**; the other two have +0 and −0.
> - With 4 bits, 2's complement covers **−8 to +7** (Table 1.3).
> - Signed-magnitude is used in ordinary arithmetic but is **awkward in computers** (sign and magnitude handled separately).
> - 1's complement is **seldom used for arithmetic** but is useful as a **logical** (bit-inverting) operation.
> - Signed-2's-complement is used in **virtually all arithmetic units**.

### Arithmetic addition

- **Signed-magnitude addition** follows ordinary arithmetic: same signs → add magnitudes, keep the sign; different signs → subtract the smaller magnitude from the larger and use the sign of the larger. E.g. (+25) + (−37) = −(37 − 25) = **−12**. This needs **comparison** of signs and magnitudes, then addition or subtraction.
- **Signed-complement addition** needs **no comparison or subtraction – only addition**:

> [!def] **Rule:** add the two numbers **including their sign bits**; a **carry out of the sign-bit position is discarded**. Negative numbers must start in 2's-complement form, and negative results come out in 2's-complement form automatically.

| | | |
|---|---|---|
| +6 + 13 = 00000110 + 00001101 = **00010011 (+19)** | −6 + 13 = 11111010 + 00001101 = **00000111 (+7)** |
| +6 − 13 = 00000110 + 11110011 = **11111001 (−7)** | −6 − 13 = 11111010 + 11110011 = **11101101 (−19)** |

> [!def] **Overflow:** when two n-bit numbers are added and the sum needs **n + 1 bits**. On paper this is no problem – just extend the numbers (another 0 for a positive number, another 1 for a negative one). It **is** a problem in computers, because the number of bits holding a number is fixed.

To read a negative result, take its 2's complement: 11111001 → 00000111 = 7, so the value is **−7**.

### Arithmetic subtraction

> [!def] **Rule:** take the **2's complement of the subtrahend** (including the sign bit) and **add** it to the minuend (including the sign bit); discard any carry out of the sign position.

Why it works – subtraction becomes addition by changing the sign of the subtrahend:
- (±A) − (+B) = (±A) + (−B)
- (±A) − (−B) = (±A) + (+B)

Changing sign = taking the 2's complement (in either direction).

Example: (−6) − (−13) = 11111010 + 00001101 = **1**00000111 → **00000111 = +7**.

Because signed-complement and unsigned numbers use the **same** add/subtract rules, a computer needs **only one hardware circuit** for both – which is why signed-complement is used in virtually all arithmetic units. The user must **interpret** the result as signed or unsigned.

> [!note] The same procedures work for **signed-1's-complement** numbers if the **end-around carry** is included.

## Chapter Summary {#m3-summary}

- (r−1)'s complement = subtract each digit from r−1 (1's comp = flip bits). r's complement = (r−1)'s + 1.
- M − N with r's complement: end carry → discard; none → negative, complement the sum.
- With (r−1)'s complement: **end-around carry**.
- Sign bit: 0 = +, 1 = −. Signed-magnitude, signed-1's-complement, **signed-2's-complement** (one zero, used in computers).
- Add including sign bits, discard sign carry. Subtract = add the 2's complement of the subtrahend.
- Overflow: result needs n + 1 bits.
