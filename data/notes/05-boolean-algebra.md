## Why Boolean Algebra Is Needed {#t5-need}

> [!source] **Sources:** Dr. Alamu Femi O.'s lecture slides _Boolean Algebra_ (main lecture source), _DSD Unit 2 notes_ (Laws and Rules of Boolean Algebra, DeMorgan's Theorems, Simplification), topic notes _"Unit II – Boolean Algebra and Logic Gates"_ and _"Boolean Operations and Expressions"_, Mano & Ciletti Sections 2.2–2.5.

> [!def] **Boolean algebra:** a branch of algebra that deals with **binary variables** and **logical operations** (AND, OR, NOT). It provides a mathematical method for describing, analysing and simplifying digital circuits.

### What Boolean algebra means

In digital electronics, information is represented using two possible values:

- **0** represents LOW or FALSE.
- **1** represents HIGH or TRUE.

Boolean algebra works with these two values rather than the range of numbers used in ordinary algebra.

It uses three basic logical operations:

| Operation | Symbol           | Meaning                                   |
| --------- | ---------------- | ----------------------------------------- |
| AND       | `·` or no symbol | Output is 1 only when all inputs are 1.   |
| OR        | `+`              | Output is 1 when at least one input is 1. |
| NOT       | `'`              | Reverses the value of a variable.         |

For example:

- `A + B` means A OR B.
- `AB` means A AND B.
- `A'` means NOT A.

**Important:** Boolean addition is not ordinary arithmetic addition. In Boolean algebra, `1 + 1 = 1` because OR produces 1 whenever at least one input is 1.

Similarly, Boolean multiplication is logical AND. For example, `1 · 1 = 1`, but `1 · 0 = 0`.

### The problem with schematics and truth tables (Dr. Alamu)

In the study of digital circuits, two common methods are used to represent combinational logic:

1. **Schematics:** diagrams showing logic gates and their connections.
2. **Truth tables:** tables showing the output for every possible combination of input values.

However, these methods become difficult to use when circuits become complex.

According to Dr. Alamu, they are inadequate because:

- Both can take **too much space** to describe complex circuits with numerous inputs.
- A truth table can hide information about the actual arrangement and structure of the circuit.
- A schematic diagram can be difficult to use when trying to determine the output for every input combination.

For example, a circuit with four binary inputs has:

\[
2^4=16
\]

possible input combinations.

A circuit with eight inputs has:

\[
2^8=256
\]

possible input combinations.

As the number of inputs increases, the truth table becomes larger.

To overcome these problems, Boolean algebra provides a mathematical method for representing digital circuits using **Boolean expressions**.

A Boolean expression uses input variable names such as A, B, C and D, together with logical operators.

For example:

\[
F=AB+C
\]

This expression describes a circuit in which:

1. A and B are connected to an AND operation.
2. The result is ORed with C.
3. The final result is F.

Boolean expressions can therefore be used to describe, evaluate and simplify digital circuits.

### Benefits of simplifying Boolean expressions

1. Just like ordinary algebra, Boolean algebra has a set of rules that can be applied to simplify expressions.
2. A simpler expression can produce the **same output** as the original expression while requiring fewer logic gates.
3. A lower gate count can result in cheaper circuitry, smaller circuit boards and lower power consumption.
4. If software uses binary logic, Boolean expressions can describe its logical operations. Simplifying those operations may reduce the number of operations required and improve efficiency.

**Example:**

Consider:

\[
F=AB+AB
\]

Using the Boolean rule:

\[
A+A=A
\]

we obtain:

\[
F=AB
\]

The original expression contains two identical AND terms connected to an OR operation. The simplified expression requires only one AND operation.

> [!note] **Mano (Section 2.1):** Finding simpler and cheaper, but equivalent, circuits can greatly reduce the cost of a design. The methods used rely mainly on Boolean algebra.

---

## Laws of Boolean Algebra {#t5-laws}

> [!def] **Law of Boolean algebra:** a rule that is always true for Boolean variables and can be used to rewrite an expression without changing its value.

Boolean algebra laws allow us to manipulate expressions while preserving their logical meaning.

For example:

\[
A+B=B+A
\]

This tells us that changing the order of the variables in an OR operation does not change the output.

### Proving a law with a truth table (Dr. Alamu)

A Boolean law can be proved using a truth table.

If a rule states that two expressions are equal:

1. Construct a truth table for the first expression.
2. Construct a truth table for the second expression.
3. Compare their output columns.
4. If both output columns are identical for every possible input combination, the expressions are equivalent.

The slides demonstrate this using the commutative law of OR:

\[
A+B=B+A
\]

| A   | B   | A + B | B + A |
| --- | --- | ----- | ----- |
| 0   | 0   | 0     | 0     |
| 0   | 1   | 1     | 1     |
| 1   | 0   | 1     | 1     |
| 1   | 1   | 1     | 1     |

The two output columns are identical. Therefore:

\[
\boxed{A+B=B+A}
\]

The manipulation of Boolean expressions is based on fundamental laws. Some of these laws extend from ordinary algebra, although Boolean algebra also has important differences.

**Unit 2 notes:** The commutative, associative and distributive laws are the same in their general form as those in ordinary algebra.

### Commutative laws

> [!def] **Commutative law (Dr. Alamu):** the results of AND and OR are the same regardless of the order of their operands.

The commutative laws apply to both OR and AND operations.

**1. Commutative law of OR**

\[
\boxed{A+B=B+A}
\]

The order in which variables are ORed makes no difference.

For example:

\[
0+1=1+0=1
\]

Applied to an OR gate, it does not matter which input each variable is connected to. The output remains the same.

**2. Commutative law of AND**

\[
\boxed{A\cdot B=B\cdot A}
\]

The order in which variables are ANDed makes no difference.

For example:

\[
1\cdot0=0\cdot1=0
\]

Applied to an AND gate, exchanging the positions of the inputs does not change the output.

The symbol `≡` may also be used to mean logically equivalent.

### Associative laws

> [!def] **Associative law (Dr. Alamu):** the results of AND and OR with three or more operands are the same regardless of which pair is operated on first.

The associative laws allow us to change the grouping of variables without changing the result.

**1. Associative law of OR**

\[
\boxed{A+(B+C)=(A+B)+C}
\]

For example, let A = 1, B = 0 and C = 0.

\[
1+(0+0)=1+0=1
\]

and:

\[
(1+0)+0=1+0=1
\]

Both groupings produce the same result.

**2. Associative law of AND**

\[
\boxed{A(BC)=(AB)C}
\]

For example, let A = 1, B = 1 and C = 0.

\[
1(1\cdot0)=1\cdot0=0
\]

and:

\[
(1\cdot1)0=1\cdot0=0
\]

Both groupings produce the same result.

**Practical meaning:** When a circuit has several OR or AND operations of the same type, the variables can be regrouped without changing the logical function.

### Distributive law

