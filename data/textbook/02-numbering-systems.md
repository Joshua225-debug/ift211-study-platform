## 1.2 Binary Numbers {#m1-2}

> [!source] **Mano & Ciletti, Section 1.2** · book p. 3 · PDF p. 21. Taught by Dr. Fasina in Class 1.

> [!def] **Base-r (radix-r) number system:** a number system that uses **r digits (0 to r − 1)**; each digit is multiplied by a **power of r** that depends on its position.

### Decimal as the model

7,392 = 7 × 10³ + 3 × 10² + 9 × 10¹ + 2 × 10⁰. The **position** of a digit decides which power of 10 it is multiplied by. The book writes a general decimal number with a decimal point as

a₅a₄a₃a₂a₁a₀ . a₋₁a₋₂a₋₃ = 10⁵a₅ + 10⁴a₄ + … + 10⁰a₀ + 10⁻¹a₋₁ + 10⁻²a₋₂ + 10⁻³a₋₃

The decimal system is **base (radix) 10**: it uses 10 digits and multiplies them by powers of 10. Powers increase from **right to left**; the **radix point** separates positive powers from negative powers.

### General base-r number

A number in base r has coefficients multiplied by powers of r:

aₙ·rⁿ + aₙ₋₁·rⁿ⁻¹ + … + a₂·r² + a₁·r + a₀ + a₋₁·r⁻¹ + a₋₂·r⁻² + … + a₋ₘ·r⁻ᵐ

- The coefficients aⱼ range from **0 to r − 1**.
- The base is shown as a **subscript** with the number in parentheses, e.g. (4021.2)₅ (often left out for decimal).
- For bases below 10, digits are borrowed from decimal; above 10, **letters** are added (hex: A–F = 10–15).
- The digits **8 and 9 cannot appear** in an octal number; base 5 uses only 0–4.

### Binary

- **Base 2**, digits **0 and 1**. Each digit is multiplied by a power of 2.
- **Book example:** (11010.11)₂ = 1×2⁴ + 1×2³ + 0×2² + 1×2¹ + 0×2⁰ + 1×2⁻¹ + 1×2⁻² = **26.75**.
- Any base r: **(4021.2)₅** = 4×5³ + 0×5² + 2×5¹ + 1×5⁰ + 2×5⁻¹ = **(511.4)₁₀**; **(127.4)₈** = **(87.5)₁₀**.
- Hexadecimal uses A–F for 10–15: **(B65F)₁₆** = 11×16³ + 6×16² + 5×16 + 15 = **(46,687)₁₀**. Designers use hex for long bit strings in addresses, instructions and data – B65F stands for **1011011001010000**.
- A **0 bit adds nothing**, so binary → decimal = **add the powers of 2 where the bit is 1**: (110101)₂ = 32 + 16 + 4 + 1 = **(53)₁₀**.

> [!exam] To convert any base to decimal: **multiply each digit by its power of the base and add**.

### Powers of two (Table 1.1)

| n | 2ⁿ | n | 2ⁿ | n | 2ⁿ |
|---|---|---|---|---|---|
| 0 | 1 | 8 | 256 | 16 | 65,536 |
| 1 | 2 | 9 | 512 | 17 | 131,072 |
| 2 | 4 | 10 | 1,024 (1K) | 18 | 262,144 |
| 3 | 8 | 11 | 2,048 | 19 | 524,288 |
| 4 | 16 | 12 | 4,096 (4K) | 20 | 1,048,576 (1M) |
| 5 | 32 | 13 | 8,192 | 21 | 2,097,152 |
| 6 | 64 | 14 | 16,384 | 22 | 4,194,304 |
| 7 | 128 | 15 | 32,768 | 23 | 8,388,608 |

- 2¹⁰ = **K (kilo)** = 1,024; 2²⁰ = **M (mega)**; 2³⁰ = **G (giga)**; 2⁴⁰ = **T (tera)**.
- So 4K = 2¹² = 4,096 and 16M = 2²⁴ = 16,777,216.
- Capacity is usually given in **bytes**. A **byte = 8 bits** – enough for the code of one keyboard character. A 4-gigabyte disk holds 4G = 2³² bytes (about 4 billion). A **terabyte = 1024 gigabytes** (about 1 trillion bytes).

### Arithmetic in base r

Arithmetic in base r follows the **same rules as decimal**, using only the r allowed digits.

- **Addition:** each sum digit can only be 0 or 1; a carry goes to the next higher position.
- **Subtraction:** a **borrow adds 2** to the minuend digit (in decimal it adds 10).
- **Multiplication:** multiplier digits are 1 or 0, so each partial product is a **left-shifted copy of the multiplicand or 0**.

