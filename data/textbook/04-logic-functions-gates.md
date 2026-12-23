## 1.9 Binary Logic {#m1-9}

> [!source] **Mano & Ciletti, Section 1.9** · book p. 30 · PDF p. 48.

> [!def] **Binary logic:** a system of **binary variables** (each can only be 1 or 0) and **logical operations** on them. The three basic operations are **AND, OR and NOT**. It is equivalent to an algebra called **Boolean algebra** (Chapter 2).

- Variables are letters (A, B, C, x, y, z …); each has **two and only two** values, 1 and 0 (other names: true/false, yes/no).

| Operation | Written | Meaning |
|---|---|---|
| **AND** | x · y = z or xy = z | z = 1 **only if** x = 1 **and** y = 1 |
| **OR** | x + y = z | z = 1 if x = 1 **or** y = 1 (or both) |
| **NOT** | x' = z (or x̄) | z is what x is **not** – the **complement** (1 → 0, 0 → 1) |

- AND is shown by a **dot** or by **no operator** (xy); OR by a **plus**; NOT by a **prime** (or an overbar).

> [!exam] AND and OR look like multiplication and addition (they even use the same symbols), but binary logic is **not** binary arithmetic. An arithmetic variable can have many digits; a logic variable is **always 1 or 0**. In arithmetic **1 + 1 = 10** ("one plus one is two"); in binary logic **1 + 1 = 1** ("one OR one is one").

### Truth tables (Table 1.8)

> [!def] **Truth table:** a table of **all possible combinations** of the variables, showing the result of the operation for each.

| x | y | x · y | x + y | x' |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

### Logic gates and signals

> [!def] **Logic gates:** electronic circuits that operate on one or more input signals to produce an output signal.

- Real signals are analog voltages over a continuous range (e.g. 0 to 3 V), but a digital system reads them as either **0 or 1**. The book's example: **logic 0 = 0 V, logic 1 = 3 V**, and each level has an **acceptable range** (Fig. 1.3). Inputs accept signals within the allowed range; outputs give signals within the specified range. The region in between is crossed **only during a state transition**.
- Gates are blocks of hardware that produce a logic-1 or logic-0 output when their input requirements are met. Symbols: Fig. 1.4 (AND, OR, NOT/inverter).
- **Timing diagrams** (Fig. 1.5) show signals over time – horizontal axis = time, vertical = voltage level (low = 0, high = 1). Real transitions are quick but not instantaneous.

**Fig. 1.5 – input–output signals**

| x | 0 | 1 | 1 | 0 | 0 |
|---|---|---|---|---|---|
| y | 0 | 0 | 1 | 1 | 0 |
| AND: x · y | 0 | 0 | 1 | 0 | 0 |
| OR: x + y | 0 | 1 | 1 | 1 | 0 |
| NOT: x' | 1 | 0 | 0 | 1 | 1 |

- The NOT gate is called an **inverter** because its output **inverts the logic sense** of its input.
- AND and OR gates can have **more than two inputs**: a 3-input AND gives 1 only if all three inputs are 1; a 4-input OR gives 0 only if all four are 0.

## 2.7 Other Logic Operations {#m2-7}

> [!source] **Mano & Ciletti, Section 2.7** · book p. 58 · PDF p. 76.

- With n variables there are **2^(2ⁿ)** Boolean functions, so with 2 variables there are **16**. AND and OR are only 2 of them.

**Table 2.7 – truth tables of the 16 functions of two variables**

| x | y | F₀ | F₁ | F₂ | F₃ | F₄ | F₅ | F₆ | F₇ | F₈ | F₉ | F₁₀ | F₁₁ | F₁₂ | F₁₃ | F₁₄ | F₁₅ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |

- The 16 functions are simply the 16 possible output columns. Table 2.8 groups them:
  1. **Two constants** (0 and 1).
  2. **Four unary functions:** complement (x', y') and transfer (x, y).
  3. **Ten binary functions** that define **eight operations**: AND, OR, **NAND, NOR**, exclusive-OR, equivalence, **inhibition** and **implication**.

**Table 2.8 – Boolean expressions for the 16 functions** (simplified to the fewest literals)

| Function | Operator symbol | Name | Comment |
|---|---|---|---|
| F₀ = 0 | | Null | binary constant 0 |
| F₁ = xy | x · y | **AND** | x and y |
| F₂ = xy' | x/y | **Inhibition** | x, but not y |
| F₃ = x | | Transfer | x |
| F₄ = x'y | y/x | Inhibition | y, but not x |
| F₅ = y | | Transfer | y |
| F₆ = xy' + x'y | x ⊕ y | **Exclusive-OR** | x or y, but not both |
| F₇ = x + y | x + y | **OR** | x or y |
| F₈ = (x + y)' | x ↓ y | **NOR** | not-OR |
| F₉ = xy + x'y' | (x ⊕ y)' | **Equivalence** | x equals y |
| F₁₀ = y' | y' | Complement | not y |
| F₁₁ = x + y' | x ⊂ y | **Implication** | if y, then x |
| F₁₂ = x' | x' | Complement | not x |
| F₁₃ = x' + y | x ⊃ y | Implication | if x, then y |
| F₁₄ = (xy)' | x ↑ y | **NAND** | not-AND |
| F₁₅ = 1 | | Identity | binary constant 1 |

