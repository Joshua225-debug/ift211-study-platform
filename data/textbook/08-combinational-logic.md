## 4.1 Introduction {#m4-1}

> [!source] **Mano & Ciletti, Section 4.1** · book p. 125 · PDF p. 143.

Logic circuits for digital systems are either **combinational** or **sequential**.

> [!def] **Combinational circuit:** a circuit made of logic gates whose outputs at any time depend **only on the present combination of inputs**. Its operation can be described by a set of Boolean functions.

> [!def] **Sequential circuit:** a circuit that uses **storage elements** as well as logic gates. Its outputs depend on the inputs **and** on the state of the storage elements – and because that state depends on earlier inputs, the outputs depend on **past inputs** too. Its behaviour must be described by a **time sequence** of inputs and internal states. (Chapters 5 and 8.)

## 4.2 Combinational Circuits {#m4-2}

> [!source] **Mano & Ciletti, Section 4.2** · book p. 125 · PDF p. 143.

- A combinational circuit is an **interconnection of logic gates**. The gates react to their input values and produce outputs, turning the given input data into the required output data.
- **Block diagram (Fig. 4.1):** **n input variables** come from an external source → the combinational logic circuit → **m output variables** go to an external destination.
- Each input and output is physically an analog signal that is read as logic 1 or logic 0. (Logic simulators show only 0s and 1s.)
- Often the source and destination are **storage registers**. If the registers are included with the gates, the whole circuit must be treated as **sequential**.

> [!exam] For **n inputs** there are **2ⁿ** input combinations, and each combination gives one value for each output. So a combinational circuit can be described by:
> - a **truth table** listing the outputs for every input combination, or
> - **m Boolean functions**, one for each output, each written in terms of the n inputs.

### What this chapter does

The chapter uses Chapters 1–3 to build **systematic analysis and design procedures**, and gives a catalogue of important circuits. It covers three tasks: (1) **analyze** a given circuit, (2) **synthesize (design)** a circuit with a given behaviour, (3) write HDL models (not in your outline).

> [!def] **Standard components:** widely used combinational circuits available as integrated circuits – **adders, subtractors, comparators, decoders, encoders and multiplexers**. They come as **MSI** circuits and are also used as **standard cells** inside VLSI chips such as ASICs.

## 4.3 Analysis Procedure {#m4-3}

> [!source] **Mano & Ciletti, Section 4.3** · book p. 126 · PDF p. 144.

> [!def] **Analysis:** finding out **what function a given circuit performs**. It starts with a logic diagram and ends with a set of Boolean functions, a truth table, or an explanation of how the circuit works.

- If the diagram comes with a name or explanation, analysis just **verifies** that stated function.
- **First step:** make sure the circuit is **combinational, not sequential** – a combinational diagram has **no feedback paths or memory elements**.

> [!def] **Feedback path:** a connection from the output of one gate to the input of a second gate whose output forms part of the input to the first gate. Feedback paths mean the circuit is **sequential**.

### Procedure 1 – obtain the output Boolean functions

1. **Label** all gate outputs that depend only on the input variables (use meaningful symbols). Find the Boolean function for each.
2. **Label** the gates that depend on the inputs **and** previously labelled gates. Find their functions.
3. **Repeat** step 2 until the circuit outputs are reached.
4. By **repeated substitution**, write each output in terms of the input variables only.

### Book example – the circuit of Fig. 4.2 (inputs A, B, C; outputs F₁, F₂)

Gates that depend only on the inputs:

- **F₂ = AB + AC + BC**
- **T₁ = A + B + C**
- **T₂ = ABC**

Gates that depend on labelled gates:

- **T₃ = F₂'T₁**
- **F₁ = T₃ + T₂**

Substitution:

