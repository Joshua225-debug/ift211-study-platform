## About This Topic {#t9-about}

**Binary Operation Applications: Bitwise Logic, XOR, Hamming Distance and Error-Control Codes**

> [!note] **Topic scope and sources**
>
> No lecture slides or lecturer notes for Binary Operation Applications were found in the supplied materials. This topic is listed in the official IFT 211 course outline. These notes therefore use the supplied topic material and the relevant textbook coverage in Digital Design, 5th Edition by M. Morris Mano and Michael D. Ciletti, especially Section 3.8 (exclusive-OR functions) and Section 7.4 (error detection and correction). The supplied past-question reference on a 12-bit Hamming-distance generator is also included.

Sections marked Extra explanation provide standard supporting background. Confirm with your lecturer which supplementary details are examinable.

Binary operation applications are practical uses of Boolean operations on individual bits or groups of bits. The main operations are AND, OR, XOR and NOT. They can be used to select, set, clear, toggle and compare bits. XOR is particularly important in parity generation, parity checking, Hamming distance and error-control codes.

By the end of this topic, you should be able to:

1. Perform bitwise Boolean operations on binary words.
2. Explain and use bit masks to clear, set, toggle and test selected bits.
3. State the truth table, Boolean expression and identities of XOR and XNOR.
4. Explain odd and even functions.
5. Generate and check even and odd parity.
6. Calculate the Hamming distance between two binary words.
7. Explain how a Hamming-distance generator circuit is organised.
8. Construct a basic Hamming code, calculate its parity bits and interpret its syndrome.
9. Explain the difference between error detection and error correction.
10. Use minimum Hamming distance to determine a code's error-detection and error-correction capability.

## 1. Bitwise Operations and Masking {#t9-masking}

> [!extra] **Extra explanation**
>
> This section applies the gate truth tables studied earlier in Boolean algebra to complete groups of bits. It is standard background for understanding how processors and digital systems manipulate binary data.

### 1.1 What is a bitwise operation?

A bitwise operation is a Boolean operation applied separately to each pair of corresponding bits in two binary words.

For example, when two 8-bit words are ANDed, the first bit of one word is ANDed with the first bit of the other word, the second bit with the second bit, and so on.

Consider:

```
  1011 0110
  0000 1111
  ---------
  0000 0110
```

Each pair is evaluated independently using the AND truth table.

### 1.2 Main bitwise operations

Let:

- A = 1011 0110
- B = 0000 1111

| Operation | Expression | Result    |
| --------- | ---------- | --------- |
| AND       | A · B      | 0000 0110 |
| OR        | A + B      | 1011 1111 |
| XOR       | A ⊕ B      | 1011 1001 |
| NOT A     | A′         | 0100 1001 |

AND: The result bit is 1 only when both corresponding input bits are 1.

OR: The result bit is 1 when at least one corresponding input bit is 1.

XOR: The result bit is 1 when the corresponding input bits are different.

NOT: Every bit is complemented. A 0 becomes 1, and a 1 becomes 0. The result must be interpreted using a stated word width; the example above uses 8 bits.

### 1.3 Truth table for the operations

| A   | B   | AND, A·B | OR, A+B | XOR, A⊕B | XNOR, (A⊕B)′ |
| --- | --- | -------- | ------- | -------- | ------------ |
| 0   | 0   | 0        | 0       | 0        | 1            |
| 0   | 1   | 0        | 1       | 1        | 0            |
| 1   | 0   | 0        | 1       | 1        | 0            |
| 1   | 1   | 1        | 1       | 0        | 1            |

NOT is a single-input operation:

| A   | A′  |
| --- | --- |
| 0   | 1   |
| 1   | 0   |

### 1.4 Worked example: perform bitwise operations

Let A = 1101 0110 and B = 1010 1100.

**AND**

```
  1101 0110
  1010 1100
  ---------
  1000 0100
```

**Answer:** A AND B = 1000 0100.

**OR**

```
  1101 0110
  1010 1100
  ---------
  1111 1110
```

**Answer:** A OR B = 1111 1110.

**XOR**

```
  1101 0110
  1010 1100
  ---------
  0111 1010
```

**Answer:** A XOR B = 0111 1010.

NOT A, using an 8-bit word:

```
A     = 1101 0110
NOT A = 0010 1001
```

**Answer:** NOT A = 0010 1001.

### 1.5 What is a bit mask?

A bit mask is a binary pattern used with a bitwise operation to select or affect particular bit positions in a word.

A mask allows a circuit or program to operate on selected bits while leaving other bits unchanged.

The four common masking tasks are:

- Clear: force selected bits to 0.
- Set: force selected bits to 1.
- Toggle: reverse selected bits.
- Test: determine whether selected bits are 0 or 1.

### 1.6 Clearing selected bits using AND

To clear a bit means to force it to 0.

For an AND mask:

- Put 0 in each position that must be cleared.
- Put 1 in each position that must remain unchanged.

This follows from:

\[
A\cdot 0=0
\]

\[
A\cdot 1=A
\]

**Worked example:** Clear the upper four bits of 1101 0110.

```
  1101 0110
  0000 1111
  --------- AND
  0000 0110
```

The upper four bits are forced to 0. The lower four bits remain unchanged.

**Answer:** 0000 0110.

### 1.7 Setting selected bits using OR

To set a bit means to force it to 1.

For an OR mask:

- Put 1 in each position that must be set.
- Put 0 in each position that must remain unchanged.

This follows from:

\[
A+1=1
\]

\[
A+0=A
\]

