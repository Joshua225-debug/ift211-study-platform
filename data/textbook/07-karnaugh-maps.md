## 3.1 Introduction – Gate-Level Minimization {#m3-1}

> [!source] **Mano & Ciletti, Section 3.1** · book p. 73 · PDF p. 91.

> [!def] **Gate-level minimization:** the design task of finding the **best (optimal) arrangement of logic gates** that implements the Boolean functions describing a digital circuit.

- The task is well understood, but it is **hard to do by hand** when a circuit has more than a few inputs.
- Computer-based **logic synthesis tools** can minimize large sets of Boolean equations quickly.
- Even so, the designer must understand the mathematics behind it. This chapter teaches the **manual** method for simple circuits, which prepares you to use modern tools well.

## 3.2 The Map Method {#m3-2}

> [!source] **Mano & Ciletti, Section 3.2** · book p. 73 · PDF p. 91.

### Why a map method?

- The complexity of a circuit's gates depends directly on the complexity of its algebraic expression.
- A function has **only one truth table**, but it can be written algebraically in **many equivalent ways**.
- Simplifying with Boolean algebra (Section 2.4) is **awkward**, because there are **no fixed rules** that tell you what step to take next.
- The **map method** gives a **simple, straightforward procedure** for minimizing Boolean functions. It can be seen as a **pictorial form of a truth table**.

> [!def] **Karnaugh map (K-map):** a diagram made of **squares**, where **each square represents one minterm** of the function to be minimized.

### What the map gives you

- Any Boolean function is a sum of minterms, so a function appears on the map as the **area enclosed by the squares of its minterms**.
- The map shows **all the possible ways** the function can be written in standard form. By recognizing patterns, you can find alternative expressions and choose the simplest.
- Simplified expressions from the map are always in one of the two standard forms: **sum of products (SOP)** or **product of sums (POS)**.

> [!def] **Simplest expression (in this book):** the expression with the **minimum number of terms**, and the **smallest possible number of literals in each term**. It gives a circuit with the **fewest gates** and the **fewest inputs per gate**.

> [!note] The simplest expression is **not always unique** – sometimes two or more expressions satisfy the criteria equally well, and either answer is correct.

### Two-variable map (Fig. 3.1)

