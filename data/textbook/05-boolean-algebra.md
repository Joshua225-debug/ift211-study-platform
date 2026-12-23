## 2.1 Introduction {#m2-1}

> [!source] **Mano & Ciletti, Section 2.1** · book p. 38 · PDF p. 56.

- Binary logic is used in all of today's digital computers and devices, so the **cost** of the circuits that implement it matters to designers.
- Finding **simpler and cheaper, but equivalent**, circuits can greatly reduce the cost of a design.
- The mathematical methods that simplify circuits rely mainly on **Boolean algebra**. This chapter gives the vocabulary and foundation to optimise simple circuits and to understand the software tools that optimise circuits with millions of gates.

## 2.2 Basic Definitions {#m2-2}

> [!source] **Mano & Ciletti, Section 2.2** · book p. 38 · PDF p. 56.

> [!def] **Boolean algebra:** like any deductive mathematical system, it is defined by a **set of elements**, a **set of operators** and a number of unproved **axioms or postulates**.

> [!def] **Set:** any collection of objects, usually with a common property. x ∈ S means x is a member of S; y ∉ S means y is not. A countable set is written with braces: A = {1, 2, 3, 4}.
> **Binary operator** on S: a rule that gives, for each pair of elements of S, a **unique element of S**. In a ∗ b = c, ∗ is a binary operator only if a, b **and c** are all in S.

**Postulates** are the basic assumptions from which the rules, theorems and properties of a system are deduced. The most common ones (for a set S with a binary operator ∗):

| Postulate | Meaning |
|---|---|
| **Closure** | combining any two elements of S gives a unique element of S. E.g. the natural numbers N = {1, 2, 3, …} are closed under + but **not** under − (2 − 3 = −1 ∉ N) |
| **Associative law** | (x ∗ y) ∗ z = x ∗ (y ∗ z) |
| **Commutative law** | x ∗ y = y ∗ x |
| **Identity element** | there is an element e with e ∗ x = x ∗ e = x. E.g. 0 for + on the integers; N has **no** identity for + (0 is not in N) |
| **Inverse** | each x has an inverse y with x ∗ y = e. E.g. for + on the integers the inverse of a is −a |
| **Distributive law** | x ∗ (y · z) = (x ∗ y) · (x ∗ z) |

> [!def] **Field:** a set with two binary operators, each having properties 1–5, and together having property 6. The **field of real numbers** is the basis of ordinary algebra:

| In the field of real numbers | Meaning |
|---|---|
| + | addition; additive identity **0**; additive inverse defines **subtraction** |
| · | multiplication; multiplicative identity **1**; inverse 1/a (a ≠ 0) defines **division** |
| Distributive law | only · over +: a · (b + c) = (a · b) + (a · c) |

## 2.3 Axiomatic Definition of Boolean Algebra {#m2-3}

> [!source] **Mano & Ciletti, Section 2.3** · book p. 40 · PDF p. 58.

- **1854:** George Boole developed the algebraic system now called Boolean algebra.
- **1938:** Claude E. Shannon introduced a two-valued Boolean algebra called **switching algebra**, representing bistable electrical switching circuits.
- The formal definition uses the postulates of **E. V. Huntington (1904)**.

> [!def] **Huntington postulates:** the six postulates that define Boolean algebra on a set of elements B with two binary operators **+** and **·**.

| No. | Postulate |
|---|---|
| 1 | **Closure** with respect to + and to · |
| 2 | **Identity elements:** x + **0** = 0 + x = x; x · **1** = 1 · x = x |
| 3 | **Commutative:** x + y = y + x; x · y = y · x |
| 4 | **Distributive:** x · (y + z) = (x · y) + (x · z) **and** x + (y · z) = (x + y) · (x + z) |
| 5 | **Complement:** for every x there is x' with **x + x' = 1** and **x · x' = 0** |
| 6 | There are at least **two elements** x ≠ y in B |