F₁ = T₃ + T₂ = F₂'T₁ + ABC
= (AB + AC + BC)'(A + B + C) + ABC
= (A' + B')(A' + C')(B' + C')(A + B + C) + ABC
= (A' + B'C')(AB' + AC' + BC' + B'C) + ABC
= **A'BC' + A'B'C + AB'C' + ABC**

Recognizing the result: F₁ and F₂ are exactly the **sum** and **carry** of a **full adder** (Section 4.5).

### Procedure 2 – truth table straight from the diagram

1. Count the inputs n; list all **2ⁿ** combinations (0 to 2ⁿ − 1).
2. **Label** the outputs of selected gates.
3. Find the truth table for gates that depend **only on the inputs**.
4. Continue with gates that depend on **previously found** columns until every output column is filled.

**Table 4.1 (for Fig. 4.2):**

| A | B | C | F₂ | F₂' | T₁ | T₂ | T₃ | F₁ |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 1 |

F₂ = 1 when two or three inputs are 1; T₁ is OR, T₂ is AND; T₃ = 1 when T₁ and F₂' are both 1; F₁ = 1 when T₂ or T₃ is 1. This matches the full-adder truth table.

> [!note] **Logic simulation** is another way to analyze a circuit, but it is impractical for finding a circuit's function because of the huge number of input patterns. It is very useful for **verifying** that a circuit matches its specification.

## 4.4 Design Procedure {#m4-4}

> [!source] **Mano & Ciletti, Section 4.4** · book p. 129 · PDF p. 147.

> [!def] **Design (synthesis) procedure:** going from the **specification** of the design objective to a **logic circuit diagram** (or a set of Boolean functions from which the diagram can be drawn).

1. From the specification, determine the required number of **inputs and outputs** and assign a **symbol** to each.
2. Derive the **truth table** that defines the required relationship between inputs and outputs.
3. Obtain the **simplified Boolean functions** for each output as a function of the inputs.
4. Draw the **logic diagram** and **verify** the design (by hand or by simulation).

- The truth table's input columns are the 2ⁿ binary numbers; the output columns come from the specification. The output functions give the **exact definition** of the circuit.
- Verbal specifications are **often incomplete** – a wrong interpretation gives a wrong truth table.
- Simplification can use algebra, maps or a computer program.

> [!exam] **Practical constraints** a real design must consider: number of **gates**, number of **inputs to a gate**, **propagation time** through the gates, number of **interconnections**, the **driving capability** of each gate (how many gates an output can feed), and other criteria for integrated circuits. Simplification usually starts with a standard form and then continues to meet other criteria.

### Code conversion example – BCD to excess-3

> [!def] **Code converter:** a circuit that makes two systems **compatible** even though each uses a **different binary code** for the same information.

- To convert code A to code B, the inputs supply code A's bit combinations and the outputs generate code B's.
- Each code uses 4 bits per decimal digit, so there are **4 inputs (A, B, C, D)** and **4 outputs (w, x, y, z)**.

**Table 4.2 – truth table for the code conversion**

| Decimal | A B C D (BCD) | w x y z (excess-3) |
|---|---|---|
| 0 | 0000 | 0011 |
| 1 | 0001 | 0100 |
| 2 | 0010 | 0101 |
| 3 | 0011 | 0110 |
| 4 | 0100 | 0111 |
| 5 | 0101 | 1000 |
| 6 | 0110 | 1001 |
| 7 | 0111 | 1010 |
| 8 | 1000 | 1011 |
| 9 | 1001 | 1100 |

- Only 10 of the 16 input combinations are listed. The other **six (1010–1111) are don't-cares** – they have no meaning in BCD and never occur – so the outputs for them may be 0 or 1, whichever is simpler.
- Each output gets its own K-map (Fig. 4.3) with don't-cares 10–15 marked X. For example, z has five 1s.

**Simplified SOP (from the maps):**

- **z = D'**
- **y = CD + C'D'**
- **x = B'C + B'D + BC'D'**
- **w = A + BC + BD**

**Multilevel version sharing gates** (algebraic manipulation):

- z = D'
- y = CD + C'D' = CD + (C + D)'
- x = B'C + B'D + BC'D' = B'(C + D) + BC'D' = B'(C + D) + B(C + D)'
- w = A + BC + BD = A + B(C + D)

The OR gate producing **C + D** is shared by three outputs (Fig. 4.4).

| Implementation | Gates (not counting input inverters) |
|---|---|
| Two-level SOP | 7 AND gates + 3 OR gates (needs inverters for B, C, D if only normal inputs exist) |
| Three-level (Fig. 4.4) | 4 AND gates + 4 OR gates + 1 inverter (needs inverters for B and D only) |

So the **three-level circuit needs fewer gates**, all with no more than two inputs.

## 4.5 Binary Adder–Subtractor {#m4-5}

> [!source] **Mano & Ciletti, Section 4.5** · book p. 133 · PDF p. 151.

The most basic arithmetic operation is adding two binary digits: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, **1 + 1 = 10**. When both the **augend** and **addend** bits are 1, the sum has two digits; the higher one is the **carry**, which is added to the next higher pair of bits.

> [!def] **Half adder:** a combinational circuit that adds **two bits**.
> **Full adder:** a combinational circuit that adds **three bits** (two significant bits and a previous carry).
> The names come from the fact that **two half adders can be used to build a full adder**.

> [!def] **Binary adder–subtractor:** a combinational circuit that performs **addition and subtraction** of binary numbers. The book builds it **hierarchically**: half adder → full adder → n-bit adder (n full adders in cascade) → add complementing circuits for subtraction.

### Half adder

Inputs: **x, y** (augend and addend bits). Outputs: **S** (sum) and **C** (carry).

**Table 4.3**

| x | y | C | S |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

- **S = x'y + xy'** (= x ⊕ y), **C = xy**
- Fig. 4.5: (a) in SOP form; (b) with an **XOR gate and an AND gate** – the form used to build a full adder from two half adders.

### Full adder

Adding n-bit numbers goes **bit by bit, right to left**, starting at the LSB. After the LSB, each position adds its two bits **plus the carry** from the previous position.

> [!def] **Full adder:** a combinational circuit that forms the arithmetic sum of **three bits**. Inputs: **x, y** (the two bits) and **z** (the carry from the lower position). Outputs: **S** and **C** – two outputs are needed because the sum of three bits ranges from 0 to 3.

**Table 4.4**

| x | y | z | C | S |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

- S = 1 when **only one input is 1 or all three are 1**; C = 1 when **two or three inputs are 1**.
- From the maps (Fig. 4.6): **S = x'y'z + x'yz' + xy'z' + xyz**, **C = xy + xz + yz**.
- The book notes that the bits are numbers to be added **and** Boolean variables in the truth table – two interpretations of the same signals.

**Full adder from two half adders and an OR gate (Fig. 4.8):**

S = z ⊕ (x ⊕ y) = z'(xy' + x'y) + z(xy' + x'y)' = z'(xy' + x'y) + z(xy + x'y') = xy'z' + x'yz' + xyz + x'y'z

C = z(xy' + x'y) + xy = xy'z + x'yz + xy

### Binary (ripple-carry) adder

> [!def] **Binary adder:** a circuit that produces the arithmetic sum of two binary numbers. It is made of **full adders connected in cascade**, with each **output carry connected to the input carry of the next** full adder.

- n-bit addition needs **n full adders** (input carry to the LSB fixed at **0**), or one half adder and n − 1 full adders.
- **Four-bit ripple-carry adder (Fig. 4.9):** C₀ is the input carry; it ripples through the full adders to the output carry C₄.

**Book example: A = 1011, B = 0011**

| Subscript i | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| Input carry Cᵢ | 0 | 1 | 1 | 0 |
| Augend Aᵢ | 1 | 0 | 1 | 1 |
| Addend Bᵢ | 0 | 0 | 1 | 1 |
| Sum Sᵢ | 1 | 1 | 1 | 0 |
| Output carry Cᵢ₊₁ | 0 | 0 | 1 | 1 |

**S = 1110.** Sum bits appear starting from the right as each previous carry is generated; all carries must be generated before the full sum is correct.

> [!note] Designing a 4-bit adder by the classical truth-table method would need **2⁹ = 512** rows (nine inputs). Cascading a standard function (the full adder) gives a simple design – this is called an **iterative** method.

### Carry propagation

- The total propagation time = gate propagation delay × number of gate levels.
- The **longest delay** is the carry rippling through all the full adders: S₃ is not correct until C₃ settles, which waits for C₂, which waits for C₁, and so on.
- In the full adder (Fig. 4.10), the carry from Cᵢ to Cᵢ₊₁ passes through **an AND gate and an OR gate – 2 gate levels**. So a 4-bit adder has **2 × 4 = 8** gate levels from C₀ to C₄, and an **n-bit adder has 2n gate levels**.
- Carry propagation time **limits the speed** of addition, and since other arithmetic is done by repeated additions, it is critical.
- Ways to reduce it: faster gates (limited), or more complex hardware – the most widely used technique is **carry lookahead**.

### Carry lookahead

> [!def] Define for each stage:
> - **Carry propagate: Pᵢ = Aᵢ ⊕ Bᵢ** – decides whether a carry **into** stage i passes **on** to stage i + 1.
> - **Carry generate: Gᵢ = AᵢBᵢ** – produces a carry of 1 when both bits are 1, **regardless** of the input carry.
>
> Then **Sᵢ = Pᵢ ⊕ Cᵢ** and **Cᵢ₊₁ = Gᵢ + PᵢCᵢ**.

Substituting each carry into the next:

- C₀ = input carry
- **C₁ = G₀ + P₀C₀**
- **C₂ = G₁ + P₁C₁ = G₁ + P₁G₀ + P₁P₀C₀**
- **C₃ = G₂ + P₂C₂ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀**

- Each carry is in **SOP form**, so it can be built with one level of AND gates and an OR gate (or two-level NAND) – the **carry lookahead generator** (Fig. 4.11).
- C₃ no longer waits for C₂ and C₁ – all carries are produced **at the same time**. The price is **extra hardware**.
- **Four-bit adder with carry lookahead (Fig. 4.12):** each sum uses two XOR gates (the first makes Pᵢ, the second makes Sᵢ) and an AND gate makes Gᵢ. All carries appear after **two gate levels**, so S₁ to S₃ have **equal propagation delay**.

### Binary subtractor

- A − B = A + (2's complement of B). The 2's complement = 1's complement + 1. The 1's complement is made with **inverters**, and the 1 is added through the **input carry**.
- **Subtractor circuit:** an adder with **inverters between each B input** and the full adder, and **C₀ = 1**. It computes A + B' + 1.
- For **unsigned** numbers this gives A − B if A ≥ B, or the 2's complement of (B − A) if A < B. For **signed** numbers it gives A − B, provided there is no overflow.

### Four-bit adder–subtractor (Fig. 4.13)

- One adder with an **XOR gate on each B input**. **Mode input M** goes to every XOR gate and to C₀.
- **M = 0:** B ⊕ 0 = B, C₀ = 0 → the circuit **adds** A + B.
- **M = 1:** B ⊕ 1 = B', C₀ = 1 → B is complemented and 1 is added → **A + 2's complement of B** (subtraction).

Signed-complement numbers use the **same** add/subtract rules as unsigned numbers, so **one hardware circuit** handles both; the programmer interprets the results.

### Overflow

> [!def] **Overflow:** when two n-digit numbers are added and the sum needs **n + 1 digits**. It matters in computers because a register has only n bits; many computers set a **flip-flop** when overflow happens so the user can check it.

- **Unsigned** numbers: overflow is detected by the **end carry** out of the most significant position.
- **Signed** numbers: the sign bit is part of the number and the end carry does **not** mean overflow. Overflow **cannot** occur if one number is positive and the other negative. It **may** occur if both are positive or both negative.

**Book example (8-bit registers, range −128 to +127):**

| | Carries | Result |
|---|---|---|
| +70 + 80 = +150 | 0 1 | 0 1000110 + 0 1010000 = **1 0010110** (sign bit wrongly 1) |
| −70 − 80 = −150 | 1 0 | 1 0111010 + 1 0110000 = **0 1101010** (sign bit wrongly 0) |

> [!exam] **Detecting overflow:** compare the **carry into** the sign-bit position with the **carry out** of it. If they are **not equal**, overflow has occurred. Apply the two carries to an **XOR gate**: output 1 = overflow. In Fig. 4.13 this is **V = C₃ ⊕ C₄**.
> - If the numbers are **unsigned**, the **C** output shows a carry after addition or a borrow after subtraction.
> - If they are **signed**, **V** shows overflow: V = 0 → the n-bit result is correct; V = 1 → the result needs n + 1 bits (the true sign bit was lost).

## 4.6 Decimal Adder {#m4-6}

> [!source] **Mano & Ciletti, Section 4.6** · book p. 144 · PDF p. 162.

- Computers and calculators that work directly in decimal represent digits in a binary code; the adder must accept and produce **coded decimal** numbers.
- A decimal adder needs at least **nine inputs and five outputs**: 4 bits for each of the two digits plus an input carry; 4 sum bits plus an output carry.
- The book's decimal adder uses **BCD**.

### BCD adder

- Each digit ≤ 9, so the sum ≤ 9 + 9 + 1 = **19**.
- Apply two BCD digits to a **4-bit binary adder**: its output, labelled **K** (carry), **Z₈, Z₄, Z₂, Z₁** (weights 8, 4, 2, 1), ranges from 0 to 19 (Table 4.5).
- If the binary sum is **≤ 1001**, the BCD result is the same – no correction.
- If the binary sum is **> 1001**, it is invalid BCD – **add 6 (0110)** to correct it and produce an output carry.

> [!exam] **Correction (and output carry) condition:** **C = K + Z₈Z₄ + Z₈Z₂**
> - K = 1 covers sums 16–19.
> - Sums 1010–1111 all have Z₈ = 1 and also Z₄ or Z₂ = 1 (this separates them from 1000 and 1001).

**BCD adder circuit (Fig. 4.14):** the top 4-bit adder adds the two digits and the input carry. When C = 0, nothing is added; when **C = 1, 0110 is added** through the bottom 4-bit adder. The carry from the bottom adder can be ignored (that information is already in C).

A decimal parallel adder for **n digits** needs **n BCD adder stages**, each output carry feeding the next stage's input carry.

## 4.7 Binary Multiplier {#m4-7}

> [!source] **Mano & Ciletti, Section 4.7** · book p. 146 · PDF p. 164.

- Binary multiplication works like decimal: multiply the multiplicand by **each multiplier bit** (starting from the LSB) to form **partial products**; shift each successive partial product **one place left**; **add** them.

### 2-bit × 2-bit multiplier (Fig. 4.15)

- Multiplicand **B₁B₀**, multiplier **A₁A₀**, product **C₃C₂C₁C₀**.
- Multiplying two bits gives 1 only if both are 1 – this is an **AND** operation, so partial products are made with **AND gates**.
- First partial product: B₁B₀ × A₀. Second: B₁B₀ × A₁, shifted left.
- The two partial products are added with **two half adders**. (Bigger multipliers need full adders.)
- The **LSB of the product (C₀ = A₀B₀)** comes straight from the first AND gate – it needs no adder.

### Larger multipliers

A multiplier bit is ANDed with each multiplicand bit in as many levels as there are multiplier bits. Each level's AND outputs are added to the previous partial product; the last level gives the product.

> [!exam] **For J multiplier bits and K multiplicand bits: J × K AND gates and (J − 1) K-bit adders, giving a product of (J + K) bits.**

**Book example – 4-bit × 3-bit (Fig. 4.16):** multiplicand B₃B₂B₁B₀ (K = 4), multiplier A₂A₁A₀ (J = 3) → **12 AND gates** and **two 4-bit adders**, product of **7 bits**.

## 4.8 Magnitude Comparator {#m4-8}

> [!source] **Mano & Ciletti, Section 4.8** · book p. 148 · PDF p. 166.

> [!def] **Magnitude comparator:** a combinational circuit that compares two numbers **A and B** and determines their relative magnitudes. The result is shown by three binary variables: **A > B, A = B, A < B**.

- A truth table for comparing two n-bit numbers has **2²ⁿ** rows – too big even for n = 3.
- Instead, the regular structure of the problem is used to design it with an **algorithm** (a finite set of steps that gives the solution).

### Four-bit comparator algorithm

A = A₃A₂A₁A₀ and B = B₃B₂B₁B₀ (most significant first).

**Equality:** the numbers are equal if every pair of bits is equal. The equality of each pair is an **XNOR** function:

**xᵢ = AᵢBᵢ + Aᵢ'Bᵢ'** for i = 0, 1, 2, 3 (xᵢ = 1 only if both bits are 1 or both are 0)

**(A = B) = x₃x₂x₁x₀** – an AND of all xᵢ.

**Greater / less:** compare pairs starting from the **most significant** position. If a pair is equal, move to the next lower pair. At the first unequal pair: if A's bit is 1 and B's is 0, **A > B**; if A's bit is 0 and B's is 1, **A < B**.

- **(A > B) = A₃B₃' + x₃A₂B₂' + x₃x₂A₁B₁' + x₃x₂x₁A₀B₀'**
- **(A < B) = A₃'B₃ + x₃A₂'B₂ + x₃x₂A₁'B₁ + x₃x₂x₁A₀'B₀**

The circuit (Fig. 4.17) reuses the x gates for all three outputs – a **multilevel** implementation with a **regular pattern**, easy to extend to more bits.

## 4.9 Decoders {#m4-9}

> [!source] **Mano & Ciletti, Section 4.9** · book p. 150 · PDF p. 168.

> [!def] **Decoder:** a combinational circuit that converts binary information from **n input lines** to a **maximum of 2ⁿ unique output lines**. Called an **n-to-m-line decoder** where m ≤ 2ⁿ. Its purpose is to generate the **2ⁿ (or fewer) minterms** of the n input variables – each input combination asserts a **unique** output.

- If the n-bit code has unused combinations, the decoder may have **fewer than 2ⁿ** outputs.
- "Decoder" is also used for other code converters, such as a **BCD-to-seven-segment decoder**.

### Three-to-eight-line decoder (Fig. 4.18)

- Three inverters provide the complemented inputs; **eight AND gates** each generate one minterm.
- Application: **binary-to-octal conversion**. More generally, it decodes **any 3-bit code** into eight outputs.

**Table 4.6**

| x y z | D₀ | D₁ | D₂ | D₃ | D₄ | D₅ | D₆ | D₇ |
|---|---|---|---|---|---|---|---|---|
| 000 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 001 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 010 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 011 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 100 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 101 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 110 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| 111 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

For every input combination, **seven outputs are 0 and one is 1** – the one that is the minterm of the input number.

### NAND decoders and enable inputs

- Some decoders use **NAND gates**: it is cheaper to generate the minterms in **complemented** form.
- Decoders include one or more **enable inputs** to control operation.

**Two-to-four-line decoder with enable, made with NAND gates (Fig. 4.19):**

| E | A | B | D₀ | D₁ | D₂ | D₃ |
|---|---|---|---|---|---|---|
| 1 | X | X | 1 | 1 | 1 | 1 |
| 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 1 | 0 |

- It has **complemented (active-low) outputs** and an **active-low enable**: it works when **E = 0**.
- Only **one output is 0** at a time – the selected minterm. When **E = 1** the circuit is **disabled**: no output is 0, no minterm is selected.
- In general, decoders may have complemented or uncomplemented outputs, and the enable may be active with 0 or 1. Some have several enables that must meet a logic condition.

### Decoder as a demultiplexer

> [!def] **Demultiplexer:** a circuit that receives information on a **single line** and directs it to **one of 2ⁿ output lines**, chosen by n **selection lines**.

- The decoder of Fig. 4.19 works as a **1-to-4-line demultiplexer** when **E is the data input** and **A, B are the selection inputs**. E.g. if AB = 10, D₂ equals the input E and all other outputs stay 1.
- Because the same circuit does both jobs, a decoder with enable is called a **decoder–demultiplexer**.

### Building larger decoders

**4 × 16 decoder from two 3 × 8 decoders (Fig. 4.20):** input **w** drives the enables.
- **w = 0:** the top decoder is enabled and gives minterms **0000–0111**; the bottom decoder's outputs are all 0.
- **w = 1:** the bottom decoder gives minterms **1000–1111**; the top one's outputs are all 0.

Enable inputs are a convenient way to **interconnect standard components** into a bigger function with more inputs and outputs.

### Combinational logic implementation with a decoder

- A decoder provides all **2ⁿ minterms** of n variables. Any Boolean function can be written as a sum of minterms, so a decoder plus an **external OR gate** for each output implements it.
- **Any combinational circuit with n inputs and m outputs can be built with one n-to-2ⁿ-line decoder and m OR gates.**

> [!exam] **Procedure:** express each output as a **sum of minterms** → choose a decoder that generates all the minterms → connect the decoder outputs listed for each function to that function's OR gate.

**Book example – full adder (Fig. 4.21):** from Table 4.4, **S(x, y, z) = Σ(1, 2, 4, 7)** and **C(x, y, z) = Σ(3, 5, 6, 7)**. Use a **3-to-8-line decoder**; the OR gate for S takes outputs 1, 2, 4, 7, and the OR gate for C takes outputs 3, 5, 6, 7.

**Practical notes from the book:**
- A function with k minterms can instead be written by its complement F' with **2ⁿ − k** minterms. If k > 2ⁿ/2, F' has fewer minterms – use a **NOR gate** on F's minterms; its output inverts the sum and gives F.
- If the decoder is made with **NAND gates** (active-low outputs, like Fig. 4.19), the external gates must be **NAND gates** instead of OR gates – a two-level NAND circuit implements a sum of minterms.

## 4.10 Encoders {#m4-10}

> [!source] **Mano & Ciletti, Section 4.10** · book p. 155 · PDF p. 173.

> [!def] **Encoder:** a digital circuit that performs the **inverse operation of a decoder**. It has **2ⁿ (or fewer) input lines** and **n output lines**; the outputs together give the **binary code of the input** that is active.

### Octal-to-binary encoder (Table 4.7)

Eight inputs (one per octal digit), three outputs, and it is assumed **only one input is 1 at a time**.

| Active input | x | y | z |
|---|---|---|---|
| D₀ | 0 | 0 | 0 |
| D₁ | 0 | 0 | 1 |
| D₂ | 0 | 1 | 0 |
| D₃ | 0 | 1 | 1 |
| D₄ | 1 | 0 | 0 |
| D₅ | 1 | 0 | 1 |
| D₆ | 1 | 1 | 0 |
| D₇ | 1 | 1 | 1 |

- **z = D₁ + D₃ + D₅ + D₇**
- **y = D₂ + D₃ + D₆ + D₇**
- **x = D₄ + D₅ + D₆ + D₇**

It can be built with **three OR gates**.

### Limitations

1. **Only one input may be active.** If D₃ and D₆ are both 1, the output is **111**, which is neither 3 nor 6. Fix: give the inputs a **priority** – with higher subscripts having higher priority, D₃ and D₆ together give **110** (6).
2. **All 0s** are output both when **D₀ = 1** and when **no input** is active. Fix: add **one more output** showing that at least one input is 1.

### Priority encoder

> [!def] **Priority encoder:** an encoder with a **priority function** – if two or more inputs are 1 at the same time, the input with the **highest priority** takes precedence.

**Table 4.8 – four-input priority encoder**

| D₀ | D₁ | D₂ | D₃ | x | y | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| X | 1 | 0 | 0 | 0 | 1 | 1 |
| X | X | 1 | 0 | 1 | 0 | 1 |
| X | X | X | 1 | 1 | 1 | 1 |

- **V** is the **valid bit indicator**: V = 1 when **one or more inputs are 1**; if all inputs are 0, V = 0 and x, y are don't-cares (not inspected).
- **X in the output columns** = don't-care. **X in the input columns** is a shorthand meaning "0 or 1" – e.g. X100 stands for 0100 and 1100 – so the table needs only five rows instead of 16.
- **Higher subscript = higher priority.** D₃ is highest: whenever D₃ = 1, xy = 11. D₂ gives 10 only if D₃ = 0, and so on.
- Each row with Xs stands for several minterms; e.g. XX10 (D₂ row) = 0010, 0110, 1010, 1110. The maps (Fig. 4.22) give:

**x = D₂ + D₃**
**y = D₃ + D₁D₂'**
**V = D₀ + D₁ + D₂ + D₃**

These are implemented in Fig. 4.23.

## 4.11 Multiplexers {#m4-11}

> [!source] **Mano & Ciletti, Section 4.11** · book p. 158 · PDF p. 176.

> [!def] **Multiplexer (MUX):** a combinational circuit that **selects** binary information from **one of many input lines** and directs it to a **single output line**. The choice is controlled by **selection lines**. Normally there are **2ⁿ input lines and n selection lines**.

### Two-to-one-line multiplexer (Fig. 4.24)

- Two data inputs I₀, I₁; one output Y; one selection line S.
- **S = 0:** the upper AND gate is enabled → **Y = I₀**. **S = 1:** the lower AND gate is enabled → **Y = I₁**.
- It acts like an **electronic switch** choosing between two sources. The block diagram is often a **wedge shape** labelled "MUX".

### Four-to-one-line multiplexer (Fig. 4.25)

| S₁ | S₀ | Y |
|---|---|---|
| 0 | 0 | I₀ |
| 0 | 1 | I₁ |
| 1 | 0 | I₂ |
| 1 | 1 | I₃ |

- Each input goes to one AND gate; S₁ and S₀ are **decoded** to pick one AND gate; the AND outputs go into **one OR gate**.
- Example: S₁S₀ = 10 → the I₂ AND gate has two inputs at 1 and the third at I₂; the other AND gates output 0; so Y = I₂.

> [!def] A multiplexer is also called a **data selector**. Its AND gates and inverters are really a **decoder** for the selection lines: a **2ⁿ-to-1 MUX = an n-to-2ⁿ decoder + 2ⁿ data inputs (one per AND gate) + one OR gate**. Its size is given by the number of data inputs; the n selection lines are implied.

- Like decoders, multiplexers may have an **enable input**: inactive → outputs disabled; active → normal MUX.

### Quadruple 2-to-1-line multiplexer (Fig. 4.26)

- Four 2-to-1 MUXes sharing one selection line S and one enable E – effectively selects **one of two 4-bit sets of data**.
- Output Yᵢ comes from Aᵢ or Bᵢ.

| E | S | Output Y |
|---|---|---|
| 1 | X | all 0s |
| 0 | 0 | A inputs |
| 0 | 1 | B inputs |

### Boolean function implementation with a MUX

- A MUX is essentially a **decoder with the OR gate built in**. The selection inputs generate the minterms, and the data inputs choose which minterms are included.
- Simple method: a function of n variables with a MUX that has **n selection inputs** and **2ⁿ data inputs** (one per minterm).
- **More efficient method:** use a MUX with **n − 1 selection inputs**:
  1. Connect the **first n − 1 variables** to the selection inputs.
  2. The **last variable** (say z) is used for the data inputs: each data input is **z, z', 1 or 0**.

**Book example: F(x, y, z) = Σ(1, 2, 6, 7) with a 4-to-1 MUX (Fig. 4.27).** x → S₁, y → S₀.

| x | y | z | F | |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | F = z → **I₀ = z** |
| 0 | 0 | 1 | 1 | |
| 0 | 1 | 0 | 1 | F = z' → **I₁ = z'** |
| 0 | 1 | 1 | 0 | |
| 1 | 0 | 0 | 0 | F = 0 → **I₂ = 0** |
| 1 | 0 | 1 | 0 | |
| 1 | 1 | 0 | 1 | F = 1 → **I₃ = 1** |
| 1 | 1 | 1 | 1 | |

This example shows all four possibilities.

> [!exam] **General procedure** for any function of n variables with a MUX of **n − 1 selection inputs and 2ⁿ⁻¹ data inputs:**
> 1. List the function in a **truth table**.
> 2. Apply the **first n − 1 variables** to the selection inputs (in order).
> 3. For each combination of the selection variables, express the output as a function of the **last variable**: it will be **0, 1, the variable, or its complement**.
> 4. Apply these values to the data inputs in the proper order.

**Second book example: F(A, B, C, D) = Σ(1, 3, 4, 11, 12, 13, 14, 15) with an 8-to-1 MUX (Fig. 4.28).** A → S₂, B → S₁, C → S₀ (A must go to S₂ so that A, B, C match S₂, S₁, S₀).

| A B C | Minterms (D = 0, 1) | F | Data input |
|---|---|---|---|
| 000 | 0, 1 | D | I₀ = **D** |
| 001 | 2, 3 | D | I₁ = **D** |
| 010 | 4, 5 | D' | I₂ = **D'** |
| 011 | 6, 7 | 0 | I₃ = **0** |
| 100 | 8, 9 | 0 | I₄ = **0** |
| 101 | 10, 11 | D | I₅ = **D** |
| 110 | 12, 13 | 1 | I₆ = **1** |
| 111 | 14, 15 | 1 | I₇ = **1** |

Logic 0 and 1 are fixed signals: in ICs, **0 = ground** and **1 = the power signal** (e.g. 3 V).

### Three-state gates

> [!def] **Three-state gate:** a digital circuit with **three states**: logic 1, logic 0, and a **high-impedance state**. In the high-impedance state (1) the output behaves like an **open circuit** (appears disconnected), (2) it has **no logic significance**, and (3) whatever is connected to the output is **not affected** by the gate's inputs.

- Three-state gates can do any logic (AND, NAND…), but the most common is the **three-state buffer** (Fig. 4.29): a buffer with a **control input** entering the bottom of the symbol.
  - **Control = 1:** output enabled → **Y = A** (normal buffer).
  - **Control = 0:** output disabled → **high impedance**, whatever the input.
- Because of the high-impedance state, **many three-state outputs can be wired together** to form a common line without loading problems (ordinary gates cannot be connected like this).

### Multiplexers made with three-state buffers (Fig. 4.30)

- **2-to-1 MUX:** two three-state buffers and an inverter; outputs tied together. Select = 0 → upper buffer enabled → Y = A. Select = 1 → lower buffer enabled → Y = B.
- **4-to-1 MUX:** four three-state buffers with outputs tied to one line. **Only one buffer may be active at a time**; the others must be in high impedance. A **decoder** drives the control inputs to guarantee this. When the decoder's enable is 0, all its outputs are 0, all buffers are disabled and the line is in high impedance. When enabled, the select inputs choose which buffer is active.

## Chapter Summary {#m8-summary}

- **Combinational:** outputs depend only on present inputs; **sequential:** also on stored state. n inputs → 2ⁿ rows; m outputs → m functions.
- **Analysis:** check no feedback → label gates → find functions → substitute (or build the truth table column by column). Fig. 4.2 is a full adder.
- **Design:** inputs/outputs → truth table → simplify → diagram and verify. BCD-to-excess-3: z = D', y = CD + C'D', x = B'C + B'D + BC'D', w = A + BC + BD.
- **Half adder** S = x ⊕ y, C = xy. **Full adder** S = x ⊕ y ⊕ z, C = xy + xz + yz = 2 half adders + OR.
- **Ripple-carry adder:** 2n gate levels of carry delay. **Carry lookahead:** Pᵢ = Aᵢ ⊕ Bᵢ, Gᵢ = AᵢBᵢ, Cᵢ₊₁ = Gᵢ + PᵢCᵢ.
- **Adder–subtractor:** XOR on B with M; M = 1 subtracts. Overflow **V = C₃ ⊕ C₄** (signed); C = carry/borrow (unsigned).
- **BCD adder:** add 0110 when C = K + Z₈Z₄ + Z₈Z₂.
- **Multiplier:** J × K AND gates, (J − 1) K-bit adders, J + K product bits.
- **Comparator:** xᵢ = XNOR; (A = B) = x₃x₂x₁x₀; compare from the MSB.
- **Decoder:** n → 2ⁿ minterms; enable; decoder–demultiplexer; cascade with enables; decoder + OR gates (or NAND gates for active-low) implements any function.
- **Encoder:** inverse of decoder; **priority encoder** x = D₂ + D₃, y = D₃ + D₁D₂', V = any input.
- **MUX:** 2ⁿ inputs, n selects; implement n-variable functions with n − 1 selects (data = 0, 1, z, z'). **Three-state buffers** allow outputs to share a line.