- Of the new operator symbols, only **⊕ (exclusive-OR)** is in common use (^ is also used, e.g. x^y).
- **Transfer:** the variable passes through the gate **unchanged**.
- **Inhibition and implication** are used by logicians but **seldom in computer logic**. AND, OR, and the other four (**NAND, NOR, XOR, equivalence**) are used widely.
- **NOR** = complement of OR ("not-OR"); **NAND** = complement of AND ("not-AND").
- **XOR** is like OR but **excludes** both = 1; it is 1 only when x and y **differ** (sometimes called the **binary difference** operator).
- **Equivalence** is 1 when x and y are **equal**. XOR (F₆) and equivalence (F₉) are **complements**, so equivalence is called **exclusive-NOR (XNOR)**.
- Boolean algebra could have started with NOR (↓) and defined AND, OR, NOT from it; AND/OR/NOT are used because they are familiar everyday ideas, and Huntington's postulates show the **duality** of + and ·.

## 2.8 Digital Logic Gates {#m2-8}

> [!source] **Mano & Ciletti, Section 2.8** · book p. 60 · PDF p. 78.

Boolean functions are written with AND, OR and NOT, so those gates are the easiest to use, but other gates are of practical interest. Which of the 16 functions become standard gates depends on (1) how easy and cheap the gate is to build, (2) whether it can be extended to more inputs, (3) basic properties such as commutativity and associativity, and (4) whether it can implement Boolean functions alone or with other gates.

- Of the 16, **two are constants** and **four are repeated**, leaving **10 candidates**.

- **Inhibition and implication** are **not commutative or associative**, so they are **not** used as standard gates.
- The **eight standard gates** (Fig. 2.5): **AND, OR, inverter (NOT), buffer, NAND, NOR, exclusive-OR (XOR), exclusive-NOR (XNOR / equivalence)**.

| Gate | Function |
|---|---|
| AND | F = xy |
| OR | F = x + y |
| Inverter | F = x' |
| **Buffer** | F = x (transfer – no logic change; used to **amplify** the signal) |
| NAND | F = (xy)' |
| NOR | F = (x + y)' |
| XOR | F = xy' + x'y = x ⊕ y |
| XNOR | F = xy + x'y' = (x ⊕ y)' |

> [!def] **Buffer:** a gate (a triangle symbol) that produces the **transfer** function F = x. It performs no logic operation but is used for **power amplification** of the signal – equivalent to **two inverters in cascade**.

- The small circle on an inverter's output (a **bubble**) means **logic complement**. NAND = AND symbol + bubble; NOR = OR symbol + bubble. XOR = OR symbol with an extra curved line on the input side; XNOR = XOR symbol + bubble.

> [!exam] **NAND and NOR gates are far more popular than AND and OR gates**, because they are **easily built with transistor circuits** and digital circuits are **easily implemented** with them.

### Extension to multiple inputs