**Worked example:** Set the lower four bits of 1010 0000.

```
  1010 0000
  0000 1111
  --------- OR
  1010 1111
```

**Answer:** 1010 1111.

### 1.8 Toggling selected bits using XOR

To toggle a bit means to reverse its value:

- 0 becomes 1.
- 1 becomes 0.

For an XOR mask:

- Put 1 where a bit must be toggled.
- Put 0 where a bit must remain unchanged.

This follows from:

\[
A\oplus 1=A'
\]

\[
A\oplus 0=A
\]

**Worked example:** Toggle the lower four bits of 1101 0011.

```
  1101 0011
  0000 1111
  --------- XOR
  1101 1100
```

**Answer:** 1101 1100.

### 1.9 Testing selected bits using AND

AND can test whether a particular bit is 1.

To test one bit:

1. Put 1 in the mask at the position being tested.
2. Put 0 in all other positions.
3. AND the word with the mask.
4. If the result is non-zero, the selected bit is 1.
5. If the result is zero, the selected bit is 0.

**Worked example:** Test the third bit from the right in 1011 0110.

```
  1011 0110
  0000 0100
  --------- AND
  0000 0100
```

The result is non-zero. Therefore, the selected bit is 1.

### 1.10 Masking summary

| Goal                 | Operation | Mask rule                                 | Boolean rule      |
| -------------------- | --------- | ----------------------------------------- | ----------------- |
| Clear selected bits  | AND       | 0 where clearing is required; 1 elsewhere | A·0 = 0; A·1 = A  |
| Set selected bits    | OR        | 1 where setting is required; 0 elsewhere  | A+1 = 1; A+0 = A  |
| Toggle selected bits | XOR       | 1 where toggling is required; 0 elsewhere | A⊕1 = A′; A⊕0 = A |
| Test selected bits   | AND       | 1 at the tested position; 0 elsewhere     | A·1 = A; A·0 = 0  |

**Applications:** Bit masking is commonly used in processor instructions, embedded systems, device-control registers and low-level programming. For example, a processor may need to change one control bit without changing the other bits in the same register.

## 2. Comparing Bit Patterns and Hamming Distance {#t9-compare}

### 2.1 Using XOR to compare two words

XOR produces 1 wherever two corresponding bits are different and 0 wherever they are equal.

Therefore, XOR can be used to compare two binary words.

- If the XOR result is all zeros, the words are equal.
- If the XOR result contains one or more 1s, the words differ at those positions.
- The positions containing 1s identify the differing bit positions.

**Example:**

```
  A = 1011 0110
  B = 1001 1110
      ---------
A⊕B = 0010 1000
```

The result has two 1s. The words differ in two positions.

### 2.2 Hamming distance

> [!def] **Hamming distance, d(A,B):** The number of bit positions in which two binary words of equal length differ.

In simpler terms, Hamming distance is the number of bit changes required to turn one word into the other.

It is calculated by:

\[
d(A,B)=\text{number of 1s in }(A\oplus B)
\]

**Worked example:** Find the Hamming distance between:

\[
A=1011\ 0110
\]

\[
B=1001\ 1110
\]

**Step 1:** XOR the words.

```
  1011 0110
  1001 1110
  ---------
  0010 1000
```

**Step 2:** Count the 1s.

There are two 1s in 0010 1000.

Therefore:

\[
d(A,B)=2
\]

**Answer:** The Hamming distance is 2.

### 2.3 Why Hamming distance is useful

Hamming distance is useful in digital systems because it measures how much two bit patterns differ. It is used in:

- Comparing stored and received data.
- Error detection and error correction.
- Evaluating digital codes.
- Designing circuits that count differing bit positions.

### 2.4 Hamming-distance generator circuit

A Hamming-distance generator calculates the number of positions at which two binary words differ.

It can be organised into two main stages.

**Stage 1: Compare corresponding bits**

- Each pair of corresponding bits is connected to a 2-input XOR gate.
- The XOR output is 1 if the two bits differ.
- The XOR output is 0 if the two bits are equal.
- For two 12-bit words, 12 XOR comparators are required.

**Stage 2: Count the differing positions**

- The XOR outputs form a group of difference bits.
- These bits are added or counted.
- The final result is the number of positions that differ.

Conceptual block diagram:

```
12-bit word A ─────┐
                   ├── 12 XOR comparators ── difference bits ──┐
12-bit word B ─────┘                                            │
                                                                ▼
                                                   Counting / adder network
                                                                │
                                                                ▼
                                                   Hamming-distance result
```

For 12-bit input words, the distance can range from 0 to 12. Four output bits are sufficient because:

\[
12\_{10}=1100_2
\]

A 4-bit output can represent all values from 0 to 15.

> [!exam] **Past-question reference: 2017/2018, Q3(c)**
>
> The question asks for a 12-bit Hamming-distance generator using labelled blocks of 1-bit comparators, 4-bit magnitude line encoders and 4-bit adders. The central principle is that the 1-bit comparators identify differing positions, and the subsequent encoding/adding stages count those differences. Follow the exact block arrangement and terminology used in the question or by your lecturer.

## 3. Exclusive-OR, Exclusive-NOR and Odd Functions {#t9-xor-parity}

> [!source] Textbook basis: Mano & Ciletti, Digital Design, Section 3.8, “Exclusive-OR Function.” The supplied topic notes identify book page 103 and PDF page 121.

### 3.1 Exclusive-OR (XOR)

> [!def] **Exclusive-OR (XOR):** A Boolean operation whose output is 1 when its two inputs are different and 0 when they are equal.

