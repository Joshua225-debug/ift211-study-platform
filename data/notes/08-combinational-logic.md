## Combinational Logic Circuits {#t8-intro}

> [!source] **Source:** IFT 211 lecture notes _Combinational Logic Circuits Note One, Note Two and Note Three_ (main source), _Digital Logic IC Reference_, topic notes on adders, MUX implementation and combinational design, Mano & Ciletti Chapter 4.

> [!def] **Combinational logic circuit:** a **memoryless** digital circuit whose output at any instant depends **only on the present combination of its inputs**.

![A combinational circuit: inputs → logic → outputs](assets/images/notes/comb-block.gif)

### Key characteristics (Note One)

- **No memory of previous input states.** A combinational circuit may have propagation delay, so its output changes after a short physical delay rather than instantaneously. Feedback is not part of the ordinary combinational-circuit model.
- This is different from **sequential** circuits, whose outputs depend on present inputs **and** previous output states (they have memory).
- Built from basic gates; any combinational circuit can be built from **NAND only** or **NOR only** (universal gates).
- They are "**decision-making circuits**" – they combine gates to process two or more signals into at least one output.
- If an input changes state (0 → 1 or 1 → 0), the output responds according to the new input combination after the circuit's propagation delay. The circuit does not remember the previous input combination.
- They are built from basic **NAND, NOR or NOT** gates "combined" into more complicated switching circuits; the gates are the **building blocks**.
- **Example (Note One):** a **decoder** converts the binary code at its input into a number of output lines, one at a time, producing an equivalent **decimal** code.
- Common combinational circuits: **multiplexers, demultiplexers, encoders, decoders, full and half adders**.
- **Topic note:** combinational circuits have **no memory elements** and do not store information; they are the **building blocks** of more complex systems.

### Three ways to specify a combinational circuit

1. **Boolean algebra** – the algebraic expression showing the operation of the circuit for each input variable (True or False) that gives a logic "1" output.
2. **Truth table** – a concise list of **all the output states** in tabular form for each possible combination of input variables.
3. **Logic diagram** – a graphical representation showing the **wiring and connections** of each logic gate, each drawn with its own graphical symbol.

![Boolean expression, logic diagram and truth table for the same circuit](assets/images/notes/comb-representations.gif)

### Classification (Note One)

![Classification of combinational logic](assets/images/notes/comb-classification.gif)

| Group                              | Circuits                                         |
| ---------------------------------- | ------------------------------------------------ |
| **Arithmetic & logical functions** | adders, subtractors, comparators, PLDs           |
| **Data transmission**              | multiplexers, demultiplexers, encoders, decoders |
| **Code converters**                | binary, BCD, 7-segment                           |

> [!exam] **2016/2017 MCQ:** "A circuit whose outputs at any time are determined from only the present combination of inputs is a…" → **combinational circuit**.

### Analysing a combinational circuit

To analyse a circuit, substitute the present input values into each gate or into the Boolean expression, evaluate NOT operations first, then AND operations, and finally OR operations (unless brackets specify another order).