> [!exam] Differences from ordinary algebra that the book points out:
> - The distributive law **x + (y · z) = (x + y)(x + z)** holds in Boolean algebra but **not** in ordinary algebra.
> - Boolean algebra has **no additive or multiplicative inverses**, so there is **no subtraction or division**.
> - Boolean algebra has the **complement** operation, which ordinary algebra does not.
> - The Huntington postulates do **not** include the associative law – it holds, but is **derived** from the other postulates.
> - Ordinary algebra uses the real numbers (an **infinite** set); two-valued Boolean algebra uses only **0 and 1**.

- The symbols + and · were chosen on purpose to make Boolean algebra feel familiar, but beginners must **not** use ordinary-algebra rules where they do not apply.
- **Elements vs variables:** the elements of B are the values; variables like x, y, z are just **symbols** that stand for elements.
- To have a Boolean algebra you must show: (1) the elements of B, (2) the rules for the two operators, and (3) that they satisfy the **six Huntington postulates**. Many Boolean algebras are possible; this course uses only the **two-valued** one (also used in set theory and propositional logic).

### Two-valued Boolean algebra

The algebra used for gates has only **two elements, B = {0, 1}**. Its operator tables are exactly **AND, OR and NOT** (Table 1.8):

| x | y | x · y | x + y | | x | x' |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | | 0 | 1 |
| 0 | 1 | 0 | 1 | | 1 | 0 |
| 1 | 0 | 0 | 1 | | | |
| 1 | 1 | 1 | 1 | | | |

**Checking the six postulates:**
1. **Closure** – every result is 0 or 1, which are in B.
2. **Identities** – 0 + 0 = 0, 0 + 1 = 1 + 0 = 1 (0 is the identity for +); 1 · 1 = 1, 1 · 0 = 0 · 1 = 0 (1 is the identity for ·).
3. **Commutative** – the tables are symmetric.
4. **Distributive** – x · (y + z) = (x · y) + (x · z) is checked with a truth table:

| x | y | z | y + z | x · (y + z) | x · y | x · z | (x · y) + (x · z) |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

   (+ over · is checked the same way.)
5. **Complement** – x + x' = 1 (0 + 1 = 1, 1 + 0 = 1) and x · x' = 0 (0 · 1 = 0, 1 · 0 = 0).
6. **Two elements** – 1 ≠ 0.

> [!note] So two-valued Boolean algebra is formally equivalent to the **binary logic** of Section 1.9. Engineers also call it **switching algebra**. From here on, "Boolean algebra" means the two-valued one.

## 2.4 Basic Theorems and Properties {#m2-4}

> [!source] **Mano & Ciletti, Section 2.4** · book p. 43 · PDF p. 61.

> [!def] **Duality principle:** every algebraic expression that can be derived from the postulates stays valid if the **operators (+ and ·) are interchanged** and the **identity elements (0 and 1) are interchanged**. (The postulates are listed in (a)/(b) pairs for this reason.)

- **To get the dual of an expression:** swap OR ↔ AND and swap 1s ↔ 0s.

### Postulates and theorems (Table 2.1)