| x \ y | 0 (y') | 1 (y) |
|---|---|---|
| **0 (x')** | m₀ = x'y' | m₁ = x'y |
| **1 (x)** | m₂ = xy' | m₃ = xy |

- x is primed in row 0 and unprimed in row 1; y is primed in column 0 and unprimed in column 1.
- The map can show any of the 16 functions of two variables. Examples (Fig. 3.2):
  - **xy** = m₃ → a single 1 in the m₃ square.
  - **x + y** → 1s in m₁, m₂ and m₃, because m₁ + m₂ + m₃ = x'y + xy' + xy = x + y. The same three squares are the area covered by x (second row) **or** y (second column).

### Three-variable map (Fig. 3.3)

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | m₀ = x'y'z' | m₁ = x'y'z | m₃ = x'yz | m₂ = x'yz' |
| **1** | m₄ = xy'z' | m₅ = xy'z | m₇ = xyz | m₆ = xyz' |

- The minterms are **not in binary order** but in an order like the **Gray code** (Table 1.6): only **one bit changes** between neighbouring columns.
- To find a square's minterm, **join the row number and column number**: m₅ is row 1, column 01 → 101 = 5. You can also read m₅ = xy'z as the square in **row x** and **column y'z**.
- Each variable is 1 in four squares (written unprimed there) and 0 in four squares (primed there). The book writes the variable's letter beside the four squares where it is unprimed.

### The key property – adjacent squares

> [!def] **Adjacent squares:** any two squares next to each other (horizontally or vertically, **not diagonally**). They differ in **only one variable**, which is primed in one square and unprimed in the other.

Because of this, the sum of two adjacent minterms simplifies to **one product term with one fewer literal**:

**m₅ + m₇ = xy'z + xyz = xz(y' + y) = xz** – the variable that differs (y) is removed.

### Example 3.1 – F(x, y, z) = Σ(2, 3, 4, 5)

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | **1** | **1** |
| **1** | **1** | **1** | 0 | 0 |

- Upper-right pair (m₃, m₂): row 0 → x'; last two columns → y → **x'y**.
- Lower-left pair (m₄, m₅): row 1 → x; first two columns → y' → **xy'**.
- Four minterms are replaced by two product terms: **F = x'y + xy'**.

### Squares that are adjacent without touching

In the three-variable map, **m₀ is adjacent to m₂** and **m₄ is adjacent to m₆**, because each pair differs in one variable:

- m₀ + m₂ = x'y'z' + x'yz' = x'z'(y' + y) = **x'z'**
- m₄ + m₆ = xy'z' + xyz' = xz'(y' + y) = **xz'**

So the definition of adjacency is extended: think of the map as drawn on a surface where the **right and left edges touch**.

### Example 3.2 – F(x, y, z) = Σ(3, 4, 6, 7)

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 0 | **1** | 0 |
| **1** | **1** | 0 | **1** | **1** |

- Third column (m₃, m₇) → **yz**.
- m₄ and m₆ are adjacent across the edges → **xz'**.
- **F = yz + xz'**

### Groups of four

Any four adjacent squares in a three-variable map give a term with **one literal**:

m₀ + m₂ + m₄ + m₆ = x'y'z' + x'yz' + xy'z' + xyz' = x'z'(y' + y) + xz'(y' + y) = x'z' + xz' = z'(x' + x) = **z'**

> [!exam] The number of squares combined must always be a **power of two (1, 2, 4, 8)**. In a three-variable map:
> - 1 square → a term with **3** literals (a minterm)
> - 2 adjacent squares → **2** literals
> - 4 adjacent squares → **1** literal
> - all 8 squares → the function is always **1**

### Example 3.3 – F(x, y, z) = Σ(0, 2, 4, 5, 6)

| x \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | **1** | 0 | 0 | **1** |
| **1** | **1** | **1** | 0 | **1** |

- The four squares in the first and last columns (m₀, m₄, m₂, m₆) → **z'**.
- m₅ is left over. It is combined with m₄, **which has already been used**. This is not only allowed but **desirable**: the pair gives the two-literal term **xy'** instead of the three-literal minterm xy'z.
- **F = z' + xy'**

### Functions not given as a sum of minterms

If a function is in **sum-of-products** form (but not minterms), plot each product term on the map; a term may cover one, two or more squares. Then read the minterms from the map and simplify.

### Example 3.4 – F = A'C + A'B + AB'C + BC

- **A'C** → row A' (first row), columns where C = 1 (two middle columns) → squares 001 and 011.
- **A'B** → squares 011 and 010. Square 011 already has a 1 – mark it only once.
- **AB'C** → square 101 (m₅).
- **BC** → squares 011 and 111.

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | **1** | **1** | **1** |
| **1** | 0 | **1** | **1** | 0 |

(a) Sum of minterms: **F(A, B, C) = Σ(1, 2, 3, 5, 7)**
(b) Minimal SOP: the middle four squares give **C**; m₂ with m₃ gives **A'B** → **F = C + A'B**. The original expression had too many terms.

## 3.3 Four-Variable K-Map {#m3-3}

> [!source] **Mano & Ciletti, Section 3.3** · book p. 80 · PDF p. 98.

### The map (Fig. 3.8)

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | m₀ | m₁ | m₃ | m₂ |
| **01** | m₄ | m₅ | m₇ | m₆ |
| **11** | m₁₂ | m₁₃ | m₁₅ | m₁₄ |
| **10** | m₈ | m₉ | m₁₁ | m₁₀ |

- Rows and columns are numbered in **Gray code**, so only one digit changes between neighbouring rows or columns.
- A square's minterm = **row number joined to column number**. Third row (11) and second column (01) → 1101 = **m₁₃**.
- Adjacency: squares next to each other, **plus** the map is taken to lie on a surface where the **top and bottom edges** and the **left and right edges** touch. So m₀ and m₂ are adjacent, and so are m₃ and m₁₁.

> [!exam] Useful groups in a four-variable map:
> - 1 square → a term with **4** literals
> - 2 adjacent squares → **3** literals
> - 4 adjacent squares → **2** literals
> - 8 adjacent squares → **1** literal
> - 16 squares → the function is always **1**
>
> **No other combination of squares** can simplify the function.

### Example 3.5 – F(w, x, y, z) = Σ(0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14)

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | **1** | **1** | 0 | **1** |
| **01** | **1** | **1** | 0 | **1** |
| **11** | **1** | **1** | 0 | **1** |
| **10** | **1** | **1** | 0 | 0 |

1. The **eight** 1s in the two left columns combine to give the one-literal term **y'**.
2. The three 1s on the right must be grouped in twos or fours – the bigger the group, the fewer the literals.
3. The top two 1s on the right (m₂, m₆) join the top two on the left (m₀, m₄) → **w'z'**. Using a square more than once is allowed.
4. m₁₄ (row 11, column 10) is left. Instead of using it alone (4 literals), combine it with squares already used: the two middle rows × the two end columns (m₄, m₆, m₁₂, m₁₄) → **xz'**.

**F = y' + w'z' + xz'**

### Example 3.6 – F = A'B'C' + B'CD' + A'BCD' + AB'C'

The function has three terms with three literals and one with four. Each three-literal term covers two squares (e.g. A'B'C' covers 0000 and 0001). Plotted, the 1s are at m₀, m₁, m₂, m₆, m₈, m₉, m₁₀.

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | **1** | **1** | 0 | **1** |
| **01** | 0 | 0 | 0 | **1** |
| **11** | 0 | 0 | 0 | 0 |
| **10** | **1** | **1** | 0 | **1** |

- The **four corners** (m₀, m₂, m₈, m₁₀) → **B'D'** (corners are adjacent because the edges touch).
- The two left-hand 1s of the top row with the two of the bottom row (m₀, m₁, m₈, m₉) → **B'C'**.
- The remaining 1 (m₆) pairs with m₂ → **A'CD'**.

**F = B'D' + B'C' + A'CD'**

### Prime implicants

When choosing groups, make sure that:
1. **all** the minterms of the function are covered,
2. the **number of terms** is as small as possible, and
3. there are **no redundant terms** (terms whose minterms are all covered by other terms).

> [!def] **Prime implicant:** a product term obtained by combining the **maximum possible number of adjacent squares** in the map.

> [!def] **Essential prime implicant:** a prime implicant that is the **only** one covering some minterm (square).

How to find them on the map:
- A **single 1** is a prime implicant if it is not adjacent to any other 1.
- **Two adjacent 1s** form a prime implicant if they are not inside a group of four.
- **Four adjacent 1s** form a prime implicant if they are not inside a group of eight, and so on.
- To find the **essential** ones, look at each 1 and count how many prime implicants cover it. If only one covers it, that prime implicant is essential.

### Book example – F(A, B, C, D) = Σ(0, 2, 3, 5, 7, 8, 9, 10, 11, 13, 15)

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | **1** | 0 | **1** | **1** |
| **01** | 0 | **1** | **1** | 0 |
| **11** | 0 | **1** | **1** | 0 |
| **10** | **1** | **1** | **1** | **1** |

1. **Essential prime implicants** (Fig. 3.11a):
   - There is only one way to put **m₀** in a group of four: the corners → **B'D'**.
   - There is only one way to put **m₅** in a group of four: the centre → **BD**.
   - These two cover eight minterms.
2. Minterms still uncovered: **m₃, m₉, m₁₁** (Fig. 3.11b):
   - m₃ can be covered by **CD** or **B'C**.
   - m₉ can be covered by **AD** or **AB'**.
   - m₁₁ is covered by any of these four prime implicants.
3. The answer = the essential prime implicants + any two prime implicants that cover m₃, m₉ and m₁₁. There are **four equally good answers**:

| Simplified expressions |
|---|
| F = BD + B'D' + CD + AD |
| F = BD + B'D' + CD + AB' |
| F = BD + B'D' + B'C + AD |
| F = BD + B'D' + B'C + AB' |

> [!exam] **Procedure:** first find **all the essential prime implicants**. The simplified expression = the sum of all essential prime implicants **plus** any other prime implicants needed to cover the remaining minterms. Sometimes there is more than one way, each giving an equally simple answer.

### Maps with more than four variables

A five-variable map needs **32** squares and a six-variable map needs **64**. With many variables the number of squares becomes excessive and the adjacency rules get complicated. The book says maps for **more than four variables are difficult to use and are not considered** in the text.

> [!note] Five-variable maps were examined in past papers (e.g. 2018/2019). They are covered in your lecture notes (Notes → Topic 7 → Prime Implicants and Five-Variable Maps), not in this textbook.

## 3.4 Product-of-Sums Simplification {#m3-4}

> [!source] **Mano & Ciletti, Section 3.4** · book p. 84 · PDF p. 102.

### The idea

- The 1s on the map are the minterms of F. The minterms **not** included are the minterms of the **complement F'**.
- So F' is shown on the map by the squares **not** marked with 1s. Mark these empty squares with **0s**.
- Combining the 0s into valid groups gives a simplified **SOP expression for F'**.
- Complementing F' (DeMorgan's theorem) gives F back in **product-of-sums** form. Because of the generalized DeMorgan theorem, the result is **automatically** in POS form.

### Example 3.7 – F(A, B, C, D) = Σ(0, 1, 2, 5, 8, 9, 10) in (a) SOP and (b) POS

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 1 | 0 | 1 |
| **01** | 0 | 1 | 0 | 0 |
| **11** | 0 | 0 | 0 | 0 |
| **10** | 1 | 1 | 0 | 1 |

**(a)** Combining the 1s: **F = B'D' + B'C' + A'C'D**

**(b)** Combining the 0s gives the simplified complement: **F' = AB + CD + BD'**. Applying DeMorgan (take the dual and complement each literal, Section 2.4):

**F = (A' + B')(C' + D')(B' + D)**

### Gate implementation (Fig. 3.13)

- **SOP:** a group of **AND gates** (one per product term) feeding **one OR gate**.
- **POS:** a group of **OR gates** (one per sum term) feeding **one AND gate**.
- Complemented inputs are assumed to be available, so no inverters are drawn.

> [!def] **Two-level implementation:** a function in a standard form (SOP or POS) is implemented with **two levels of gates**. This may not be practical if a gate needs too many inputs.

### Starting from a product of maxterms (Table 3.1)

The procedure also works when the function is given as a **product of maxterms**:

| x | y | z | F |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

- As minterms: **F(x, y, z) = Σ(1, 3, 4, 6)**; as maxterms: **F(x, y, z) = Π(0, 2, 5, 7)**. The 1s are the minterms and the 0s are the maxterms.
- If you are given the minterms, mark 1s first and fill the rest with 0s. If you are given the maxterms, mark **0s first** in those squares and fill the rest with 1s.
- **SOP (combine 1s):** F = x'z + xz'
- **Combine 0s:** F' = xz + x'z' – showing that XOR is the complement of equivalence.
- **POS:** F = (x' + z')(x + z)

### Entering a POS function into the map

Take the **complement** of the function to find which squares get **0s**.

Book example: F = (A' + B' + C')(B + D). Its complement is **F' = ABC + B'D'**, so mark 0s in the squares of ABC and B'D' and 1s everywhere else.

## 3.5 Don't-Care Conditions {#m3-5}

> [!source] **Mano & Ciletti, Section 3.5** · book p. 88 · PDF p. 106.

- Normally a function is 1 for its listed minterms and 0 for all the others – this assumes every input combination is valid.
- In some applications the function is **not specified** for certain combinations. Example: a 4-bit code for the decimal digits has **six unused combinations**.

> [!def] **Incompletely specified function:** a function whose output is **not specified** for some input combinations.

> [!def] **Don't-care condition:** an unspecified minterm of a function – we **don't care** whether the function is 0 or 1 for that combination. It is marked **X** on the map.

- A don't-care **cannot be marked 1** (that would force the function to be 1) and **cannot be marked 0** (that would force it to be 0), so the X is used.
- When grouping, each X may be treated as **0 or 1**, whichever gives the **simplest expression**.

### Example 3.8 – F(w, x, y, z) = Σ(1, 3, 7, 11, 15) with d(w, x, y, z) = Σ(0, 2, 5)

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | X | 1 | 1 | X |
| **01** | 0 | X | 1 | 0 |
| **11** | 0 | 0 | 1 | 0 |
| **10** | 0 | 0 | 1 | 0 |

- All five 1s must be covered; the Xs may or may not be included.
- **yz** covers the four minterms in the third column.
- m₁ is left. Alone with m₃ it would give the three-literal term w'x'z, but using one or two Xs makes a group of four with two literals:
  - (a) Include X's **0 and 2**: **F = yz + w'x'**
  - (b) Include X **5**: **F = yz + w'z**
- Either answer satisfies the function.

> [!exam] The two answers are **not algebraically equal**:
> - F = yz + w'x' = **Σ(0, 1, 2, 3, 7, 11, 15)** – includes don't-cares 0 and 2 as 1s, and 5 as 0.
> - F = yz + w'z = **Σ(1, 3, 5, 7, 11, 15)** – includes don't-care 5 as 1, and 0 and 2 as 0s.
>
> Both cover the specified minterms 1, 3, 7, 11, 15, so both are acceptable for the incompletely specified function.

### POS with don't-cares

For the same function, the only way to group the 0s is to include don't-cares **0 and 2** with the 0s: **F' = z' + wy'**. Complementing:

**F(w, x, y, z) = z(w' + y) = Σ(1, 3, 5, 7, 11, 15)** – here 0 and 2 are treated as 0s and 5 as a 1.

## 3.6 NAND and NOR Implementation {#m3-6}

> [!source] **Mano & Ciletti, Section 3.6** · book p. 90 · PDF p. 108.

Digital circuits are often built with **NAND or NOR gates** instead of AND and OR gates, because NAND and NOR gates are **easier to fabricate** and are the **basic gates of all IC logic families**. So there are rules for converting AND–OR–NOT expressions into NAND or NOR diagrams.

### NAND circuits

> [!def] **Universal gate:** a gate type from which **any logic circuit** can be built. The **NAND** gate is universal.

To show this, the book shows AND, OR and NOT made from NAND gates only (Fig. 3.16):

| Operation | NAND construction |
|---|---|
| **Complement (NOT)** | a one-input NAND gate behaves exactly like an inverter |
| **AND** | two NAND gates: the first does NAND, the second inverts it back |
| **OR** | a NAND gate with an inverter (one-input NAND) on **each input**: (x'y')' = x + y |

### Two graphic symbols for NAND (Fig. 3.17)

| Symbol | Drawn as | Meaning |
|---|---|---|
| **AND-invert** | AND shape followed by a small circle (**bubble**) | (xyz)' |
| **Invert-OR** | OR shape with a bubble on **each input** | x' + y' + z' (same thing, by DeMorgan) |

> [!def] **Mixed notation:** a diagram that uses **both** NAND symbols. A **bubble** means complementation, and **two bubbles on the same line cancel** each other.

### Two-level NAND implementation

NAND implementation needs the function in **sum-of-products** form.

**F = AB + CD** (Fig. 3.18):
- (a) AND gates feeding an OR gate.
- (b) Replace the AND gates with NAND gates and the OR gate with a NAND drawn as **invert-OR**. Each line between the levels has two bubbles, which cancel, so (b) is the same as (a).
- (c) All gates drawn as AND-invert. Check by DeMorgan: F = ((AB)'(CD)')' = **AB + CD**.

### Example 3.9 – implement F(x, y, z) = Σ(1, 2, 3, 4, 5, 7) with NAND gates

1. Simplify with a map into SOP: **F = xy' + x'y + z**.
2. Two-level NAND implementation (Fig. 3.19b, mixed notation): a NAND for xy', a NAND for x'y, and a second-level NAND (invert-OR). Input **z needs a one-input NAND (inverter)** to cancel the bubble at the second-level gate.
3. Alternative (Fig. 3.19c): the inverter is removed and **z' is applied directly** to the second-level gate.

> [!exam] **Procedure for two-level NAND implementation:**
> 1. Simplify the function and express it in **sum-of-products** form.
> 2. Draw a **NAND gate for each product term** that has at least two literals; its inputs are the literals of the term (first level).
> 3. Draw a **single NAND gate** (AND-invert or invert-OR symbol) in the second level, fed by the first-level outputs.
> 4. A term with a **single literal** needs an **inverter** in the first level – but if the single literal is complemented, it can go straight to the second-level gate.

### Multilevel NAND circuits

Some designs have **three or more levels** of gates. The usual approach: write the function with AND, OR and complement; implement it with AND and OR gates; then convert to all-NAND if needed.

**Example: F = A(CD + B) + BC'** (Fig. 3.20). The AND–OR circuit has four levels: two AND gates, then an OR, then an AND, then an OR. To convert:
- change every **AND** gate to an **AND-invert** symbol,
- change every **OR** gate to an **invert-OR** symbol.
The circuit works as long as there are **two bubbles on each line**. The bubble on input B is not cancelled, so **B is changed to B'**.

> [!exam] **General procedure for converting a multilevel AND–OR diagram to all-NAND (mixed notation):**
> 1. Convert all **AND** gates to NAND gates with **AND-invert** symbols.
> 2. Convert all **OR** gates to NAND gates with **invert-OR** symbols.
> 3. Check every bubble. For each bubble **not cancelled** by another bubble on the same line, insert an **inverter** (one-input NAND) or **complement the input literal**.

**Second example: F = (AB' + A'B)(C + D')** (Fig. 3.21) – three levels. In the NAND version, the extra bubbles on inputs C and D' change them to **C'** and **D**, and the bubble at the output NAND complements the output, so an **inverter is added at the output** to get F back.

### NOR circuits

> [!def] The **NOR** operation is the **dual** of NAND, so all NOR rules are the duals of the NAND rules. **NOR is also a universal gate.**

| Operation | NOR construction (Fig. 3.22) |
|---|---|
| **Complement** | a one-input NOR gate acts as an inverter |
| **OR** | two NOR gates |
| **AND** | a NOR gate with inverters on each input: (x' + y')' = xy |

Two graphic symbols (Fig. 3.23): **OR-invert** (OR followed by a bubble) and **invert-AND** (bubbles on each input, then AND).

### Two-level NOR implementation

- Needs the function in **product-of-sums** form (get it from the map by combining the **0s** and complementing).
- First-level OR gates produce the sum terms → change them to NOR gates (**OR-invert**).
- The second-level AND gate → change it to a NOR gate (**invert-AND**).
- A **single-literal term** going into the second-level gate must be **complemented**.

**Example: F = (A + B)(C + D)E** (Fig. 3.24) – E is complemented to cancel the third bubble at the second-level gate.

### Multilevel NOR

Convert each **OR** gate to an **OR-invert** symbol and each **AND** gate to an **invert-AND** symbol; any bubble not cancelled on its line needs an inverter or a complemented literal. The book converts F = (AB' + A'B)(C + D') this way (Fig. 3.25); four input literals have to be complemented.

## 3.7 Other Two-Level Implementations {#m3-7}

> [!source] **Mano & Ciletti, Section 3.7** · book p. 97 · PDF p. 115.

### Wired logic

> [!def] **Wired logic:** connecting the **outputs of two gates directly with a wire** to produce a logic function. Only some NAND or NOR gates allow this.

| Wired connection | Function produced | Name |
|---|---|---|
| **Open-collector TTL NAND** outputs tied together → **wired-AND** | F = (AB)'·(CD)' = (AB + CD)' = (A' + B')(C' + D') | **AND–OR–INVERT** |
| **ECL NOR** outputs tied together → **wired-OR** | F = (A + B)' + (C + D)' = [(A + B)(C + D)]' | **OR–AND–INVERT** |

The wired-AND "gate" is **not a physical gate** – it is a symbol for the function made by the wire (drawn with lines through the centre). The book still treats these circuits as **two-level** implementations.

### Nondegenerate forms

With four gate types (AND, OR, NAND, NOR), choosing one type for the first level and one for the second gives **16** two-level combinations.

- **8 degenerate forms:** they reduce to a **single operation**. Example: AND gates feeding an AND gate just give the AND of all inputs.
- **8 nondegenerate forms:** they produce an SOP or POS implementation:

| | |
|---|---|
| AND–OR | OR–AND |
| NAND–NAND | NOR–NOR |
| NOR–OR | NAND–AND |
| OR–NAND | AND–NOR |

The first gate named is the first level; the second is the single gate in the second level. **Forms on the same line are duals.** AND–OR and OR–AND are the basic forms (Section 3.4); NAND–NAND and NOR–NOR were in Section 3.6. The remaining four are below.

### AND–OR–INVERT implementation

- **NAND–AND** and **AND–NOR** are equivalent; both perform the **AND–OR–INVERT** function (Fig. 3.27).
- AND–NOR looks like AND–OR but with an inversion (the bubble at the NOR output). It implements **F = (AB + CD + E)'**.
- Redrawing the NOR with its alternative symbol and moving the bubbles to the first-level outputs gives the NAND–AND form (the single variable E then needs an inverter, or E' is applied directly).
- **Use:** simplify the **complement F'** into **SOP** (combine the 0s). The AND–OR part produces F', and the built-in inversion gives F.

### OR–AND–INVERT implementation

- **OR–NAND** and **NOR–OR** perform the **OR–AND–INVERT** function (Fig. 3.28): **F = [(A + B)(C + D)E]'**.
- **Use:** simplify **F'** into **POS**; the OR–AND part produces F', and the inversion gives F.

### Table 3.2 – Implementation with other two-level forms

| Equivalent nondegenerate forms (a) | (b)* | Implements | Simplify F' into | To get output |
|---|---|---|---|---|
| AND–NOR | NAND–AND | AND–OR–INVERT | sum of products (combine 0s) | F |
| OR–NAND | NOR–OR | OR–AND–INVERT | product of sums (combine 1s, then complement) | F |

\*Form (b) needs an inverter for a single-literal term.

### Example 3.10 – implement the function of Fig. 3.29(a) in all four forms

The function is F = x'y'z' + xyz' (1s at m₀ and m₆).

1. **AND–OR–INVERT forms:** combine the 0s to get F' in SOP: **F' = x'y + xy' + z**, so **F = (x'y + xy' + z)'**. Implement with AND–NOR, or NAND–AND (which needs an inverter on z, or apply z' directly).
2. **OR–AND–INVERT forms:** first combine the 1s: F = x'y'z' + xyz'. Complement to get F' in POS: **F' = (x + y + z)(x' + y' + z)**, so **F = [(x + y + z)(x' + y' + z)]'**. Implement with OR–NAND or NOR–OR.

## Chapter Summary {#m7-summary}

- Gate-level minimization = finding the best gate implementation. K-map = pictorial truth table; one square per minterm.
- Squares are in **Gray-code order**; adjacent squares differ by one variable; edges wrap around (corners of a 4-variable map are adjacent).
- Groups of 1, 2, 4, 8, 16 squares; bigger groups → fewer literals. Reuse squares when it helps.
- **Prime implicant** = largest possible group; **essential** PI = only PI covering some minterm. Answer = all essential PIs + the fewest others needed.
- The book does **not** cover maps with more than four variables.
- **POS:** mark 0s, combine them to get F', complement with DeMorgan.
- **Don't-cares (X):** use as 1 or 0, whichever simplifies more; different answers may treat Xs differently.
- **NAND** (needs SOP) and **NOR** (needs POS) are universal; AND-invert/invert-OR and OR-invert/invert-AND symbols; uncancelled bubbles → inverter or complemented literal.
- Wired-AND (open-collector TTL) and wired-OR (ECL). 16 two-level forms: 8 degenerate, 8 nondegenerate; AND–OR–INVERT and OR–AND–INVERT use the simplified F'.