The XOR symbol is \(\oplus\).

\[
x\oplus y=xy'+x'y
\]

The expression has two product terms:

- \(xy'\): x is 1 and y is 0.
- \(x'y\): x is 0 and y is 1.

These are the two input combinations for which the inputs differ.

| x   | y   | x⊕y |
| --- | --- | --- |
| 0   | 0   | 0   |
| 0   | 1   | 1   |
| 1   | 0   | 1   |
| 1   | 1   | 0   |

### 3.2 Exclusive-NOR (XNOR)

> [!def] **Exclusive-NOR (XNOR):** The complement of XOR. It produces 1 when its two inputs are equal.

\[
x\odot y=(x\oplus y)'=xy+x'y'
\]

The XNOR truth table is:

| x   | y   | XNOR |
| --- | --- | ---- |
| 0   | 0   | 1    |
| 0   | 1   | 0    |
| 1   | 0   | 0    |
| 1   | 1   | 1    |

XNOR is also called the equivalence function because it produces 1 when the inputs are equivalent.

### 3.3 Deriving the XNOR expression

Start with the XOR expression:

\[
x\oplus y=xy'+x'y
\]

Complement both sides:

\[
(x\oplus y)'=(xy'+x'y)'
\]

Apply De Morgan's theorem:

\[
(xy')'(x'y)'
\]

\[
=(x'+y)(x+y')
\]

Expand:

\[
=x'x+x'y'+yx+yy'
\]

Since \(x'x=0\) and \(yy'=0\):

\[
=x'y'+xy
\]

Therefore:

\[
\boxed{(x\oplus y)'=xy+x'y'}
\]

### 3.4 XOR identities

The following identities are useful when simplifying Boolean expressions involving XOR.

| Identity                                   | Explanation                                         |
| ------------------------------------------ | --------------------------------------------------- |
| \(x\oplus0=x\)                             | XOR with 0 leaves x unchanged.                      |
| \(x\oplus1=x'\)                            | XOR with 1 complements x.                           |
| \(x\oplus x=0\)                            | A value is not different from itself.               |
| \(x\oplus x'=1\)                           | A value always differs from its complement.         |
| \(x\oplus y=y\oplus x\)                    | XOR is commutative.                                 |
| \((x\oplus y)\oplus z=x\oplus(y\oplus z)\) | XOR is associative.                                 |
| \(x\oplus y'=(x\oplus y)'\)                | Complementing one input complements the XOR output. |

Each identity can be verified using a truth table or by substituting the Boolean expression for XOR.

**Worked example:** Simplify:

\[
A\oplus0\oplus1
\]

First:

\[
A\oplus0=A
\]

Therefore:

\[
A\oplus0\oplus1=A\oplus1=A'
\]

**Answer:** \(A'\).

### 3.5 Commutative and associative properties

**Commutative property**

\[
A\oplus B=B\oplus A
\]

The order of the two inputs does not affect the result.

**Associative property**

\[
(A\oplus B)\oplus C=A\oplus(B\oplus C)
\]

The grouping of the inputs does not affect the result. Therefore, a multiple-input XOR can be written without brackets:

\[
A\oplus B\oplus C
\]

A multiple-input XOR is normally implemented by connecting two-input XOR gates in stages. The circuit's exact gate count and delay depend on its implementation.

### 3.6 Building an XOR gate

An XOR function can be constructed using ordinary logic gates.

**AND–OR–NOT construction**

From:

\[
A\oplus B=AB'+A'B
\]

The circuit requires:

- two NOT gates to generate \(A'\) and \(B'\);
- two AND gates to form \(AB'\) and \(A'B\);
- one OR gate to combine the two terms.

**NAND-only construction**

An XOR can also be constructed using four NAND gates.

Let:

\[
N_1=(AB)'
\]

\[
N_2=(AN_1)'
\]

\[
N_3=(BN_1)'
\]

\[
F=(N_2N_3)'
\]

The final output is:

\[
F=A'B+AB'=A\oplus B
\]

NAND is a universal gate, meaning that any Boolean function can be implemented using NAND gates alone.

### 3.7 Odd and even functions

A multiple-variable XOR is called an odd function because its output is 1 when an odd number of input variables are 1.

For three variables:

\[
F=A\oplus B\oplus C
\]

| A   | B   | C   | Number of 1s | F   |
| --- | --- | --- | ------------ | --- |
| 0   | 0   | 0   | 0            | 0   |
| 0   | 0   | 1   | 1            | 1   |
| 0   | 1   | 0   | 1            | 1   |
| 0   | 1   | 1   | 2            | 0   |
| 1   | 0   | 0   | 1            | 1   |
| 1   | 0   | 1   | 2            | 0   |
| 1   | 1   | 0   | 2            | 0   |
| 1   | 1   | 1   | 3            | 1   |

The output is 1 for:

- 001, which contains one 1;
- 010, which contains one 1;
- 100, which contains one 1;
- 111, which contains three 1s.

Therefore:

\[
A\oplus B\oplus C=\Sigma m(1,2,4,7)
\]

> [!def] **Odd function:** An n-variable Boolean function that is 1 for input combinations containing an odd number of 1s. An n-variable odd function contains \(2^{n-1}\) minterms.

> [!def] **Even function:** The complement of an odd function. It is 1 for input combinations containing an even number of 1s, including the all-zero combination.

For three variables:

\[
F\_{\text{even}}=(A\oplus B\oplus C)'
\]

\[
F\_{\text{even}}=\Sigma m(0,3,5,6)
\]

**Important distinction:** “Odd function” does not mean a function with an odd number of input variables. It describes the number of 1s in an input combination for which the output is 1.

### 3.8 Odd and even functions with four variables

For four variables:

\[
F=A\oplus B\oplus C\oplus D
\]

The output is 1 when one or three of the four inputs are 1.

The minterms are:

\[
F=\Sigma m(1,2,4,7,8,11,13,14)
\]

There are 16 possible input combinations. Exactly half, or 8, contain an odd number of 1s. The other 8 contain an even number of 1s.

### 3.9 XOR circuits for odd and even functions

A three-input odd function can be constructed using two 2-input XOR gates:

\[
F=(A\oplus B)\oplus C
\]

To obtain the even function, complement the output:

\[
F\_{\text{even}}=(A\oplus B\oplus C)'
\]

This can be implemented by replacing the final XOR gate with an XNOR gate, or by placing an inverter after the XOR output.

## 4. Parity Generation and Checking {#t9-parity}

XOR functions are especially useful in digital systems that need to detect errors in stored or transmitted data.

### 4.1 What is a parity bit?

> [!def] **Parity bit:** An extra bit added to a binary data word so that the total number of 1s in the data word, including the parity bit, is either even or odd.

The parity bit is generated before data is transmitted or stored. At the receiving end, a parity checker checks whether the received word has the expected parity.

Two common forms are:

- Even parity: the complete word must contain an even number of 1s.
- Odd parity: the complete word must contain an odd number of 1s.

### 4.2 Parity generator and parity checker

> [!def] **Parity generator:** A combinational circuit that calculates and adds the required parity bit to a data word.

> [!def] **Parity checker:** A combinational circuit that examines the received data and parity bit to determine whether the expected parity has been maintained.

### 4.3 Even-parity generator for three data bits

Let the data bits be x, y and z.

For even parity, the total number of 1s, including parity bit P, must be even.

The parity bit is:

\[
P=x\oplus y\oplus z
\]

**Why does this work?**

- If the data contains an even number of 1s, XOR produces 0. The parity bit is 0, so the total remains even.
- If the data contains an odd number of 1s, XOR produces 1. The parity bit is 1, making the total even.

| x   | y   | z   | Number of data 1s | Even-parity P |
| --- | --- | --- | ----------------- | ------------- |
| 0   | 0   | 0   | 0                 | 0             |
| 0   | 0   | 1   | 1                 | 1             |
| 0   | 1   | 0   | 1                 | 1             |
| 0   | 1   | 1   | 2                 | 0             |
| 1   | 0   | 0   | 1                 | 1             |
| 1   | 0   | 1   | 2                 | 0             |
| 1   | 1   | 0   | 2                 | 0             |
| 1   | 1   | 1   | 3                 | 1             |

The parity function is an odd function:

\[
\boxed{P=x\oplus y\oplus z}
\]

### 4.4 Worked example: generate an even-parity bit

Data word: 101101.

1. Count the 1s: there are four.
2. Four is already even.
3. Therefore, the parity bit is 0.

**Answer:** P = 0.

If the parity bit is appended to the right, the transmitted word is:

```
1011010
```

### 4.5 Odd-parity generator

For odd parity, the complete word must contain an odd number of 1s.

The odd-parity bit is the complement of the even-parity bit:

\[
P\_{\text{odd}}=(x\oplus y\oplus z)'
\]

**Example:** The data word 101101 contains four 1s. Four is even, so append a 1 to make the total number of 1s odd.

**Answer:** P = 1.

### 4.6 Even-parity checker

For a received word containing data bits x, y, z and parity bit P, the checker output is:

\[
C=x\oplus y\oplus z\oplus P
\]

For even parity:

- C = 0 means the received word contains an even number of 1s. No parity error is indicated.
- C = 1 means the received word contains an odd number of 1s. A parity error is detected.

The checker output is 1 for the input combinations with an odd number of 1s.

### 4.7 Worked example: check an even-parity word

**Example A:** Received word = 1011010.

1. Count the 1s: there are four.
2. Four is even.
3. The parity check output is 0.

**Answer:** No parity error is detected.

**Example B:** Received word = 1010010.

1. Count the 1s: there are three.
2. Three is odd.
3. The parity check output is 1.

**Answer:** A parity error is detected.

### 4.8 The same XOR circuit can generate and check parity

The XOR network used for parity generation can also be used for parity checking.

For generation, the parity bit is calculated from the data inputs.

For checking, the received parity bit is included as another XOR input. A zero output indicates that even parity is present; a one output indicates that the parity is wrong.

### 4.9 What parity can and cannot do

A single parity bit can:

- detect any single-bit error;
- detect any odd number of bit changes in the protected word.

A single parity bit cannot:

- identify the exact position of an erroneous bit;
- correct the erroneous bit by itself;
- reliably detect an even number of bit changes.

**Why can it miss an even number of errors?**

Every bit change reverses the parity. If two bits change, parity is reversed twice and returns to its original condition. Therefore, the receiver may see the expected parity even though the data is wrong.

> [!exam] Important examination point: A single parity bit is an error-detection method. It is not, by itself, an error-correction method.

## 5. Error Detection and Correction: Hamming Code {#t9-hamming}

> [!source] Textbook basis: Mano & Ciletti, Digital Design, Section 7.4, “Error Detection and Correction.” The supplied topic notes identify book page 312 and PDF page 330.

### 5.1 Why error detection and correction are needed

Digital systems store and transmit information as binary data. During storage, reading or transmission, electrical interference or other faults may cause a bit to change.

For example, a stored bit may change:

- from 0 to 1; or
- from 1 to 0.

Such a change is called an error.

Error-control methods add extra information to data so that a system can detect, and in some cases correct, errors.

### 5.2 Parity in memory

A common error-detection method is to store a parity bit with each data word.

- When the data is written, the parity bit is generated and stored with it.
- When the data is read, the parity is checked again.
- If the parity is incorrect, an error is detected.

However, a simple parity bit does not identify which bit is wrong. It therefore cannot correct the error by itself.

### 5.3 Error-correcting codes

> [!def] **Error-correcting code:** A code that adds extra check bits to data so that errors can be identified and, within the code's correction capability, corrected.

In a code using several parity checks:

1. Check bits are generated and stored with the data.
2. When the data is read, the check bits are calculated again.
3. The newly calculated check bits are compared with the stored check bits.
4. If they agree, no error is indicated.
5. If they disagree, the pattern of check results is used to locate an error.

### 5.4 Syndrome

> [!def] **Syndrome:** The bit pattern produced by the error-checking process. In a basic Hamming code, a non-zero syndrome identifies the position of a single erroneous bit, assuming no more than one bit has changed.

The syndrome is formed from the outputs of the parity checks. The bit order must be stated clearly when converting it to a binary position number.

### 5.5 Single-bit error

A single-bit error occurs when one bit changes from 0 to 1 or from 1 to 0.

If a Hamming code identifies the erroneous bit position, the receiver can correct it by complementing that bit.

For example:

- If the incorrect bit is 0, change it to 1.
- If the incorrect bit is 1, change it to 0.

### 5.6 Hamming code

> [!def] **Hamming code:** An error-control code devised by R. W. Hamming. It adds parity bits to a data word. The parity bits occupy bit positions that are powers of 2; the remaining positions contain the data bits.

Let:

- n = number of data bits;
- k = number of parity bits;
- n + k = total number of bits in the Hamming codeword.

The parity-bit positions are:

\[
1,\ 2,\ 4,\ 8,\ 16,\ 32,\ldots
\]

These are the powers of 2.

### 5.7 Worked example: construct a 12-bit Hamming code

The data word is:

\[
11000100
\]

There are 8 data bits. Four parity bits are required, giving a 12-bit codeword.

The parity bits occupy positions 1, 2, 4 and 8. The data bits occupy the remaining positions.

| Bit position | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | 10  | 11  | 12  |
| ------------ | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Content      | P1  | P2  | 1   | P4  | 1   | 0   | 0   | P8  | 0   | 1   | 0   | 0   |

The parity convention used here is even parity. Each parity bit is selected so that the complete group it checks, including the parity bit, contains an even number of 1s.

### 5.8 Selecting the Hamming parity groups

Each parity bit checks positions whose binary position number contains a 1 in the corresponding binary place.

For a 12-bit codeword:

| Parity bit | Positions checked, including the parity bit |
| ---------- | ------------------------------------------- |
| P1         | 1, 3, 5, 7, 9, 11                           |
| P2         | 2, 3, 6, 7, 10, 11                          |
| P4         | 4, 5, 6, 7, 12                              |
| P8         | 8, 9, 10, 11, 12                            |

The groups overlap because a position number can contain more than one 1 in its binary representation.

For example, position 11 is 1011₂. It is checked by P1, P2 and P8 because the binary representation has 1s in those corresponding places.

### 5.9 Calculating the parity bits

**Calculate P1**

P1 checks positions 1, 3, 5, 7, 9 and 11.

The known data bits are:

\[
1,\ 1,\ 0,\ 0,\ 0
\]

There are two 1s. This is already even, so:

\[
P1=0
\]

**Calculate P2**

P2 checks positions 2, 3, 6, 7, 10 and 11.

The known data bits are:

\[
1,\ 0,\ 0,\ 1,\ 0
\]

There are two 1s. This is already even, so:

\[
P2=0
\]

**Calculate P4**

P4 checks positions 4, 5, 6, 7 and 12.

The known data bits are:

\[
1,\ 0,\ 0,\ 0
\]

There is one 1. The group is currently odd, so P4 must be 1:

\[
P4=1
\]

**Calculate P8**

P8 checks positions 8, 9, 10, 11 and 12.

The known data bits are:

\[
0,\ 1,\ 0,\ 0
\]

There is one 1. The group is currently odd, so P8 must be 1:

\[
P8=1
\]

### 5.10 Completed Hamming codeword

The parity bits are:

- P1 = 0
- P2 = 0
- P4 = 1
- P8 = 1

The complete word is:

| Position | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | 10  | 11  | 12  |
| -------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Value    | 0   | 0   | 1   | 1   | 1   | 0   | 0   | 1   | 0   | 1   | 0   | 0   |

Therefore:

\[
\boxed{001110010100}
\]

This is the stored 12-bit Hamming codeword.

### 5.11 Checking the codeword when it is read

When the codeword is received, the receiver checks the same groups, this time including the parity bit.

The check equations are:

\[
C1=b*1\oplus b_3\oplus b_5\oplus b_7\oplus b_9\oplus b*{11}
\]

\[
C2=b*2\oplus b_3\oplus b_6\oplus b_7\oplus b*{10}\oplus b\_{11}
\]

\[
C4=b*4\oplus b_5\oplus b_6\oplus b_7\oplus b*{12}
\]

\[
C8=b*8\oplus b_9\oplus b*{10}\oplus b*{11}\oplus b*{12}
\]

For even parity:

- A check result of 0 means the checked group has even parity.
- A check result of 1 means the checked group has odd parity.

The syndrome is written in the order:

\[
C=C8C4C2C1
\]

For the original valid codeword:

\[
C=0000
\]

This indicates that no single-bit error is indicated.

### 5.12 Worked example: identify an error using the syndrome

Suppose bit position 5 changes from 1 to 0.

Original codeword:

```
001110010100
```

Received codeword:

```
001100010100
```

The parity checks produce:

- C1 = 1
- C2 = 0
- C4 = 1
- C8 = 0

Therefore:

\[
C8C4C2C1=0101_2
\]

Convert to decimal:

\[
0101*2=5*{10}
\]

The syndrome identifies bit position 5.

To correct the error, complement bit 5 from 0 to 1. The corrected codeword is:

```
001110010100
```

### 5.13 Another syndrome example: error in bit 1

If bit 1 changes from 0 to 1, the syndrome is:

\[
C8C4C2C1=0001_2
\]

This is decimal 1, so bit position 1 is identified.

### 5.14 How many parity bits are required?

A Hamming code with k parity bits produces \(2^k\) possible syndrome patterns.

One pattern, normally 0, represents no error. The remaining \(2^k-1\) patterns must identify each bit position in the complete codeword.

Therefore:

\[
2^k-1\geq n+k
\]

Equivalently:

\[
\boxed{2^k\geq n+k+1}
\]

Rearranging:

\[
n\leq 2^k-1-k
\]

**Example:** k = 3

\[
n\leq 2^3-1-3
\]

\[
n\leq 8-1-3
\]

\[
n\leq4
\]

Three parity bits can support up to 4 data bits in a basic Hamming code.

**Example:** k = 4

\[
n\leq 2^4-1-4
\]

\[
n\leq16-1-4
\]

\[
n\leq11
\]

Four parity bits can support up to 11 data bits.

### 5.15 Range of data bits for different numbers of parity bits

| Number of parity bits, k | Number of data bits, n                                                         |
| ------------------------ | ------------------------------------------------------------------------------ |
| 3                        | 1–4 in the general capacity calculation; the supplied textbook table lists 2–4 |
| 4                        | 5–11                                                                           |
| 5                        | 12–26                                                                          |
| 6                        | 27–57                                                                          |
| 7                        | 58–120                                                                         |

The lower limit shown in the supplied textbook table reflects the smallest data-word size for which that number of check bits is needed rather than a smaller number of parity bits. The inequality itself gives the maximum capacity.

### 5.16 Why the parity groups have their particular positions

The parity groups can be understood by writing the bit-position numbers in binary.

For example:

| Decimal position | Binary position | Included in checks |
| ---------------- | --------------- | ------------------ |
| 1                | 0001            | P1                 |
| 2                | 0010            | P2                 |
| 3                | 0011            | P1, P2             |
| 4                | 0100            | P4                 |
| 5                | 0101            | P1, P4             |
| 6                | 0110            | P2, P4             |
| 7                | 0111            | P1, P2, P4         |
| 8                | 1000            | P8                 |
| 9                | 1001            | P1, P8             |
| 10               | 1010            | P2, P8             |
| 11               | 1011            | P1, P2, P8         |
| 12               | 1100            | P4, P8             |

The least significant binary position bit determines membership in the P1 group. The next binary bit determines membership in P2, then P4, then P8.

This gives the parity groups systematically rather than requiring them to be memorised individually.

### 5.17 Single-error correction and double-error detection (SEC-DED)

A basic Hamming code can correct a single-bit error under its assumptions. To detect double-bit errors reliably, an additional overall parity bit can be added.

This produces an extended Hamming code commonly described as:

- SEC: Single-Error Correction.
- DED: Double-Error Detection.

The extra parity bit checks the parity of the entire Hamming codeword.

For the 12-bit codeword:

```
001110010100
```

The overall parity bit P13 is selected so that all 13 bits have even parity.

The 12-bit word contains five 1s, which is odd. Therefore:

\[
P13=1
\]

The extended codeword is:

```
0011100101001
```

### 5.18 Interpreting the syndrome and overall parity

Let:

- S = the Hamming syndrome;
- Q = the overall parity-check result.

For an extended Hamming code using even parity:

| Hamming syndrome S | Overall parity result Q | Meaning                                                                        |
| ------------------ | ----------------------- | ------------------------------------------------------------------------------ |
| 0                  | 0                       | No error indicated                                                             |
| Non-zero           | 1                       | Single-bit error in the Hamming-code positions; correct the indicated position |
| 0                  | 1                       | Error in the additional overall parity bit                                     |
| Non-zero           | 0                       | Double-bit error detected; do not attempt single-bit correction                |

The overall parity result helps distinguish a single-bit error from a double-bit error.

> [!note] SEC-DED is designed to correct a single error and detect a double error. It does not correct a double error. It is not guaranteed to detect every possible pattern of three or more errors.

### 5.19 Practical use of error-control codes

Error-control codes are useful in systems where data reliability is important, including:

- computer memory;
- data communication;
- storage systems;
- digital transmission equipment.

The exact code used depends on the required balance between the number of extra bits, the errors that must be detected and the errors that must be corrected.

## 6. Minimum Hamming Distance and Error-Control Capability {#t9-min-distance}

### 6.1 Minimum Hamming distance

> [!def] **Minimum Hamming distance, \(d\_{\min}\):** The smallest Hamming distance between any two distinct valid codewords in a code.

The minimum distance is important because it determines how many errors a code can detect or correct.

### 6.2 Error-detection formula

A code with minimum Hamming distance \(d\_{\min}\) can detect up to:

\[
\boxed{d\_{\min}-1}
\]

errors.

### 6.3 Error-correction formula

A code with minimum Hamming distance \(d\_{\min}\) can correct up to:

\[
\boxed{\left\lfloor\frac{d\_{\min}-1}{2}\right\rfloor}
\]

errors.

The floor symbol means that any fractional result is rounded down to the nearest whole number.

### 6.4 Worked example: minimum distance 3

A code has:

\[
d\_{\min}=3
\]

**Detection capability**

\[
3-1=2
\]

It can detect up to 2 errors.

**Correction capability**

\[
\left\lfloor\frac{3-1}{2}\right\rfloor
=\left\lfloor1\right\rfloor
=1
\]

It can correct up to 1 error.

### 6.5 Worked example: minimum distance 5

A code has:

\[
d\_{\min}=5
\]

**Detection capability**

\[
5-1=4
\]

It can detect up to 4 errors.

**Correction capability**

\[
\left\lfloor\frac{5-1}{2}\right\rfloor
=\left\lfloor2\right\rfloor
=2
\]

It can correct up to 2 errors.

### 6.6 Detection versus correction

| Error detection                                                     | Error correction                                    |
| ------------------------------------------------------------------- | --------------------------------------------------- |
| Determines that received data is incorrect.                         | Determines how to restore the correct data.         |
| Does not necessarily identify the wrong bit.                        | Must identify the error sufficiently to correct it. |
| Requires less redundancy than correcting the same number of errors. | Usually requires greater redundancy.                |

A code needs a larger minimum Hamming distance to correct a given number of errors than it needs merely to detect that number.

## 7. Consolidated Formula and Rule Sheet {#t9-formulas}

### 7.1 Bitwise operations

| Operation | Rule                                       |
| --------- | ------------------------------------------ |
| AND       | 1 only when both corresponding bits are 1  |
| OR        | 1 when at least one corresponding bit is 1 |
| XOR       | 1 when corresponding bits differ           |
| XNOR      | 1 when corresponding bits are equal        |
| NOT       | Complements every bit                      |

### 7.2 XOR and XNOR

\[
A\oplus B=A'B+AB'
\]

\[
A\odot B=(A\oplus B)'=AB+A'B'
\]

\[
A\oplus0=A
\]

\[
A\oplus1=A'
\]

\[
A\oplus A=0
\]

\[
A\oplus A'=1
\]

### 7.3 Hamming distance

\[
\boxed{d(A,B)=\text{number of 1s in }(A\oplus B)}
\]

### 7.4 Parity

Even-parity generator for three data bits:

\[
P=A\oplus B\oplus C
\]

Even-parity checker:

\[
E=A\oplus B\oplus C\oplus P
\]

- E = 0: even parity; no parity error indicated.
- E = 1: odd parity; parity error detected.

Odd-parity generator:

\[
P\_{\text{odd}}=(A\oplus B\oplus C)'
\]

### 7.5 Hamming-code parity-bit requirement

\[
\boxed{2^k\geq n+k+1}
\]

Equivalent form:

\[
\boxed{2^k-1\geq n+k}
\]

Where:

- n = number of data bits;
- k = number of parity bits.

Parity-bit positions:

\[
1,\ 2,\ 4,\ 8,\ 16,\ldots
\]

### 7.6 Minimum-distance capability

Maximum detectable errors:

\[
\boxed{d\_{\min}-1}
\]

Maximum correctable errors:

\[
\boxed{\left\lfloor\frac{d\_{\min}-1}{2}\right\rfloor}
\]

## 8. Exam-Style Questions and Worked Answers {#t9-exam}

**Question 1: Define XOR and write its Boolean expression.**

**Answer:** Exclusive-OR is a Boolean operation that produces 1 when its two inputs are different and 0 when they are equal.

\[
A\oplus B=A'B+AB'
\]

**Question 2: Distinguish between XOR and XNOR.**

| XOR                                            | XNOR                                            |
| ---------------------------------------------- | ----------------------------------------------- |
| Output is 1 when inputs differ.                | Output is 1 when inputs are equal.              |
| \(A\oplus B=A'B+AB'\)                          | \(A\odot B=AB+A'B'\)                            |
| For two inputs, it is the odd-parity function. | For two inputs, it is the even-parity function. |

**Question 3: Find the Hamming distance between 101101 and 100001.**

**Step 1:** XOR the words.

```
  101101
  100001
  ------
  001100
```

**Step 2:** Count the 1s.

There are two 1s.

**Answer:** Hamming distance = 2.

**Question 4: Find the even-parity bit for 110101.**

1. Count the 1s: there are four.
2. Four is already even.
3. The parity bit is therefore 0.

**Answer:** P = 0.

**Question 5: A received even-parity word contains an odd number of 1s. What does this indicate?**

**Answer:** A parity error has been detected. The received word does not have the expected even parity. A simple parity checker cannot identify the exact position of the erroneous bit.

**Question 6: How many parity bits are required for an 8-bit data word in a basic Hamming code?**

Use:

\[
2^k\geq n+k+1
\]

For n = 8:

- If k = 3, \(2^3=8\), but \(8+3+1=12\). Three parity bits are insufficient.
- If k = 4, \(2^4=16\), and \(8+4+1=13\). Four parity bits are sufficient.

**Answer:** 4 parity bits.

**Question 7: State the parity-bit positions in a 12-bit Hamming code.**

**Answer:** Positions 1, 2, 4 and 8.

**Question 8: A Hamming code produces syndrome 1011₂. Which bit position is indicated?**

\[
1011*2=11*{10}
\]

**Answer:** Bit position 11, assuming a single-bit error.

**Question 9: State two limitations of a single parity bit.**

**Answer:**

1. It cannot identify the position of the erroneous bit.
2. It cannot detect an even number of bit changes reliably.

**Question 10: Explain the difference between error detection and error correction.**

**Answer:** Error detection determines that received data is incorrect. Error correction identifies the error sufficiently to restore the correct data.

**Question 11: Explain how a Hamming-distance generator works.**

**Answer:** Corresponding bits of two binary words are compared using XOR gates. Each XOR output is 1 when the bits differ and 0 when they are equal. The resulting difference bits are counted using an appropriate counting or adder network. The count is the Hamming distance.

**Question 12: What is the purpose of the syndrome in a Hamming code?**

**Answer:** The syndrome is the pattern of parity-check results. In a basic Hamming code, a non-zero syndrome identifies the position of a single erroneous bit.

## 9. Practice Questions {#t9-practice}

Attempt these questions before checking the answer key.

1. Perform the bitwise AND of 1011 0110 and 1100 1100.
2. Perform the bitwise OR of 1011 0110 and 1100 1100.
3. Perform the bitwise XOR of 1011 0110 and 1100 1100.
4. Find the 8-bit complement of 0110 1001.
5. Use XOR to find the Hamming distance between 110101 and 100111.
6. Find the even-parity bit for the data word 1110101.
7. Find the odd-parity bit for the data word 101100.
8. A received even-parity word is 10110101. Is a parity error detected?
9. How many parity bits are needed for 11 data bits in a basic Hamming code?
10. What bit position is indicated by syndrome 1101₂?
11. A code has minimum Hamming distance 4. How many errors can it detect and how many can it correct?
12. Explain why a single parity bit cannot correct an error.
13. Explain why Hamming-code parity groups overlap.
14. State the difference between a parity generator and a parity checker.
15. Explain the role of the additional overall parity bit in SEC-DED.

Answer key

1. 1000 0100.
2. 1111 1110.
3. 0111 1010.
4. 1001 0110.
5. XOR = 010010; Hamming distance = 2.
6. There are five 1s, so the even-parity bit is 1.
7. There are three 1s, so the odd-parity bit is 0.
8. The word contains five 1s, which is odd. A parity error is detected.
9. Four parity bits, because \(2^4=16\geq11+4+1=16\).
10. \(1101*2=13*{10}\), so position 13 is indicated, assuming a single-bit error.
11. It can detect up to 3 errors and correct up to 1 error.
12. A parity bit can indicate that parity is wrong, but it does not identify which bit changed. It therefore cannot determine which bit to reverse.
13. A data-bit position may have more than one 1 in its binary position number. It is therefore included in each parity group corresponding to those 1s.
14. A parity generator calculates the parity bit before data is stored or transmitted. A parity checker examines the received data and parity bit to determine whether the expected parity is present.
15. The additional overall parity bit helps distinguish a single-bit error from a double-bit error, allowing single-error correction and double-error detection.

## 10. Final Revision Checklist {#t9-summary}

Before an examination, make sure you can:

- [ ] Define bitwise operations.
- [ ] Perform AND, OR, XOR, XNOR and NOT on binary words.
- [ ] Explain and use masks to clear, set, toggle and test bits.
- [ ] State the truth table and Boolean expression for XOR and XNOR.
- [ ] Apply the main XOR identities.
- [ ] Explain the commutative and associative properties of XOR.
- [ ] Explain odd and even functions.
- [ ] Generate even- and odd-parity bits.
- [ ] Use a parity checker and explain its limitations.
- [ ] Calculate Hamming distance by XORing two words and counting the 1s.
- [ ] Explain the main stages of a Hamming-distance generator circuit.
- [ ] Determine the number and positions of Hamming parity bits.
- [ ] Select the correct parity groups.
- [ ] Calculate Hamming parity bits using even parity.
- [ ] Calculate and interpret a syndrome.
- [ ] Explain single-error correction and double-error detection.
- [ ] Use minimum Hamming distance to determine error-detection and error-correction capability.

## 11. Key Points to Remember {#t9-final-revision}

1. Bitwise operations apply a Boolean operation independently to corresponding bit positions.
2. AND is used to clear or test selected bits; OR is used to set selected bits; XOR is used to toggle selected bits.
3. XOR produces 1 when its inputs differ. XNOR produces 1 when its inputs are equal.
4. A multiple-input XOR is an odd function: its output is 1 when an odd number of inputs are 1.
5. A parity bit adds redundancy to help detect errors.
6. A single parity bit detects odd numbers of bit changes but cannot locate or correct the error.
7. Hamming distance is the number of differing positions between two equal-length words.
8. XOR the two words and count the 1s to calculate Hamming distance.
9. Hamming-code parity bits occupy positions 1, 2, 4, 8 and so on.
10. The syndrome identifies the position of a single-bit error in a basic Hamming code.
11. An extended Hamming code uses an additional overall parity bit for SEC-DED.
12. Minimum Hamming distance determines the error-detection and error-correction capability of a code.

> [!note] **Source and scope reminder**
>
> The uploaded topic material identifies Mano & Ciletti Sections 3.8 and 7.4 as the textbook basis and refers to a 2017/2018 past question on a 12-bit Hamming-distance generator. The bit-masking material is explicitly supplementary background. Use the official IFT 211 course outline and your lecturer's instructions to determine the examinable content.