| Addition | Subtraction | Multiplication |
|---|---|---|
| 101101 + 100111 = **1010100** | 101101 − 100111 = **000110** | 1011 × 101 = **110111** (partial products 1011, 0000, 1011) |

## 1.3 Number-Base Conversions {#m1-3}

> [!source] **Mano & Ciletti, Section 1.3** · book p. 6 · PDF p. 24.

> [!def] **Equivalent numbers:** representations in different bases that have the **same decimal value**, e.g. (0011)₈ and (1001)₂ are both 9.

- **Base r → decimal:** expand as a power series and add.
- **Decimal → base r:** if there is a radix point, split into **integer** and **fraction** parts – each is converted differently.

> [!def] **Decimal → base r:** convert the **integer part** by **repeated division by r** (collect remainders) and the **fraction part** by **repeated multiplication by r** (collect integers).

### Integer part – Example 1.1: 41₁₀ to binary

| ÷ 2 | Quotient | Remainder |
|---|---|---|
| 41 | 20 | 1 = a₀ |
| 20 | 10 | 0 = a₁ |
| 10 | 5 | 0 = a₂ |
| 5 | 2 | 1 = a₃ |
| 2 | 1 | 0 = a₄ |
| 1 | 0 | 1 = a₅ |

Keep dividing until the **quotient is 0**. Answer **(101001)₂** – read the remainders from the **last to the first** (a₅…a₀). For any base, divide by r instead of 2.

### Example 1.2: 153₁₀ to octal

153 ÷ 8 = 19 r 1; 19 ÷ 8 = 2 r 3; 2 ÷ 8 = 0 r 2 → **(231)₈**

### Fraction part – Example 1.3: (0.6875)₁₀ to binary

| Fraction × 2 | Integer | Fraction | Coefficient |
|---|---|---|---|
| 0.6875 × 2 | 1 | 0.3750 | a₋₁ = 1 |
| 0.3750 × 2 | 0 | 0.7500 | a₋₂ = 0 |
| 0.7500 × 2 | 1 | 0.5000 | a₋₃ = 1 |
| 0.5000 × 2 | 1 | 0.0000 | a₋₄ = 1 |

Answer **(0.1011)₂** – read the integers from the **first to the last**. Stop when the fraction becomes **0** or there are enough digits for the accuracy needed. For base r, multiply by r; the integers can be 0 to r − 1.

### Example 1.4: (0.513)₁₀ to octal

0.513 × 8 = **4**.104; 0.104 × 8 = **0**.832; 0.832 × 8 = **6**.656; 0.656 × 8 = **5**.248; 0.248 × 8 = **1**.984; 0.984 × 8 = **7**.872 → **(0.406517…)₈** (the fraction never reaches 0, so the answer is given to the accuracy needed).

### Numbers with both parts

Convert each part separately and join them: **(41.6875)₁₀ = (101001.1011)₂** and **(153.513)₁₀ = (231.406517)₈**.

## 1.4 Octal and Hexadecimal Numbers {#m1-4}

> [!source] **Mano & Ciletti, Section 1.4** · book p. 8 · PDF p. 26.

> [!def] Because **2³ = 8** and **2⁴ = 16**, each **octal digit = 3 bits** and each **hexadecimal digit = 4 bits**.

### Binary → octal or hex

Group the bits **starting from the binary point** (leftwards for the integer, rightwards for the fraction):

- (10 110 001 101 011 . 111 100 000 110)₂ = **(26153.7406)₈**
- (10 1100 0110 1011 . 1111 0010)₂ = **(2C6B.F2)₁₆**

### Octal or hex → binary

Replace each digit by its 3-bit or 4-bit group:

- (673.124)₈ = (110 111 011 . 001 010 100)₂
- (306.D)₁₆ = (0011 0000 0110 . 1101)₂

> [!note] The book says binary numbers are hard to work with because they need **three or four times as many digits** as decimal; e.g. (111111111111)₂ = (4095)₁₀. Computer people therefore write binary in octal or hex – e.g. a 16-bit number is just 4 hex digits.

- With this method a person thinks in octal or hex and converts **by inspection** when talking to the machine. **111111111111** (12 digits) = octal **7777** (4 digits) = hex **FFF** (3 digits) – a third or a quarter of the digits.
- Most computer manuals use octal or hex; **hex tends to win** because it represents **a byte with two digits**.

**Table 1.2 – numbers with different bases**

