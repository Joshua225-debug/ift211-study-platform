## Binary Logic and Logic Gates {#t4-gates-intro}

> [!source] **Sources:** topic notes _"Boolean Algebra in Digital Systems"_, _"Unit II – Boolean Algebra and Logic Gates"_ and _"Boolean Operations and Expressions"_; _DSD Unit 2 notes_ (unit2.pdf); Dr. Alamu's _Boolean Algebra_ slides; Mano & Ciletti Sections 1.9 and 2.8.

> [!def] **Boolean algebra (topic note):** a branch of algebra that deals with **binary variables and logical operations**. It is fundamental to the design and analysis of digital circuits because it gives a **formal framework** for expressing and manipulating the logic functions that digital systems are built on.

> [!def] **Binary logic (Mano 1.9):** is a system that consists of binary variables and a set of logical operations. Its variables take only **two discrete values**, 0 and 1, and its operations are governed by **Boolean Algebra**.

### Binary variables

> [!def] **Binary variables** are the most basic elements of Boolean algebra. They have only two possible values: **0 (false)** and **1 (true)** – also called LOW/HIGH, no/yes.

- They are used to **model the operation of switches, transistors or logic gates** in digital circuits.
- Variables are named with letters: A, B, C, x, y, z … Each has **two and only two** distinct values.
- A variable cannot take a value such as 2 or 5 in ordinary Boolean algebra. It must be either 0 or 1.

> [!def] **Variable (Unit II):** a symbol used to represent a logical quantity; any single variable can have a value of 1 or 0.