> [!example] If \(F = A'B + AC\), then for \(A = 0, B = 1, C = 0\): \(F = (1)(1) + (0)(0) = 1\). For \(A = 1, B = 0, C = 1\): \(F = (0)(0) + (1)(1) = 1\). The circuit has no dependence on earlier input values.

A **design** question starts with a word description and asks for a circuit; an **analysis** question starts with a circuit or expression and asks for its behaviour. In either case, identify every input and output and state what logic condition makes each output 1.

## Combinational Design Procedure {#t8-design}

> [!source] Mano & Ciletti Section 4.4. The CSC 313 test (Q15–19, "9GEN") and several exam questions follow exactly this procedure.

> [!def] **Design procedure:** the ordered steps used to go from a word description of a problem to a logic diagram.

1. From the specification, decide the **number of inputs and outputs** and give each a symbol.
2. Derive the **truth table** that defines the relationship between inputs and outputs.
3. Obtain the **simplified Boolean function** for each output (K-map or algebra).
4. Draw the **logic diagram** (and check it).

### Worked example – 9's complement generator for a BCD digit ("9GEN", CSC 313 test)

1. **Inputs/outputs:** a BCD digit has 4 bits → **4 inputs** (a, b, c, d); its 9's complement is also a BCD digit → **4 outputs** (U, V, W, X).
2. **Truth table:** output = 9 − input. Inputs 1010–1111 never occur → **don't-cares**.

| Input abcd | Decimal | 9 − N | Output UVWX       |
| ---------- | ------- | ----- | ----------------- |
| 0000       | 0       | 9     | 1001              |
| 0001       | 1       | 8     | 1000              |
| 0010       | 2       | 7     | 0111              |
| 0011       | 3       | 6     | 0110              |
| 0100       | 4       | 5     | 0101              |
| 0101       | 5       | 4     | 0100              |
| 0110       | 6       | 3     | 0011              |
| 0111       | 7       | 2     | 0010              |
| 1000       | 8       | 1     | 0001              |
| 1001       | 9       | 0     | 0000              |
| 1010–1111  | –       | –     | XXXX (don't care) |

3. **Simplified functions** (using the don't-cares):
   - **U = a'b'c'**
   - **V = b ⊕ c** (= bc' + b'c)
   - **W = c**
   - **X = d'**
4. Draw the gates for each output.

## Adders {#t8-adders}

### Binary addition (Note Two)

- **Decimal reminder:** 123 (augend) + 789 (addend) = 912 (sum). Each column is added from the right; each digit has a **weighted value** by position; a **carry** is generated when a column's result is **≥ 10** (the base) and added to the next column.
- Binary is the same idea, but a carry is generated when a column's result is **≥ 2** (the base of binary): **1 + 1 creates a carry**. "2" does not exist in binary – it is **10** (sum 0, carry 1).
- So a simple adder needs **two inputs** and **two outputs**: the **Sum (S)** and the **Carry (C)**.
- Uses of adders: **arithmetic and counting** circuits. **Topic note:** adders are crucial in the **ALU** – for calculating **addresses, table indices**, and **increment/decrement** operations.

### Binary addition of two bits (Note Two)

| A   | B   | Sum | Carry |
| --- | --- | --- | ----- |
| 0   | 0   | 0   | 0     |
| 0   | 1   | 1   | 0     |
| 1   | 0   | 1   | 0     |
| 1   | 1   | 0   | 1     |

The **Sum** column is the XOR function and the **Carry** column is the AND function. An XOR gives 1 only when **either** input is 1 (not both); an extra output is needed for the carry when **both** inputs are 1 – exactly the **AND gate**. Combining XOR and AND gives the **half adder**.

### Half adder

> [!def] **Half adder:** a combinational circuit that adds **two bits** and produces a **SUM** and a **CARRY** output. **Sum = A ⊕ B, Carry = A·B.**

![Half adder: XOR gate for Sum, AND gate for Carry](assets/images/notes/half-adder.gif)

> [!exam] **Main limitation:** a half adder has **no carry-in input**, so it cannot add the carry from a previous column. It can only be used for the least significant bit. Example from Note Two: adding two **8-bit bytes**, any carry must **"ripple"** across the bits from the LSB – the most the half adder can do is "1 + 1", and with no carry-in the result would be wrong.

### Full adder

> [!def] **Full adder:** a combinational circuit that adds **three bits** – A, B and a **carry-in (Cᵢₙ)** – and produces **SUM** and **CARRY-OUT (Cₒᵤₜ)**.

| A   | B   | Cᵢₙ | Sum | Cₒᵤₜ |
| --- | --- | --- | --- | ---- |
| 0   | 0   | 0   | 0   | 0    |
| 0   | 0   | 1   | 1   | 0    |
| 0   | 1   | 0   | 1   | 0    |
| 0   | 1   | 1   | 0   | 1    |
| 1   | 0   | 0   | 1   | 0    |
| 1   | 0   | 1   | 0   | 1    |
| 1   | 1   | 0   | 0   | 1    |
| 1   | 1   | 1   | 1   | 1    |

- **Sum = (A ⊕ B) ⊕ Cᵢₙ**
- **Cₒᵤₜ = A·B + Cᵢₙ·(A ⊕ B)** (equivalently AB + ACᵢₙ + BCᵢₙ)

- **Carry-in** = a possible carry from a **less significant** digit; **carry-out** = a carry to a **more significant** digit.
- **Gates (topic note):** **two XOR gates** for the sum (XOR A, B; then XOR with Cᵢₙ), **two AND gates and one OR gate** for the carry-out.

A full adder can be made from **two half adders and an OR gate** (the first half adder passes its carry to the second):

![Full adder made from two half adders and an OR gate](assets/images/notes/full-adder-2ha.gif)

![Full adder gate-level diagram](assets/images/notes/full-adder-gates.gif)

> [!exam] **2016/2017 MCQ:** "It is possible to realise a full adder with…" → **two half adders (plus an OR gate)**. The option "one half adder with OR gate" is not enough. "A combinational circuit that performs the addition of two bits is called…" → a **half adder** (none of the listed options named it; see Past Questions).

### n-bit ripple-carry adder

> [!def] **Ripple-carry (parallel) adder:** _n_ full adders connected in cascade, with the **carry-out of each stage connected to the carry-in of the next** stage, to add two _n_-bit numbers.

![4-bit ripple-carry adder made from four full adders](assets/images/notes/ripple-carry-adder.gif)

- The carry-in of the **least significant** stage is **0** for addition.
- The carry "ripples" from stage to stage – **right to left (LSB to MSB)** – so the circuit is slow for large _n_: each stage must wait for the previous carry.
- **Propagation delay (Note Two):** when A and B change, the sum is not valid until any carry has rippled through **every** full adder – the MSB must wait for the LSB. For **4 or 8 bits**, or where speed does not matter, this delay is acceptable; for **32 or 64 bits**, or very high clock speeds, it may become **prohibitively large** and the addition may not finish within **one clock cycle**.
- **Timing (topic note):** if each full-adder stage contributes approximately delay **t**, a simple n-bit ripple adder has a worst-case carry-propagation delay that grows approximately with **n × t**. Actual delay depends on the IC implementation, loading and gate delays.
- **Overflow (Note Two):** occurs when an n-bit adder adds two numbers whose sum is **≥ 2ⁿ**.

**Worked example (topic note): A = 1101, B = 1011**

| Bit     | Aᵢ  | Bᵢ  | Cᵢₙ | Sᵢ  | Cₒᵤₜ |
| ------- | --- | --- | --- | --- | ---- |
| 0 (LSB) | 1   | 1   | 0   | 0   | 1    |
| 1       | 0   | 1   | 1   | 0   | 1    |
| 2       | 1   | 0   | 1   | 0   | 1    |
| 3 (MSB) | 1   | 1   | 1   | 1   | 1    |

Result: **1101 + 1011 = 11000** (13 + 11 = 24). Second example: 1010 + 1100 = **1 0110** (sum 0110, carry 1).

- IC examples: TTL **74LS83 / 74LS283** and CMOS **4008** – 4-bit adders (with carry look-ahead) giving a SUM and a CARRY output. In practice ICs with **8-bit** adders are common, scaled to 16, 32 and 64 bits.

![74LS83 4-bit full adder](assets/images/notes/adder-74ls83.gif)

> [!exam] **2025/2026 exam, Section B Q2(iv):** _"Discuss how one-bit full adders can be used to add two four-bit numbers."_ → Use four full adders in a ripple-carry chain: FA₀ adds A₀, B₀ with Cᵢₙ = 0; its carry-out goes into FA₁ with A₁, B₁; and so on to FA₃. Outputs S₃S₂S₁S₀ and the final carry C₄.

### Carry look-ahead adder (Note Two example)

To avoid waiting for the ripple, a **carry look-ahead** adder computes all carries in parallel using:

- **Generate:** Gᵢ = Aᵢ·Bᵢ (this stage creates a carry by itself)
- **Propagate:** Pᵢ = Aᵢ ⊕ Bᵢ (this stage passes an incoming carry on)
- **Cᵢ₊₁ = Gᵢ + Pᵢ·Cᵢ** and **Sᵢ = Pᵢ ⊕ Cᵢ**

- **Note Two:** the carry equations are expanded so that carries can be formed from the A and B inputs without waiting for every preceding full-adder stage. This reduces serial carry waiting. The delay is not literally independent of word length in every practical design; larger look-ahead networks require additional logic, wiring and sometimes hierarchical grouping.
- **4-bit carry equations (topic note):** C₁ = G₀ + P₀C₀; C₂ = G₁ + P₁C₁; C₃ = G₂ + P₂C₂; C₄ = G₃ + P₃C₃.
- **Ripple vs look-ahead:** ripple = **simpler but slower** (carry propagation delay); look-ahead = **more complex but faster** (carries computed in parallel).

**Lecture example:** A = 1100, B = 0101, Cᵢₙ = 0 → carries C₁ = 0, C₂ = 0, C₃ = 1, C₄ = 1; sums S₀ = 1, S₁ = 0, S₂ = 0, S₃ = 0 → result **C₄S₃S₂S₁S₀ = 10001** (decimal 17). Main advantage: **speed** – carries are computed at the same time instead of sequentially.

### Worked derivation and calculation checks

For a half adder, the sum is 1 in rows 01 and 10, hence \(S = A'B + AB' = A \oplus B\). Carry is 1 only in row 11, hence \(C = AB\). A full adder adds three one-bit values. Its sum is the parity of the three inputs: \(S = A \oplus B \oplus C*{in}\). Its carry is 1 when at least two inputs are 1: \(C*{out} = AB + AC*{in} + BC*{in} = AB + C\_{in}(A \oplus B)\).

> [!example] **Worked 4-bit addition:** \(1101*2 + 1011_2\). From LSB to MSB: bit 0 gives sum 0, carry 1; bit 1 gives sum 0, carry 1; bit 2 gives sum 0, carry 1; bit 3 gives sum 1, carry 1. Therefore the 5-bit result is \(11000_2 = 24*{10}\). Always include the final carry when the question asks for the complete unsigned result.

For carry look-ahead, define \(G*i = A_iB_i\) and \(P_i = A_i \oplus B_i\). Then \(C*{i+1} = G_i + P_iC_i\). Expanding gives \(C_2 = G_1 + P_1G_0 + P_1P_0C_0\). The circuit reduces serial carry waiting, but larger look-ahead networks still have gate and wiring delays; do not claim delay is literally independent of word length.

## Subtractors and the Adder–Subtractor {#t8-subtractors}

### Half subtractor (Note Three)

> [!def] **Half subtractor:** a combinational circuit that subtracts two bits X − Y (X = minuend, Y = subtrahend) and produces a **DIFFERENCE (D)** and a **BORROW (B)**.

| X   | Y   | Difference | Borrow |
| --- | --- | ---------- | ------ |
| 0   | 0   | 0          | 0      |
| 0   | 1   | 1          | 1      |
| 1   | 0   | 1          | 0      |
| 1   | 1   | 0          | 0      |

- **D = X ⊕ Y** (same as the half-adder Sum)
- **B = X'·Y** (borrow when X = 0 and Y = 1)
- **Note Three:** a borrow is needed when the subtrahend digit is greater than the minuend digit (0 − 1). There is **no standard gate** that outputs 1 only for X = 0, Y = 1, so an **inverter complements X** before an AND gate – the **NOT-AND** combination. XOR + NOT-AND = the **half subtractor**.
- Inputs are called X (minuend) and Y (subtrahend) to avoid confusing input "B" with the borrow output "B".
- The SUM (adder) and DIFFERENCE (subtractor) expressions are **exactly the same** (XOR); the BORROW is very similar to the CARRY.

![Half subtractor](assets/images/notes/half-subtractor.png)

> [!note] To convert a half adder into a half subtractor you only need to **invert the minuend input X** feeding the AND gate. The disadvantage of the half subtractor is that it has **no borrow-in**.

### Full subtractor

> [!def] **Full subtractor:** subtracts X − Y − Bᵢₙ (three inputs) and produces a **Difference** and a **Borrow-out**.

**Full subtractor truth table (Note Three):**

| Bᵢₙ | Y   | X   | Diff | Bₒᵤₜ |
| --- | --- | --- | ---- | ---- |
| 0   | 0   | 0   | 0    | 0    |
| 0   | 0   | 1   | 1    | 0    |
| 0   | 1   | 0   | 1    | 1    |
| 0   | 1   | 1   | 0    | 0    |
| 1   | 0   | 0   | 1    | 1    |
| 1   | 0   | 1   | 0    | 0    |
| 1   | 1   | 0   | 0    | 1    |
| 1   | 1   | 1   | 1    | 1    |

- Three inputs → **eight** input combinations.
- D in canonical form: D = X'Y'Bᵢₙ + X'YBᵢₙ' + XY'Bᵢₙ' + XYBᵢₙ, which simplifies to:
- **D = (X ⊕ Y) ⊕ Bᵢₙ**
- **Bₒᵤₜ = X'·Y + (X ⊕ Y)'·Bᵢₙ** (Note Three prints this with the bars lost; the complemented terms are X and (X ⊕ Y))

It can be made from **two half subtractors and an OR gate**.

![Full subtractor from two half subtractors](assets/images/notes/full-subtractor.png)

### Subtraction with a 4-bit adder (2's complement)

X − Y = X + (−Y) = X + (2's complement of Y). So: **invert each bit of Y** (NOT gates) and set the **carry-in of the LSB to 1**.

- **Note Three:** the only difference between a full adder and a full subtractor is the **inversion of one input**. So an **n-bit adder + n inverters** turns subtraction into addition.
- A 4-bit adder IC (**74LS283, CD4008**) can subtract by taking the 2's complement of the B inputs. To **add** again, set **Cᵢₙ = 0 (LOW)**.
- Because the same IC can add or subtract, they are available as a single **adder/subtractor** with **one control input** to choose the operation.

![4-bit binary subtractor using 2's complement](assets/images/notes/subtractor-2s-complement.png)

### The 4-bit adder–subtractor (Mano 4.5)

A single mode input **M** controls the operation:

- Each B bit passes through an **XOR gate** with M: B ⊕ 0 = B, B ⊕ 1 = B'.
- M is also connected to the carry-in C₀.
- **M = 0:** circuit **adds** (A + B, C₀ = 0).
- **M = 1:** XORs **complement B**, C₀ = 1 → circuit computes **A + B' + 1 = A − B**.
- **Overflow** output: **V = C₃ ⊕ C₄** (carry into ⊕ carry out of the last stage).

> [!example] **2016/2017 MCQs on this circuit:** M = 0, A = 0111, B = 0110 → sum **1101**. M = 1, A = 1100, B = 1000 → **0100** (12 − 8 = 4). When M = 1 the XOR gates **complement B**. The expression for V is **C₃ ⊕ C₄**.

### Worked subtraction and borrow interpretation

For a half subtractor, \(D = X \oplus Y\) and \(B = X'Y\). Borrow occurs only for \(X = 0, Y = 1\), because the minuend bit cannot supply the required value without borrowing from the next higher position. For a full subtractor, \(D = X \oplus Y \oplus B*{in}\) and \(B*{out} = X'Y + X'B*{in} + YB*{in}\). The latter expression is 1 when the amount being subtracted exceeds X.

> [!example] **Two's-complement example:** calculate \(0110_2 - 0011_2\) using four bits. Complement 0011 to obtain 1100; add 1 to obtain its two's complement 1101. Then \(0110 + 1101 = 1\,0011\). Discard the carry beyond four bits: result \(0011_2 = 3\). For signed arithmetic, separately check overflow; the discarded carry alone is not the signed-overflow test.

## Binary Multiplier {#t8-multiplier}

> [!source] Mano & Ciletti Section 4.7 – examined in the 2016/2017 paper (Q8–Q11).

> [!def] **Binary multiplier (combinational):** a circuit that multiplies two binary numbers using **AND gates** to form the partial products and **adders** to add them.

- Each bit of the multiplier is ANDed with each bit of the multiplicand → partial products.
- 2-bit × 2-bit example: 4 AND gates and 2 half adders.

> [!exam] Mano's rule: for **J multiplier bits and K multiplicand bits** you need **J × K AND gates** and **(J − 1) K-bit adders**, producing a product of **J + K bits**.
> Example: J = 5, K = 7 → 35 AND gates, 4 seven-bit adders (28 full adders) and a 12-bit product.

### Partial products: how the multiplication works

Each multiplier bit either selects a shifted copy of the multiplicand (if it is 1) or contributes an all-zero row (if it is 0). The rows are aligned by place value and added.

> [!example] \(101*2 \times 011_2\): the partial products are 101 and 1010 (the third row is zero), so \(00101 + 01010 = 01111_2 = 15*{10}\).

For unsigned operands of J and K bits, the full product requires at most J + K bits. Do not confuse the number of AND gates used to generate partial products with the number of adders needed to combine them.

## Magnitude Comparator {#t8-comparator}

> [!def] **Digital (magnitude) comparator:** a combinational circuit that compares two binary numbers A and B and indicates whether **A > B, A = B or A < B**.

- **Note Three:** comparators are made from standard **AND, NOR and NOT** gates. Their purpose is to compare a set of variables (A₁, A₂, … Aₙ) against a constant or unknown value (B₁, B₂, … Bₙ) and produce an output **flag** – e.g. produce an output from a **counter when a certain count is reached**.

Two types (Note Three):

1. **Identity comparator** – one output, for A = B only.
2. **Magnitude comparator** – three outputs: A > B, A = B, A < B.

### 1-bit comparator

| B   | A   | A > B | A = B | A < B |
| --- | --- | ----- | ----- | ----- |
| 0   | 0   | 0     | 1     | 0     |
| 0   | 1   | 1     | 0     | 0     |
| 1   | 0   | 0     | 0     | 1     |
| 1   | 1   | 0     | 1     | 0     |

- **A > B = A·B'**, **A < B = A'·B**, **A = B = (A ⊕ B)' = A'B' + AB** (XNOR – "equivalence")
- **Two features of the table (Note Three):** (1) the circuit does **not** distinguish between two 0s and two 1s – A = B is output for **both**; (2) the A = B output is the **Ex-NOR** (equivalence) function.
- Comparing **magnitudes** (a 0 against a 1) is where the name **magnitude comparator** comes from.

![1-bit digital comparator](assets/images/notes/comparator-1bit.png)

> [!exam] Comparators use **Ex-NOR gates** to compare each pair of bits. **2025/2026 exam, Section B Q1(ii):** "Design a 1-bit digital comparator circuit" – draw the truth table and the circuit above.

### Multi-bit comparators

- **4-bit magnitude comparator** (e.g. TTL **74LS85**, CMOS **4063**) compares two 4-bit words; cascading inputs allow 8, 16 or 32-bit comparison.
- Comparison starts at the **MSB**. If the bits are equal, the next lower bit is compared, and so on. As soon as an inequality is found, the result is decided.
- A = B when every bit pair is equal: xᵢ = (Aᵢ ⊕ Bᵢ)', and (A = B) = x₃x₂x₁x₀.
- Uses: analogue-to-digital converters (ADC) and arithmetic logic units (ALU).

![4-bit magnitude comparator](assets/images/notes/comparator-4bit.png)

### Comparing multi-bit values correctly

For unsigned binary numbers, begin at the **most significant bit (MSB)**. If the MSBs differ, the number with MSB 1 is larger; lower bits cannot reverse that decision. If they match, compare the next bit, continuing until the first difference.

> [!example] \(1010_2\) versus \(1001_2\): bits 3 and 2 match; at bit 1, the first number has 1 and the second has 0, so 1010 is greater.

Equality occurs only when every corresponding bit matches. XOR each bit pair and OR the differences to detect inequality.

## Decoders {#t8-decoders}

> [!def] **Binary decoder:** a combinational circuit that converts **n input lines** into a maximum of **2ⁿ output lines**, activating exactly **one** output for each input combination.

- "Decoder" means to **translate** coded information from one format into another; it is the **exact opposite of an encoder**.
- It decodes a binary value into a non-binary one by setting **exactly one** output to 1 (all others deactivated).
- **An inverter (NOT gate) is a 1-to-2 decoder:** one input A gives two outputs, A and A'.
- A standard decoder is an **n-to-m decoder, where m ≤ 2ⁿ**; its output depends only on its **present** inputs.
- Decoders convert coded inputs into coded outputs (different codes) – e.g. **BCD-to-decimal** decoders: TTL **7442**, CMOS **4028**. The output code normally has **more bits** than the input code.
- Practical sizes: **2-to-4, 3-to-8, 4-to-16**.
- **Topic note:** a 3-to-8 decoder with input **101** activates the output for decimal **5** (output Q₅, which is the sixth line if counting from Q₀).

### 2-to-4 line decoder (Note Two)

| A   | B   | Q₀  | Q₁  | Q₂  | Q₃  |
| --- | --- | --- | --- | --- | --- |
| 0   | 0   | 1   | 0   | 0   | 0   |
| 0   | 1   | 0   | 1   | 0   | 0   |
| 1   | 0   | 0   | 0   | 1   | 0   |
| 1   | 1   | 0   | 0   | 0   | 1   |

Each output is one **minterm** of the inputs: Q₀ = A'B', Q₁ = A'B, Q₂ = AB', Q₃ = AB.

![2-to-4 line decoder with AND gates](assets/images/notes/decoder-2to4-gates.gif)

- The 2-to-4 decoder is an **array of four AND gates**; each output is one **minterm**. Only one output is HIGH at a time, and the HIGH output **identifies** (de-codes) the input code.
- **NAND decoders:** some decoders use **NAND gates** instead of AND, because NAND gates are **cheaper** (fewer transistors). The result is **active-LOW** outputs: only one output is **0** at any time, all others 1 (an inverted truth table).
- **Enable input:** turns the outputs ON or OFF. With **EN = 0**, all outputs are OFF (0 for AND gates) whatever A and B are. It is made by replacing the 2-input gates with **3-input** AND/NAND gates – the extra input is the enable.
- AND gates are convenient decoding elements because an AND gives 1 only when all its inputs are 1. An **active-HIGH** decoder needs only **inverters and AND gates**.

### 3-to-8 decoder (74LS138) and enable inputs

![74LS138 3-to-8 line decoder with enable](assets/images/notes/decoder-74138.gif)

- The **74LS138** has 3 select inputs, 8 active-LOW outputs and **enable** inputs.
- **Note Two:** "a binary decoder is a **demultiplexer with an additional data line** used to enable the decoder". Inputs A, B, C can be regarded as **address signals** – each combination defines a unique memory address.
- **Decoder ICs:** 2-to-4 **74155**; 3-to-8 **74138**; 4-to-16 **74154**. A decoder may also have **fewer than 2ⁿ** outputs – e.g. the **BCD-to-7-segment decoder 7447** has 4 inputs but only 7 outputs.
- **Limit on size:** as n increases, the number of AND gates grows and the **fan-out** of the gates driving them becomes large.
- **Enable (EN):** when disabled, no output is selected. Enables allow decoders to be **cascaded**.
- **4-to-16 decoder from two 3-to-8 decoders:** the 4th input (MSB) enables one decoder directly and the other through an inverter.

![4-to-16 decoder from two 3-to-8 decoders](assets/images/notes/decoder-4to16.gif)

> [!exam] By the same idea, a **5-to-32 decoder** can be built from **two 4-to-16 decoders with enable** (the fifth bit drives the enables). A decoder **without** enable cannot be cascaded this way.

### Decoder with enable = demultiplexer

A decoder with an enable input can work as a **demultiplexer**: the enable becomes the data input and the select lines choose which output receives it.

### Implementing Boolean functions with a decoder

Because a decoder generates **all the minterms**, any function in sum-of-minterms form can be built with a decoder and **external OR gates** (one OR gate per output function).

**Example (Mano):** full adder S = Σ(1, 2, 4, 7), C = Σ(3, 5, 6, 7) → use a 3-to-8 decoder; OR outputs 1, 2, 4, 7 for S and outputs 3, 5, 6, 7 for C.

> [!note] With active-LOW decoder outputs (like the 74LS138), use **NAND gates** instead of OR gates (NAND of inverted minterms = OR of minterms, by De Morgan). Past questions ask for exactly this: _"Using a suitable decoder, inverters and NAND gates, design…"_.

### Memory address decoding

- Decoders are most often used to **access a particular memory location** from an address produced by a processor.
- Large memories use **many chips** sharing a common **data bus**. To stop all chips putting data on the bus at once, each chip is selected **one at a time** – this is **address decoding**.
- The address is the coded input; the outputs are the **chip-select** signals. Each memory chip has a **Chip Select (CS)** input used by the **MPU (microprocessor unit)**; usually **CS = 1 selects** the chip and **CS = 0 de-selects** it.
- **Advantage:** for any particular memory address, the location exists in **only one** chip.
- **Note Two example:** a system with **1 Kb (1024 bytes)** of RAM built from **128 × 8-bit** chips needs **8 chips**, selected by a **3-to-8 decoder**. The decoder uses **3 address lines**; the other address lines select the location **inside** the chip, and the data goes to the common **data bus**.

> [!note] Note Two says the 3 decoder lines are A₀–A₂ and "the remaining 8 lines A₃–A₁₀" select the location. Check the arithmetic: 1024 bytes = 2¹⁰ bytes needs **10 address lines** in total; each 128-byte chip needs **7** lines (2⁷ = 128) and the decoder needs **3** (2³ = 8 chips). Normally the **upper** lines (A₇–A₉) drive the decoder and the **lower** lines (A₀–A₆) go to every chip. Also distinguish **1 KiB = 1024 bytes** from **1 Kibit = 1024 bits**.

![Memory address decoder](assets/images/notes/memory-address-decoder.gif)

### Decoder design and minterm selection

An n-to-2ⁿ decoder activates exactly one output for each valid n-bit input, assuming the decoder is enabled and uses active-high outputs. For a 3-to-8 decoder, input 101 selects output \(Y_5\) (when outputs are numbered \(Y_0\)–\(Y_7\)).

> [!example] To implement \(F(A,B,C) = \Sigma m(1,2,6,7)\), OR the selected active-high outputs: \(F = Y_1 + Y_2 + Y_6 + Y_7\).

If the IC outputs are active-low, account for the output polarity rather than copying this expression unchanged. Address decoding uses higher address bits to select a device or memory block, while lower bits select a location within it.

## Encoders and Priority Encoders {#t8-encoders}

> [!def] **Binary encoder:** a combinational circuit that performs the **inverse of a decoder** – it has **2ⁿ input lines** and **n output lines**, and the output gives the binary code of the input line that is 1.

- **Note Two:** unlike a multiplexer (which sends one selected input to one output), a **digital (binary) encoder** takes **ALL** its data inputs one at a time and converts them into a **single encoded output** – a multi-input combinational circuit.
- Encoders produce **2-bit, 3-bit or 4-bit** codes depending on the number of inputs; an **"n-bit" encoder has 2ⁿ inputs and n outputs**.
- They can encode a **decimal or hexadecimal** input pattern into a **binary or BCD** output code.

![4-to-2 binary encoder](assets/images/notes/encoder-4to2.gif)

- Common sizes: 4-to-2, 8-to-3, 16-to-4.
- **8-to-3 encoder:** Q₀ = D₁ + D₃ + D₅ + D₇, Q₁ = D₂ + D₃ + D₆ + D₇, Q₂ = D₄ + D₅ + D₆ + D₇.

![8-to-3 encoder using OR gates](assets/images/notes/encoder-8to3-gates.gif)

### Problems with the simple encoder (Note Two)

1. If **more than one input is 1** at the same time, the output is wrong. E.g. D₁ and D₂ both HIGH gives 11, which is neither 01 nor 10.
2. An output of **all 0s** is produced both when **D₀ = 1** and when **no input** is active.

The simple fix is to **"prioritise"** each input pin – giving the **priority encoder** (**P-encoder**).

### Priority encoder

> [!def] **Priority encoder:** an encoder that gives each input a **priority level**; when several inputs are 1, the output is the code of the **highest-priority** active input, and lower-priority inputs are ignored.

![8-to-3 priority encoder and its truth table (X = don't care)](assets/images/notes/priority-encoder-8to3.gif)

- Example: if D₂, D₃ and D₅ are applied together, the output is **101** (D₅). When D₅ is removed, the output becomes 011 (D₃).

**8-to-3 priority encoder truth table (Note Two):**

| D₇    | D₆    | D₅    | D₄    | D₃    | D₂    | D₁    | D₀    | Q₂  | Q₁  | Q₀  |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | --- | --- | --- |
| 0     | 0     | 0     | 0     | 0     | 0     | 0     | **1** | 0   | 0   | 0   |
| 0     | 0     | 0     | 0     | 0     | 0     | **1** | X     | 0   | 0   | 1   |
| 0     | 0     | 0     | 0     | 0     | **1** | X     | X     | 0   | 1   | 0   |
| 0     | 0     | 0     | 0     | **1** | X     | X     | X     | 0   | 1   | 1   |
| 0     | 0     | 0     | **1** | X     | X     | X     | X     | 1   | 0   | 0   |
| 0     | 0     | **1** | X     | X     | X     | X     | X     | 1   | 0   | 1   |
| 0     | **1** | X     | X     | X     | X     | X     | X     | 1   | 1   | 0   |
| **1** | X     | X     | X     | X     | X     | X     | X     | 1   | 1   | 1   |

X = don't care (0 or 1).

**Output expressions (Note Two):**

- **Q₀ = D₆'(D₄'D₂'D₁ + D₄'D₃ + D₅) + D₇**
- **Q₁ = D₅'D₄'(D₂ + D₃) + D₆ + D₇**
- **Q₂ = D₄ + D₅ + D₆ + D₇**

In practice the "zero inputs" are ignored; with no priority needed (one input at a time) the encoder reduces to **OR gates only**: Q₀ = D₁ + D₃ + D₅ + D₇, Q₁ = D₂ + D₃ + D₆ + D₇, Q₂ = D₄ + D₅ + D₆ + D₇.

- **TTL 74LS148** – 8-to-3 priority encoder with active-LOW inputs. **74147** – 10-to-4 (decimal to BCD).
- A **valid output V** (Mano) is often added: **V = D₀ + D₁ + D₂ + D₃** – it shows that **at least one input is present**, separating "D₀ active" from "no input".
- **4-input priority encoder (Mano, D₃ highest):** x = D₂ + D₃, y = D₃ + D₁D₂', V = D₀ + D₁ + D₂ + D₃.
- **Application – keyboard encoder (Note Two):** a computer must read the **104 keys** of a QWERTY keyboard, with only one key pressed at a time. Connecting all 104 wires is impractical; instead a priority encoder encodes the keys into a **7-bit ASCII code (0 – 127)**. Keypad encoders such as the **74C923 20-key encoder** do this. Priority encoders **reduce the number of wires** in circuits with many inputs.

> [!note] Note Two calls the 7-bit keyboard code a "7-bit B.C.D code"; it is really a **7-bit ASCII (binary) code**, not BCD.

**Encoder ICs (IC Reference):** 74148 – 8-to-3 priority encoder (octal to binary); 74147 – 10-to-4 priority encoder (decimal to BCD).

> [!exam] **2025/2026 exam, Section B Q3(i):** "Design a 16-to-4 priority encoder". **2015/2016:** "What is a priority encoder? List the truth table of a 5-input priority encoder…".

### Why priority is necessary

A simple encoder assumes only one input is active. If two inputs are simultaneously 1, the output may be ambiguous because the encoder is being asked to represent two numbers at once. A priority encoder resolves this by assigning an order (for example, I₇ highest priority, then I₆ down to I₀) and encoding only the highest-priority active input.

> [!exam] State the priority order whenever solving a priority-encoder question; the output equations depend on that convention. A valid output is often included to distinguish "no input active" from a legitimate encoded zero.

## Multiplexers {#t8-mux}

> [!source] **Source:** _Combinational Logic Circuits Note One_ (The Multiplexer), topic notes _"Combinational Circuit Design"_ and _"Implementation of Boolean Functions Using Multiplexers"_, Digital Logic IC Reference, Mano 4.11.

> [!def] **Multiplexer (MUX, MPX, data selector):** a combinational circuit designed to **switch one of several input lines** (called **channels**) through to a **single common output line** by the application of a **control (select) signal**.

> [!def] **Multiplexing:** the general term for sending one or more analogue or digital signals over a **common transmission line** at different times or speeds.

![Multiplexer as a rotary switch](assets/images/notes/mux-switch.gif)

- A MUX works like a **very fast multiple-position rotary switch**, connecting the input channels **one at a time** to the output.
- **Digital** MUXes are made from high-speed logic gates and switch binary data; **analogue** MUXes use transistors, MOSFETs or relays to switch voltage or current inputs.
- **Basic multiplexing switch:** the **rotary switch** (also called a **wafer switch**, since each layer is a "wafer") is a **mechanical** device whose input is selected by **rotating a shaft** – a manual switch. A digital MUX does the same job **automatically**.
- MUXes are called **data selectors** because they "select" each input line. They are built from individual **analogue switches** in one IC package, instead of mechanical switches and relays.
- **Uses:** to **reduce the number of logic gates** in a design, or when **a single data line or bus** must carry two or more different digital signals (e.g. a single 8-channel MUX).
- The input is chosen by an extra set of inputs called **control lines** (select lines). A MUX normally has **2ⁿ data inputs** and **n control inputs**.

> [!note] **MUX ≠ encoder (Note One):** an encoder switches an n-bit input pattern to **multiple output lines** giving the binary (BCD) code of the active input; a MUX sends **one selected input to one output**.

### 2-to-1 MUX built from NAND gates (Note One)

- The select input **A** controls which of **I₀** or **I₁** is passed to the output **Q**.
- In Note One's circuit: **A = 0 (LOW) → I₁ passes** to Q and I₀ is blocked; **A = 1 (HIGH) → I₀ passes** and I₁ is blocked. The circuit acts like a **single-pole double-throw (SPDT) switch**.
- One control line → 2¹ = **2 inputs**: a 2-to-1-line multiplexer.

Note One's Boolean expression, from the truth table:

**Q = A'·I₀·I₁ + A'·I₀'·I₁ + A·I₀·I₁ + A·I₀·I₁'** which simplifies to **Q = A'·I₁ + A·I₀**

> [!warning] Note One labels the inputs the "other way round" from Mano and the topic notes. **Mano / topic note convention:** a 2×1 MUX has inputs I₀, I₁, select S and output **Y = S'·I₀ + S·I₁** – **S = 0 → I₀**, **S = 1 → I₁**. Both are correct for their own diagrams. In an exam, **state your convention** (draw the truth table) and use it consistently.

**Topic-note truth table for a 2×1 MUX (Y = I₀ when S = 0, Y = I₁ when S = 1):**

| S   | I₀  | I₁  | Y   |
| --- | --- | --- | --- |
| 0   | 0   | X   | 0   |
| 0   | 1   | X   | 1   |
| 1   | X   | 0   | 0   |
| 1   | X   | 1   | 1   |

X = **don't care** – that input does not affect the output because the select line decides.

### 4-to-1 MUX (Note One)

- More inputs are selected by following the same procedure; bigger MUXes can be built from **2-to-1 MUXes** as building blocks.
- 4 inputs = 2² → **two select lines** (a and b) and inputs **A, B, C, D**.

| b   | a   | Input selected |
| --- | --- | -------------- |
| 0   | 0   | A              |
| 0   | 1   | B              |
| 1   | 0   | C              |
| 1   | 1   | D              |

**Q = a'b'·A + ab'·B + a'b·C + ab·D**

- At any instant **only ONE** of the four analogue switches is closed. To select **B**, the address must be **a = 1, b = 0**.
- With n control lines a MUX can switch **2ⁿ inputs**, but each control configuration connects only **ONE** input to the output.
- Built with individual gates, this expression needs **seven gates**: four AND, one OR and two NOT.

![4-to-1 multiplexer built from logic gates](assets/images/notes/mux-4to1-gates.gif)

![Multiplexer symbol](assets/images/notes/mux-symbol.gif)

### Multi-output multiplexers

- MUXes can also switch inputs to **multiple outputs**: 4-to-2, 8-to-3 or 16-to-4 configurations.
- **Dual-channel 4-input (4-to-2) multiplexer:** 4 input channels switched to 2 output lines – used, for example, to switch **audio signals for stereo pre-amplifiers or mixers**.

### Uses of multiplexers (Note One)

- Sending **parallel data in serial format** down a single transmission line.
- **Digital audio** applications such as mixers.
- **Digitally adjustable amplifier gain:** an inverting op-amp's gain depends on the ratio of its input resistor **R_IN** to its feedback resistor **Rƒ**. A quad SPST switch wired as a 4-to-1 MUX is placed in series with several resistors to **select the feedback resistor**, so the voltage gain **Av** can be set digitally.
- Digital MUXes ("data selectors") are used in **communications** and **high-speed network switching** such as **LANs and Ethernet**.
- Some MUX ICs have an **inverting buffer (NOT gate)** on the output, giving a positive-logic output on one pin and the complementary output on another.
- MUXes can be made from AND and OR gates, but are usually bought as ICs, e.g. **TTL 74LS151 (8-input to 1-line)** and **74LS153 (dual 4-input to 1-line)**. Larger MUXes are made by **cascading** smaller ones.

**MUX ICs (Digital Logic IC Reference):**

| IC     | Type                        | Family |
| ------ | --------------------------- | ------ |
| 74151  | 8-to-1 MUX                  | TTL    |
| 74153  | Dual 4-to-1 MUX             | TTL    |
| 74157  | Quad 2-to-1 MUX             | TTL    |
| 74150  | 16-to-1 MUX                 | TTL    |
| CD4052 | 4-to-2 channel analogue MUX | CMOS   |
| CD4051 | 8-to-1 analogue MUX         | CMOS   |
| CD4053 | Triple 2-to-1 analogue MUX  | CMOS   |

### Designing with 2×1 multiplexers (topic note)

1. **Express the Boolean function** in a form suitable for a MUX – often as smaller sub-functions.
2. **Assign inputs and select line** – connect variables and constants (0 or 1) to the MUX inputs.
3. **Control the output** – the select line(s) route the chosen input to the output.

- **SSI circuit design:** many 2×1 MUXes can be **cascaded or combined** to implement more complex functions efficiently.

### Implementing a Boolean function with a MUX

A 2ⁿ-to-1 MUX can implement **any function of n + 1 variables**:

1. Connect _n_ of the variables to the select lines.
2. For each data input, look at the two minterms it covers and connect it to **0, 1, the last variable, or its complement**.

**Example (topic note):** f(a,b,c,d) = Σ(0, 1, 5, 6, 7, 9, 10, 15) with an **8-to-1 MUX** (a, b, c on select lines):

| Data input | Minterms (d = 0, d = 1) | Connect to |
| ---------- | ----------------------- | ---------- |
| D₀         | 0, 1 – both in f        | **1**      |
| D₁         | 2, 3 – neither          | **0**      |
| D₂         | 4, 5 – only 5           | **d**      |
| D₃         | 6, 7 – both             | **1**      |
| D₄         | 8, 9 – only 9           | **d**      |
| D₅         | 10, 11 – only 10        | **d'**     |
| D₆         | 12, 13 – neither        | **0**      |
| D₇         | 14, 15 – only 15        | **d**      |

The same function with a **4-to-1 MUX** (a, b on selects): D₀ = c', D₁ = c + d, D₂ = c ⊕ d, D₃ = cd.

### Logic gates from a 2-to-1 MUX (Y = S'D₀ + SD₁)

| Gate    | S   | D₀  | D₁  |
| ------- | --- | --- | --- |
| NOT A   | A   | 1   | 0   |
| A AND B | A   | 0   | B   |
| A OR B  | A   | B   | 1   |
| A XOR B | A   | B   | B'  |

> [!note] Check each connection with Y = S'D₀ + SD₁ before using it. (One supplementary note gives F = A + B' with D₀ = 1, D₁ = B'. Substituting gives A' + AB' = A' + B', **not** A + B'. The correct connection is **D₀ = B', D₁ = 1**.)

### Worked MUX implementation

A 4-to-1 MUX has four data inputs, two select inputs and one output. With select lines \(S_1S_0\), 00 selects D₀, 01 selects D₁, 10 selects D₂ and 11 selects D₃.

> [!example] To implement \(F(A,B,C) = \Sigma m(1,2,6,7)\) using A and B as select lines, evaluate F for each fixed AB pair: AB = 00 gives F = C, AB = 01 gives F = C′, AB = 10 gives F = 0, and AB = 11 gives F = 1. Therefore connect \(D_0 = C,\ D_1 = C',\ D_2 = 0,\ D_3 = 1\).

Check the select-line order carefully; swapping A and B changes the input connections.

## Demultiplexers {#t8-demux}

> [!source] **Source:** _Combinational Logic Circuits Note One_ (The De-multiplexer), Digital Logic IC Reference.

> [!def] **Demultiplexer (DEMUX, data distributor):** the opposite of a multiplexer – it takes **one input** and switches it to **one of several output lines**, one at a time, chosen by the select lines.

- The DEMUX converts a **serial** data signal at its input into **parallel** data at its outputs.

| Select b | Select a | Data goes to |
| -------- | -------- | ------------ |
| 0        | 0        | A            |
| 0        | 1        | B            |
| 1        | 0        | C            |
| 1        | 1        | D            |

![1-to-4 demultiplexer built from logic gates](assets/images/notes/demux-gates.gif)

- **Boolean expression (Note One):** **F = a'b'·A + ab'·B + a'b·C + ab·D** – i.e. the data input appears on output A when a = b = 0, on B when a = 1, b = 0, and so on. Written per output: A = data·a'b', B = data·ab', C = data·a'b, D = data·ab.
- As with the MUX, the individual solid-state switches are selected by the **binary address** on the output-select pins a and b.
- More address lines → **1-to-2ⁿ** outputs.
- Some DEMUX ICs have an extra **"enable output"** pin that stops the input reaching the selected output; some have **latches** on their outputs to hold the output level after the address changes.
- In standard **decoder-type** circuits, the address decides which single output has the **same value as the data input**; all other outputs are **0**.
- Built from gates, the 1-to-4 DEMUX needs **six gates**: four AND and two NOT.
- **Digitally adjustable amplifier gain:** the DEMUX's analogue switches select an **input resistor** to vary **R_IN** (the MUX version varied Rƒ), so the op-amp gain is set digitally.
- **ICs (Note One):** TTL **74LS138** (1-to-8), TTL **74LS139** (dual 1-to-4), CMOS **CD4514** (1-to-16), and the **24-pin 74LS154** – a 4-bit to 16-line **demultiplexer/decoder** whose output is selected by a 4-bit binary input. DEMUXes can be **cascaded** for higher orders.
- **IC Reference:** 74138 (1-to-8), 74139 (dual 1-to-4), 74154 (1-to-16), 74155 (dual 1-to-4).
- Besides MUX (many → one) and DEMUX (one → many), there are devices that switch data **to and from multiple input and output lines** depending on their select inputs.

> [!exam] **MUX vs DEMUX (2025/2026 exam, Section B Q3(iii)):**
>
> | Multiplexer                            | Demultiplexer                          |
> | -------------------------------------- | -------------------------------------- |
> | many inputs → **one output**           | **one input** → many outputs           |
> | "data selector"                        | "data distributor"                     |
> | 2ⁿ inputs, n select lines, 1 output    | 1 input, n select lines, 2ⁿ outputs    |
> | used for parallel-to-serial conversion | used for serial-to-parallel conversion |

### Tracing a DEMUX

A 1-to-4 demultiplexer routes one data input to exactly one output selected by two select bits. If the data input is 1 and select is 10, output Y₂ is 1 and the other outputs are 0 (for active-high operation). If the data input is 0, all outputs remain 0 regardless of select. A decoder with an enable/data input can therefore perform the same routing function.

## Display Decoders and 7-Segment Displays {#t8-display}

> [!def] **Display decoder:** a combinational circuit that decodes an _n_-bit input value into the output lines needed to drive a display. The most common is the **BCD-to-7-segment decoder** (e.g. **74LS47/7447**, 7448).

A 7-segment display has seven LED segments labelled **a – g** (plus an optional decimal point **DP**). Lighting the right combination of segments shows the digits 0–9 (and hex A–F).

- 7-segment **LED** (light-emitting diode) or **LCD** (liquid crystal display) displays show numbers, letters or alphanumeric characters.
- A standard 7-segment LED display has **eight connections**: one per segment and one **common** terminal. Some have an extra pin for a **decimal point** in the lower right or left corner.

![7-segment display segments](assets/images/notes/seven-seg-segments.png)

### Common cathode vs common anode (Note Three)

| Common Cathode Display (CCD)                                 | Common Anode Display (CAD)                             |
| ------------------------------------------------------------ | ------------------------------------------------------ |
| all LED **cathodes** joined together to logic **0 (ground)** | all LED **anodes** joined together to logic **1 (+V)** |
| a segment lights when its anode gets a **HIGH (1)**          | a segment lights when its cathode gets a **LOW (0)**   |
| needs active-HIGH decoder outputs                            | needs active-LOW decoder outputs (e.g. 74LS47)         |

![Common cathode and common anode connections](assets/images/notes/seven-seg-cc-ca.png)

### Segments for each character (Note Three)

| Character | Segments lit | Character | Segments lit  |
| --------- | ------------ | --------- | ------------- |
| 0         | a b c d e f  | 8         | a b c d e f g |
| 1         | b c          | 9         | a b c d f g   |
| 2         | a b d e g    | A         | a b c e f g   |
| 3         | a b c d g    | b         | c d e f g     |
| 4         | b c f g      | C         | a d e f       |
| 5         | a c d f g    | d         | b c d e g     |
| 6         | a c d e f g  | E         | a d e f g     |
| 7         | a b c        | F         | a e f g       |

- Example: to show **"3"**, segments **a, b, c, d and g** light.
- Driving a display directly needs **seven segment connections plus one common**. Each segment is an LED needing up to **20 mA**; showing "8" lights all seven segments – about **140 mA** in total. (Note Three writes "8 × 20 mA"; with seven segments it is 7 × 20 mA = 140 mA.)
- So many connections and so much current are impractical for microprocessor circuits, so **BCD-to-7-segment decoder/driver ICs** are used.

### BCD inputs (Note Three)

- BCD ("8421") numbers use **4 bits** (a nibble – half a byte). Unlike hex (0 – F), BCD only goes from **0 to 9**; patterns **1010 – 1111** (A – F) are **invalid** for this display.

### BCD-to-7-segment decoder

![BCD to 7-segment decoder](assets/images/notes/bcd-7seg-decoder.png)

- 4 BCD inputs (A, B, C, D) → 7 outputs (a – g).
- For each digit 0–9, the truth table lists which segments must be ON; inputs 1010–1111 are don't-cares. Each segment output is then simplified with a K-map.
- **74LS47 / 74LS48** have 4 BCD inputs and 7 outputs. One display shows 0 – 9; **two displays** show **00 – 99** with a single byte. **Packed BCD** stores **two BCD digits in one byte** (00 – 99).
- **Example:** input **0100** shows the number **"4"**.
- In practice **current-limiting resistors of about 150 Ω to 220 Ω** are placed between the decoder/driver and each segment.
- **Which chip for which display:** **74LS48** – common-**cathode** LED; **74LS47** – common-**anode** LED; **CMOS CD4543** – **LCD**.
- **LCDs** consume **much less power** than LEDs. LED and LCD are combined into larger **dot-matrix alphanumeric** displays showing letters, characters and numbers in red or tri-colour.

> [!exam] **2025/2026 exam, Section B Q1(iii)–(iv):** differentiate common cathode and common anode displays (with diagrams), and design a circuit that converts a BCD input to a 7-segment display using a decoder.

### Reading seven-segment patterns

The seven segments are conventionally labelled a (top), b (upper-right), c (lower-right), d (bottom), e (lower-left), f (upper-left) and g (middle). A decoder maps a BCD input to the segment pattern for a decimal digit. Common-cathode displays generally turn a segment on with logic 1; common-anode displays generally turn it on with logic 0. Confirm the IC's active level and segment ordering before interpreting a pattern. BCD inputs 1010–1111 are not valid decimal digits and may be treated as don't-cares only if the design specification permits it.

## Digital Logic IC Reference {#t8-ics}

> [!source] **Source:** _Digital Logic IC Reference – 74xx TTL & CD4xxx CMOS series – IFT 211_.

| Function    | IC     | Type                                        | Family |
| ----------- | ------ | ------------------------------------------- | ------ |
| **MUX**     | 74151  | 8-to-1                                      | TTL    |
|             | 74153  | dual 4-to-1                                 | TTL    |
|             | 74157  | quad 2-to-1                                 | TTL    |
|             | 74150  | 16-to-1                                     | TTL    |
|             | CD4052 | 4-to-2 channel analogue                     | CMOS   |
|             | CD4051 | 8-to-1 analogue                             | CMOS   |
|             | CD4053 | triple 2-to-1 analogue                      | CMOS   |
| **DEMUX**   | 74138  | 1-to-8                                      | TTL    |
|             | 74139  | dual 1-to-4                                 | TTL    |
|             | 74154  | 1-to-16                                     | TTL    |
|             | 74155  | dual 1-to-4                                 | TTL    |
| **Encoder** | 74148  | 8-to-3 priority (octal to binary)           | TTL    |
|             | 74147  | 10-to-4 priority (decimal to BCD)           | TTL    |
| **Decoder** | 74138  | 3-to-8                                      | TTL    |
|             | 74139  | dual 2-to-4                                 | TTL    |
|             | 74154  | 4-to-16                                     | TTL    |
|             | 7442   | BCD to decimal (4-to-10)                    | TTL    |
|             | 7447   | BCD to 7-segment                            | TTL    |
|             | 7448   | BCD to 7-segment (alternative output drive) | TTL    |

**Manufacturer prefixes:**

| Prefix | Manufacturer                    | Example |
| ------ | ------------------------------- | ------- |
| SN     | Texas Instruments               | SN74138 |
| DM     | National Semiconductor (now TI) | DM74138 |
| MC     | Motorola (now ON Semi)          | MC74138 |
| CD     | RCA / Texas Instruments (CMOS)  | CD4052  |
| HEF    | Philips (CMOS)                  | HEF4052 |

**Family codes (middle letters):**

| Code    | Family             | Notes                    |
| ------- | ------------------ | ------------------------ |
| 74xxx   | Standard TTL       | original, older          |
| 74Lxxx  | Low-power TTL      | slower but less power    |
| 74Hxxx  | High-speed TTL     | faster                   |
| 74LSxxx | Low-power Schottky | most common in textbooks |
| 74Sxxx  | Schottky           | fast                     |
| 74HCxxx | High-speed CMOS    | modern, low power        |

> [!exam] **IC Reference exam tip:** focus on the **number part** (138, 148, 153 …) – prefixes and family letters are only manufacturer/variant details; the **function is the same** across all variants.

## Designing with Decoders, Inverters and NAND Gates (topic note) {#t8-topic-design}

> [!source] **Source:** topic note _"Combinational Circuit Design"_.

**Key components:**

- **Decoder** – n inputs → up to 2ⁿ unique outputs. Uses: **memory address decoding**, **data demultiplexing**.
- **Inverter (NOT)** – outputs the complement; used to **invert signals** and to form other gates such as NAND and NOR.
- **NAND gate** – universal; 0 only when all inputs are 1. Any gate (AND, OR, NOT) or complex circuit can be built from NANDs.

> [!note] The topic note says "an AND gate can be constructed by first inverting the inputs using NAND gates and then feeding them into another NAND gate". That construction actually gives **OR** ((A'B')' = A + B). **AND from NANDs** = a NAND followed by a NAND used as an inverter: ((AB)')' = AB.

**Design steps:**

1. **Define the Boolean function** – the required relationship between inputs and outputs.
2. **Simplify** it with K-maps or Boolean algebra (fewer gates).
3. **Determine the components** – which decoders, inverters and NAND gates are needed.
4. **Connect the components** according to the simplified expression.

**Common misconceptions (topic note):**

| Misconception                             | Correct understanding                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------- |
| Combinational circuits have memory        | they are **present-state** devices – outputs depend only on current inputs            |
| Decoders are simple "splitters" of data   | they convert binary inputs into **unique output states** – vital in memory addressing |
| NAND gates are not versatile enough       | NAND is **universal** – any function can be built from NAND alone                     |
| Select lines and data inputs are the same | **select lines control** which **data input** is forwarded                            |
| Outputs always equal inputs in number     | the number of outputs **varies** – a MUX has many inputs but one output               |
| Minimisation is unnecessary               | minimisation gives **fewer gates → smaller, faster, more efficient** circuits         |

## Revision Summary {#t8-summary}

- Note One MUX convention: Q = A'I₁ + AI₀ (A = 0 → I₁); Mano/topic note: Y = S'I₀ + SI₁. 4-to-1: Q = a'b'A + ab'B + a'bC + abD (7 gates). DEMUX: 6 gates; serial → parallel.
- Priority encoder (8-to-3): Q₂ = D₄ + D₅ + D₆ + D₇; Q₁ = D₅'D₄'(D₂ + D₃) + D₆ + D₇; Q₀ = D₆'(D₄'D₂'D₁ + D₄'D₃ + D₅) + D₇. Keyboard encoder (104 keys → 7-bit ASCII; 74C923).
- Decoder: n-to-m (m ≤ 2ⁿ); inverter = 1-to-2 decoder; NAND decoders → active-LOW; enable via 3-input gates; decoder = DEMUX with enable; memory address decoding with CS.
- Ripple adder delay n × t; overflow when sum ≥ 2ⁿ; CLA time independent of bit count; 74LS83/283, CMOS 4008.
- 7-segment: "3" = a, b, c, d, g; 20 mA per segment; 74LS48 (CC), 74LS47 (CA), CD4543 (LCD); resistors 150–220 Ω.

- Combinational = **no memory**; output depends only on present inputs. Specified by expression, truth table or logic diagram.
- **Design procedure:** inputs/outputs → truth table → simplify → logic diagram.
- **Half adder:** S = A⊕B, C = AB. **Full adder:** S = A⊕B⊕Cᵢₙ, Cₒᵤₜ = AB + Cᵢₙ(A⊕B); = 2 half adders + OR.
- **Ripple-carry adder:** n full adders in cascade; carry-in of LSB = 0. **Carry look-ahead:** Gᵢ = AᵢBᵢ, Pᵢ = Aᵢ⊕Bᵢ, Cᵢ₊₁ = Gᵢ + PᵢCᵢ.
- **Half subtractor:** D = X⊕Y, B = X'Y. **Full subtractor:** D = X⊕Y⊕Bᵢₙ.
- **Adder–subtractor:** XOR each B bit with M; M = 1 subtracts; V = C₃⊕C₄.
- **Multiplier:** J×K AND gates, (J−1) K-bit adders, J+K-bit product.
- **Comparator:** A>B = AB', A<B = A'B, A=B = XNOR.
- **Decoder:** n → 2ⁿ, each output a minterm; decoder + OR gates implements any function; enable allows cascading and DEMUX use.
- **Encoder:** 2ⁿ → n; **priority encoder** outputs the highest-priority active input; V shows any input active.
- **MUX:** 2ⁿ inputs, n selects, 1 output; can implement any function of n+1 variables. **DEMUX:** 1 input → 2ⁿ outputs.
- **7-segment:** common cathode (segments ON with 1) vs common anode (segments ON with 0); BCD-to-7-segment decoder (7447).

### Exam practice: five questions with worked answers

1. **Guided:** Find the half-adder outputs for A = 1, B = 1. **Solution:** \(S = 1 \oplus 1 = 0\), \(C = 1 \cdot 1 = 1\).
2. **Guided:** A 4-to-1 MUX has select 10. Which input reaches the output? **Solution:** D₂ is selected.
3. **Exam:** Add 1011 and 0110 using four bits. **Solution:** 11 + 6 = 17, so the five-bit result is 10001 (four-bit sum 0001 and carry 1).
4. **Exam:** Use two's complement to calculate 1001 − 0010 in four bits. **Solution:** complement 0010 to 1101, add 1 to get 1110; 1001 + 1110 = 1 0111; discard the carry, giving 0111. (As signed 4-bit operands, −7 − 2 = −9 is outside the range −8 to 7; the bit result wraps and signed overflow occurs.)
5. **Exam:** Implement \(F(A,B,C) = \Sigma m(0,2,5,7)\) with a 4:1 MUX using A, B as selects. **Solution:** AB = 00 gives C′, AB = 01 gives C′, AB = 10 gives C, AB = 11 gives C. Thus D₀ = C′, D₁ = C′, D₂ = C, D₃ = C.

> [!exam] **Answer-writing checklist:** show the truth table or selection rule; write the Boolean expression; label all inputs/outputs; show intermediate carries/borrows; state whether outputs are active-high or active-low; and distinguish unsigned carry from signed overflow.

## Deep Study: Designing and Solving Combinational Circuits {#t8-deep-design}

> [!source] Source: Mano & Ciletti, Chapter 4 (Sections 4.1–4.11), and the uploaded combinational-circuit lecture notes, IC reference and topic notes.

### The core definition

> [!def] **Textbook-based definition — combinational circuit:** a logic circuit whose outputs are determined by the **present combination of input values**, without depending on a stored previous state.

**Simpler definition:** the output depends on what is entering the circuit **now**, not on what happened before.

A combinational circuit has **no memory element** in its functional model. A sequential circuit, by contrast, uses storage and its output can depend on previous inputs through its current state.

### Design procedure: translate a word problem into logic

1. **Understand the specification:** identify what the circuit must do and any special conditions.
2. **Name the inputs and outputs:** define each symbol clearly.
3. **Build the truth table:** list every possible input combination and the required output.
4. **Derive Boolean expressions:** use SOP, POS or another suitable representation.
5. **Simplify:** use Boolean algebra or K-maps.
6. **Implement:** select gates or functional blocks such as adders, decoders and multiplexers.
7. **Verify:** check the circuit against the original truth table/specification.

### Four worked examples

> [!example] **Example 1 — Easy: half-adder.** Add two one-bit inputs A and B.

| A   | B   | Sum S | Carry C |
| --- | --- | ----- | ------- |
| 0   | 0   | 0     | 0       |
| 0   | 1   | 1     | 0       |
| 1   | 0   | 1     | 0       |
| 1   | 1   | 0     | 1       |

1. Sum is 1 when the inputs differ: \(S = A \oplus B\).
2. Carry is 1 only when both inputs are 1: \(C = AB\).

**Answer:** the half-adder uses XOR for Sum and AND for Carry.

> [!example] **Example 2 — Easy: 2-to-1 multiplexer.** A MUX has data inputs \(I_0\), \(I_1\) and select S. Find the output expression.

1. If S = 0, the output must be \(I_0\); this condition is represented by \(S'I_0\).
2. If S = 1, the output must be \(I_1\); this condition is represented by \(SI_1\).
3. OR the mutually exclusive selection terms.

**Answer:** \(Y = S'I_0 + SI_1\).

> [!example] **Example 3 — Exam style: full-adder equations.** A full adder adds A, B and carry-in \(C\_{in}\).

1. The Sum is 1 when an **odd** number of the three inputs are 1.
2. Therefore \(S = A \oplus B \oplus C\_{in}\).
3. Carry-out is 1 when **at least two** inputs are 1.
4. The pairwise expression is \(C*{out} = AB + AC*{in} + BC\_{in}\).
5. Verify: for \(A = B = C\_{in} = 1\), Sum = 1 and Carry = 1, representing binary 11 (decimal 3).

**Answer:** \(S = A \oplus B \oplus C*{in}\), \(C*{out} = AB + AC*{in} + BC*{in}\).

> [!example] **Example 4 — Exam style: determine a decoder output.** A 2-to-4 active-HIGH decoder has inputs A (MSB), B (LSB), and outputs \(Y_0\)–\(Y_3\). Which output is active for AB = 10?

1. A decoder activates the output corresponding to the binary input code.
2. \(10_2\) is decimal 2.
3. Therefore output \(Y_2\) is active and all other outputs are inactive.
4. Its minterm expression is \(Y_2 = AB'\).

**Answer:** \(Y_2 = 1\); \(Y_0 = Y_1 = Y_3 = 0\).

### Know the main circuit blocks

| Circuit         | Main job                                         | Key idea to remember                                                 |
| --------------- | ------------------------------------------------ | -------------------------------------------------------------------- |
| Half-adder      | Add two bits                                     | No carry-in                                                          |
| Full-adder      | Add two bits and carry-in                        | Produces Sum and carry-out                                           |
| Subtractor      | Subtract binary values                           | Difference and borrow                                                |
| Comparator      | Compare magnitudes                               | A > B, A = B, A < B outputs                                          |
| Decoder         | Convert an n-bit code to one of up to 2ⁿ outputs | One output selected per code (for an ordinary active-output decoder) |
| Encoder         | Convert an active input line into a binary code  | Priority needed if multiple inputs may be active                     |
| Multiplexer     | Select one of many data inputs                   | Many-to-one                                                          |
| Demultiplexer   | Route one input to one selected output           | One-to-many                                                          |
| Display decoder | Convert a code into display segment controls     | Output pattern depends on display type                               |

### Analysis versus design

- **Analysis:** the circuit is already given; derive its output equations or truth table.
- **Design:** the required behaviour is given; construct the truth table, equations and circuit.

### Timing is still important

A combinational output does not change instantaneously. Gates have **propagation delay**. In a multi-level circuit, the output may take time to settle after an input changes. A design must allow enough time for signals to propagate before the result is sampled or used.

## Expanded Worked Examples and Exam Preparation {#t8-expanded-practice}

This section develops the main ideas with complete calculations. Use it alongside the lecture-note explanations above. In every design question, state the input/output meanings, show the truth table or selection rule, derive the expression, and then describe the circuit.

### 1. Reading and analysing a combinational circuit

A combinational circuit is analysed by tracing the current input values through the gates. There is no stored state to remember an earlier input.

> [!example] Let the output be \(F = A'B + AC\). Find F when A = 0, B = 1, C = 0, and when A = 1, B = 0, C = 1.

- For A = 0, B = 1, C = 0: \(A' = 1\), so \(F = (1)(1) + (0)(0) = 1\).
- For A = 1, B = 0, C = 1: \(A' = 0\), so \(F = (0)(0) + (1)(1) = 1\).

The expression describes a circuit with an inverter on A, two AND operations (\(A'B\) and \(AC\)), and an OR gate joining the two products.

### 2. Half-adder: complete derivation

A half-adder adds two one-bit values. The possible totals are 0, 1, 1 and 2.

| A   | B   | Decimal total | Carry C | Sum S |
| --- | --- | ------------- | ------- | ----- |
| 0   | 0   | 0             | 0       | 0     |
| 0   | 1   | 1             | 0       | 1     |
| 1   | 0   | 1             | 0       | 1     |
| 1   | 1   | 2             | 1       | 0     |

The sum is 1 when the inputs are different, so \(S = A \oplus B = A'B + AB'\). The carry is 1 only when both inputs are 1, so \(C = AB\).

> [!example] **Worked calculation:** add \(1011_2\) and \(0101_2\) using bit columns.

```
   1011
 + 0101
 ------
  10000
```

From right to left: 1 + 1 gives sum 0, carry 1; 1 + 0 + 1 gives sum 0, carry 1; 0 + 1 + 1 gives sum 0, carry 1; 1 + 0 + 1 gives sum 0, carry 1. The final carry becomes the fifth bit. Thus \(1011_2 + 0101_2 = 10000_2\), or 11 + 5 = 16.

A half-adder alone cannot perform the middle columns of a multi-bit addition when a carry from the previous column must be included. That is why a full-adder is needed.

### 3. Full-adder: derive the carry expression

A full-adder adds A, B and carry-in \(C\_{in}\). Its sum is the parity (odd/even) result of the three inputs:

\[
S = A \oplus B \oplus C\_{in}
\]

The carry-out is 1 whenever at least two of the three inputs are 1. The three pairwise products express those cases:

\[
C*{out} = AB + AC*{in} + BC\_{in}
\]

An equivalent factored form is:

\[
C*{out} = AB + C*{in}(A \oplus B)
\]

> [!example] **Worked row:** for A = 1, B = 0, \(C*{in} = 1\), the total is 2. Therefore S = 0 and \(C*{out} = 1\). From the equations, \(S = 1 \oplus 0 \oplus 1 = 0\) and \(C\_{out} = (1)(0) + (1)(1) + (0)(1) = 1\).

**Full-adder using two half-adders:**

1. The first half-adder adds A and B: \(S_1 = A \oplus B\), \(C_1 = AB\).
2. The second half-adder adds \(S*1\) and \(C*{in}\): \(S = S*1 \oplus C*{in}\), \(C*2 = S_1 C*{in}\).
3. OR the two carry outputs: \(C\_{out} = C_1 + C_2\).

Therefore \(C*{out} = AB + C*{in}(A \oplus B)\). The OR gate is necessary because either half-adder stage may generate the final carry.

### 4. Four-bit ripple-carry addition, step by step

Add \(A = 1101_2\) and \(B = 1011_2\), with initial carry \(C_0 = 0\). Number bit positions from 0 at the right (least significant bit) to 3 at the left.

| Position | Aᵢ  | Bᵢ  | Carry-in | Sum bit | Carry-out |
| -------- | --- | --- | -------- | ------- | --------- |
| 0        | 1   | 1   | 0        | 0       | 1         |
| 1        | 0   | 1   | 1        | 0       | 1         |
| 2        | 1   | 0   | 1        | 0       | 1         |
| 3        | 1   | 1   | 1        | 1       | 1         |

Read the sum bits from most significant to least significant and place the final carry at the front: \(C_4S_3S_2S_1S_0 = 11000_2\). In decimal, 13 + 11 = 24, so the result is correct.

> [!exam] **Important distinction:** the final carry-out indicates that the **unsigned** result needs an extra bit. In **signed two's-complement** arithmetic, overflow is not determined by the final carry alone; for a two's-complement adder, \(V = C*{in,MSB} \oplus C*{out,MSB}\).

### 5. Carry look-ahead: expand the equations

For each bit:

\[
G_i = A_iB_i, \qquad P_i = A_i \oplus B_i
\]

\[
C\_{i+1} = G_i + P_iC_i, \qquad S_i = P_i \oplus C_i
\]

Substitute the carry equation repeatedly to obtain carries directly from the inputs:

\[
C_1 = G_0 + P_0C_0
\]

\[
C_2 = G_1 + P_1G_0 + P_1P_0C_0
\]

\[
C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0C_0
\]

\[
C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0C_0
\]

These expanded expressions allow the carry network to calculate carries without waiting for each full-adder carry to pass through the entire chain. A practical carry-look-ahead design still has gate delays and may use grouped or hierarchical carry logic; it is more accurate to say it **greatly reduces** carry delay, not that its delay is literally independent of the number of bits in every implementation.

### 6. Half-subtractor and full-subtractor

For a half-subtractor, calculate \(X - Y\):

| X   | Y   | Difference D | Borrow B |
| --- | --- | ------------ | -------- |
| 0   | 0   | 0            | 0        |
| 0   | 1   | 1            | 1        |
| 1   | 0   | 1            | 0        |
| 1   | 1   | 0            | 0        |

The difference is XOR: \(D = X \oplus Y\). Borrow occurs only when X = 0 and Y = 1: \(B = X'Y\).

A full-subtractor also accepts borrow-in \(B\_{in}\):

\[
D = X \oplus Y \oplus B\_{in}
\]

\[
B*{out} = X'Y + (X \oplus Y)'B*{in}
\]

The second expression can also be written \(B*{out} = X'Y + X'B*{in} + YB\_{in}\). It is 1 when the amount being subtracted (Y plus the incoming borrow) is greater than X.

> [!example] Let X = 0, Y = 1 and \(B*{in} = 1\). Then 0 − 1 − 1 = −2. In one-bit subtractor form, the difference bit is 0 and the borrow-out is 1. The equations give \(D = 0 \oplus 1 \oplus 1 = 0\) and \(B*{out} = 1 \cdot 1 + (0 \oplus 1)' \cdot 1 = 1 + 0 = 1\).

### 7. Two's-complement subtraction using an adder

For fixed-width binary arithmetic:

1. Write the subtrahend Y using the same number of bits as X.
2. Invert every bit of Y (one's complement).
3. Add 1 to obtain the two's complement.
4. Add that result to X.

Equivalently, use \(X - Y = X + Y' + 1\). In an adder-subtractor, the mode input M controls both the B-bit XOR gates and the initial carry-in:

\[
B_i^{\*} = B_i \oplus M, \qquad C_0 = M
\]

- M = 0: \(B_i^{\*} = B_i\), \(C_0 = 0\), so the circuit calculates A + B.
- M = 1: \(B_i^{\*} = B_i'\), \(C_0 = 1\), so the circuit calculates \(A + B' + 1 = A - B\).

> [!example] **Worked example:** calculate 12 − 5 using four bits.

```
A       = 1100
B       = 0101
B'      = 1010
B' + 1  = 1011

    1100
  + 1011
  ------
  1 0111
```

Discard the carry beyond the four-bit result: \(0111_2 = 7\). Therefore 12 − 5 = 7.

### 8. Binary multiplication and partial products

Binary multiplication follows the same place-value method as decimal multiplication. Each multiplier bit gates (ANDs) a copy of the multiplicand; each successive row is shifted one position left.

> [!example] **Worked example:** \(101_2 \times 011_2\) (5 × 3).

```
      101
    × 011
    -----
      101    (101 × 1)
     1010    (101 × 1, shifted left)
    00000    (101 × 0, shifted twice)
    -----
    01111
```

So \(101_2 \times 011_2 = 1111_2 = 15\). The AND gates generate the partial-product bits; adders combine the shifted rows. For unsigned operands of J and K bits, the full product requires at most J + K bits.

### 9. Magnitude comparator: compare from the MSB

For two 1-bit inputs:

\[
(A > B) = AB', \quad (A < B) = A'B, \quad (A = B) = A'B' + AB = (A \oplus B)'
\]

For multi-bit numbers, compare the **most significant bits first**. If they differ, the result is decided immediately. If equal, move to the next bit.

> [!example] Compare A = 10110 and B = 10011.

- MSB: 1 = 1, continue.
- Next bit: 0 = 0, continue.
- Next bit: A has 1, B has 0, so A > B. The remaining lower bits do not change the result.

Therefore A > B. In decimal, 22 > 19.

For equality, every bit pair must match. If \(E*i = (A_i \oplus B_i)'\), then \((A = B) = E*{n-1}E\_{n-2}\cdots E_0\).

### 10. Decoder: derive and use the outputs

A 2-to-4 active-HIGH decoder has two inputs and four outputs. Each output is one minterm:

\[
Y_0 = A'B', \quad Y_1 = A'B, \quad Y_2 = AB', \quad Y_3 = AB
\]

> [!example] For A = 1 and B = 0, \(Y_2 = AB' = 1\). Every other minterm contains a literal that is 0, so \(Y_0 = Y_1 = Y_3 = 0\). Only output 2 is active.

**Implementing a function:** suppose \(F(A,B,C) = \Sigma m(1,2,6,7)\). Connect A, B and C to a 3-to-8 decoder. OR together decoder outputs 1, 2, 6 and 7:

\[
F = Y_1 + Y_2 + Y_6 + Y_7
\]

The decoder creates all eight minterms; the OR gate selects the minterms where F must be 1. If the decoder outputs are active-LOW, the external logic must be chosen to account for their polarity (for example, a NAND combination of the appropriate active-LOW minterm outputs).

### 11. Encoder and priority encoder

A simple 4-to-2 encoder assumes exactly one input is active:

| Active input | Output Q₁Q₀ |
| ------------ | ----------- |
| D₀           | 00          |
| D₁           | 01          |
| D₂           | 10          |
| D₃           | 11          |

Its equations are \(Q_1 = D_2 + D_3\) and \(Q_0 = D_1 + D_3\), under the one-active-input assumption. If D₁ and D₂ are both 1, the output becomes 11, which falsely identifies D₃. A **priority encoder** solves this by defining which input wins.

> [!example] **Worked priority example:** in an 8-to-3 priority encoder where D₇ has the highest priority, if D₂, D₅ and D₆ are all 1, the output is 110 (the code for D₆). If D₆ becomes 0 while D₅ remains 1, the output becomes 101. Lower-priority active inputs are ignored while a higher-priority input is present.

A **valid output** (valid flag) is useful because the binary code 000 may represent D₀ or no active input. The flag distinguishes these cases.

### 12. Multiplexer: truth table and Boolean expression

A 2-to-1 MUX has two data inputs, one select input and one output. Under the common convention that S = 0 selects D₀ and S = 1 selects D₁:

| S   | Output |
| --- | ------ |
| 0   | D₀     |
| 1   | D₁     |

The Boolean expression is:

\[
Y = S'D_0 + SD_1
\]

> [!example] Let S = 1, D₀ = 0 and D₁ = 1. Then \(Y = 0 \cdot 0 + 1 \cdot 1 = 1\), so D₁ is passed to the output. If S = 0, the output would equal D₀ regardless of D₁.

**4-to-1 MUX:** with select bits S₁S₀, the selected input is D₀ for 00, D₁ for 01, D₂ for 10 and D₃ for 11:

\[
Y = S_1'S_0'D_0 + S_1'S_0D_1 + S_1S_0'D_2 + S_1S_0D_3
\]

> [!note] Always check the order of select bits against the diagram. Some lecture diagrams label the select pins in the opposite order or reverse the data-input convention; the truth table resolves the difference.

### 13. Implementing a Boolean function with a MUX

A 4-to-1 MUX can implement a three-variable function by using two variables as select lines and connecting each data input to 0, 1, the remaining variable C, or its complement C′.

> [!example] \(F(A,B,C) = \Sigma m(1,2,6,7)\). Choose A and B as select lines. Group minterms in pairs for each AB combination:

| AB  | Minterms (C = 0, C = 1) | F values | MUX data input |
| --- | ----------------------- | -------- | -------------- |
| 00  | m₀, m₁                  | 0, 1     | D₀ = C         |
| 01  | m₂, m₃                  | 1, 0     | D₁ = C′        |
| 10  | m₄, m₅                  | 0, 0     | D₂ = 0         |
| 11  | m₆, m₇                  | 1, 1     | D₃ = 1         |

Connect A and B to the select lines in that order, with AB = 00 selecting D₀. The MUX output then reproduces the required function.

### 14. Demultiplexer: trace the selected output

A 1-to-4 DEMUX has one data input D, two select inputs S₁, S₀ and four outputs:

\[
Y_0 = DS_1'S_0', \quad Y_1 = DS_1'S_0, \quad Y_2 = DS_1S_0', \quad Y_3 = DS_1S_0
\]

> [!example] If D = 1 and S₁S₀ = 10, then Y₂ = 1 and Y₀ = Y₁ = Y₃ = 0. If D = 0, all four outputs are 0 regardless of the select code.

The key distinction is that a MUX **selects** one of many data inputs to a single output, while a DEMUX **routes** one data input to one of many outputs.

### 15. Seven-segment display: read the output pattern

The seven segments are conventionally labelled a (top), b (upper-right), c (lower-right), d (bottom), e (lower-left), f (upper-left) and g (middle). To display a decimal digit, the decoder activates the required combination.

For example, digit 4 uses segments b, c, f and g. Digit 3 uses a, b, c, d and g. Digit 8 uses all seven segments.

The logic level that lights a segment depends on the display type:

- **Common cathode:** the cathodes share ground; a HIGH on a segment anode turns that segment ON.
- **Common anode:** the anodes share the positive supply; a LOW on a segment cathode turns that segment ON.

Do not assume every decoder has the same output polarity. Check both the display type and the decoder IC datasheet. A current-limiting resistor is required for each LED segment unless the driver circuit explicitly provides current limiting.

### 16. Exam-answer structures

**Question: Explain the difference between combinational and sequential circuits.**

- A combinational circuit has no memory; its output depends only on the present input combination.
- A sequential circuit contains memory elements; its output may depend on present inputs and the stored previous state.
- Examples: combinational — adder, decoder, MUX, comparator; sequential — flip-flop, register, counter.

**Question: Explain how four full-adders add two 4-bit numbers.**

Connect four full-adders in cascade. Apply A₀ and B₀ to the least-significant full-adder and set its carry-in to 0. Connect each stage's carry-out to the next more-significant stage's carry-in. The four sum outputs form S₃S₂S₁S₀, and the last carry-out is C₄. The arrangement is a 4-bit ripple-carry adder.

**Question: State two advantages and one limitation of a decoder.**

- It generates a unique output selection for each input code.
- It is useful for memory address selection and implementing Boolean functions.
- As the number of inputs grows, the number of outputs and internal logic grows rapidly; fan-out and loading must be considered.

**Question: Compare MUX and DEMUX.**

A MUX is a data selector: many inputs are routed to one output. A DEMUX is a data distributor: one input is routed to one selected output. A MUX is commonly used for many-to-one data selection or parallel-to-serial routing; a DEMUX is used for one-to-many routing or serial-to-parallel distribution.

### 17. Practice questions

Try these before checking the answers.

1. State the defining property of a combinational circuit.
2. Write the Sum and Carry equations for a half-adder.
3. A full-adder has A = 1, B = 1 and carry-in = 0. Find Sum and carry-out.
4. Calculate 1010₂ + 0111₂.
5. State the difference between a half-subtractor and a full-subtractor.
6. Use two's complement to calculate 1001₂ − 0011₂ using four bits.
7. Compare 11001₂ and 10111₂.
8. For a 3-to-8 active-HIGH decoder, which output is active when the input is 011?
9. What problem does a priority encoder solve?
10. A 4-to-1 MUX uses S₁S₀ = 11. Which data input is selected?
11. For a 1-to-4 DEMUX, D = 1 and S₁S₀ = 01. Which output is active?
12. Which segments are ON to display digit 0?

<details>
<summary>Answer key</summary>

1. Its output depends only on the present combination of inputs; it has no memory of previous input states.
2. \(S = A \oplus B\), \(C = AB\).
3. Total = 2, so Sum = 0 and carry-out = 1.
4. \(1010_2 + 0111_2 = 10001_2\) (10 + 7 = 17).
5. A half-subtractor has no borrow-in; a full-subtractor accepts borrow-in as a third input.
6. \(1001 + \overline{0011} + 1 = 1001 + 1100 + 1 = 10110\). Keep four result bits: 0110₂, with a carry-out. In unsigned arithmetic, 9 − 3 = 6.
7. 11001₂ > 10111₂ because the first differing bit from the left is 1 in the first number and 0 in the second (25 > 23).
8. 011₂ = 3, so Y₃ is active.
9. It ensures that when multiple inputs are active, only the highest-priority input determines the encoded output.
10. D₃.
11. Y₁.
12. Segments a, b, c, d, e and f (all except g).

</details>

### 18. Final checklist before an examination

- Can I distinguish combinational from sequential logic?
- Can I write and interpret a truth table?
- Can I derive the half-adder and full-adder equations?
- Can I trace carries through a ripple-carry adder?
- Can I explain why carry look-ahead is faster?
- Can I distinguish carry from overflow in signed arithmetic?
- Can I use two's complement for subtraction?
- Can I explain partial products in binary multiplication?
- Can I compare binary numbers from the MSB?
- Can I write the minterm outputs of a decoder?
- Can I explain why a simple encoder fails when multiple inputs are active?
- Can I distinguish MUX from DEMUX and write their equations?
- Can I implement a Boolean function using a decoder or MUX?
- Can I distinguish common-anode from common-cathode displays?
- Can I identify the purpose of the major 74xx and CD4xxx ICs in the course reference?

## Additional Syllabus Coverage: Physical Gate Properties and Timing {#t8-gate-properties}

> [!source] Course-outline connection: The official IFT 211 outline includes the physical properties of gates: fan-in, fan-out, propagation delay, timing diagrams and tri-state drivers. These ideas describe how logic circuits behave when implemented using real electronic devices.

### Fan-in

> [!def] **Fan-in:** the maximum number of inputs that a logic gate is designed to accept.

For example, a 2-input AND gate has a fan-in of 2, while a 4-input AND gate has a fan-in of 4.

- A gate with a larger fan-in can combine more input signals in one logic operation.
- A gate cannot accept an unlimited number of inputs.
- When a required function has more inputs than the available gate supports, the logic may need to be implemented using multiple gates.

### Fan-out

> [!def] **Fan-out:** the maximum number of standard logic-gate inputs that the output of a gate can drive reliably while maintaining valid logic levels.

A gate output may be connected to several other gate inputs. However, each connected input places an electrical load on the output.

- If the load is too large, the output voltage may fail to remain within the valid HIGH or LOW range.
- The allowed fan-out depends on the logic family and the electrical characteristics of the devices.
- A buffer may be used when one output must drive more loads than it can reliably support.

Do not confuse fan-in and fan-out:

| Property | Meaning                                                   |
| -------- | --------------------------------------------------------- |
| Fan-in   | Number of inputs accepted by a gate.                      |
| Fan-out  | Number of gate inputs that one output can drive reliably. |

### Propagation delay

> [!def] **Propagation delay:** the time taken for a change at a logic-gate input to produce the corresponding change at its output.

A real logic gate does not respond instantaneously. When its input changes, the output takes a small amount of time to reach its new logic level.

Two commonly specified delays are:

- \(t\_{PLH}\): propagation delay when the output changes from LOW to HIGH.
- \(t\_{PHL}\): propagation delay when the output changes from HIGH to LOW.

The exact values depend on the logic device, supply conditions, temperature and output loading.

In a circuit containing several gates in series, the delays of the gates along a signal path contribute to the total path delay. The longest relevant path is often called the critical path.

### Why propagation delay matters in combinational circuits

1. An input changes.
2. The change travels through the connected gates.
3. Each gate takes some time to respond.
4. The output eventually settles to the correct value.

Therefore, a combinational circuit has no memory, but it still has physical timing behaviour.

### Timing diagrams

> [!def] **Timing diagram:** a graphical representation showing how digital signals change between logic LOW and logic HIGH over time.

A timing diagram helps show the relationship between input changes and output responses.

When reading a timing diagram:

1. Read time from left to right.
2. Identify the HIGH and LOW levels of each signal.
3. Note the instant at which an input changes.
4. Allow for propagation delay before expecting the output to change.
5. Compare the resulting output with the circuit's truth table or Boolean expression.

For a simple AND gate, the output is HIGH only while both inputs are HIGH. In a real timing diagram, the output transition occurs after the gate's propagation delay.

### Glitches and hazards

When different signal paths have different propagation delays, a combinational circuit may briefly produce an unwanted output pulse while the inputs are changing. Such a temporary unwanted pulse is commonly called a glitch.

A glitch does not necessarily mean that the Boolean expression is wrong. It can occur because the physical signals do not reach all gates at exactly the same time.

- Unequal path delays can cause temporary output changes.
- A timing diagram can help reveal these changes.
- Circuit design and implementation must account for delays where a brief incorrect pulse could affect another circuit.

### Tri-state drivers

> [!def] **Tri-state driver:** a digital output circuit that can produce logic 0, logic 1, or a high-impedance state, commonly written as Z.

The three output states are:

| State | Meaning                                                                                                   |
| ----- | --------------------------------------------------------------------------------------------------------- |
| 0     | Logic LOW                                                                                                 |
| 1     | Logic HIGH                                                                                                |
| Z     | High impedance; the output is electrically disconnected from the line for practical bus-sharing purposes. |

The high-impedance state allows multiple devices to share a common bus, provided that only the intended device is enabled to drive the bus at a time.

### Why tri-state drivers are useful

- They allow several devices to connect to a shared data bus.
- A device can release the bus when it is not selected.
- They help prevent two enabled outputs from trying to drive the same bus to conflicting logic levels.

**Important:** Z is not an ordinary Boolean 0 or 1. It represents a high-impedance output condition.

### Quick comparison

| Term              | What it describes        | Main question                               |
| ----------------- | ------------------------ | ------------------------------------------- |
| Fan-in            | Gate input capacity      | How many inputs can this gate accept?       |
| Fan-out           | Output driving capacity  | How many gate inputs can this output drive? |
| Propagation delay | Response time            | How long does the output take to respond?   |
| Timing diagram    | Signal changes over time | When do the inputs and outputs change?      |
| Tri-state driver  | Output operating state   | Can the output be 0, 1 or high impedance?   |

## Additional Design Checks for Combinational Circuits {#t8-design-checks}

Before accepting a combinational design, check the following:

1. **Input and output definitions:** every variable should have a clear meaning.
2. **Truth-table completeness:** for \(n\) input variables, confirm that the table contains \(2^n\) input combinations unless the specification explicitly excludes some combinations.
3. **Boolean-expression correctness:** substitute selected input combinations to verify that the expression produces the required outputs.
4. **Gate implementation:** confirm that each gate connection implements the stated expression.
5. **Output polarity:** identify whether the circuit uses active-HIGH or active-LOW outputs.
6. **Propagation delay:** consider the time required for the output to settle.
7. **Fan-out and loading:** check whether a gate output is expected to drive too many inputs.
8. **Enable conditions:** for decoders, multiplexers and tri-state devices, check whether the enable signal is active-HIGH or active-LOW.
9. **Practical verification:** compare the completed logic diagram against the original truth table.

## Topic 8: Consolidated Formula Sheet {#t8-formula-sheet}

| Circuit                             | Formula                                                   |
| ----------------------------------- | --------------------------------------------------------- |
| Half-adder Sum                      | \(S = A \oplus B\)                                        |
| Half-adder Carry                    | \(C = AB\)                                                |
| Full-adder Sum                      | \(S = A \oplus B \oplus C\_{in}\)                         |
| Full-adder Carry                    | \(C*{out} = AB + AC*{in} + BC\_{in}\)                     |
| Full-adder Carry (factored)         | \(C*{out} = AB + C*{in}(A \oplus B)\)                     |
| Half-subtractor Difference          | \(D = X \oplus Y\)                                        |
| Half-subtractor Borrow              | \(B = X'Y\)                                               |
| Full-subtractor Difference          | \(D = X \oplus Y \oplus B\_{in}\)                         |
| Full-subtractor Borrow              | \(B*{out} = X'Y + (X \oplus Y)'B*{in}\)                   |
| Adder-subtractor B input            | \(B_i^\* = B_i \oplus M\)                                 |
| Adder-subtractor initial carry      | \(C_0 = M\)                                               |
| Two's-complement subtraction        | \(A - B = A + B' + 1\)                                    |
| Carry generate                      | \(G_i = A_iB_i\)                                          |
| Carry propagate                     | \(P_i = A_i \oplus B_i\)                                  |
| Carry look-ahead relation           | \(C\_{i+1} = G_i + P_iC_i\)                               |
| Carry look-ahead sum                | \(S_i = P_i \oplus C_i\)                                  |
| 1-bit comparator greater            | \(A>B = AB'\)                                             |
| 1-bit comparator equal              | \(A=B = (A \oplus B)'\)                                   |
| 1-bit comparator less               | \(A<B = A'B\)                                             |
| 2-to-1 MUX                          | \(Y = S'D_0 + SD_1\)                                      |
| 4-to-1 MUX                          | \(Y = S_1'S_0'D_0 + S_1'S_0D_1 + S_1S_0'D_2 + S_1S_0D_3\) |
| Number of decoder outputs (maximum) | \(2^n\) for \(n\) input lines                             |
| Number of MUX data inputs           | \(2^n\) for \(n\) select lines                            |
| Number of DEMUX outputs             | \(2^n\) for \(n\) select lines                            |

## Final Topic 8 Examination Checklist {#t8-final-checklist}

- [ ] Define a combinational logic circuit and distinguish it from a sequential circuit.
- [ ] Explain the three ways of specifying a combinational circuit.
- [ ] Apply the combinational-circuit design procedure.
- [ ] Construct and interpret truth tables.
- [ ] Derive half-adder and full-adder expressions.
- [ ] Explain how two half-adders and an OR gate form a full-adder.
- [ ] Explain and calculate using a ripple-carry adder.
- [ ] Explain the purpose and operation of a carry look-ahead adder.
- [ ] Distinguish unsigned carry-out from signed overflow.
- [ ] Derive half-subtractor and full-subtractor expressions.
- [ ] Perform subtraction using two's complement.
- [ ] Explain binary multiplication using partial products.
- [ ] Design and interpret 1-bit and multi-bit comparators.
- [ ] Explain decoder operation, enable inputs and active-LOW outputs.
- [ ] Implement a Boolean function using a decoder.
- [ ] Distinguish simple encoders from priority encoders.
- [ ] Explain MUX operation and implement a Boolean function using a MUX.
- [ ] Distinguish a MUX from a DEMUX.
- [ ] Explain BCD-to-7-segment decoding and common-anode/common-cathode displays.
- [ ] Identify the functions of the important digital logic ICs in the course reference.
- [ ] Define fan-in, fan-out and propagation delay.
- [ ] Interpret a timing diagram.
- [ ] Explain the purpose of a tri-state driver.