> [!def] **Distributive law (Dr. Alamu):** ANDing an operand with an OR expression is equivalent to ORing the results of an AND operation between the first operand and each operand in the OR expression.

The first distributive law is:

\[
\boxed{A(B+C)=AB+AC}
\]

This means that A is multiplied by each variable inside the bracket, and the resulting products are ORed together.

**Example:**

\[
A(B+C)
\]

Distribute A:

\[
=AB+AC
\]

This is called **expansion**.

The same law can be used in reverse to factor out a common variable:

\[
\boxed{AB+AC=A(B+C)}
\]

This is called **factoring**.

**Example:**

\[
AB+AC
\]

Both terms contain A. Take A outside the bracket:

\[
=A(B+C)
\]

Boolean algebra has a second distributive law, which is particularly important because it is not generally valid in ordinary algebra.

**Second distributive law:**

\[
\boxed{A+BC=(A+B)(A+C)}
\]

This allows an OR operation to be distributed over an AND expression.

**Example:**

\[
A+BC
\]

Using the second distributive law:

\[
=(A+B)(A+C)
\]

> [!exam] The distributive law `A + BC = (A + B)(A + C)` is valid in Boolean algebra but not in ordinary algebra. It is very useful for simplification.

---

## Rules of Boolean Algebra {#t5-rules}

> [!source] Dr. Alamu's slides (NOT, OR, AND, XOR rules) and Unit 2 notes **Table 4-1 – 12 basic rules**. Rules 1–9 are explained with logic gates; rules 10–12 are derived from simpler rules and laws.

A Boolean law describes a general relationship between expressions. A Boolean rule is an identity that can be directly applied to simplify an expression.

### Table 4-1 – Basic rules of Boolean algebra (Unit 2 notes)

