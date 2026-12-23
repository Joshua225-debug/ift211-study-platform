## About This Topic {#m9-about}

> [!note] The course outline's "Binary Operation Applications" has no single matching chapter in Mano. The closest textbook material is **Section 3.8 (Exclusive-OR Function – including parity generation and checking)** and **Section 7.4 (Error Detection and Correction – Hamming code)**. Both are given in full below. Bitwise masking is not covered in the textbook – see the lecture notes (Topic 9) for that.

## 3.8 Exclusive-OR Function {#m3-8}

> [!source] **Mano & Ciletti, Section 3.8** · book p. 103 · PDF p. 121.

> [!def] **Exclusive-OR (XOR), symbol ⊕:** x ⊕ y = **xy' + x'y**. It is 1 if **only x is 1 or only y is 1** (x and y differ), and 0 when both are 1 or both are 0.

> [!def] **Exclusive-NOR (equivalence):** (x ⊕ y)' = **xy + x'y'**. It is 1 when both are 1 or both are 0.

The XNOR is the complement of XOR, shown by algebra: (x ⊕ y)' = (xy' + x'y)' = (x' + y)(x + y') = xy + x'y'.

### XOR identities

| Identity |
|---|
| x ⊕ 0 = x |
| x ⊕ 1 = x' |
| x ⊕ x = 0 |
| x ⊕ x' = 1 |
| x ⊕ y' = x' ⊕ y = (x ⊕ y)' |

Each can be proved with a truth table or by replacing ⊕ with its Boolean expression.

### Commutative and associative

- **A ⊕ B = B ⊕ A** – the two inputs of an XOR gate can be swapped.
- **(A ⊕ B) ⊕ C = A ⊕ (B ⊕ C) = A ⊕ B ⊕ C** – a three-variable XOR can be evaluated in any order, so no brackets are needed.
- This suggests XOR gates with three or more inputs, but **multiple-input XOR gates are hard to fabricate**; even a two-input XOR is usually built from other gates.

### Building an XOR gate

| Fig. 3.30 | Construction |
|---|---|
| (a) AND–OR–NOT | two inverters, two AND gates and an OR gate |
| (b) NAND only | **four NAND gates**: the first gives (xy)' = x' + y'; the two-level NAND circuit then gives (x' + y')x + (x' + y')y = xy' + x'y = x ⊕ y |

Only a limited number of functions can be written with XOR, but XOR appears often in design – especially in **arithmetic operations** and **error detection and correction**.

### Odd and even functions

Three-variable XOR as an ordinary Boolean function:

A ⊕ B ⊕ C = (AB' + A'B)C' + (AB + A'B')C = AB'C' + A'BC' + ABC + A'B'C = **Σ(1, 2, 4, 7)**

- It is 1 if **only one** variable is 1 **or all three** are 1 – i.e. when an **odd number** of variables are 1.
- With two variables, XOR needs exactly one 1; with three or more variables, it needs an **odd number of 1s**.

> [!def] **Odd function:** the multiple-variable XOR. An n-variable XOR is the sum of the **2ⁿ/2 minterms whose binary values have an odd number of 1s**.
> **Even function:** the complement of an odd function – it is 1 when an **even number** of variables are 1 (including none).

- On the map (Fig. 3.31), the four minterms of the three-variable odd function (001, 010, 100, 111) are **a unit distance apart** from each other – no two are adjacent. The missing minterms 000, 011, 101, 110 have an even number of 1s.
- A **three-input odd function** is built from two 2-input XOR gates; replacing the output gate with an **XNOR** gives the **even function** (Fig. 3.32).
- **Four variables:** A ⊕ B ⊕ C ⊕ D = (AB' + A'B) ⊕ (CD' + C'D) = (AB' + A'B)(CD + C'D') + (AB + A'B')(CD' + C'D) = **Σ(1, 2, 4, 7, 8, 11, 13, 14)** – all minterms with an odd number of 1s (Fig. 3.33). Half of the 16 minterms have an odd number of 1s and half an even number.

### Parity generation and checking

XOR functions are very useful in systems that need **error detection and correction codes**.