| | (a) | (b) – dual |
|---|---|---|
| Postulate 2 | x + 0 = x | x · 1 = x |
| Postulate 5 | x + x' = 1 | x · x' = 0 |
| Theorem 1 | x + x = x | x · x = x |
| Theorem 2 | x + 1 = 1 | x · 0 = 0 |
| Theorem 3, involution | (x')' = x | |
| Postulate 3, commutative | x + y = y + x | xy = yx |
| Theorem 4, associative | x + (y + z) = (x + y) + z | x(yz) = (xy)z |
| Postulate 4, distributive | x(y + z) = xy + xz | x + yz = (x + y)(x + z) |
| Theorem 5, **DeMorgan** | (x + y)' = x'y' | (xy)' = x' + y' |
| Theorem 6, **absorption** | x + xy = x | x(x + y) = x |

- Postulates are **basic axioms** – no proof needed. **Theorems must be proved** from the postulates. Each relation is the **dual** of its pair.

### Proofs from the postulates

**Theorem 1(a): x + x = x**

| Step | Justification |
|---|---|
| x + x = (x + x) · 1 | postulate 2(b) |
| = (x + x)(x + x') | 5(a) |
| = x + xx' | 4(b) |
| = x + 0 | 5(b) |
| = x | 2(a) |

**Theorem 1(b): x · x = x** (each step is the dual of the step above)

| Step | Justification |
|---|---|
| x · x = xx + 0 | postulate 2(a) |
| = xx + xx' | 5(b) |
| = x(x + x') | 4(a) |
| = x · 1 | 5(a) |
| = x | 2(b) |

**Theorem 2(a): x + 1 = 1**

| Step | Justification |
|---|---|
| x + 1 = 1 · (x + 1) | postulate 2(b) |
| = (x + x')(x + 1) | 5(a) |
| = x + x' · 1 | 4(b) |
| = x + x' | 2(b) |
| = 1 | 5(a) |

Theorem 2(b): x · 0 = 0 **by duality**.

**Theorem 3: (x')' = x.** Postulate 5 defines the complement of x by x + x' = 1 and x · x' = 0. The complement of x' is x, and it is also (x')'. Since the complement is **unique**, (x')' = x.

**Theorem 6(a) – absorption: x + xy = x**

| Step | Justification |
|---|---|
| x + xy = x · 1 + xy | postulate 2(b) |
| = x(1 + y) | 4(a) |
| = x(y + 1) | 3(a) |
| = x · 1 | theorem 2(a) |
| = x | 2(b) |

Theorem 6(b): x(x + y) = x **by duality**.

### Proofs with truth tables

Both sides are checked for **every** combination of the variables.

| x | y | xy | x + xy |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

(x + xy) equals x in every row – absorption is verified.

The algebraic proofs of the **associative law and DeMorgan's theorem** are long, so the book uses truth tables:

| x | y | x + y | (x + y)' | x' | y' | x'y' |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

The columns for (x + y)' and x'y' are identical, so **(x + y)' = x'y'**.

### Operator precedence

**1. Parentheses → 2. NOT → 3. AND → 4. OR.** Example: in (x + y)', evaluate x + y first, then complement. In x'y', complement x and y first, then AND. (Ordinary arithmetic has the same order, with multiplication and addition in place of AND and OR.)

## 2.5 Boolean Functions {#m2-5}

> [!source] **Mano & Ciletti, Section 2.5** · book p. 46 · PDF p. 64.

> [!def] **Boolean function:** an algebraic expression made of **binary variables**, the constants 0 and 1, and the logic operation symbols. For each combination of variable values, the function is 1 or 0.

**Book example:** F₁ = x + y'z is 1 when x = 1, or when y' and z are both 1 (i.e. y = 0 and z = 1); 0 otherwise.

- A Boolean function can be written as a **truth table** with **2ⁿ rows** for n variables (count in binary from 0 to 2ⁿ − 1).

**Table 2.2 – truth tables for F₁ and F₂**

| x | y | z | F₁ = x + y'z | F₂ = x'y'z + x'yz + xy' |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

- It can also be drawn as a **logic-circuit diagram (schematic)**. Fig. 2.1 (F₁): an inverter for y', an AND gate for y'z, and an OR gate combining x with y'z. The variables are the circuit's **inputs**; F₁ is its **output**.
- There is **only one truth table** for a function, but it can be written **algebraically in many ways**. The expression decides how the gates are connected (and the gates decide the expression).

> [!exam] **Key fact:** by manipulating an expression with Boolean algebra, you can sometimes get a **simpler expression for the same function**, with **fewer gates and fewer gate inputs** – which reduces cost.

> [!def] **Literal:** a single variable within a term, in **complemented or uncomplemented** form (x or x').

### Algebraic manipulation

- When an expression is built with gates, **each term needs a gate** and **each variable in a term is a gate input**.

**Book example:** F₂ = x'y'z + x'yz + xy' (Fig. 2.2(a): two inverters, three AND gates, one OR gate). F₂ = 1 when xyz = 001 or 011, or xy = 10.

F₂ = x'y'z + x'yz + xy' = x'z(y' + y) + xy' = **x'z + xy'** (Fig. 2.2(b)).

| | Terms | Literals |
|---|---|---|
| F₂ = x'y'z + x'yz + xy' | 3 | 8 |
| F₂ = x'z + xy' | 2 | 4 |

Both give the same truth table (four 1s), so they are **equivalent**; the second needs fewer wires and components and is preferred.

- Reducing the number of **terms**, **literals**, or both usually gives a simpler circuit.
- Functions of up to **five variables** can be simplified by the **map method** (Chapter 3). Complex functions with many outputs use **computer minimisation programs**. The only manual method is **cut-and-try** with the basic relations – and it is subject to human error.

### Example 2.1 – simplify to a minimum number of literals

| Expression | Simplification | Result |
|---|---|---|
| 1. x(x' + y) | xx' + xy = 0 + xy | **xy** |
| 2. x + x'y | (x + x')(x + y) = 1 · (x + y) | **x + y** |
| 3. (x + y)(x + y') | x + xy + xy' + yy' = x(1 + y + y') | **x** |
| 4. xy + x'z + yz | xy + x'z + yz(x + x') = xy + xyz + x'z + x'yz = xy(1 + z) + x'z(1 + y) | **xy + x'z** (consensus theorem) |
| 5. (x + y)(x' + z)(y + z) | dual of 4 | **(x + y)(x' + z)** |

> [!note] Functions 1 and 2 are **duals** of each other and use dual steps. Function 3 is quicker with postulate 4(b): (x + y)(x + y') = x + yy' = **x**. Function 4 shows that **adding literals** sometimes leads to a simpler result. Function 5 comes from the dual of the steps for 4. Functions 4 and 5 together are the **consensus theorem**.

### Complement of a function

> [!def] **Complement of F (F'):** obtained by **interchanging 0s and 1s** in F's values. Algebraically, apply **DeMorgan's theorem** as many times as needed.

**Three-variable DeMorgan, derived:**

| Step | Justification |
|---|---|
| (A + B + C)' = (A + x)' | let B + C = x |
| = A'x' | theorem 5(a) (DeMorgan) |
| = A'(B + C)' | substitute B + C = x |
| = A'(B'C') | theorem 5(a) (DeMorgan) |
| = A'B'C' | theorem 4(b) (associative) |

**Generalised DeMorgan:**
- (A + B + C + D + … + F)' = A'B'C'D' … F'
- (ABCD … F)' = A' + B' + C' + D' + … + F'

> [!exam] The complement of a function = **interchange AND and OR** and **complement each literal**.

**Example 2.2 (using DeMorgan):**

- F₁ = x'yz' + x'y'z → F₁' = (x'yz')'(x'y'z)' = **(x + y' + z)(x + y + z')**
- F₂ = x(y'z' + yz) → F₂' = x' + (y'z' + yz)' = x' + (y'z')'(yz)' = **x' + (y + z)(y' + z')** = x' + yz' + y'z

**Example 2.3 (quick method):** take the **dual** of F and **complement each literal**.

- Dual of F₁ is (x' + y + z')(x' + y' + z); complementing each literal gives **F₁' = (x + y' + z)(x + y + z')**.
- F₂ = x(y'z' + yz). Dual: x + (y' + z')(y + z); complementing each literal gives **F₂' = x' + (y + z)(y' + z')**.
- (Remember: the **dual** swaps AND ↔ OR and 1 ↔ 0.)

## Chapter Summary {#m5-summary}

- Boolean algebra = set of elements + operators + postulates. Boole 1854; Shannon 1938 (switching algebra); **Huntington's six postulates (1904)**: closure, identities (0, 1), commutative, distributive (both), complement, two elements.
- No subtraction or division in Boolean algebra; x + yz = (x + y)(x + z) holds.
- **Duality:** swap + ↔ · and 0 ↔ 1.
- Theorems: idempotence, x + 1 = 1, involution, associative, **DeMorgan**, **absorption**.
- Precedence: parentheses, NOT, AND, OR.
- Fewer literals → fewer gates. Consensus: xy + x'z + yz = xy + x'z.
- Complement of F: DeMorgan, or dual + complement each literal.