| Decimal | Binary | Octal | Hex |
|---|---|---|---|
| 00 | 0000 | 00 | 0 |
| 01 | 0001 | 01 | 1 |
| 02 | 0010 | 02 | 2 |
| 03 | 0011 | 03 | 3 |
| 04 | 0100 | 04 | 4 |
| 05 | 0101 | 05 | 5 |
| 06 | 0110 | 06 | 6 |
| 07 | 0111 | 07 | 7 |
| 08 | 1000 | 10 | 8 |
| 09 | 1001 | 11 | 9 |
| 10 | 1010 | 12 | A |
| 11 | 1011 | 13 | B |
| 12 | 1100 | 14 | C |
| 13 | 1101 | 15 | D |
| 14 | 1110 | 16 | E |
| 15 | 1111 | 17 | F |

## 1.7 Binary Codes {#m1-7}

> [!source] **Mano & Ciletti, Section 1.7** · book p. 18 · PDF p. 36.

- Digital systems use two-valued signals and two-state circuit elements – a direct match with binary digits: an n-digit binary number can be held by **n binary circuit elements**.
- Any distinct discrete element of information can be represented by a **binary code** (a pattern of 0s and 1s). Codes must be binary because only circuits handling 0s and 1s can be made **economically** today.
- Most bits inside a computer represent **coded information**, not binary numbers.

> [!def] **n-bit binary code:** a group of n bits that can take up to **2ⁿ different combinations**, each combination standing for one element of the set being coded.

