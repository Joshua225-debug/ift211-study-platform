## 2.6 Canonical and Standard Forms {#m2-6}

> [!source] **Mano & Ciletti, Section 2.6** · book p. 51 · PDF p. 69.

### Minterms and maxterms

A variable appears either in **normal form (x)** or **complement form (x')**. Two variables ANDed give four combinations: x'y', x'y, xy', xy – each is a **minterm**. n variables give **2ⁿ** minterms (list the binary numbers 0 to 2ⁿ − 1 under the variables).

> [!def] **Minterm (standard product):** an AND term that contains **all n variables**, each **primed if the bit is 0** and **unprimed if the bit is 1**. There are 2ⁿ minterms, written **mⱼ**, where j is the decimal value of the binary number. Each minterm is 1 for exactly **one** input combination.

> [!def] **Maxterm (standard sum):** an OR term that contains **all n variables**, each **unprimed if the bit is 0** and **primed if the bit is 1**. Written **Mⱼ**. Each maxterm is 0 for exactly one input combination.

**Table 2.3 – three variables**

| x y z | Minterm | | Maxterm | |
|---|---|---|---|---|
| 000 | x'y'z' | m₀ | x + y + z | M₀ |
| 001 | x'y'z | m₁ | x + y + z' | M₁ |
| 010 | x'yz' | m₂ | x + y' + z | M₂ |
| 011 | x'yz | m₃ | x + y' + z' | M₃ |
| 100 | xy'z' | m₄ | x' + y + z | M₄ |
| 101 | xy'z | m₅ | x' + y + z' | M₅ |
| 110 | xyz' | m₆ | x' + y' + z | M₆ |
| 111 | xyz | m₇ | x' + y' + z' | M₇ |

> [!exam] **Each maxterm is the complement of its corresponding minterm**, and vice versa: Mⱼ = mⱼ'.

### Expressing a function from its truth table (Table 2.4)

| x y z | f₁ | f₂ |
|---|---|---|
| 000 | 0 | 0 |
| 001 | 1 | 0 |
| 010 | 0 | 0 |
| 011 | 0 | 1 |
| 100 | 1 | 0 |
| 101 | 0 | 1 |
| 110 | 0 | 1 |
| 111 | 1 | 1 |

**Sum of minterms** – OR the minterms of the rows where the function is **1**:
- f₁ = x'y'z + xy'z' + xyz = **m₁ + m₄ + m₇**
- f₂ = x'yz + xy'z + xyz' + xyz = **m₃ + m₅ + m₆ + m₇**

> [!exam] **Property 1:** any Boolean function can be expressed as a **sum of minterms** ("sum" = ORing).

**The complement** – OR the minterms of the rows where the function is **0**:
- f₁' = x'y'z' + x'yz' + x'yz + xy'z + xyz'

Complementing f₁' (DeMorgan) gives f₁ as a **product of maxterms**:
- f₁ = (x + y + z)(x + y' + z)(x + y' + z')(x' + y + z')(x' + y' + z) = **M₀M₂M₃M₅M₆**
- f₂ = (x + y + z)(x + y + z')(x + y' + z)(x' + y + z) = **M₀M₁M₂M₄**

> [!exam] **Property 2:** any Boolean function can be expressed as a **product of maxterms** ("product" = ANDing). Directly from the truth table: form a maxterm for each row where the function is **0**, then AND them.

> [!def] **Canonical form:** a Boolean function written as a **sum of minterms** or a **product of maxterms**.

### Sum of minterms

- With 2ⁿ minterms, each either in or out of a function, there are **2^(2ⁿ)** possible functions of n variables.
- **Method:** expand the expression into a sum of AND terms. If a term is **missing** a variable x, AND it with **(x + x')**.

### Example 2.4 – F = A + B'C as a sum of minterms

- A is missing B and C: A = A(B + B') = AB + AB', then A = AB(C + C') + AB'(C + C') = ABC + ABC' + AB'C + AB'C'
- B'C is missing A: B'C = B'C(A + A') = AB'C + A'B'C
- Combine: F = ABC + ABC' + AB'C + AB'C' + A'B'C. AB'C appears **twice** – remove one (theorem 1: x + x = x).
- In ascending order: F = A'B'C + AB'C' + AB'C + ABC' + ABC = **m₁ + m₄ + m₅ + m₆ + m₇**

**Shorthand:** **F(A, B, C) = Σ(1, 4, 5, 6, 7)**. Σ means ORing; the numbers are the minterm indices; the letters in brackets give the **order of the variables**.

**Alternative – truth table (Table 2.5):** put 1s where A = 1 or BC = 01 and read off the minterms.

| A B C | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| F = A + B'C | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |

### Product of maxterms

- **Method:** bring the function into **OR terms** with the distributive law **x + yz = (x + y)(x + z)**. Then OR any missing variable x into a term as **xx'**.

### Example 2.5 – F = xy + x'z as a product of maxterms

1. Distributive law: F = (xy + x')(xy + z) = (x + x')(y + x')(x + z)(y + z) = **(x' + y)(x + z)(y + z)**.
2. Each OR term is missing one variable:
   - x' + y = x' + y + zz' = (x' + y + z)(x' + y + z')
   - x + z = x + z + yy' = (x + y + z)(x + y' + z)
   - y + z = y + z + xx' = (x + y + z)(x' + y + z)
3. Combine and remove repeated terms: F = (x + y + z)(x + y' + z)(x' + y + z)(x' + y + z') = M₀M₂M₄M₅ = **Π(0, 2, 4, 5)** (Π means ANDing of maxterms).

### Conversion between canonical forms

- The **complement** of a sum-of-minterms function = the sum of the **minterms missing** from it (F is 1 on its minterms; F' is 1 everywhere else).
- Example: F(A, B, C) = Σ(1, 4, 5, 6, 7) → **F'(A, B, C) = Σ(0, 2, 3)** = m₀ + m₂ + m₃.
- Complement F' with DeMorgan: F = (m₀ + m₂ + m₃)' = m₀' · m₂' · m₃' = M₀M₂M₃ = **Π(0, 2, 3)**, because **mⱼ' = Mⱼ**.

> [!exam] **General rule:** to convert from one canonical form to the other, **interchange Σ and Π and list the numbers missing** from the original form. The total number of minterms or maxterms is **2ⁿ**.

**Using a truth table – F = xy + x'z (Table 2.6):** F = 1 where xy = 11 or xz = 01.

| x y z | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| F | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |

So **F(x, y, z) = Σ(1, 3, 6, 7)**; the missing numbers give **F = Π(0, 2, 4, 5)** – the same answer as Example 2.5.

### Standard forms

- Canonical forms are what you read straight from a truth table, but they are **very seldom** the forms with the fewest literals, because every minterm/maxterm must contain **all** the variables.

> [!def] **Standard forms:** **sum of products (SOP)** and **product of sums (POS)** in which terms may contain **one, two or any number** of literals.

- **SOP:** AND terms (**product terms**) ORed together, e.g. **F₁ = y' + xy + x'yz'** (terms with one, two and three literals).
- **POS:** OR terms (**sum terms**) ANDed together, e.g. **F₂ = x(y' + z)(x' + y + z')**.
- The words "product" and "sum" come from the similarity of AND to multiplication and OR to addition.

> [!def] **Two-level implementation (Fig. 2.3):** an SOP expression is built with a group of **AND gates** (one per product term, except a single literal) followed by **one OR gate**; a POS expression with **OR gates** (one per sum term, except a single literal) followed by **one AND gate**. Inputs are assumed available in both true and complemented form, so no inverters are drawn.

- A **non-standard** form such as **F₃ = AB + C(D + E)** is neither SOP nor POS. It needs two AND gates and two OR gates in **three levels** (Fig. 2.4(a)). The distributive law removes the parentheses: **F₃ = AB + CD + CE** – a two-level SOP circuit (Fig. 2.4(b)).
- Two-level implementation is preferred because it gives the **least delay** through the gates when a signal passes from inputs to output. However, the number of inputs to a gate may not be practical.

## Chapter Summary {#m6-summary}

- **Minterm:** all variables, 1 in one row (0 → primed). **Maxterm:** all variables, 0 in one row (1 → primed). Mⱼ = mⱼ'.
- **Canonical:** Σ of minterms (rows with 1) or Π of maxterms (rows with 0). Any function can be written both ways (Table 2.4: f₁ = Σ(1,4,7) = Π(0,2,3,5,6)).
- Expand a term by ANDing with (x + x') or ORing with xx'.
- Σ ↔ Π: list the missing numbers. Σ(1,4,5,6,7) = Π(0,2,3).
- **Standard forms:** SOP and POS with any number of literals per term → **two-level** circuits (least delay).