| No. | Rule       | No. | Rule                    |
| --- | ---------- | --- | ----------------------- |
| 1   | A + 0 = A  | 7   | A · A = A               |
| 2   | A + 1 = 1  | 8   | A · A' = 0              |
| 3   | A · 0 = 0  | 9   | (A')' = A               |
| 4   | A · 1 = A  | 10  | A + AB = A              |
| 5   | A + A = A  | 11  | A + A'B = A + B         |
| 6   | A + A' = 1 | 12  | (A + B)(A + C) = A + BC |

These twelve rules form an important foundation for Boolean simplification.

### NOT rule (Rule 9)

> [!def] **Double complement:** `(A')' = A` – the double complement of a variable is always the original variable.

The NOT operation reverses a variable:

- If A = 0, then A' = 1.
- If A = 1, then A' = 0.

Applying NOT a second time returns the original value.

Therefore:

\[
\boxed{(A')'=A}
\]

Dr. Alamu compares this to the negative of a negative being positive in ordinary algebra. Although NOT has no direct equivalent in ordinary algebra, it works in a similar way.

**Truth-table proof:**

| A   | A'  | (A')' |
| --- | --- | ----- |
| 0   | 1   | 0     |
| 1   | 0   | 1     |

The first and third columns are identical. Therefore, the double complement of A is A.

In a circuit, this rule can be represented by two NOT gates connected in series. The first gate inverts the signal, and the second gate restores the original signal.

### OR rules (Rules 1, 2, 5, 6)

**Dr. Alamu:** If an input to a gate is a constant 0 or 1, or the same signal is connected to more than one input, a simplification is almost always possible.

| Rule              | Explanation (Dr. Alamu / Unit 2)                                                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. A + 0 = A**  | A variable ORed with 0 equals the variable. The logic-0 input drops out, leaving the other input to stand on its own. If A = 1, the output is 1. If A = 0, the output is 0. |
| **2. A + 1 = 1**  | A variable ORed with 1 is always 1. A logic 1 forces the output to 1, regardless of the value of A.                                                                         |
| **5. A + A = A**  | A variable ORed with itself equals the variable. If A = 0, the output is 0. If A = 1, the output is 1.                                                                      |
| **6. A + A' = 1** | A variable and its complement always have opposite values. One must be 1, so their OR is always 1.                                                                          |

**Understanding Rule 1:**

\[
A+0=A
\]

| A   | 0   | A + 0 |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 1   | 0   | 1     |

The output follows A.

**Understanding Rule 2:**

\[
A+1=1
\]

| A   | 1   | A + 1 |
| --- | --- | ----- |
| 0   | 1   | 1     |
| 1   | 1   | 1     |

The output is always 1 because one input is permanently 1.

**Understanding Rule 5:**

\[
A+A=A
\]

| A   | A   | A + A |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 1   | 1   | 1     |

Connecting the same signal to both inputs of an OR gate does not change its value.

**Understanding Rule 6:**

\[
A+A'=1
\]

| A   | A'  | A + A' |
| --- | --- | ------ |
| 0   | 1   | 1      |
| 1   | 0   | 1      |

The variable and its complement always guarantee that at least one input is 1.

### AND rules (Rules 3, 4, 7, 8)

| Rule              | Explanation                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **3. A · 0 = 0**  | An AND gate needs all inputs to be 1 to produce an output of 1. Since one input is permanently 0, the output is always 0. |
| **4. A · 1 = A**  | With one input fixed at 1, the output follows the other input.                                                            |
| **7. A · A = A**  | A variable ANDed with itself equals the variable.                                                                         |
| **8. A · A' = 0** | A variable and its complement cannot both be 1. Therefore, their AND is always 0.                                         |

**Understanding Rule 3:**

\[
A\cdot0=0
\]

| A   | 0   | A · 0 |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 1   | 0   | 0     |

The output is always 0 because an AND gate requires all inputs to be 1.

**Understanding Rule 4:**

\[
A\cdot1=A
\]

| A   | 1   | A · 1 |
| --- | --- | ----- |
| 0   | 1   | 0     |
| 1   | 1   | 1     |

The output follows A.

**Understanding Rule 7:**

\[
A\cdot A=A
\]

| A   | A   | A · A |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 1   | 1   | 1     |

The same signal connected to both inputs of an AND gate produces the original signal.

**Understanding Rule 8:**

\[
A\cdot A'=0
\]

| A   | A'  | A · A' |
| --- | --- | ------ |
| 0   | 1   | 0      |
| 1   | 0   | 0      |

Since A and A' are always opposite, they can never both be 1.

### XOR rules (Dr. Alamu)

A two-input XOR gate produces 1 when its inputs are different and 0 when its inputs are the same.

The XOR operation is represented by:

\[
A\oplus B
\]

| A   | B   | A ⊕ B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 1     |
| 1   | 0   | 1     |
| 1   | 1   | 0     |

The following rules can be derived from this truth table:

| Rule           | Explanation                                                        |
| -------------- | ------------------------------------------------------------------ |
| **A ⊕ 0 = A**  | With one input at 0, the output follows the other input.           |
| **A ⊕ 1 = A'** | With one input at 1, the XOR gate acts as an inverter.             |
| **A ⊕ A = 0**  | The same operand on both inputs means the inputs are always equal. |
| **A ⊕ A' = 1** | The inputs are always different, so the output is always 1.        |

**Example:**

If A = 1:

\[
1\oplus0=1
\]

but:

\[
1\oplus1=0
\]

This demonstrates why XOR is commonly described as the inequality detector.

### Derived rules (Rules 10–12)

**Dr. Alamu:** Combining the NOT, OR and AND rules with the commutative, associative and distributive laws allows us to derive other rules. These rules can also be proved using truth tables.

### Rule 10: A + AB = A (Absorption law)

This rule states that the term AB is unnecessary when A is already present in an OR expression.

**Proof:**

| Step              | Reason                               |
| ----------------- | ------------------------------------ |
| A + AB = A(1 + B) | Factoring using the distributive law |
| = A · 1           | Rule 2: 1 + B = 1                    |
| = A               | Rule 4: A · 1 = A                    |

Therefore:

\[
\boxed{A+AB=A}
\]

**Understanding the rule:**

If A = 1, the entire expression is already 1, regardless of B.

If A = 0, then AB must also be 0.

Therefore, AB cannot change the result produced by A.

Table 4-2 shows the truth table:

| A   | B   | AB  | A + AB |
| --- | --- | --- | ------ |
| 0   | 0   | 0   | 0      |
| 0   | 1   | 0   | 0      |
| 1   | 0   | 0   | 1      |
| 1   | 1   | 1   | 1      |

The A and A + AB columns are identical. Therefore, the circuit containing an AND gate feeding an OR gate reduces to just the wire A.

**Dr. Alamu's version of the same proof:**

| Step                | Reason           |
| ------------------- | ---------------- |
| A + A·B = A·1 + A·B | Rule: A · 1 = A  |
| = A·(1 + B)         | Distributive law |
| = A·(B + 1)         | Commutative law  |
| = A·1               | Rule: A + 1 = 1  |
| = A                 | Rule: A · 1 = A  |

### Rule 11: A + A'B = A + B

This rule allows an expression containing a complemented variable to be simplified.

**Proof:**

| Step                     | Reason                               |
| ------------------------ | ------------------------------------ |
| A + A'B = (A + AB) + A'B | Rule 10: A = A + AB                  |
| = (AA + AB) + A'B        | Rule 7: A = AA                       |
| = AA + AB + AA' + A'B    | Add AA' = 0 using Rule 8             |
| = (A + A')(A + B)        | Factoring using the distributive law |
| = 1 · (A + B)            | Rule 6: A + A' = 1                   |
| = A + B                  | Rule 4: 1 · (A + B) = A + B          |

Therefore:

\[
\boxed{A+A'B=A+B}
\]

**Dr. Alamu's truth-table proof:**

| A   | B   | A'  | A'B | A + A'B | A + B |
| --- | --- | --- | --- | ------- | ----- |
| 0   | 0   | 1   | 0   | 0       | 0     |
| 0   | 1   | 1   | 1   | 1       | 1     |
| 1   | 0   | 0   | 0   | 1       | 1     |
| 1   | 1   | 0   | 0   | 1       | 1     |

The final two columns are identical. Therefore, the rule is valid.

### Rule 12: (A + B)(A + C) = A + BC

This rule is another important Boolean identity.

**Unit 2 proof:**

| Step                               | Reason            |
| ---------------------------------- | ----------------- |
| (A + B)(A + C) = AA + AC + AB + BC | Distributive law  |
| = A + AC + AB + BC                 | Rule 7: AA = A    |
| = A(1 + C) + AB + BC               | Factoring         |
| = A · 1 + AB + BC                  | Rule 2: 1 + C = 1 |
| = A(1 + B) + BC                    | Factoring         |
| = A · 1 + BC                       | Rule 2: 1 + B = 1 |
| = A + BC                           | Rule 4: A · 1 = A |

Therefore:

\[
\boxed{(A+B)(A+C)=A+BC}
\]

**Dr. Alamu's proof uses FOIL.**

FOIL is a memory aid for multiplying two brackets. It works in Boolean algebra because it applies the distributive law.

- **F – First:** AND the first terms of each OR expression.
- **O – Outside:** AND the outside terms.
- **I – Inside:** AND the inside terms.
- **L – Last:** AND the last terms of each OR expression.

| Step                                 | Reason           |
| ------------------------------------ | ---------------- |
| (A + B)(A + C) = (A + B)A + (A + B)C | Distributive law |
| = AA + BA + AC + BC                  | Distributive law |
| = A + BA + AC + BC                   | Rule: A · A = A  |
| = A + AB + AC + BC                   | Commutative law  |
| = A + AC + BC                        | Rule: A + AB = A |
| = A + BC                             | Rule: A + AC = A |

**Important:** FOIL is only a way to remember the expansion process. The actual mathematical justification is the distributive law.

---

## Proofs Using the Laws and Rules {#t5-proofs}

> [!exam] In a Boolean algebra proof, write **one step per line** and give the **law or rule** used for each step. This makes the proof easy to follow and helps demonstrate that every transformation is valid.

### 2025/2026 exam, Q3a: Prove A'B'C' + A'B'C + A'BC' + A'BC = A'

We are required to show that the given expression is equivalent to A'.

**Given:**

\[
A'B'C'+A'B'C+A'BC'+A'BC
\]

**Step-by-step proof:**

| Step | Working                    | Reason                                |
| ---- | -------------------------- | ------------------------------------- |
| 1    | A'B'(C' + C) + A'B(C' + C) | Distributive law: factor common terms |
| 2    | A'B'·1 + A'B·1             | Complement law: C' + C = 1            |
| 3    | A'B' + A'B                 | Identity law: A · 1 = A               |
| 4    | A'(B' + B)                 | Distributive law: factor A'           |
| 5    | A'·1                       | Complement law: B' + B = 1            |
| 6    | **A'**                     | Identity law: A' · 1 = A'             |

Therefore:

\[
\boxed{A'B'C'+A'B'C+A'BC'+A'BC=A'}
\]

**Why this works:**

The original expression contains all four possible combinations of B and C, while A' is common to every term.

Because:

\[
B'+B=1
\]

and:

\[
C'+C=1
\]

all the combinations involving B and C disappear, leaving A'.

### Mano's proofs from the postulates

Mano & Ciletti demonstrate that several important Boolean theorems can be derived from the fundamental postulates.

#### Theorem 1(a): x + x = x

| Step                | Postulate          |
| ------------------- | ------------------ |
| x + x = (x + x) · 1 | 2(b): Identity     |
| = (x + x)(x + x')   | 5(a): Complement   |
| = x + xx'           | 4(b): Distributive |
| = x + 0             | 5(b): Complement   |
| = x                 | 2(a): Identity     |

Therefore:

\[
\boxed{x+x=x}
\]

This is the idempotent law of OR.

#### Theorem 2(a): x + 1 = 1

| Step                | Postulate          |
| ------------------- | ------------------ |
| x + 1 = 1 · (x + 1) | 2(b): Identity     |
| = (x + x')(x + 1)   | 5(a): Complement   |
| = x + x' · 1        | 4(b): Distributive |
| = x + x'            | 2(b): Identity     |
| = 1                 | 5(a): Complement   |

Therefore:

\[
\boxed{x+1=1}
\]

#### Theorem 6(a): x + xy = x

\[
x\cdot1+xy
\]

Factor x:

\[
=x(1+y)
\]

Using the commutative law:

\[
=x(y+1)
\]

Since:

\[
y+1=1
\]

we obtain:

\[
=x\cdot1
\]

Therefore:

\[
\boxed{x+xy=x}
\]

This is the absorption theorem.

Each corresponding (b) theorem follows by **duality**.

---

## Simplification {#t5-simplification}

> [!def] **Simplification (Unit 2):** a simplified Boolean expression uses the fewest gates possible to implement a given expression.

Boolean simplification means reducing an expression without changing its output.

The goal is to remove unnecessary variables, terms and operations so that the resulting circuit is simpler.

### Example (Unit 2 / topic note): Simplify AB + A(B + C) + B(B + C)

**Given:**

\[
AB+A(B+C)+B(B+C)
\]

**Step 1: Expand the brackets.**

\[
=AB+AB+AC+BB+BC
\]

**Step 2: Apply the idempotent law.**

Since:

\[
BB=B
\]

we obtain:

\[
=AB+AB+AC+B+BC
\]

**Step 3: Remove the repeated term.**

Using:

\[
AB+AB=AB
\]

we obtain:

\[
=AB+AC+B+BC
\]

**Step 4: Apply absorption to B + BC.**

\[
B+BC=B
\]

Therefore:

\[
=AB+AC+B
\]

**Step 5: Apply absorption to B + AB.**

\[
B+AB=B
\]

Therefore:

\[
\boxed{B+AC}
\]

| Step | Working                | Rule                 |
| ---- | ---------------------- | -------------------- |
| 1    | AB + AB + AC + BB + BC | Distributive law     |
| 2    | AB + AB + AC + B + BC  | Rule 7: BB = B       |
| 3    | AB + AC + B + BC       | Rule 5: AB + AB = AB |
| 4    | AB + AC + B            | Rule 10: B + BC = B  |
| 5    | **B + AC**             | Rule 10: AB + B = B  |

At this point, the expression is as simple as possible.

Fig. 4-17: the original circuit needs five gates, while the simplified expression B + AC needs only one AND gate and one OR gate.

### Example (Unit 2 exercise): Simplify [AB'(C + BD) + A'B']C

**Given:**

\[
[AB'(C+BD)+A'B']C
\]

**Step 1: Expand the first bracket.**

\[
AB'(C+BD)=AB'C+AB'BD
\]

Since:

\[
B'B=0
\]

then:

\[
AB'BD=0
\]

Therefore:

\[
AB'(C+BD)=AB'C
\]

**Step 2: Substitute into the original expression.**

\[
[AB'C+A'B']C
\]

Distribute C:

\[
=AB'CC+A'B'C
\]

Using the idempotent law:

\[
CC=C
\]

Therefore:

\[
=AB'C+A'B'C
\]

**Step 3: Factor out B'C.**

\[
=B'C(A+A')
\]

Using the complement law:

\[
A+A'=1
\]

Therefore:

\[
=B'C\cdot1
\]

Final answer:

\[
\boxed{B'C}
\]

> [!note] The overbars in the Unit 2 scan did not survive text extraction. The bars shown here are the standard version of this textbook exercise (Floyd); the working is checked.

### Example (Unit 2 exercise): Simplify A'BC + AB'C' + A'B'C' + AB'C + ABC

**Given:**

\[
F=A'BC+AB'C'+A'B'C'+AB'C+ABC
\]

First, identify the minterms.

A minterm is a product term in which every variable appears once, either complemented or uncomplemented.

Using the variable order A, B, C:

| Term   | Binary combination | Decimal minterm |
| ------ | ------------------ | --------------- |
| A'B'C' | 000                | 0               |
| A'BC   | 011                | 3               |
| AB'C'  | 100                | 4               |
| AB'C   | 101                | 5               |
| ABC    | 111                | 7               |

Therefore:

\[
\boxed{F=\Sigma(0,3,4,5,7)}
\]

Now simplify the expression.

**Step 1: Combine A'BC and ABC.**

\[
A'BC+ABC
\]

Factor BC:

\[
=BC(A'+A)
\]

Using:

\[
A'+A=1
\]

we get:

\[
=BC
\]

**Step 2: Combine AB'C' and A'B'C'.**

\[
AB'C'+A'B'C'
\]

Factor B'C':

\[
=B'C'(A+A')
\]

\[
=B'C'\cdot1
\]

\[
=B'C'
\]

**Step 3: Combine AB'C' and AB'C.**

\[
AB'C'+AB'C
\]

Factor AB':

\[
=AB'(C'+C)
\]

\[
=AB'\cdot1
\]

\[
=AB'
\]

The term AB'C' has been used in two combinations. This is allowed because Boolean algebra follows the idempotent law:

\[
X+X=X
\]

Therefore, the simplified result is:

\[
\boxed{F=BC+B'C'+AB'}
\]

An equally minimal answer is:

\[
\boxed{F=BC+B'C'+AC}
\]

_(The same note about the overbars applies.)_

### Example (Dr. Alamu): Simplify (A·B + C)(A·B + D)

**Given:**

\[
(AB+C)(AB+D)
\]

Recall Rule 12:

\[
(A+B)(A+C)=A+BC
\]

Compare the two expressions:

- Replace A with AB.
- Replace B with C.
- Replace C with D.

Therefore:

\[
(AB+C)(AB+D)=AB+CD
\]

Final answer:

\[
\boxed{AB+CD}
\]

### Example (Dr. Alamu): Simplify (A + B)·(B + B')

**Given:**

\[
(A+B)(B+B')
\]

**Step 1:** Apply the complement law.

\[
B+B'=1
\]

Therefore:

\[
=(A+B)\cdot1
\]

**Step 2:** Apply the identity law.

\[
\boxed{A+B}
\]

### Mano Example 2.1 – simplify to a minimum number of literals

A **literal** is a Boolean variable or its complement.

For example:

- A is a literal.
- A' is also a literal.
- AB contains two literals.
- A'BC contains three literals.

The objective in these examples is to obtain an equivalent expression containing fewer literals.

| Function                  | Working                                                                | Result              |
| ------------------------- | ---------------------------------------------------------------------- | ------------------- |
| 1. x(x' + y)              | xx' + xy = 0 + xy                                                      | **xy**              |
| 2. x + x'y                | (x + x')(x + y) = 1 · (x + y)                                          | **x + y**           |
| 3. (x + y)(x + y')        | x + xy + xy' + yy' = x(1 + y + y')                                     | **x**               |
| 4. xy + x'z + yz          | xy + x'z + yz(x + x') = xy + x'z + xyz + x'yz = xy(1 + z) + x'z(1 + y) | **xy + x'z**        |
| 5. (x + y)(x' + z)(y + z) | Dual of function 4                                                     | **(x + y)(x' + z)** |

**Further explanations:**

- Functions 1 and 2 are duals of each other.
- Function 3 can be simplified more quickly using the distributive identity:

\[
(x+y)(x+y')=x+yy'
\]

Since:

\[
yy'=0
\]

then:

\[
x+0=x
\]

- Function 4 demonstrates that adding terms can sometimes help reveal a simpler expression.

For function 4:

\[
F=xy+x'z+yz
\]

Add the term \(yz(x+x')\):

\[
=xy+x'z+xyz+x'yz
\]

Group the terms:

\[
=xy(1+z)+x'z(1+y)
\]

Using the dominance law:

\[
1+z=1
\]

and:

\[
1+y=1
\]

Therefore:

\[
\boxed{F=xy+x'z}
\]

The term yz was unnecessary.

Functions 4 and 5 illustrate the **consensus theorem**. In function 4, the term yz is redundant; in its dual, the sum term y + z is redundant.

> [!exam] **2016/2017 MCQ:** "(x + y)(x + z) simplifies to" → **x + yz** (Rule 12).

---

## DeMorgan's Theorems {#t5-demorgan}

> [!def] **DeMorgan's theorems** (Augustus De Morgan, a mathematician who knew Boole):
>
> 1. **The complement of a product of variables is equal to the sum of the complements of the variables:**
>
> \[
> \boxed{(XY)'=X'+Y'}
> \]
>
> Stated another way, the complement of two or more ANDed variables is equivalent to the OR of the complements of the individual variables.
>
> 2. **The complement of a sum of variables is equal to the product of the complements of the variables:**
>
> \[
> \boxed{(X+Y)'=X'Y'}
> \]
>
> Stated another way, the complement of two or more ORed variables is equivalent to the AND of the complements.

These two theorems are among the most important tools in Boolean algebra because they allow us to transform expressions containing complemented groups.

### Understanding the two theorems

**First theorem:**

\[
(XY)'=X'+Y'
\]

This means that when an AND expression is complemented, the AND changes to OR, and each variable is complemented.

For example:

\[
(AB)'=A'+B'
\]

**Second theorem:**

\[
(X+Y)'=X'Y'
\]

This means that when an OR expression is complemented, the OR changes to AND, and each variable is complemented.

For example:

\[
(A+B)'=A'B'
\]

**Important:** DeMorgan's theorem does not simply move the complement marks to the variables. It also changes the operation:

- AND changes to OR.
- OR changes to AND.

### Truth-table verification

| X   | Y   | (XY)' | X' + Y' | (X + Y)' | X'Y' |
| --- | --- | ----- | ------- | -------- | ---- |
| 0   | 0   | 1     | 1       | 1        | 1    |
| 0   | 1   | 1     | 1       | 0        | 0    |
| 1   | 0   | 1     | 1       | 0        | 0    |
| 1   | 1   | 0     | 0       | 0        | 0    |

The columns for `(XY)'` and `X' + Y'` are identical.

Similarly, the columns for `(X + Y)'` and `X'Y'` are identical.

Therefore, both DeMorgan's theorems are verified.

### Practical importance (Unit 2)

DeMorgan's theorems provide the mathematical verification that:

- A NAND gate is equivalent to a negative-OR gate.
- A NOR gate is equivalent to a negative-AND gate.

This is useful when designing circuits using NAND and NOR gates.

The theorems also allow us to change AND operations into OR operations and vice versa.

### More than two variables

DeMorgan's theorems also apply when an expression contains three or more variables.

For three variables:

\[
\boxed{(XYZ)'=X'+Y'+Z'}
\]

and:

\[
\boxed{(X+Y+Z)'=X'Y'Z'}
\]

For four variables:

\[
\boxed{(WXYZ)'=W'+X'+Y'+Z'}
\]

and:

\[
\boxed{(W+X+Y+Z)'=W'X'Y'Z'}
\]

**Generalised form:**

The complement of an AND expression is the OR of all the complemented variables:

\[
(ABC\cdots F)'=A'+B'+C'+\cdots+F'
\]

The complement of an OR expression is the AND of all the complemented variables:

\[
(A+B+C+\cdots+F)'=A'B'C'\cdots F'
\]

### Mano's derivation for three variables

Consider:

\[
(A+B+C)'
\]

Let:

\[
B+C=x
\]

Substitute:

\[
(A+x)'
\]

Apply DeMorgan's theorem:

\[
=A'x'
\]

Since:

\[
x=B+C
\]

then:

\[
=A'(B+C)'
\]

Apply DeMorgan's theorem again:

\[
=A'(B'C')
\]

Therefore:

\[
\boxed{(A+B+C)'=A'B'C'}
\]

### How Dr. Alamu explains it (from truth tables)

Dr. Alamu explains DeMorgan's theorems by comparing the truth tables of AND and OR operations.

1. The AND and OR truth tables are the same in three rows and different in one row. For AND, the output is 1 only when all inputs are 1. For OR, the output is 0 only when all inputs are 0.
2. Invert the inputs of the AND truth table. The tables are still not the same, but their outputs are now related by inversion.
3. Invert the output of the OR gate. The results now match.
4. This demonstrates that an AND gate with inverted inputs is equivalent to an OR gate with an inverted output:

\[
A'B'=(A+B)'
\]

5. Similarly, an OR gate with inverted inputs is equivalent to an AND gate with an inverted output:

\[
A'+B'=(AB)'
\]

This resolves the earlier point that a NOT operation cannot simply be distributed across an AND or OR expression without changing the operation.

### Purpose of DeMorgan's theorems

The main purpose is to distribute an inverter from the output of an AND or OR gate to the gate's inputs.

When doing this:

- An AND gate changes to an OR gate.
- An OR gate changes to an AND gate.
- Each input is complemented.

This process can be applied to gates with three or more inputs.

**Main use:** DeMorgan's theorems help push inverters through a circuit toward the inputs. This is particularly useful when converting circuits into NAND-only or NOR-only implementations.

The transformation can be performed using an algebraic expression or a schematic diagram. In a schematic, the inverter is pushed from the output side toward the input side one gate at a time.

> [!exam] **Tip (Dr. Alamu):** It can be harder to apply DeMorgan's theorem directly to an expression than to a schematic. To distribute the inverters correctly, apply the theorem in the reverse order of precedence. Break the lowest-precedence operation (OR) first, and keep the brackets.

### Dr. Alamu's example: (A·B + C)'

**Given:**

\[
(AB+C)'
\]

The expression contains an OR operation at the outermost level and an AND operation inside the bracket.

**Step 1: Apply DeMorgan's theorem to the outer OR operation.**

\[
=(AB)'\cdot C'
\]

The OR changes to AND, and both grouped terms are complemented.

**Step 2: Apply DeMorgan's theorem to the AND expression.**

\[
=(A'+B')\cdot C'
\]

Final answer:

\[
\boxed{(A'+B')C'}
\]

| Step | Working            | Reason                             |
| ---- | ------------------ | ---------------------------------- |
| 1    | (AB)' · C'         | Apply DeMorgan across the outer OR |
| 2    | **(A' + B') · C'** | Apply DeMorgan to AB               |

The parentheses around A' + B' are important. Removing them would change the expression.

### Applying DeMorgan's theorems – the Unit 2 procedure

Consider:

\[
((A+BC')'+D(E+F')')'
\]

The expression has an outer complement, a complemented expression `(A + BC')'`, and another complemented expression `(E + F')'`.

**Step 1: Identify the grouped expressions.**

Let:

\[
X=A+BC'
\]

and:

\[
Y=D(E+F')'
\]

The original expression becomes:

\[
(X'+Y)'
\]

**Step 2: Apply DeMorgan's theorem.**

\[
(X'+Y)'=X''Y'
\]

Substitute the original expressions:

\[
=(A+BC')''\cdot(D(E+F')')'
\]

**Step 3: Cancel the double complement on the first expression.**

Using the involution law:

\[
(A'')=A
\]

we obtain:

\[
=(A+BC')\cdot(D(E+F')')'
\]

**Step 4: Apply DeMorgan's theorem to the second expression.**

\[
=(A+BC')\cdot[D'+((E+F')')']
\]

**Step 5: Cancel the double complement around E + F'.**

\[
\boxed{(A+BC')(D'+E+F')}
\]

| Step | Action                            | Result                          |
| ---- | --------------------------------- | ------------------------------- |
| 1    | Identify the grouped expressions  | (X' + Y)'                       |
| 2    | Apply DeMorgan                    | X'' · Y'                        |
| 3    | Cancel the double complement on X | (A + BC') · Y'                  |
| 4    | Apply DeMorgan to Y               | (A + BC') · [D' + ((E + F')')'] |
| 5    | Cancel the double complement      | **(A + BC')(D' + E + F')**      |

### Unit 2 exercise – apply DeMorgan's theorems

| Expression            | Working           | Result                           |
| --------------------- | ----------------- | -------------------------------- |
| (a) ((A + B + C)D)'   | (A + B + C)' + D' | **A'B'C' + D'**                  |
| (b) (ABC + DEF)'      | (ABC)'(DEF)'      | **(A' + B' + C')(D' + E' + F')** |
| (c) (AB' + C'D + EF)' | (AB')'(C'D)'(EF)' | **(A' + B)(C + D')(E' + F')**    |

**Explanation of (c):**

Start with:

\[
(AB'+C'D+EF)'
\]

Apply DeMorgan's theorem to the OR expression:

\[
=(AB')'(C'D)'(EF)'
\]

Now apply DeMorgan to each product:

\[
=(A'+B)(C+D')(E'+F')
\]

_(The Unit 2 scan lost its overbars, so (c) is shown in its standard textbook form.)_

### Unit 2 example – XOR to XNOR with DeMorgan

The exclusive-OR function is:

\[
XOR=AB'+A'B
\]

The exclusive-NOR function is the complement of XOR:

\[
XNOR=(AB'+A'B)'
\]

Apply DeMorgan's theorem:

\[
=(AB')'(A'B)'
\]

Apply DeMorgan to each product:

\[
=(A'+B)(A+B')
\]

Expand:

\[
=A'A+A'B'+AB+BB'
\]

Using the complement law:

\[
A'A=0
\]

and:

\[
BB'=0
\]

Therefore:

\[
=0+A'B'+AB+0
\]

Final answer:

\[
\boxed{XNOR=A'B'+AB}
\]

This confirms that XNOR produces 1 when its two inputs are equal.

---

## Postulates, Duality and Complement of a Function {#t5-duality}

> [!source] This section follows Mano & Ciletti Sections 2.2–2.5, which past exams refer to as "the postulates of Boolean algebra".

### Huntington postulates

Boolean algebra developed through the work of several mathematicians and scientists:

- **George Boole (1854):** developed the algebraic system for logical reasoning.
- **E. W. Veitch and Claude Shannon:** contributed to the development and application of switching algebra.
- **Huntington (1904):** established a formal set of postulates for Boolean algebra.
- **Claude Shannon (1938):** demonstrated the use of Boolean algebra in analysing and designing switching circuits.

Boolean algebra is defined on a set B using two binary operators:

- OR (`+`)
- AND (`·`)

It also uses the complement operation (`'`).

The Huntington postulates describe the fundamental properties that this algebraic system must satisfy.

| No. | Postulate                          | (a)                   | (b)                     |
| --- | ---------------------------------- | --------------------- | ----------------------- |
| 1   | **Closure**                        | x + y is in B         | x · y is in B           |
| 2   | **Identity**                       | x + 0 = x             | x · 1 = x               |
| 3   | **Commutative**                    | x + y = y + x         | x · y = y · x           |
| 4   | **Distributive**                   | x · (y + z) = xy + xz | x + yz = (x + y)(x + z) |
| 5   | **Complement**                     | x + x' = 1            | x · x' = 0              |
| 6   | **At least two distinct elements** | x ≠ y                 |                         |

### Explanation of the postulates

**1. Closure**

The result of an operation on elements of B must also belong to B.

For two-valued Boolean algebra:

\[
B=\{0,1\}
\]

The result of an AND or OR operation must remain either 0 or 1.

For example:

\[
1+0=1
\]

and:

\[
1\cdot0=0
\]

Both results belong to B.

**2. Identity**

The identity postulate states that there are special values that leave a variable unchanged.

For OR:

\[
x+0=x
\]

For AND:

\[
x\cdot1=x
\]

**3. Commutative**

The order of the variables does not affect the result.

\[
x+y=y+x
\]

\[
xy=yx
\]

**4. Distributive**

The distributive postulate describes how AND and OR can be distributed over one another.

\[
x(y+z)=xy+xz
\]

\[
x+yz=(x+y)(x+z)
\]

**5. Complement**

Every Boolean variable has a complement.

The variable ORed with its complement produces 1:

\[
x+x'=1
\]

The variable ANDed with its complement produces 0:

\[
xx'=0
\]

**6. At least two distinct elements**

The Boolean algebra must contain at least two distinct elements.

For two-valued Boolean algebra, these elements are 0 and 1.

### Important observations

- The associative law is not one of the six Huntington postulates in this presentation; it can be derived.
- Boolean algebra has no ordinary additive or multiplicative inverses, so there is no Boolean subtraction or division in the ordinary algebraic sense.
- The two-valued algebra B = {0, 1}, using AND, OR and NOT, satisfies all six postulates.

### Mano Table 2.1 – postulates and theorems

Mano & Ciletti distinguish between fundamental postulates and theorems that can be derived from them.

|                           | (a)                       | (b)                     |
| ------------------------- | ------------------------- | ----------------------- |
| Postulate 2               | x + 0 = x                 | x · 1 = x               |
| Postulate 5               | x + x' = 1                | x · x' = 0              |
| Theorem 1                 | x + x = x                 | x · x = x               |
| Theorem 2                 | x + 1 = 1                 | x · 0 = 0               |
| Theorem 3, involution     | (x')' = x                 |                         |
| Postulate 3, commutative  | x + y = y + x             | xy = yx                 |
| Theorem 4, associative    | x + (y + z) = (x + y) + z | x(yz) = (xy)z           |
| Postulate 4, distributive | x(y + z) = xy + xz        | x + yz = (x + y)(x + z) |
| Theorem 5, DeMorgan       | (x + y)' = x'y'           | (xy)' = x' + y'         |
| Theorem 6, absorption     | x + xy = x                | x(x + y) = x            |

The table shows that several familiar Boolean laws are theorems derived from the postulates.

### Duality principle

> [!def] **Duality principle:** Every valid Boolean identity remains valid if the OR and AND operators are interchanged and all 1s are replaced by 0s while all 0s are replaced by 1s. The resulting expression is called the **dual**.

In simple terms, to obtain the dual of a Boolean expression:

1. Replace every OR (`+`) with AND (`·`).
2. Replace every AND (`·`) with OR (`+`).
3. Replace every 0 with 1.
4. Replace every 1 with 0.
5. Leave variables and their complements unchanged.

**Examples:**

| Expression         | Dual                    |
| ------------------ | ----------------------- |
| x + 0 = x          | x · 1 = x               |
| x + x' = 1         | x · x' = 0              |
| x + xy = x         | x(x + y) = x            |
| x(y + z) = xy + xz | x + yz = (x + y)(x + z) |

**Example 1:**

Original expression:

\[
A+0=A
\]

Interchange OR with AND and 0 with 1:

\[
A\cdot1=A
\]

This is the dual.

**Example 2:**

Original expression:

\[
A+B
\]

Its dual is:

\[
AB
\]

> [!exam] **2016/2017 MCQ:** "Boolean algebraic expression obtained by interchanging the AND and OR operators and replacing the 1s by 0s and the 0s by 1s" → **duality principle**.

### Operator precedence (Mano)

When evaluating a Boolean expression, operations must be performed in the correct order.

The order of precedence is:

1. Parentheses
2. NOT
3. AND
4. OR

**Example 1:**

\[
A+B'
\]

First complement B:

\[
=A+B'
\]

Then perform the OR operation.

**Example 2:**

\[
(A+B)'
\]

First evaluate the expression inside the parentheses, then complement the result.

**Important:** Parentheses can change the meaning of a Boolean expression, so they must be preserved when simplifying or applying DeMorgan's theorem.

### Complement of a function

> [!def] **Complement of a function F (F'):** the function whose value is 0 wherever F is 1 and 1 wherever F is 0.

In other words, the complement of a function produces the opposite output of the original function.

If:

\[
F=0
\]

then:

\[
F'=1
\]

If:

\[
F=1
\]

then:

\[
F'=0
\]

The complement of a function can be obtained by applying DeMorgan's theorems.

It can also be obtained quickly by taking the dual of the function and complementing each literal.

> [!exam] **Short rule:** To find the complement of a function, interchange AND and OR and complement each literal. Do not confuse this process with finding the dual alone.

### Mano Example 2.2 (by DeMorgan)

**Function 1:**

\[
F_1=x'yz'+x'y'z
\]

Take the complement:

\[
F_1'=(x'yz'+x'y'z)'
\]

Apply DeMorgan's theorem:

\[
=(x'yz')'(x'y'z)'
\]

Apply DeMorgan to each product:

\[
=(x+y'+z)(x+y+z')
\]

Therefore:

\[
\boxed{F_1'=(x+y'+z)(x+y+z')}
\]

**Function 2:**

\[
F_2=x(y'z'+yz)
\]

Take the complement:

\[
F_2'=[x(y'z'+yz)]'
\]

Apply DeMorgan's theorem:

\[
=x'+(y'z'+yz)'
\]

Apply DeMorgan to the sum:

\[
=x'+(y'z')'(yz)'
\]

Apply DeMorgan to both products:

\[
=x'+(y+z)(y'+z')
\]

Therefore:

\[
\boxed{F_2'=x'+(y+z)(y'+z')}
\]

### Mano Example 2.3 (dual + complement each literal)

This method provides another way of finding the complement of a function.

**Function 1:**

\[
F_1=x'yz'+x'y'z
\]

First, find the dual by interchanging OR and AND:

\[
(x'+y+z')(x'+y'+z)
\]

Now complement every literal:

\[
\boxed{F_1'=(x+y'+z)(x+y+z')}
\]

**Function 2:**

\[
F_2=x(y'z'+yz)
\]

First, find the dual:

\[
x+(y'+z')(y+z)
\]

Now complement every literal:

\[
\boxed{F_2'=x'+(y+z)(y'+z')}
\]

Both methods produce the same complement.

---

## Revision Summary {#t5-summary}

### 1. Why Boolean algebra is needed

- Schematics and truth tables become difficult to use for large circuits.
- Boolean expressions provide a mathematical way to represent digital circuits.
- Simplifying expressions can reduce the number of gates, circuit size, cost and power consumption.

### 2. Laws of Boolean algebra

- **Commutative:** A + B = B + A; AB = BA.
- **Associative:** A + (B + C) = (A + B) + C.
- **Distributive:** A(B + C) = AB + AC.
- **Second distributive law:** A + BC = (A + B)(A + C).

### 3. The 12 basic rules

| No. | Rule                    |
| --- | ----------------------- |
| 1   | A + 0 = A               |
| 2   | A + 1 = 1               |
| 3   | A · 0 = 0               |
| 4   | A · 1 = A               |
| 5   | A + A = A               |
| 6   | A + A' = 1              |
| 7   | A · A = A               |
| 8   | A · A' = 0              |
| 9   | (A')' = A               |
| 10  | A + AB = A              |
| 11  | A + A'B = A + B         |
| 12  | (A + B)(A + C) = A + BC |

### 4. XOR rules

- A ⊕ 0 = A
- A ⊕ 1 = A'
- A ⊕ A = 0
- A ⊕ A' = 1

### 5. Simplification

Important simplification results from this topic include:

\[
AB+A(B+C)+B(B+C)=\boxed{B+AC}
\]

\[
[AB'(C+BD)+A'B']C=\boxed{B'C}
\]

\[
(AB+C)(AB+D)=\boxed{AB+CD}
\]

Mano Example 2.1 results:

- x(x' + y) = xy
- x + x'y = x + y
- (x + y)(x + y') = x
- xy + x'z + yz = xy + x'z
- (x + y)(x' + z)(y + z) = (x + y)(x' + z)

### 6. DeMorgan's theorems

\[
(XY)'=X'+Y'
\]

\[
(X+Y)'=X'Y'
\]

Remember:

- Complementing AND changes it to OR.
- Complementing OR changes it to AND.
- Every variable inside the complemented group must also be complemented.
- DeMorgan's theorems are useful for transforming circuits and working with NAND and NOR gates.
- When applying the theorem to a complex expression, start with the outermost operation and preserve the brackets.

### 7. Huntington postulates

The six postulates are:

1. Closure
2. Identity
3. Commutative
4. Distributive
5. Complement
6. At least two distinct elements

### 8. Duality

To obtain the dual:

- Swap OR and AND.
- Swap 0 and 1.
- Leave variables and complements unchanged.

### 9. Complement of a function

The complement of a function produces the opposite output.

It can be found using DeMorgan's theorems or by taking the dual and complementing every literal.

---

## Deep Study: Applying Boolean Algebra Without Guessing {#t5-deep-simplification}

> [!source] **Source:** Mano & Ciletti, Sections 2.1–2.5, and the uploaded Boolean Algebra lecture slides. The textbook's algebraic laws are paraphrased and applied below.

### What Boolean algebra means

> [!def] **Textbook-based definition — Boolean algebra:** an algebraic system operating on binary-valued variables, with operations and postulates that describe logical relationships.

**Simpler definition:** Boolean algebra is the mathematics used to describe and simplify digital logic.

A Boolean variable can only be 0 or 1.

In ordinary algebra, addition and multiplication are numerical operations. In Boolean algebra:

- `+` represents OR.
- Multiplication represents AND.
- The complement mark (`'`) represents NOT.

For example:

\[
A+B
\]

means A OR B.

\[
AB
\]

means A AND B.

\[
A'
\]

means NOT A.

### The laws: what each one lets you do

| Law            | Identity                  | Practical meaning                                                |
| -------------- | ------------------------- | ---------------------------------------------------------------- |
| Identity       | A + 0 = A, A · 1 = A      | Remove neutral values                                            |
| Null/dominance | A + 1 = 1, A · 0 = 0      | A controlling value fixes the result                             |
| Idempotent     | A + A = A, AA = A         | Repeating a variable changes nothing                             |
| Complement     | A + A' = 1, AA' = 0       | A variable and its opposite cover both cases or cannot both be 1 |
| Involution     | (A')' = A                 | Double complement returns the original                           |
| Commutative    | A + B = B + A, AB = BA    | Order does not matter                                            |
| Associative    | (A + B) + C = A + (B + C) | Regrouping does not matter                                       |
| Distributive   | A(B + C) = AB + AC        | Expand a product over a sum                                      |
| Absorption     | A + AB = A, A(A + B) = A  | The additional term is redundant                                 |

### A method for algebraic simplification

When simplifying Boolean expressions, avoid changing terms randomly. Every step must follow a valid Boolean identity.

Use this approach:

1. **Look for common factors.** If two or more terms contain the same variable, consider factoring it out.

   Example:

   \[
   AB+AC=A(B+C)
   \]

2. **Look for a variable and its complement.**

   \[
   AA'=0
   \]

   \[
   A+A'=1
   \]

3. **Look for absorption patterns.**

   \[
   A+AB=A
   \]

   \[
   A(A+B)=A
   \]

4. **Use DeMorgan's theorem** when a complement covers a grouped expression.

5. **Check the final result.** Do not assume an expression is simplified merely because it looks shorter. Verify that every transformation is valid.

### Four worked simplifications

#### Example 1 — Easy: Simplify A + 0

**Given:**

\[
A+0
\]

**Step 1:** Identify the identity law for OR.

\[
A+0=A
\]

ORing a variable with 0 leaves the variable unchanged.

**Answer:**

\[
\boxed{A}
\]

#### Example 2 — Easy: Simplify A + AB

**Given:**

\[
A+AB
\]

**Step 1:** Factor out A.

\[
=A(1+B)
\]

**Step 2:** Apply the dominance law.

\[
1+B=1
\]

Therefore:

\[
=A\cdot1
\]

**Step 3:** Apply the identity law.

\[
=A
\]

**Answer:**

\[
\boxed{A}
\]

This is the absorption law.

#### Example 3 — Exam style: Simplify F = AB + AB' + A'C

**Given:**

\[
F=AB+AB'+A'C
\]

**Step 1:** Factor A from the first two terms.

\[
F=A(B+B')+A'C
\]

**Step 2:** Apply the complement law.

\[
B+B'=1
\]

Therefore:

\[
F=A(1)+A'C
\]

**Step 3:** Apply the identity law.

\[
F=A+A'C
\]

**Step 4:** Apply the distributive law.

\[
A+A'C=(A+A')(A+C)
\]

**Step 5:** Apply the complement law.

\[
A+A'=1
\]

Therefore:

\[
F=1(A+C)
\]

**Step 6:** Apply the identity law.

\[
\boxed{F=A+C}
\]

#### Example 4 — Exam style: Prove and simplify F = (A + B)(A + B')

**Given:**

\[
F=(A+B)(A+B')
\]

**Step 1:** Use the identity:

\[
(A+X)(A+Y)=A+XY
\]

Here:

- X = B
- Y = B'

Therefore:

\[
F=A+BB'
\]

**Step 2:** Apply the complement law.

\[
BB'=0
\]

Therefore:

\[
F=A+0
\]

**Step 3:** Apply the identity law.

\[
\boxed{F=A}
\]

### De Morgan's theorems: translate the whole expression

The two theorems are:

\[
(A+B)'=A'B'
\]

\[
(AB)'=A'+B'
\]

The rule is:

- Complementing an OR changes it to an AND of the complemented variables.
- Complementing an AND changes it to an OR of the complemented variables.
- Every variable inside the complemented group must be complemented.

**Example:**

\[
(A+B)'
\]

Apply DeMorgan:

\[
=A'B'
\]

**Common mistake:**

\[
(A+B)'\ne A'+B'
\]

The operation must change as well as the literals. The correct answer is A'B'.

### Duality and complement are different

These two transformations are related, but they are not the same.

**1. Dual of an expression**

To find the dual:

- Interchange OR and AND.
- Interchange 0 and 1.
- Leave variables and their complements unchanged.

Example:

\[
A+0=A
\]

Its dual is:

\[
A\cdot1=A
\]

**2. Complement of a function**

To find the complement:

- Determine the opposite output of the original function.
- Apply DeMorgan's theorems or use the dual-and-complement-literals method.

Example:

\[
F=A+B
\]

Its complement is:

\[
F'=(A+B)'=A'B'
\]

**Remember:**

- The dual changes the operators and constants.
- The complement changes the output function.
- They are two different transformations.