> [!def] **Parity bit:** an extra bit included with a binary message to make the number of 1s **odd or even**. The message plus parity bit is transmitted and checked at the receiver; an error is detected if the checked parity does not match the one sent.

> [!def] **Parity generator:** the circuit that **generates** the parity bit in the transmitter.
> **Parity checker:** the circuit that **checks** the parity in the receiver.

**Book example – 3-bit message with an even-parity bit (Table 3.3)**

| x | y | z | P |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

- For even parity, P must make the total number of 1s (including P) even. P = 1 exactly for the minterms with an **odd** number of 1s, so P is an **odd function**:

**P = x ⊕ y ⊕ z** (Fig. 3.34a)

**Even-parity checker (Table 3.4):**
- The four received bits must have an **even** number of 1s. If they have an **odd** number, one bit changed – an error.
- The checker output **C = 1 if an error occurs**, i.e. for the 8 minterms with an odd number of 1s:

**C = x ⊕ y ⊕ z ⊕ P** (Fig. 3.34b)

> [!exam] Points from the book:
> - The **same circuit** can serve as both generator and checker: connect input **P to logic 0** and label the output P, since z ⊕ 0 = z.
> - Parity generators and checkers always have outputs containing **half of the minterms** (those with an odd, or those with an even, number of 1s), so they are built with **XOR gates**.
> - A function with an **even** number of 1s is the complement of an odd function – use XOR gates but make the **output gate an XNOR**.

## 7.4 Error Detection and Correction {#m7-4}

> [!source] **Mano & Ciletti, Section 7.4** · book p. 312 · PDF p. 330.

The electrical signals in a memory's data path can occasionally cause **errors** in storing and retrieving information. Reliability is improved with **error-detecting** and **error-correcting codes**.

### Parity in memory

- The most common **detection** scheme is the **parity bit**: it is generated and stored with each data word, and checked when the word is read.
- If the parity is correct, the word is accepted. If it is wrong, an error is **detected but cannot be corrected**.

### Error-correcting codes

> [!def] **Error-correcting code:** a code that stores **several parity check bits** with each data word; each check bit is the parity over a **group** of the data bits.

- On reading, new check bits are generated from the data and compared with the stored ones.
- If they match, no error occurred. If not, they form a unique pattern called the **syndrome**, which identifies the **bit in error**.

> [!def] **Syndrome:** the unique bit pattern produced when the stored and newly generated check bits do not match; it identifies the bit that is in error.

> [!def] **Single error:** one bit changes from 1 to 0 or 0 to 1 during writing or reading. Once the bit is identified, it is corrected by **complementing** it.

### Hamming code

> [!def] **Hamming code** (devised by R. W. Hamming): **k parity bits** are added to an **n-bit data word**, forming an **(n + k)-bit** word. Bit positions are numbered **1 to n + k**; positions that are **powers of 2** hold the parity bits; the rest hold the data bits. It works for words of any length.

**Book example – data word 11000100 (n = 8, k = 4)**

| Bit position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | P₁ | P₂ | 1 | P₄ | 1 | 0 | 0 | P₈ | 0 | 1 | 0 | 0 |

Parity bits (each XOR = 1 for an odd number of 1s, so the checked group plus its parity bit has even parity):

- **P₁** = XOR of bits (3, 5, 7, 9, 11) = 1 ⊕ 1 ⊕ 0 ⊕ 0 ⊕ 0 = **0**
- **P₂** = XOR of bits (3, 6, 7, 10, 11) = 1 ⊕ 0 ⊕ 0 ⊕ 1 ⊕ 0 = **0**
- **P₄** = XOR of bits (5, 6, 7, 12) = 1 ⊕ 0 ⊕ 0 ⊕ 0 = **1**
- **P₈** = XOR of bits (9, 10, 11, 12) = 0 ⊕ 1 ⊕ 0 ⊕ 0 = **1**

**12-bit composite word stored:**

| Bit position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |

### Checking on read

The parity is checked over the **same groups, including the parity bit**:

- **C₁** = XOR of bits (1, 3, 5, 7, 9, 11)
- **C₂** = XOR of bits (2, 3, 6, 7, 10, 11)
- **C₄** = XOR of bits (4, 5, 6, 7, 12)
- **C₈** = XOR of bits (8, 9, 10, 11, 12)

A check bit of 0 means even parity over its group; 1 means odd parity. Since the bits were stored with even parity:

> [!exam] **C = C₈C₄C₂C₁ = 0000 → no error.** If **C ≠ 0**, the 4-bit number C gives the **position of the bit in error**; correct it by **complementing** that bit. The error may be in a data bit or a parity bit.

| Received word (positions 1–12) | Situation | C₈ C₄ C₂ C₁ |
|---|---|---|
| 0 0 1 1 1 0 0 1 0 1 0 0 | no error | 0 0 0 0 |
| **1** 0 1 1 1 0 0 1 0 1 0 0 | error in bit 1 (0 → 1) | 0 0 0 1 |
| 0 0 1 1 **0** 0 0 1 0 1 0 0 | error in bit 5 (1 → 0) | 0 1 0 1 |

### How many check bits?

- The syndrome C has k bits, so it has **2ᵏ** values (0 to 2ᵏ − 1). One value (usually 0) means "no error", leaving **2ᵏ − 1** values to identify which of the n + k bits is wrong. So:

**2ᵏ − 1 ≥ n + k**, which gives **n ≤ 2ᵏ − 1 − k**

- k = 3 → n ≤ 2³ − 1 − 3 = **4** data bits.
- k = 4 → n ≤ 2⁴ − 1 − 4 = **11**. The data word may be shorter, but must have **at least 5 bits** (otherwise 3 check bits would do). This is why 8 data bits needed 4 check bits.

**Table 7.2 – range of data bits for k check bits**

| Check bits k | Data bits n |
|---|---|
| 3 | 2 – 4 |
| 4 | 5 – 11 |
| 5 | 12 – 26 |
| 6 | 27 – 57 |
| 7 | 58 – 120 |

**Where the groups come from:** list the binary numbers 0 to 2ᵏ − 1. The LSB is 1 in 1, 3, 5, 7, … (the C₁ group); the second bit is 1 in 2, 3, 6, 7, … (the C₂ group), and so on. Each group **starts at a power of 2** (1, 2, 4, 8, 16 …), which are exactly the parity-bit positions.

### Single-error correction, double-error detection (SEC-DED)

- The Hamming code can detect and correct **only a single error**.
- Adding **one more parity bit** over the whole word lets it **correct single errors and detect double errors**.
- Book example: the 12-bit word becomes 001110010100**P₁₃**, where P₁₃ is the XOR of the other 12 bits → **0011100101001** (even parity).
- On reading, evaluate the check bits C and the parity P over all 13 bits:

| C | P | Meaning |
|---|---|---|
| = 0 | 0 | no error |
| ≠ 0 | 1 | **single error** – can be corrected |
| ≠ 0 | 0 | **double error** – detected but **cannot** be corrected |
| = 0 | 1 | error in the **P₁₃** bit |

- The scheme may detect more than two errors but is **not guaranteed** to.
- ICs use a **modified Hamming code** that balances the number of bits in each XOR. Example: **IC 74637** (8-bit data word, 5-bit check word); other ICs handle 16 and 32 bits.

## Chapter Summary {#m9-summary}

- **XOR** x ⊕ y = xy' + x'y; **XNOR** = xy + x'y'. Identities: x ⊕ 0 = x, x ⊕ 1 = x', x ⊕ x = 0, x ⊕ x' = 1. Commutative and associative.
- XOR from 4 NAND gates. Multi-input XOR = **odd function** (odd number of 1s); its complement is the **even function**.
- **Even-parity generator** P = x ⊕ y ⊕ z; **checker** C = x ⊕ y ⊕ z ⊕ P (1 = error). Same circuit with P = 0 acts as the generator.
- Parity detects but cannot correct. **Hamming code:** parity bits at power-of-2 positions; syndrome C = C₈C₄C₂C₁ gives the error position; **2ᵏ − 1 ≥ n + k**.
- Extra overall parity bit → **SEC-DED**.