- 4 elements need 2 bits (00, 01, 10, 11), 8 elements need 3 bits, 16 need 4 bits. The combinations come from counting in binary from 0 to 2ⁿ − 1. Each element must get a **unique** combination, otherwise the code is **ambiguous**.
- n is the **minimum** number of bits; there is **no maximum** (the book's example: 10 digits coded with 10 bits, digit 6 = 0001000000).
- Codes change the **symbols**, not the **meaning** of the information.

### Binary-coded decimal (BCD)

- People use decimal, computers use binary. One answer: store decimal numbers in coded form and convert, **or** do arithmetic directly on the coded decimal numbers.
- A code has **unassigned combinations** if the number of elements is not a power of 2. 10 digits need **at least 4 bits**, leaving **6 of the 16** combinations unassigned.

> [!def] **BCD (binary-coded decimal):** the code that represents **each decimal digit by its straight binary value** (0000 to 1001) – the most common decimal code.

**Table 1.4 – BCD**

| Decimal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| BCD | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 |

- A number with **k decimal digits needs 4k bits**: 396 = **0011 1001 0110**.
- BCD equals binary **only for 0 to 9**. 1010 to 1111 are **not used** and have no meaning in BCD.
- **(185)₁₀ = (0001 1000 0101)BCD = (10111001)₂** – BCD needs **12 bits**, binary only **8**. BCD needs more bits, but it is convenient because computer input and output come from people who use decimal.
- BCD numbers are **decimal numbers, not binary numbers** – only the symbols differ. Decimal **10 = 0001 0000** and **15 = 0001 0101** in BCD (8 bits), but 1010 and 1111 in binary (4 bits).

### BCD addition

- Two BCD digits plus a previous carry cannot exceed **9 + 9 + 1 = 19** (binary 0000 to 10011; BCD 0000 to 1 1001).
- Add the digits as binary. If the sum is **≤ 1001** (no carry), it is correct.
- If the sum is **≥ 1010**, or there is a **carry out**, **add 6 (0110)**. This gives the correct digit and the decimal carry. Reason: a binary carry is worth **16**, a decimal carry **10** – they differ by **16 − 10 = 6**.

| Example | Binary sum | Correction | BCD result |
|---|---|---|---|
| 4 + 5 | 1001 | none (≤ 9) | 1001 = 9 |
| 4 + 8 | 1100 (invalid) | + 0110 | 1 0010 = 12 |
| 8 + 9 | 1 0001 (carry) | + 0110 | 1 0111 = 17 |

- In 8 + 9 the four sum bits (0001) are below 1001, but the **carry** still requires the correction.

**Book example: 184 + 576 = 760**

| | Hundreds | Tens | Units |
|---|---|---|---|
| 184 | 0001 | 1000 | 0100 |
| 576 | 0101 | 0111 | 0110 |
| Binary sum (with carries) | 0111 | 10000 | 1010 |
| Add 6 | – | 0110 | 0110 |
| **BCD sum** | **0111** | **0110** | **0000** |

Units: 1010 → +6 → 0000, carry 1. Tens: 1000 + 0111 + 1 = 10000 (carry) → +6 → 0110, carry 1. Hundreds: 0001 + 0101 + 1 = 0111 – no correction. Result **760**.

### Decimal arithmetic

- Signed decimal numbers can use signed-magnitude (seldom used in computers) or signed-complement (9's or **10's complement – the 10's is most common**).
- The sign is written with **four bits**: **plus = 0000**, **minus = 1001** (BCD for 9).
- **10's complement of a BCD number:** take the 9's complement (subtract each digit from 9), then **add 1** to the least significant digit.
- **Addition:** add all digits **including the sign digit** and **discard the end carry** (negative numbers in 10's-complement form).

**Example: (+375) + (−240) = +135**

| | Sign | Digits |
|---|---|---|
| +375 | 0 | 375 |
| −240 | 9 | 760 (10's complement of 240) |
| Sum (end carry discarded) | **0** | **135** |

- **Subtraction:** take the 10's complement of the subtrahend and add – the same as in binary. Many computers have special hardware for BCD arithmetic, so no conversion to binary is needed.

### Other decimal codes (Table 1.5)

Each code uses **10 of the 16** four-bit combinations; the other **six are unused** and should be avoided.

| Decimal | BCD 8421 | 2421 | Excess-3 | 8, 4, −2, −1 |
|---|---|---|---|---|
| 0 | 0000 | 0000 | 0011 | 0000 |
| 1 | 0001 | 0001 | 0100 | 0111 |
| 2 | 0010 | 0010 | 0101 | 0110 |
| 3 | 0011 | 0011 | 0110 | 0101 |
| 4 | 0100 | 0100 | 0111 | 0100 |
| 5 | 0101 | 1011 | 1000 | 1011 |
| 6 | 0110 | 1100 | 1001 | 1010 |
| 7 | 0111 | 1101 | 1010 | 1001 |
| 8 | 1000 | 1110 | 1011 | 1000 |
| 9 | 1001 | 1111 | 1100 | 1111 |
| Unused | 1010–1111 | 0101–1010 | 0000–0010, 1101–1111 | 0001–0011, 1100–1110 |

> [!def] **Weighted code:** each bit position has a **weight**; a digit's value is the **sum of the weights of its 1s**.

| Code | Type | Note |
|---|---|---|
| **BCD 8421** | weighted (powers of two) | 0110 = 8×0 + 4×1 + 2×1 + 1×0 = 6 |
| **2421** | weighted, **self-complementing** | 1101 = 2×1 + 4×1 + 2×0 + 1×1 = 7; some digits can be coded **two ways** (4 = 0100 or 1010) – the table uses one |
| **Excess-3** | **unweighted**, **self-complementing** | code = binary value **+ 3**; used in some older computers |
| **8, 4, −2, −1** | weighted, with **negative** weights | 0110 = 8×0 + 4×1 + (−2)×1 + (−1)×0 = 2 |

- **BCD adders** add BCD digit by digit without converting to binary, adding 6 when the result is over 9. They need much more hardware and have **no speed advantage** over binary adders.

> [!def] **Self-complementing code:** a code in which the **9's complement** of a digit is obtained just by **flipping every bit**. Example (excess-3): 395 = 0110 1100 1000, and its 9's complement 604 = **1001 0011 0111**. BCD is **not** self-complementing.

### Gray code

> [!def] **Gray code:** a code in which **only one bit changes** in going from one number to the next.

- From 7 to 8: Gray 0100 → 1100 (one bit changes); binary 0111 → 1000 (all four bits change).
- Many physical systems give **continuous** data, converted by an **analog-to-digital converter**; Gray code is convenient for digital data converted from analog data.
- If bits change at slightly different times, binary may briefly produce a wrong value: going 0111 → 1000 may pass through **1001** if the rightmost bit is slow – which could have serious consequences. Gray code avoids this because only one bit changes.
- **Typical use:** the **angular position of a shaft**. The shaft is split into segments numbered in Gray-code order, so there is no ambiguity between the angle and the value the sensor encodes.

**Table 1.6 – Gray code**

| Gray | Decimal | Gray | Decimal |
|---|---|---|---|
| 0000 | 0 | 1100 | 8 |
| 0001 | 1 | 1101 | 9 |
| 0011 | 2 | 1111 | 10 |
| 0010 | 3 | 1110 | 11 |
| 0110 | 4 | 1010 | 12 |
| 0111 | 5 | 1011 | 13 |
| 0101 | 6 | 1001 | 14 |
| 0100 | 7 | 1000 | 15 |

> [!note] The book gives the Gray code only as this table; it does not give the XOR conversion rule – that rule is in the lecture notes (Topic 2, Gray Code).

### ASCII

> [!def] **Alphanumeric character set:** the 10 decimal digits, the 26 letters and some special characters. With capitals only it has **36–64** elements (needs **6 bits**); with upper and lower case **64–128** elements (needs **7 bits**).

> [!def] **ASCII (American Standard Code for Information Interchange):** the standard **7-bit** code for **128 characters**: **94 graphic** (printing) characters and **34 control** (non-printing) characters. Bits are b₁ to b₇, with **b₇ the MSB**.

- Example: **A = 1000001** (column b₇b₆b₅ = 100, row b₄b₃b₂b₁ = 0001).
- Graphic characters: 26 upper-case letters, 26 lower-case letters, 10 numerals, 32 special printable characters (such as %, *, $).

**Table 1.7 – ASCII** (column = b₇b₆b₅, row = b₄b₃b₂b₁)

| b₄b₃b₂b₁ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| 0000 | NUL | DLE | SP | 0 | @ | P | ` | p |
| 0001 | SOH | DC1 | ! | 1 | A | Q | a | q |
| 0010 | STX | DC2 | " | 2 | B | R | b | r |
| 0011 | ETX | DC3 | # | 3 | C | S | c | s |
| 0100 | EOT | DC4 | $ | 4 | D | T | d | t |
| 0101 | ENQ | NAK | % | 5 | E | U | e | u |
| 0110 | ACK | SYN | & | 6 | F | V | f | v |
| 0111 | BEL | ETB | ' | 7 | G | W | g | w |
| 1000 | BS | CAN | ( | 8 | H | X | h | x |
| 1001 | HT | EM | ) | 9 | I | Y | i | y |
| 1010 | LF | SUB | * | : | J | Z | j | z |
| 1011 | VT | ESC | + | ; | K | [ | k | { |
| 1100 | FF | FS | , | < | L | \\ | l | \| |
| 1101 | CR | GS | - | = | M | ] | m | } |
| 1110 | SO | RS | . | > | N | ^ | n | ~ |
| 1111 | SI | US | / | ? | O | _ | o | DEL |

**Three types of control characters:**

| Type | Job | Examples |
|---|---|---|
| **Format effectors** | control the **layout of printing** | BS (backspace), HT (horizontal tab), CR (carriage return) |
| **Information separators** | separate data into divisions such as paragraphs and pages | RS (record separator), FS (file separator) |
| **Communication-control** | frame text sent between remote devices so it is distinguished from other messages on the channel | STX (start of text), ETX (end of text) |

- ASCII is 7 bits, but computers handle an 8-bit **byte**, so characters are stored **one per byte**. The extra bit is used for other purposes – e.g. some printers use the extra 128 characters with MSB = 1 for symbols such as the Greek alphabet or italics.

### Error-detecting code (parity)

> [!def] **Parity bit:** an extra bit included with a message to make the total number of 1s either **even** or **odd**.

| Character | ASCII | With even parity | With odd parity |
|---|---|---|---|
| A | 1000001 | **0**1000001 | **1**1000001 |
| T | 1010100 | **1**1010100 | **0**1010100 |

- The extra bit goes in the **leftmost** position. Either parity may be adopted; **even parity is more common**.
- The sender generates a parity bit for each character; the receiver **checks** the parity. If it is wrong, at least one bit changed during transmission.
- Parity detects **one, three or any odd number** of errors; an **even** number of errors goes **undetected** (other codes are needed for that).
- After an error, one option is to **request retransmission**: the receiver sends **NAK** (negative acknowledge, even-parity **10010101**); if correct it sends **ACK** (**00000110**). The sender retransmits after NAK until the parity is correct; if errors continue after several attempts, the operator is told to check the transmission path.

## Chapter Summary {#m2-summary}

- Base-r: digits 0…r−1, positional powers of r. To decimal: expand and add.
- Decimal → base r: integer by repeated **division** (remainders upward); fraction by repeated **multiplication** (integers downward).
- Octal digit = 3 bits, hex digit = 4 bits; group from the binary point.
- n-bit code → up to 2ⁿ combinations. BCD: 4 bits per decimal digit (k digits → 4k bits); BCD addition adds 6 when the sum ≥ 1010 or gives a carry (184 + 576 = 760). Signed BCD: sign 0000 / 1001, 10's complement.
- 2421 and excess-3 are self-complementing. Gray code: one bit changes between neighbours (shaft encoders).
- ASCII: 7 bits, 128 characters. Parity bit detects odd numbers of errors; ACK/NAK.