> [!def] **Complement:** the **inverse** of a variable, shown by a **bar over the variable** (Ā) or a **prime** (A'). If A = 1 then A' = 0; if A = 0 then A' = 1. Read as **"not A"** or **"A bar"**.

**Example:**

If A = 1:

A' = 0

If A = 0:

A' = 1

The complement always gives the opposite value. Therefore, complementing a variable twice returns the original variable:

(A')' = A

> [!def] **Literal:** a **variable or the complement of a variable** (A, B, A', B' are all literals).

**Simple explanation:** A literal is one appearance of a variable, either in its normal form or complemented form.

For example, in the expression:

F = AB + C'

The literals are A, B and C'.

### The three basic logical operations

| Operation | Symbols          | Definition                                                  | Read as   |
| --------- | ---------------- | ----------------------------------------------------------- | --------- |
| **AND**   | A · B, AB, A ∧ B | A binary operation that is **1 only if all operands are 1** | "A and B" |
| **OR**    | A + B, A ∨ B     | **1 if at least one operand is 1**                          | "A or B"  |
| **NOT**   | A', Ā, ¬A        | A **unary** operation that **inverts** its operand          | "not A"   |

**Understanding the three operations:**

- **AND:** think of two switches connected in series. Both switches must be closed for current to flow.
- **OR:** think of two switches connected in parallel. Either switch can be closed to complete the circuit.
- **NOT:** reverses the state. An input of 1 becomes 0, while an input of 0 becomes 1.

> [!exam] **Binary logic is not binary arithmetic (Mano).** In arithmetic, **1 + 1 = 10** ("one plus one equals two"); in binary logic, **1 + 1 = 1** ("one OR one equals one"). An arithmetic variable may have many digits; a logic variable is **always 0 or 1**.

**Why the symbols · and + are used (Dr. Alamu's slides):**

- In mathematics, 0·0 = 0, 0·1 = 0, 1·0 = 0, 1·1 = 1 – exactly the AND function, so A AND B is written **A · B**.
- In mathematics, 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 match OR. The fourth, 1 + 1 = 2, also matches if we treat it as "a **non-zero** result" rather than 2. So OR is **analogous to addition** – "not quite as flawless" as the AND analogy.
- **No analogy can be made between NOT and any mathematical operation.** NOT needs its own special theorems for algebraic manipulation.
- NOT is shown by a **bar across the inverted element**; the bar can cover a larger expression. The NAND function (an inverter on the output of an AND gate) is written **(A·B)'** with the bar over A·B – the NOT is done **after** the AND.
- **Simple example (Alamu):** 1 + 0 + 1 means 1 OR 0 OR 1. An OR gate outputs 1 if any input is 1, so **1 + 0 + 1 = 1**.

**Important distinction about the complement bar:**

The position of the bar changes the meaning of an expression.

- A' means NOT A.
- (AB)' means NOT the entire AND operation AB.
- A'B means NOT A AND B.

For example:

(AB)' = A' + B'

But:

A'B ≠ (AB)'

The first expression complements only A before ANDing it with B. The second complements the complete product.

### Boolean functions, expressions and truth tables

> [!def] **Boolean function:** an expression formed by combining binary variables and logical operations. Example (topic note): **F(A, B, C) = (A · B) + C'** – the output is 1 if A **and** B are 1, **or** if C is 0.

> [!def] **Boolean expression:** represents the logic performed by a circuit, written with binary variables and logical operations. It is crucial for **analysing, simplifying and implementing** circuits.

> [!def] **Truth table:** lists **all possible combinations of inputs** and the corresponding outputs. It is used to **verify** that an expression is correct and that the circuit does what it should.

**Topic-note example: F(A, B, C) = A + B·C'**

| A   | B   | C   | C'  | B·C' | F   |
| --- | --- | --- | --- | ---- | --- |
| 0   | 0   | 0   | 1   | 0    | 0   |
| 0   | 0   | 1   | 0   | 0    | 0   |
| 0   | 1   | 0   | 1   | 1    | 1   |
| 0   | 1   | 1   | 0   | 0    | 0   |
| 1   | 0   | 0   | 1   | 0    | 1   |
| 1   | 0   | 1   | 0   | 0    | 1   |
| 1   | 1   | 0   | 1   | 1    | 1   |
| 1   | 1   | 1   | 0   | 0    | 1   |

**Step-by-step explanation:**

Given:

F = A + B·C'

1. Find the complement of C to obtain C'.
2. AND B with C' to obtain B·C'.
3. OR the result with A to obtain F.

Consider the input combination A = 0, B = 1, C = 0:

- C' = 1
- B·C' = 1·1 = 1
- F = 0 + 1 = 1

Therefore, the output is 1.

Now consider A = 0, B = 1, C = 1:

- C' = 0
- B·C' = 1·0 = 0
- F = 0 + 0 = 0

Therefore, the output is 0.

> [!exam] A truth table for _n_ input variables has **2ⁿ rows**. 2 inputs → 4 rows, 3 inputs → 8 rows, 4 inputs → 16 rows. List the input combinations in **binary counting order**.

**How to determine the number of rows:**

Use:

Number of rows = 2ⁿ

Where n is the number of input variables.

| Number of inputs | Calculation | Number of rows |
| ---------------- | ----------- | -------------- |
| 1                | 2¹          | 2              |
| 2                | 2²          | 4              |
| 3                | 2³          | 8              |
| 4                | 2⁴          | 16             |
| 5                | 2⁵          | 32             |

**Why Boolean expressions are needed (Dr. Alamu):**

- Combinational logic can be shown by **schematics** and **truth tables**, but both are inadequate for complex circuits:
  1. Both take **too much space** for circuits with many inputs.
  2. The truth table **"hides" circuit information**.
  3. The schematic is **hard to use** when you want the output for each input combination.
- So a discipline like algebra is used: **Boolean expressions** use the input names (A, B, C …) combined with symbols for AND, OR and NOT.
- **Extra benefit:** like algebra, there are **rules that simplify** expressions. A simpler expression gives the **same output with fewer gates**, which means **cheaper circuitry, smaller circuit boards and lower power consumption**.
- If software uses binary logic, the logic can also be written as Boolean expressions; simplifying them makes the software **run faster or use less memory**.

| Method of describing a logic function | What it shows                                        |
| ------------------------------------- | ---------------------------------------------------- |
| **Truth table**                       | The output for **every** input combination (2ⁿ rows) |
| **Boolean expression**                | An algebraic formula, e.g. F = A·B + C'              |
| **Logic (schematic) diagram**         | The gates and wires that implement the function      |
| **Timing diagram**                    | How inputs and outputs change over time              |

**Relationship between the four methods:**

These are different ways of describing the same logic function.

For example, the function F = AB can be represented as:

- **Boolean expression:** F = AB.
- **Truth table:** output is 1 only when A = 1 and B = 1.
- **Logic diagram:** an AND gate with inputs A and B.
- **Timing diagram:** shows how the output follows the AND operation as the input signals change over time.

### Logic gates

> [!def] **Logic gate:** an electronic device (built from **transistors**) that performs a specific logical operation on **one or more binary inputs** and produces a **single binary output**. Gates are drawn with **standard graphic symbols**.

A logic gate is the basic building block of a digital circuit. It receives electrical signals representing binary values and produces an output according to its logical function.

For example, an AND gate receives A and B. It produces 1 only when both inputs are 1.

> [!def] **Combinational circuit:** many logic gates connected so that the **output depends only on the current inputs**. Examples: **adders** (binary addition), **multiplexers** (select one of several inputs), **decoders** (n inputs → up to 2ⁿ unique outputs).

**Simple explanation:** A combinational circuit does not remember previous inputs. If the current inputs are the same, the circuit produces the same output, assuming normal operation.

> [!def] **Sequential circuit:** a circuit with **memory elements**; its output depends on **current inputs and past states**. Examples: **flip-flops** (store one bit), **counters** (count pulses/events), **registers** (hold and transfer data).

**Difference between combinational and sequential circuits:**

| Combinational circuit                     | Sequential circuit                                   |
| ----------------------------------------- | ---------------------------------------------------- |
| Has no memory element in its basic model. | Contains memory elements.                            |
| Output depends on current inputs.         | Output depends on current inputs and previous state. |
| Does not store past input information.    | Can store information.                               |
| Examples: adders, multiplexers, decoders. | Examples: flip-flops, counters, registers.           |

### Logic levels and timing diagrams (Mano 1.9)

- In a real circuit, 1 and 0 are two **voltage ranges**. Mano's example: **logic 1 ≈ 3 V**, **logic 0 ≈ 0 V**. Each level has an **acceptable range**; the region between them is crossed **only during a transition** (Fig. 1.3).
- Inputs accept any signal within the allowed range; outputs give signals within their specified range. This makes digital circuits tolerant of small noise.
- **Timing diagram (Fig. 1.5):** time on the horizontal axis, signal level on the vertical (low = 0, high = 1).

**Understanding logic voltage levels:**

A digital circuit does not necessarily require exactly 0 V for logic 0 or exactly 3 V for logic 1. Instead, the circuit has acceptable voltage ranges.

For example, a particular logic family may recognise voltages below a specified threshold as LOW and voltages above another threshold as HIGH.

The voltage between those ranges is not a valid steady-state logic level. During switching, a signal passes through this region as it changes from LOW to HIGH or HIGH to LOW.

The 3 V and 0 V values are illustrative textbook values, not universal voltage specifications for every logic family.

**Understanding a timing diagram:**

A timing diagram shows the behaviour of signals as time passes.

- The horizontal axis represents time.
- The vertical position represents the logic level.
- A high signal represents 1.
- A low signal represents 0.
- A transition shows a change from one logic level to another.

| Signal   | 0   | 1   | 1   | 0   | 0   |
| -------- | --- | --- | --- | --- | --- |
| x        | 0   | 1   | 1   | 0   | 0   |
| y        | 0   | 0   | 1   | 1   | 0   |
| AND x·y  | 0   | 0   | 1   | 0   | 0   |
| OR x + y | 0   | 1   | 1   | 1   | 0   |
| NOT x'   | 1   | 0   | 0   | 1   | 1   |

The output rows are calculated using the corresponding gate operation at each time interval.

For example, when x = 1 and y = 1:

- AND output = 1.
- OR output = 1.
- NOT x output = 0.

![Standard logic gate symbols](assets/images/notes/gate-symbols.svg)

## The Basic Gates: NOT, AND, OR {#t4-basic-gates}

### NOT gate (inverter)

> [!def] **NOT gate (inverter):** a one-input gate whose output is the **complement** of its input – it **inverts the logic sense** of the signal. Written **A'** or **Ā**.

The NOT gate has only one input. Its function is to produce the opposite value of that input.

| A   | A'  |
| --- | --- |
| 0   | 1   |
| 1   | 0   |

**Explanation:**

- If the input is HIGH (1), the output becomes LOW (0).
- If the input is LOW (0), the output becomes HIGH (1).

**Symbol and bubble:**

- The small circle (**bubble**) on the output of the inverter symbol means **complement**.
- A **buffer** (triangle without bubble) gives F = A; it does no logic but **amplifies** the signal (equivalent to two inverters in cascade).

**Difference between an inverter and a buffer:**

| Device   | Function                                                       | Output |
| -------- | -------------------------------------------------------------- | ------ |
| NOT gate | Reverses the input                                             | A'     |
| Buffer   | Preserves the input logic value while strengthening the signal | A      |

A buffer is useful when a signal needs to drive several other circuit inputs or travel through a circuit without changing its logical value.

### AND gate

> [!def] **AND gate:** output is **1 only when all inputs are 1**; it is LOW whenever **one or more inputs are 0**. Written **A·B** or **AB** (Boolean multiplication).

| A   | B   | A·B |
| --- | --- | --- |
| 0   | 0   | 0   |
| 0   | 1   | 0   |
| 1   | 0   | 0   |
| 1   | 1   | 1   |

**Explanation:**

An AND gate behaves like a series connection of switches. All switches must be closed for the output condition to become true.

For a two-input AND gate:

- 0 AND 0 = 0
- 0 AND 1 = 0
- 1 AND 0 = 0
- 1 AND 1 = 1

**Three-input AND example:**

Y = ABC

The output is 1 only when A = 1, B = 1 and C = 1.

For example:

Y = 1·1·0 = 0

One input is 0, so the output is 0.

### OR gate

> [!def] **OR gate:** output is **1 when at least one input is 1**; it is 0 only when **all inputs are 0**. Written **A + B** (Boolean addition).

| A   | B   | A + B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 1     |
| 1   | 0   | 1     |
| 1   | 1   | 1     |

**Explanation:**

An OR gate behaves like a parallel connection of switches. Either switch can provide a path for current.

For a two-input OR gate:

- 0 OR 0 = 0
- 0 OR 1 = 1
- 1 OR 0 = 1
- 1 OR 1 = 1

**Three-input OR example:**

Y = A + B + C

The output is 0 only when all three inputs are 0.

For example:

Y = 0 + 1 + 0 = 1

At least one input is 1, so the output is 1.

### Sum terms and product terms (Unit II / topic note)

> [!def] **Sum term:** a sum (OR) of literals, produced by an **OR operation with no AND operations**. Examples: A + B, A + B', A + B + C, A + B + C + D. A sum term is **1 when one or more literals are 1**, and **0 only if every literal is 0**.

> [!def] **Product term:** a product (AND) of literals, produced by an **AND operation with no OR operations**. Examples: AB, AB', ABC, ABCD. A product term is **1 only if every literal is 1**, and **0 when one or more literals are 0**.

**Important:** A literal can be either a normal variable or its complement. Therefore, A' is also a literal.

**Understanding a sum term:**

Consider:

F = A + B + C

For the output to equal 0, every literal must be 0.

Therefore:

A = 0, B = 0, C = 0

If even one input is 1, the sum term becomes 1.

**Understanding a product term:**

Consider:

F = ABC

For the output to equal 1, every literal must be 1.

Therefore:

A = 1, B = 1, C = 1

If even one input is 0, the product term becomes 0.

> [!example] **Topic-note examples:**
>
> - Values that make **A + B + C + D = 0**: each literal must be 0 → **A = 0, B = 0, C = 0, D = 0**.
> - Values that make **ABCD = 1**: each literal must be 1 → **A = 1, B = 1, C = 1, D = 1**.

> [!example] **2016/2017 MCQ:** _Determine the values of A, B, C and D that make the sum term A' + B + C' + D equal to zero._

Each literal must be 0:

- A' = 0 → A = 1.
- B = 0.
- C' = 0 → C = 1.
- D = 0.

**Answer: A = 1, B = 0, C = 1, D = 0.**

## Derived Gates: NAND, NOR, XOR, XNOR {#t4-derived-gates}

### NAND gate

> [!def] **NAND gate (NOT-AND):** an AND gate followed by an inverter. Output is **0 only when all inputs are 1**. Written **(A·B)'**. Symbol: AND shape + output bubble.

NAND means NOT-AND. The gate first performs the AND operation and then complements the result.

The output is therefore the opposite of an AND gate.

| A   | B   | AB  | (AB)' |
| --- | --- | --- | ----- |
| 0   | 0   | 0   | 1     |
| 0   | 1   | 0   | 1     |
| 1   | 0   | 0   | 1     |
| 1   | 1   | 1   | 0     |

**Explanation:**

The NAND output is HIGH for the first three combinations because the AND operation produces 0 in those cases. It becomes LOW only when both inputs are 1.

**Memory tip:** NAND is the opposite of AND.

### NOR gate

> [!def] **NOR gate (NOT-OR):** an OR gate followed by an inverter. Output is **1 only when all inputs are 0**. Written **(A + B)'**. Symbol: OR shape + output bubble.

NOR means NOT-OR. It performs the OR operation and then complements the result.

| A   | B   | A+B | (A+B)' |
| --- | --- | --- | ------ |
| 0   | 0   | 0   | 1      |
| 0   | 1   | 1   | 0      |
| 1   | 0   | 1   | 0      |
| 1   | 1   | 1   | 0      |

**Explanation:**

The NOR output is HIGH only when both inputs are LOW. As soon as one input becomes HIGH, the OR output becomes 1 and the final inversion makes the NOR output 0.

**Memory tip:** NOR is the opposite of OR.

### XOR gate (exclusive-OR)

> [!def] **XOR gate:** a two-input XOR gives **1 when its inputs are different** and 0 when they are the same. Written **A ⊕ B = A'B + AB'**.

- Dr. Alamu: the two-input XOR equals 1 **if A = 0 and B = 1, or if A = 1 and B = 0** – which gives the expression **A'B + AB'**.
- Unit 2 notes: because of its importance the XOR has its own symbol, but it is **actually a combination of two AND gates, one OR gate and two inverters** (Fig. 6-3). Its output expression is **X = AB' + A'B**, which can be written **X = A ⊕ B**.
- Mano: XOR is like OR but **excludes** the case where both inputs are 1; it is sometimes called the **binary difference** operator.

**Understanding the XOR expression:**

X = A'B + AB'

The expression contains two product terms:

1. A'B: this becomes 1 when A = 0 and B = 1.
2. AB': this becomes 1 when A = 1 and B = 0.

The two terms are joined by OR. Therefore, the output is 1 whenever the inputs are different.

| A   | B   | A'  | B'  | A'B | AB' | X   |
| --- | --- | --- | --- | --- | --- | --- |
| 0   | 0   | 1   | 1   | 0   | 0   | 0   |
| 0   | 1   | 1   | 0   | 1   | 0   | 1   |
| 1   | 0   | 0   | 1   | 0   | 1   | 1   |
| 1   | 1   | 0   | 0   | 0   | 0   | 0   |

**Three-input XOR:**

A multi-input XOR produces 1 when an odd number of inputs are 1.

For three inputs:

- 000 → 0
- 001 → 1
- 010 → 1
- 011 → 0
- 100 → 1
- 101 → 0
- 110 → 0
- 111 → 1

This is called an **odd function** because the output is 1 when the number of 1s is odd.

### XNOR gate (exclusive-NOR, equivalence)

> [!def] **XNOR gate:** the **complement of XOR**; gives **1 when its inputs are the same** (both 0 or both 1). Written **(A ⊕ B)' = A'B' + AB**. Mano calls it **equivalence** (x ⊙ y).

**Deriving XNOR from XOR with DeMorgan (Unit 2 notes):**

First, the XOR expression is:

XOR = AB' + A'B

XNOR is the complement of XOR:

XNOR = (AB' + A'B)'

Apply DeMorgan's theorem:

XNOR = (AB')' · (A'B)'

Complement each product:

XNOR = (A' + B)(A + B')

Expand:

XNOR = A'A + A'B' + AB + BB'

Since A'A = 0 and BB' = 0:

XNOR = 0 + A'B' + AB + 0

Therefore:

**XNOR = A'B' + AB**

- The output is HIGH only when A and B are at the **same level**.
- XNOR can be built by **inverting the output of an XOR** (Fig. 6-4a) or by directly implementing **A'B' + AB** (Fig. 6-4b).
- Note the middle line (A' + B)(A + B') – the XNOR is also a **POS** expression ("show that an exclusive-NOR circuit produces a POS output" – Unit 2 exercise).

**Why is XNOR also a POS expression?**

POS means Product of Sums.

The expression:

(A' + B)(A + B')

contains two sum terms:

- A' + B
- A + B'

The two sum terms are multiplied together using AND.

Therefore, the expression is in Product of Sums form.

### Truth table for all two-input gates

| A   | B   | AND | OR  | NAND | NOR | XOR | XNOR |
| --- | --- | --- | --- | ---- | --- | --- | ---- |
| 0   | 0   | 0   | 0   | 1    | 1   | 0   | 1    |
| 0   | 1   | 0   | 1   | 1    | 0   | 1   | 0    |
| 1   | 0   | 0   | 1   | 1    | 0   | 1   | 0    |
| 1   | 1   | 1   | 1   | 0    | 0   | 0   | 1    |

> [!exam] Popular MCQs from the 2016/2017 paper:
>
> - "The NAND gate output will be false (0) if the two inputs are…" → **11**.
> - "The output will be LOW for any case when one or more inputs are zero in a(n)…" → **AND** gate.
> - Truth table C = 1, 0, 0, 1 for AB = 00, 01, 10, 11 → **XNOR**.
> - "Output of an EX-NOR gate if the inputs are 0 and 0" → **1**.
> - "The output of a logic gate can be one of two…" → **states**.

### DeMorgan gate equivalences

- **NAND ≡ negative-OR:** (AB)' = A' + B' – an AND gate followed by NOT is the same as an OR gate with **inverted inputs**.
- **NOR ≡ negative-AND:** (A + B)' = A'B' – an OR gate followed by NOT is the same as an AND gate with **inverted inputs**.
- DeMorgan's theorems give the **mathematical proof** of these equivalences (details in Topic 5).

**Understanding the equivalences:**

For NAND:

(AB)' = A' + B'

This means that instead of ANDing A and B and then inverting the result, we can invert A and B separately and OR the results.

For NOR:

(A + B)' = A'B'

This means that instead of ORing A and B and then inverting the result, we can invert both inputs and AND the results.

These equivalences are important when converting circuits from one type of gate to another.

### Multiple-input gates

- AND, OR, NAND and NOR can have more than two inputs: a 3-input AND = ABC, a 3-input NOR = (A + B + C)'.
- AND and OR are **commutative and associative**, so inputs can be swapped and extended freely.
- **NAND and NOR are commutative but not associative** (Mano): (A ↓ B) ↓ C ≠ A ↓ (B ↓ C). So a multi-input NOR is **defined** as (A + B + C)' and a multi-input NAND as (ABC)'.
- A multi-input **XOR** gives 1 when an **odd number** of inputs are 1 (an "odd function"). Multi-input XOR gates are uncommon in hardware – a 3-input XOR is usually built from **two 2-input XOR gates**.

**Commutative property:**

An operation is commutative if changing the order of its inputs does not change the result.

For AND:

AB = BA

For OR:

A + B = B + A

For NAND and NOR, swapping the two inputs also does not change the result.

**Associative property:**

An operation is associative if changing the grouping of its inputs does not change the result.

For AND:

(AB)C = A(BC)

For OR:

(A + B) + C = A + (B + C)

However, NAND and NOR are not associative.

For example, using NOR:

(A NOR B) NOR C

is not generally equal to:

A NOR (B NOR C)

**Important distinction:** A three-input NAND is defined as (ABC)', meaning the AND of all three inputs is complemented. It is not simply an arbitrary cascade of two-input NAND gates.

### XOR rules (Dr. Alamu)

| Rule           | Reason                                                       |
| -------------- | ------------------------------------------------------------ |
| **A ⊕ 0 = A**  | With one input at 0, the output **follows** the other input. |
| **A ⊕ 1 = A'** | With one input at 1, the XOR acts as an **inverter**.        |
| **A ⊕ A = 0**  | Both inputs are always the same → output 0.                  |
| **A ⊕ A' = 1** | Inputs are always different → output 1.                      |

**Worked examples:**

If A = 1:

A ⊕ 0 = 1

A ⊕ 1 = 0

A ⊕ A = 0

A ⊕ A' = 1

If A = 0:

A ⊕ 0 = 0

A ⊕ 1 = 1

A ⊕ A = 0

A ⊕ A' = 1

## Combinational Logic with Gates {#t4-combinational}

> [!source] **Source:** DSD Unit 2 notes – _Implementation of logic circuits_.

### AND-OR logic

- **AND-OR circuit (Fig. 6-1):** two 2-input AND gates feeding one 2-input OR gate. Output **X = AB + CD** (an SOP expression).
- X is HIGH if **A and B are both HIGH, or C and D are both HIGH**.
- In general an AND-OR circuit can have **any number of AND gates**, each with any number of inputs. **AND-OR logic directly implements SOP expressions.**

**Understanding X = AB + CD:**

The circuit contains two stages:

1. The first AND gate receives A and B and produces AB.
2. The second AND gate receives C and D and produces CD.
3. The OR gate combines the two results.

Therefore:

X = AB + CD

The output is 1 if either product term is 1.

For example, if A = 1, B = 1, C = 0 and D = 0:

AB = 1·1 = 1

CD = 0·0 = 0

X = 1 + 0 = 1

The first AND gate produces 1, so the final OR gate produces 1.

| A B C D   | AB               | CD               | X                       |
| --------- | ---------------- | ---------------- | ----------------------- |
| 0000–1111 | 1 when A = B = 1 | 1 when C = D = 1 | 1 when AB = 1 or CD = 1 |

There are 16 possible input combinations because the circuit has four inputs.

### AND-OR-Invert (AOI) logic

- When the output of an AND-OR circuit is **complemented**, it becomes an **AND-OR-Invert** circuit: **X = (AB + CD)'**.
- **POS expressions can be implemented with AND-OR-Invert logic** (by DeMorgan, (AB + CD)' = (A' + B')(C' + D')).
- X is **LOW** if A and B are both HIGH, or C and D are both HIGH.

**Step-by-step explanation:**

Start with:

X = (AB + CD)'

1. AND A and B.
2. AND C and D.
3. OR the two AND outputs.
4. Invert the final result.

Using DeMorgan's theorem:

X = (AB + CD)'

X = (AB)'(CD)'

X = (A' + B')(C' + D')

This final expression is in POS form because it is a product of two sum terms.

**Important distinction:**

- AND-OR directly produces an SOP expression.
- AND-OR-Invert produces the complement of an SOP expression, which can be rewritten in POS form.

### Example – exactly three inputs HIGH (Fig. 6-5)

_Develop a logic circuit with four inputs that produces a 1 only when exactly three inputs are 1._

X = **A'BCD + AB'CD + ABC'D + ABCD'** – four 4-input AND gates (each with one complemented input) feeding a 4-input OR gate.

**Understanding the expression:**

There are four input variables: A, B, C and D.

For exactly three inputs to be HIGH, exactly one input must be LOW.

There are four possible cases:

| A   | B   | C   | D   | Product term |
| --- | --- | --- | --- | ------------ |
| 0   | 1   | 1   | 1   | A'BCD        |
| 1   | 0   | 1   | 1   | AB'CD        |
| 1   | 1   | 0   | 1   | ABC'D        |
| 1   | 1   | 1   | 0   | ABCD'        |

Each product term represents one valid input combination.

The four terms are joined by OR because any one of the four combinations should make the output 1.

**Final expression:**

X = A'BCD + AB'CD + ABC'D + ABCD'

### Example – reducing a circuit (Fig. 6-6)

The circuit's output is **X = (A'B'C')'·C + (A'B'C')' + D**.

- Let P = (A'B'C')'. Then X = P·C + P + D = P(C + 1) + D = **P + D**.
- By DeMorgan, P = (A'B'C')' = A + B + C.
- So **X = A + B + C + D** – the whole circuit reduces to **a single 4-input OR gate** (Fig. 6-7).

**Detailed working:**

Given:

X = (A'B'C')'C + (A'B'C')' + D

**Step 1: Introduce a temporary variable.**

Let:

P = (A'B'C')'

Substitute P into the expression:

X = PC + P + D

**Step 2: Factor out P.**

X = P(C + 1) + D

**Step 3: Apply the Boolean identity.**

C + 1 = 1

Therefore:

X = P(1) + D

**Step 4: Simplify.**

P·1 = P

Therefore:

X = P + D

**Step 5: Expand P using DeMorgan's theorem.**

P = (A'B'C')'

P = A + B + C

**Step 6: Substitute P back into the expression.**

X = A + B + C + D

**Final answer:**

X = A + B + C + D

The original circuit can therefore be replaced with one four-input OR gate without changing its output.

## Universal Gates {#t4-universal}

> [!def] **Universal gate:** a gate from which **every** other logic function – and therefore any digital circuit – can be built. **NAND** and **NOR** are both universal gates. This makes them extremely valuable in circuit design.

> [!note] Mano: NAND and NOR gates are **more popular than AND and OR** because they are **easily built with transistor circuits** and circuits are easily implemented with them.

**Why are they called universal?**

A universal gate can be used to construct the three basic operations:

- NOT
- AND
- OR

Since every Boolean expression can be formed using these basic operations, a universal gate can implement any Boolean function.

### The NAND gate as a universal logic element

The NAND gate outputs **0 only when all inputs are 1** (the inverse of AND).

| Function    | NAND-only construction                                                                 | Gates |
| ----------- | -------------------------------------------------------------------------------------- | ----- |
| **NOT A**   | Connect all inputs together (one effective input): (A·A)' = A'                         | 1     |
| A **AND** B | First NAND gives (AB)'; second NAND (as inverter) gives ((AB)')' = **AB**              | 2     |
| A **OR** B  | Two NANDs invert the inputs (A', B'); third NAND gives (A'·B')' = **A + B** (DeMorgan) | 3     |
| A **NOR** B | The three-gate OR, then a fourth NAND as inverter: **(A + B)'**                        | 4     |

**Understanding the NAND constructions:**

**1. NOT using NAND**

Connect both inputs of a NAND gate to A:

Y = (A·A)'

Since A·A = A:

Y = A'

One NAND gate behaves as an inverter.

**2. AND using NAND**

First NAND:

P = (AB)'

Second NAND used as an inverter:

Y = (P·P)' = P'

Therefore:

Y = ((AB)')' = AB

Two NAND gates produce AND.

**3. OR using NAND**

First, invert the inputs:

P = (A·A)' = A'

Q = (B·B)' = B'

Feed P and Q into another NAND:

Y = (A'B')'

By DeMorgan:

Y = A + B

Three NAND gates produce OR.

**4. NOR using NAND**

First construct OR using three NAND gates.

Then use a fourth NAND gate as an inverter to complement the OR output:

Y = (A + B)'

Four NAND gates produce NOR.

### The NOR gate as a universal logic element

The NOR gate outputs **1 only when all inputs are 0** (the inverse of OR).

| Function     | NOR-only construction                                                          | Gates |
| ------------ | ------------------------------------------------------------------------------ | ----- |
| **NOT A**    | Connect all inputs together: (A + A)' = A'                                     | 1     |
| A **OR** B   | NOR gives (A + B)'; a second NOR (as inverter) gives **A + B**                 | 2     |
| A **AND** B  | NOR gates G1 and G2 invert the inputs; G3 gives (A' + B')' = **AB** (DeMorgan) | 3     |
| A **NAND** B | The three-gate AND, then a fourth NOR as inverter: **(AB)'**                   | 4     |

**Understanding the NOR constructions:**

**1. NOT using NOR**

Connect both inputs to A:

Y = (A + A)'

Since A + A = A:

Y = A'

**2. OR using NOR**

First NOR:

P = (A + B)'

Second NOR used as an inverter:

Y = (P + P)'

Therefore:

Y = P' = A + B

**3. AND using NOR**

First invert both inputs:

P = (A + A)' = A'

Q = (B + B)' = B'

Feed them into another NOR:

Y = (A' + B')'

By DeMorgan:

Y = AB

**4. NAND using NOR**

First construct AND using three NOR gates.

Then use a fourth NOR as an inverter:

Y = (AB)'

> [!exam] **Test question:** _"Show how a two-input NAND gate can be constructed from two-input NOR gates."_

NAND = (AB)' = A' + B'.

Use two NOR-inverters to make A' and B', NOR them to get (A' + B')' = AB, then a fourth NOR-inverter gives **(AB)'**. So **four** 2-input NOR gates are needed.

> [!exam] **2016/2017 MCQs:** "Digital circuits can be made by the repeated use of … gates" → **NAND**. "A universal gate" → **NAND**.

**Exam reminder:** Both NAND and NOR are universal gates. If a question asks for a universal gate, either answer is correct unless the question specifies one.

## Analysing a Logic Circuit {#t4-analysis}

> [!def] **Boolean analysis of a logic circuit:** using Boolean algebra to write a concise expression for a circuit, so the output can be found for any combination of inputs.

### Deriving the expression (Unit 2 notes, Fig. 4-16)

**Rule:** begin at the **left-most inputs** and work toward the **final output**, writing the expression for each gate.

1. The left-most AND gate has inputs C and D → **CD**.
2. CD and B go into the OR gate → **B + CD**.
3. That output and A go into the right-most AND gate → **A(B + CD)** – the final expression.

**Why are brackets necessary?**

The output of the OR gate is B + CD. That entire result becomes one input to the final AND gate, while A is the other input.

Therefore:

X = A(B + CD)

The brackets show that B + CD must be evaluated before the final AND operation.

### Constructing the truth table (Table 4-5)

- There are 4 inputs, so **2⁴ = 16** combinations.
- **Step 1:** list the 16 combinations in **binary sequence**.
- **Step 2:** evaluate the expression: A(B + CD) = 1 only when **A = 1** and **(B = 1 or CD = 1)**.
- **Step 3:** put 1 in the output for those combinations and 0 for all others.

| A B C D   | X         |     | A B C D | X              |
| --------- | --------- | --- | ------- | -------------- |
| 0000–0111 | 0 (A = 0) |     | 1011    | **1** (CD = 1) |
| 1000      | 0         |     | 1100    | **1**          |
| 1001      | 0         |     | 1101    | **1**          |
| 1010      | 0         |     | 1110    | **1**          |
|           |           |     | 1111    | **1**          |

So X = 1 for **1011, 1100, 1101, 1110, 1111**.

**Step-by-step explanation:**

Given:

X = A(B + CD)

The output of the final AND operation can only be 1 if A = 1.

Therefore, all combinations beginning with A = 0 produce 0.

When A = 1, the expression becomes:

X = B + CD

Now evaluate the remaining combinations:

- 1000: B = 0 and CD = 0 → X = 0.
- 1001: B = 0 and CD = 0 → X = 0.
- 1010: B = 0 and CD = 0 → X = 0.
- 1011: B = 0 and CD = 1 → X = 1.
- 1100: B = 1 → X = 1.
- 1101: B = 1 → X = 1.
- 1110: B = 1 → X = 1.
- 1111: B = 1 → X = 1.

### Precedence (Dr. Alamu)

- Algebra example: **Y = X·(X + 5) + 3** – 5 is added to X, the result multiplied by another copy of X, then 3 added. This shows (1) each operation has a priority – **precedence** – and (2) a variable can appear **many times**, each time meaning its current value.
- Boolean algebra combines AND, OR and NOT the same way. You can find the expression of a circuit by taking the inputs **left to right through each gate**, as for its truth table.

> [!def] **Order of precedence:** **1. parentheses → 2. NOT → 3. AND → 4. OR.**

- **AND takes precedence over OR** unless parentheses override it.
- **NOT is a special case:** if its bar covers a **single variable**, it is done before AND and OR. If the bar **spans an expression**, the expression under the bar is evaluated **first**, then inverted – the bar acts like **parentheses**.

> [!exam] **(AB)' is not the same as A'B'** – "unlike the mathematical inverse", the two are **not equivalent**. The bar over the whole product means "AND first, then invert".

**Correct application of DeMorgan's theorem:**

(AB)' = A' + B'

This is different from A'B'.

### Example (Dr. Alamu): X = (A + (B + C)')' + A·D

1. **OR B with C** – it is under a single NOT bar and inside the innermost parentheses.
2. **Invert** the result of step 1 – NOT takes precedence over OR.
3. **OR A** with the result of step 2 – because of the parentheses.
4. **Invert** the result of step 3.
5. **AND A and D** – AND takes precedence over OR.
6. **OR** the results of steps 4 and 5.

**Working through the expression:**

Given:

X = (A + (B + C)')' + AD

Let:

P = B + C

Then:

Q = P'

Next:

R = A + Q

Then:

S = R'

The other branch is:

T = AD

Finally:

X = S + T

This method makes it easier to identify the order in which the gates should be connected.

### Writing an expression as a circuit

- List the inputs (A, B, C, D) on the **left**, then pass them through gates **in the same order as the steps** above. In Dr. Alamu's figure, the **number inside each gate** is the step number.
- The 2025/2026 exam (Section A, Q3c) asked you to _"interpret and represent using a suitable schematic diagram"_ **X = A·D + (A + (B + C)')'** – the same expression. Circuit: OR gate (B, C) → inverter → OR gate with A → inverter; AND gate (A, D); final OR gate combining the two branches. (Equivalently: a NOR gate on B, C feeding a NOR gate with A, then OR with AD.)

**How to approach this type of question:**

1. Identify the operations inside the innermost brackets.
2. Draw the first gate that performs that operation.
3. Connect its output to the next gate.
4. Continue until all operations have been represented.
5. Make sure the final gate produces the complete expression.

### Design example (topic note)

_Design a circuit whose output is 1 if at least one of the inputs A, B or C is 1._

- Expression: **F = A + B + C**; the truth table is 0 only for ABC = 000 and 1 for the other seven rows.
- It is implemented with **OR gates** (one 3-input OR, or two 2-input ORs in cascade).

**Truth table:**

| A   | B   | C   | F = A + B + C |
| --- | --- | --- | ------------- |
| 0   | 0   | 0   | 0             |
| 0   | 0   | 1   | 1             |
| 0   | 1   | 0   | 1             |
| 0   | 1   | 1   | 1             |
| 1   | 0   | 0   | 1             |
| 1   | 0   | 1   | 1             |
| 1   | 1   | 0   | 1             |
| 1   | 1   | 1   | 1             |

## Integrated Circuits and Logic Families {#t4-ics}

> [!source] **Sources:** DSD Unit 2 notes (_Integrated Circuits_, _Characteristics of digital ICs_, _Families of logic gates_, _Fan-in/Fan-out_); Mano Section 2.9.

> [!def] **Integrated circuit (IC):** a small **silicon semiconductor crystal**, called a **chip**, containing the electronic components for digital gates. The gates are **interconnected inside the chip** to form the required circuit.

**Simple explanation:** Instead of building every transistor and gate separately, many electronic components are manufactured together on a small piece of semiconductor material. This makes digital circuits smaller, more reliable and easier to manufacture in large quantities.

### Levels of integration

| Level                       | Unit 2 notes                                                                        | Mano                                        |
| --------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------- |
| **SSI** (small-scale)       | Several **independent** gates in one package; usually **fewer than 10** gates       | Fewer than 10 gates (limited by pins)       |
| **MSI** (medium-scale)      | **10 to 100** gates; specific operations such as **decoders, adders, multiplexers** | 10 to 1,000 gates; also registers, counters |
| **LSI** (large-scale)       | **100 to 1000s** of gates; **processors, memory chips, programmable logic devices** | Thousands of gates                          |
| **VLSI** (very large-scale) | **Thousands** of gates; **large memory arrays, complex microcomputer chips**        | Millions of gates                           |

> [!note] The Unit 2 note's LSI line also repeats "the number of gates is usually fewer than 10" – that is a copying slip from the SSI line. The two sources give slightly different ranges, so learn the **order** (SSI < MSI < LSI < VLSI) and the **examples**.

**Table – characteristics of digital ICs (Unit 2 notes):**

| IC classification | Equivalent basic gates | Number of components |
| ----------------- | ---------------------- | -------------------- |
| SSI               | Less than 12           | Up to 99             |
| MSI               | 12–99                  | 100–999              |
| LSI               | 100–999                | 1,000–9,999          |
| VLSI              | Above 1,000            | Above 10,000         |

**Understanding the levels:**

The classifications describe how much circuitry is integrated into a chip.

- SSI contains relatively few gates.
- MSI contains more complex functional blocks.
- LSI contains a large number of gates.
- VLSI contains very large and complex digital systems.

The exact numerical boundaries can differ between textbooks and historical classifications. The important idea is:

SSI < MSI < LSI < VLSI

### Logic families

- There are two types of semiconductor devices: **bipolar** and **unipolar**. Digital ICs are made in both technologies.

> [!def] **Logic family:** a group of **compatible ICs** with the **same logic levels and supply voltages**, made with a **specific circuit configuration**, for performing various logic functions.

| Group                            | Families                                                                                                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Saturated bipolar**            | RTL (resistor–transistor logic), DCTL (direct-coupled transistor logic), I²L (integrated-injection logic), DTL (diode–transistor logic), HTL (high-threshold logic), TTL (transistor–transistor logic) |
| **Non-saturated bipolar**        | Schottky TTL, ECL (emitter-coupled logic)                                                                                                                                                              |
| **MOS (unipolar, MOSFETs only)** | PMOS, NMOS, CMOS                                                                                                                                                                                       |

**Understanding the two technologies:**

- **Bipolar technology:** uses bipolar junction transistors (BJTs).
- **Unipolar technology:** uses field-effect transistors, such as MOSFETs.

The different logic families have different electrical characteristics, including speed, power consumption, voltage levels and noise immunity.

### The main families described (Unit 2 notes)

| Family                                                             | How it works                                                                                             | Advantages                                                                                                                         | Disadvantages                                                                                                                                                           |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diode Logic (DL)**                                               | Diodes perform AND and OR (a diode passes current easily in one direction only, so it acts as a switch). | Very simple and inexpensive.                                                                                                       | **Degrades signals** rapidly; **cannot perform NOT** – limited use.                                                                                                     |
| **Resistor-Transistor Logic (RTL)**                                | Transistors combine the inputs and also **amplify and invert**; often an extra transistor re-inverts.    | Almost as simple as DL, inexpensive; normal and inverted signals both available.                                                   | Draws a **lot of current** per gate; **cannot switch at high speeds** (still used in slow applications, as cheap small-signal amplifiers or linear/digital interfaces). |
| **Diode-Transistor Logic (DTL)**                                   | Diodes do the AND/OR, a transistor at the output **inverts and restores** full logic levels.             | Avoids some limitations of RTL.                                                                                                    | –                                                                                                                                                                       |
| **Transistor-Transistor Logic (TTL)**                              | The input diodes of DTL are replaced by a **multiple-emitter transistor**.                               | Became the **standard** logic circuit for many years; these are the **7400 family**.                                               | –                                                                                                                                                                       |
| **Emitter-Coupled Logic (ECL)**, also **Current Mode Logic (CML)** | Avoids transistor **saturation** and its "lag".                                                          | Historically among the **fastest bipolar logic families**.                                                                         | Needs **substantial current**.                                                                                                                                          |
| **CMOS** (Complementary Metal-Oxide-Semiconductor)                 | Uses **enhancement-mode MOSFETs**; needs **almost no current** in its steady-state ideal operation.      | Ideal for **portable, battery-powered** equipment. Mano adds that CMOS is now **dominant** because low power is essential in VLSI. | Early CMOS families could be slower than some bipolar families; modern CMOS is fast and widely used.                                                                    |

**Additional explanation of the major families:**

**1. Diode Logic (DL)**

Diodes are used to implement basic logic functions such as AND and OR. However, diode logic cannot provide inversion by itself. This limits its usefulness when a circuit requires NOT operations.

**2. Resistor-Transistor Logic (RTL)**

RTL combines resistors and transistors to perform logic operations. It is simple, but its current consumption and switching limitations made it less suitable for more demanding digital systems.

**3. Diode-Transistor Logic (DTL)**

DTL uses diodes in the input stage and a transistor in the output stage. The transistor helps restore the signal and provides inversion.

**4. Transistor-Transistor Logic (TTL)**

TTL uses transistors for both the logic operation and amplification. The 7400 series is a well-known family of TTL integrated circuits.

**5. Emitter-Coupled Logic (ECL)**

ECL avoids driving its transistors into saturation. This reduces switching delays and allows very high operating speeds. Its disadvantage is relatively high power consumption.

**6. CMOS**

CMOS uses complementary MOSFETs: normally a PMOS and an NMOS transistor work together.

Its major advantage is low static power consumption. Modern CMOS technology is used extensively in processors, memory devices and other VLSI systems.

**Important correction to the historical comparison:** The original Unit 2 note lists limited speed as a CMOS disadvantage. This is best understood as a historical comparison with some older bipolar logic families. Modern CMOS technology is capable of very high speeds and is dominant in contemporary digital electronics.

### Characteristics used to compare digital ICs

1. Speed of operation
2. Power dissipation
3. Figure of merit
4. Fan-out
5. Current and voltage parameters
6. Noise immunity (noise margin)
7. Operating temperature range
8. Power supply requirements
9. Flexibilities available

**Explanation of important characteristics:**

- **Speed of operation:** how quickly a circuit responds to changes in its inputs.
- **Power dissipation:** the amount of electrical power consumed by the circuit.
- **Figure of merit:** a measure used to compare important performance characteristics, often involving power and delay.
- **Fan-out:** the number of standard gate inputs that one output can drive.
- **Noise immunity:** the ability of a circuit to operate correctly despite unwanted electrical disturbances.
- **Operating temperature range:** the temperature limits within which the IC is designed to operate.
- **Power supply requirements:** the voltage and current needed to operate the IC.

### Standard load, fan-in and fan-out

- Most inputs need a certain **current** to work; CMOS inputs instead act as a **capacitance** that must be charged/discharged. The current to drive any input comes from the **output** that supplies the signal.
- Working with actual currents is tedious, so a **standard load** is defined: the current needed to drive **one standard input**. An output's drive is then given as the **number of standard loads** it can drive.
- Some special inputs need more current than usual, and **buffers** are designed to drive more inputs than usual.

> [!def] **Fan-in:** the **maximum number of digital inputs that a single logic gate can accept**. Most TTL gates have one or two inputs; a typical gate has a fan-in of **1 or 2**.

> [!def] **Fan-out:** the **maximum number of digital inputs that the output of a single logic gate can feed**. Most TTL gates can feed up to **10** others, so a typical TTL gate has a **fan-out of 10**.

**Difference between fan-in and fan-out:**

- Fan-in concerns the number of inputs a gate itself accepts.
- Fan-out concerns the number of other gate inputs that its output can drive.

**Example:**

Suppose a gate has a fan-out of 10.

This means its output can drive up to 10 standard logic inputs under the specified operating conditions.

If it must drive 15 standard inputs, it exceeds that fan-out limit.

- If a TTL output must drive **more than 10** inputs, a **buffer** is placed between the gate and the devices. A buffer of this type has a **fan-out of 25 to 30**. A logical **inverter (NOT gate)** can serve this purpose in most circuits.
- **Fan-in and fan-out apply only within one logic family.** When interfacing two different families, meet the drive requirements and limitations of **both**.

| Other parameter (Mano 2.9) | Meaning                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Power dissipation**      | Power consumed to operate the gate.                                                                           |
| **Propagation delay**      | Average time for a signal change to pass from input to output; speed is inversely proportional to it.         |
| **Noise margin**           | The maximum external noise voltage added to an input that does not cause an undesirable change in the output. |

**Propagation delay explained:**

A logic gate does not respond instantaneously. When its input changes, a short amount of time passes before the output changes.

This time is called propagation delay.

A smaller propagation delay generally means a faster gate.

**Noise margin explained:**

Electrical signals can be affected by unwanted disturbances called noise.

Noise margin describes how much noise a digital signal can tolerate without being interpreted incorrectly.

## Positive and Negative Logic {#t4-polarity}

> [!source] **Source:** Mano Section 2.8.

- A gate's input and output signals have two values: **H (high)** and **L (low)**. The choice of which is 1 is up to the user.

> [!def] **Positive logic:** **H = 1**, L = 0. **Negative logic:** **L = 1**, H = 0.

| x   | y   | z (physical, H = 3 V, L = 0 V) | Positive logic | Negative logic |
| --- | --- | ------------------------------ | -------------- | -------------- |
| L   | L   | L                              | 0 0 → 0        | 1 1 → 1        |
| L   | H   | L                              | 0 1 → 0        | 1 0 → 1        |
| H   | L   | L                              | 1 0 → 0        | 0 1 → 1        |
| H   | H   | H                              | 1 1 → 1        | 0 0 → 0        |
|     |     |                                | **AND**        | **OR**         |

- The **same physical gate** is a **positive-logic AND** or a **negative-logic OR**. Changing polarity swaps 0s and 1s everywhere, which gives the **dual** function.
- Negative-logic symbols show small triangles (**polarity indicators**) on the terminals. This course assumes **positive logic**.

**Understanding positive logic:**

In positive logic:

- HIGH represents 1.
- LOW represents 0.

The physical circuit in the table produces a HIGH output only when both physical inputs are HIGH.

Therefore, it behaves as an AND gate.

**Understanding negative logic:**

In negative logic:

- LOW represents 1.
- HIGH represents 0.

The physical output is LOW whenever at least one input is LOW.

Since LOW now represents logical 1, the output is 1 whenever at least one logical input is 1.

Therefore, the same physical circuit behaves as an OR gate under negative logic.

**Important lesson:** The physical voltage behaviour has not changed. Only the way we assign logical meanings to HIGH and LOW has changed.

## Simplification and Optimisation {#t4-optimisation}

> [!source] **Source:** topic note _"Boolean Algebra in Digital Systems"_.

- **Purpose of simplification:** fewer logic gates → **lower cost, lower power consumption, better performance**.
- **Techniques:** **Boolean identities** (Topic 5), **Karnaugh maps** (visual grouping of adjacent cells – Topic 7), and the **Quine–McCluskey algorithm** (a systematic method – Topic 7).

**Why simplify a Boolean expression?**

Consider a circuit that uses many gates to implement a particular logic function.

If Boolean algebra can reduce the expression while keeping the same output for every input combination, the circuit may require fewer gates.

This can provide several benefits:

1. Fewer components may reduce manufacturing cost.
2. Less circuitry may reduce power consumption.
3. Fewer gate levels may reduce propagation delay.
4. A smaller circuit may occupy less physical space on a chip.

| Optimisation goal           | What it means                                                              |
| --------------------------- | -------------------------------------------------------------------------- |
| **Gate-level minimisation** | Reduce the number of gates and levels.                                     |
| **Power optimisation**      | Simplify to reduce power – crucial for portable, battery-operated devices. |
| **Speed optimisation**      | Reduce **propagation delay** by reducing gates in the **critical path**.   |
| **Area optimisation**       | Reduce physical space on the chip – more compact designs.                  |

**Boolean algebra in practice:**

- **Scalability:** big systems have too many variables for manual work → automated **CAD tools and logic synthesisers** are used.
- **Timing issues:** **propagation delay** (time for a signal to pass through a gate) and **setup/hold times** (timing constraints for reliable sequential circuits).
- **Real-world constraints:** simpler circuits use less **power**, produce less **heat** (better reliability) and need less **physical space** on the chip.
- **Advanced uses:** **state machines** (circuits with memory such as controllers – Topic 11) and **programmable logic devices (PLDs)** – reconfigurable hardware for complex logic.

**Important distinction:**

A logically simpler expression does not always guarantee the fastest physical circuit. Real circuit design must also consider the type of gates available, their propagation delays, electrical loading and the technology being used.

## Revision Summary {#t4-summary}

- Boolean algebra = binary variables + logical operations; variables model switches/transistors; **literal** = variable or its complement.
- **AND:** 1 only if all inputs are 1. **OR:** 1 if at least one input is 1. **NOT:** inverts (no mathematical operation analogy). 1 + 1 = 1 in logic, but 10 in binary arithmetic.
- Sum term = OR of literals; it is 0 only if all literals are 0. Product term = AND of literals; it is 1 only if all literals are 1.
- **NAND:** 0 only when all inputs are 1. **NOR:** 1 only when all inputs are 0. NAND ≡ negative-OR, NOR ≡ negative-AND.
- **XOR** = A'B + AB' (2 AND + 1 OR + 2 NOT); **XNOR** = A'B' + AB = (A' + B)(A + B'). XOR rules: A⊕0 = A, A⊕1 = A', A⊕A = 0, A⊕A' = 1.
- AND-OR = SOP; AND-OR-Invert = complemented SOP, which can be expressed in POS form. Exactly-three-1s circuit; (A'B'C')'C + (A'B'C')' + D = A + B + C + D.
- **NAND and NOR are universal:** NOT (1 gate), AND/OR (2 or 3 gates), NOR/NAND (4 gates).
- Truth table has 2ⁿ rows. Analyse from **inputs to output**: A(B + CD) = 1 for 1011, 1100–1111.
- Precedence: parentheses → NOT → AND → OR; a bar over an expression acts like brackets. (AB)' = A' + B', not A'B'.
- ICs: SSI < MSI < LSI < VLSI. Families: DL, RTL, DTL, TTL (7400), ECL (historically very fast and power-hungry), CMOS (low power and dominant in modern digital systems). Fan-in is the number of inputs a gate accepts; TTL fan-out example: 10; buffer example: 25–30.
- Positive logic AND = negative logic OR (duals).

## Deep Study: Read, Build and Analyse Logic Circuits {#t4-deep-analysis}

> [!source] **Source:** Mano & Ciletti, Sections 1.9 and 2.7–2.9, together with the uploaded Boolean algebra and logic-gate lecture materials.

### Logic function: textbook idea and simple meaning

> [!def] **Textbook-based definition — binary logic function:** a function whose variables and output take values from the two-element set 0 and 1.

**Simpler definition:** a logic function tells us what output a digital circuit must produce for every possible combination of its inputs.

For n binary inputs there are 2ⁿ possible input combinations. A complete truth table therefore has 2ⁿ rows. For each row, evaluate the circuit and record the output.

### Gate behaviour as rules

| Gate | Output rule | When output is 1        |
| ---- | ----------- | ----------------------- |
| NOT  | Y=A'        | A is 0                  |
| AND  | Y=AB        | Both inputs are 1       |
| OR   | Y=A+B       | At least one input is 1 |
| NAND | Y=(AB)'     | At least one input is 0 |
| NOR  | Y=(A+B)'    | Both inputs are 0       |
| XOR  | Y=A'B+AB'   | Inputs are different    |
| XNOR | Y=AB+A'B'   | Inputs are the same     |

### Four guided analysis exercises

**Example 1 — Easy: evaluate an AND gate.**

If A=1 and B=0, find Y=AB.

1. AND requires every input to be 1.
2. One input is 0.
3. Therefore the product is 0.

**Answer: Y=0.**

**Example 2 — Easy: evaluate a compound expression.**

Let Y=A+B', with A=0 and B=0.

1. Complement B: B'=1.
2. Substitute: Y=0+1.
3. OR gives 1 if at least one input is 1.

**Answer: Y=1.**

**Example 3 — Exam style: construct a truth table.**

For F=(A+B)C', complete all rows.

|   A |   B |   C | A+B |  C' | F=(A+B)C' |
| --: | --: | --: | --: | --: | --------: |
|   0 |   0 |   0 |   0 |   1 |         0 |
|   0 |   0 |   1 |   0 |   0 |         0 |
|   0 |   1 |   0 |   1 |   1 |         1 |
|   0 |   1 |   1 |   1 |   0 |         0 |
|   1 |   0 |   0 |   1 |   1 |         1 |
|   1 |   0 |   1 |   1 |   0 |         0 |
|   1 |   1 |   0 |   1 |   1 |         1 |
|   1 |   1 |   1 |   1 |   0 |         0 |

Work from the innermost/simple operations outward: first OR A and B, then complement C, then AND the two intermediate results.

**Answer:** F=1 for input combinations 010, 100 and 110.

**Example 4 — Exam style: implement using NAND gates.**

Implement F=AB+C using NAND gates only.

1. Apply De Morgan: AB+C=((AB)'·C')'.
2. A NAND gate directly produces (AB)' from A and B.
3. A NAND used as an inverter produces C': connect C to both inputs, giving (CC)'=C'.
4. Feed those two outputs into a final NAND: ((AB)'·C')'=AB+C.

**Answer:** Three NAND gates: one for A,B; one inverter-NAND for C; one final NAND.

### How to analyse any multi-gate circuit

1. Label every intermediate wire (X1, X2, X3…).
2. Start at the input side and calculate the output of the first gates.
3. Use those intermediate values as inputs to the next stage.
4. Continue until the final output is known.
5. Repeat for all input combinations if a truth table is required.
6. Check the final expression against at least one row where the output should be 0 and one where it should be 1.

**Additional examination technique:**

When given a circuit diagram, do not try to calculate the final output immediately.

Instead, write the expression for each gate separately.

For example:

- First gate: X1 = AB
- Second gate: X2 = CD
- Final gate: F = X1 + X2

Then substitute:

F = AB + CD

This makes the circuit easier to analyse and reduces mistakes.

### Universal gates and implementation thinking

A gate is universal when it can be used by itself to implement any Boolean function. NAND and NOR are universal because NOT, AND and OR can each be constructed from either one of them, and any Boolean function can be expressed using those operations.

**Exam distinction:** a gate's _logic function_ describes the relationship between input and output; an IC's _electrical characteristics_ describe matters such as supply voltage, fan-out, propagation delay and power. Do not treat the truth table as a complete electrical specification.