- A gate can be extended to many inputs if its operation is **commutative and associative**. AND and OR are both, so 3-input AND = xyz.
- All gates except the inverter and buffer can have more than two inputs.
- OR: x + y = y + x (**commutative**) and (x + y) + z = x + (y + z) = x + y + z (**associative**) – inputs can be swapped and extended.
- **NAND and NOR are commutative but not associative** (Fig. 2.6):
  - (x ↓ y) ↓ z = [(x + y)' + z]' = (x + y)z' = **xz' + yz'**
  - x ↓ (y ↓ z) = [x + (y + z)']' = x'(y + z) = **x'y + x'z**
- So a multiple-input NOR/NAND is **defined** as a complemented OR/AND (Fig. 2.7): **x ↓ y ↓ z = (x + y + z)'** and **x ↑ y ↑ z = (xyz)'**.
- In cascaded NAND/NOR circuits, use the correct parentheses. Fig. 2.7(c): **F = [(ABC)'(DE)']' = ABC + DE** (by DeMorgan) – a sum of products can be built with NAND gates.
- **XOR and XNOR** are commutative and associative and can be extended, but multi-input XOR gates are **uncommon in hardware** (even a 2-input XOR is usually built from other gates). XOR is an **odd function**: 1 when the inputs have an **odd number of 1s**. A 3-input XOR is normally built by **cascading two 2-input gates** (Fig. 2.8):

| x | y | z | F = x ⊕ y ⊕ z |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

### Positive and negative logic

> [!def] **Positive logic:** the **high** voltage level (H) represents **logic 1**. **Negative logic:** the **low** level (L) represents logic 1.

- The names are a little misleading – both signals may be positive or both negative. What matters is the **assignment of logic values to the relative levels**, not the actual voltages. Hardware gates are defined in H and L; the user chooses the polarity.

**Fig. 2.10 – one physical gate (H = 3 V, L = 0 V):**

| x | y | z (physical) | Positive logic (H = 1) | Negative logic (L = 1) |
|---|---|---|---|---|
| L | L | L | 0 0 → 0 | 1 1 → 1 |
| L | H | L | 0 1 → 0 | 1 0 → 1 |
| H | L | L | 1 0 → 0 | 0 1 → 1 |
| H | H | H | 1 1 → 1 | 0 0 → 0 |
| | | | = **AND** | = **OR** |

- So the **same physical gate** is a **positive-logic AND** or a **negative-logic OR**. In negative-logic symbols, small triangles (**polarity indicators**) mark the terminals.
- Changing polarity swaps 1s and 0s on all inputs and outputs, which gives the **dual** of the function: AND becomes OR and vice versa.
- The book (and this course) assumes **positive logic**.

## 2.9 Integrated Circuits {#m2-9}

> [!source] **Mano & Ciletti, Section 2.9** · book p. 66 · PDF p. 84.

> [!def] **Integrated circuit (IC):** made on a die of silicon semiconductor crystal, called a **chip**, containing the electronic components for digital gates. The gates are connected inside the chip; the chip is mounted in a **ceramic or plastic** container with connections welded to external **pins**.

- Packages have from **14 pins** (small IC) to **several thousand**. Each IC has a **numeric designation** printed on it; vendors publish data books, catalogues and websites describing their ICs.

### Levels of integration

| Level | Size |
|---|---|
| **SSI** (small-scale) | several **independent** gates, inputs/outputs connected straight to the pins – usually **fewer than 10** gates (limited by the number of pins) |
| **MSI** (medium-scale) | about **10 to 1,000** gates; specific elementary operations – decoders, adders, multiplexers (Ch. 4), registers, counters (Ch. 6) |
| **LSI** (large-scale) | **thousands** of gates – processors, memory chips, programmable logic devices (Ch. 7) |
| **VLSI** (very large-scale) | **millions** of gates – large memory arrays, complex microcomputer chips. Small size and low cost have **revolutionised** computer design |

### Digital logic families

> [!def] **Digital logic family:** the circuit technology an IC belongs to. Each family has its own **basic circuit** – a **NAND, NOR or inverter** gate – and is usually named after the components used to build it.

| Family | Known for |
|---|---|
| **TTL** (transistor–transistor logic) | in use for **50 years**; considered the standard |
| **ECL** (emitter-coupled logic) | **high-speed** operation |
| **MOS** (metal-oxide semiconductor) | high component **density** |
| **CMOS** (complementary MOS) | **low power consumption** – digital cameras, media players, handheld devices. Low power is essential for VLSI, so **CMOS is now dominant**; TTL and ECL are declining |

### Parameters that compare logic families

| Parameter | Meaning |
|---|---|
| **Fan-out** | number of **standard loads** a gate's output can drive without impairing normal operation (a standard load = the current needed by one input of a similar gate in the same family) |
| **Fan-in** | number of inputs available on a gate |
| **Power dissipation** | power the gate consumes from the supply |
| **Propagation delay** | average transition delay for a signal to travel from input to output (e.g. an inverter's output changes some time after its input). **Operating speed is inversely proportional** to it |
| **Noise margin** | the largest noise voltage that can be added to an input without causing an unwanted output change |

### Computer-aided design of VLSI circuits

- ICs with submicron features are made by **projecting light patterns onto silicon wafers** coated with photoresist; exposed regions are implanted with **dopant atoms** to create transistors.
- Design translates a **functional specification** (what the circuit must do) into a **physical specification** (how it is built in silicon).
- Circuits with millions of transistors are almost impossible to design and verify without **computer-aided design (CAD)** tools – software that represents circuits and automates design. **Electronic design automation (EDA)** covers all phases of IC design, from **design entry** (e.g. a schematic) to the **photomask** database.
- Physical options: **ASIC** (application-specific IC), **FPGA**, **PLD**, or **full-custom IC** – each with its own CAD tools and market niche.
- **Schematic capture (entry):** drawing circuit diagrams on screen from a component library; the logic and timing are verified with a **logic simulator** (text or waveform output).
- **HDL:** like a programming language but for hardware; describes functionality and structure in text, can be **abstract** (no specific hardware), is **simulated** before fabrication, and is turned into logic by **synthesis tools**. **Verilog and VHDL** are IEEE standards.

## Chapter Summary {#m4-summary}

- Binary logic: binary variables + AND, OR, NOT; 1 + 1 = 1 in logic.
- Truth table lists every combination. Logic 0/1 are voltage ranges (e.g. 0 V / 3 V).
- 2^(2ⁿ) functions of n variables → 16 functions of two variables (Tables 2.7, 2.8); inhibition and implication are not standard gates; XOR and XNOR are complements.
- Eight standard gates: AND, OR, NOT, buffer, NAND, NOR, XOR, XNOR.
- NAND/NOR are not associative; multi-input NAND/NOR are defined as complemented AND/OR. NAND/NOR are more popular than AND/OR. Multi-input XOR = odd function.
- Positive logic: H = 1 (assumed). ICs: SSI, MSI, LSI, VLSI; families TTL, ECL, MOS, CMOS; fan-out, fan-in, power, propagation delay, noise margin.
