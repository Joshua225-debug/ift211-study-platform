# Standard Boolean Expression Formats

## Why Standard Formats? {#t6-why}

Boolean expressions can be written in different forms. However, when designing and analysing digital circuits, it is useful to express Boolean functions in standard forms.

The two major standard forms are:

1. **Sum-of-Products (SOP)**
2. **Product-of-Sums (POS)**

These forms provide a systematic way to represent Boolean functions and make it easier to:

- Construct truth tables.
- Simplify Boolean expressions.
- Identify minterms and maxterms.
- Implement Boolean functions using logic gates.
- Compare different representations of the same function.

A Boolean function may have several equivalent expressions, but its truth table remains the same.

---

## Sum-of-Products (SOP) {#t6-sop}

A **Sum-of-Products (SOP)** expression is a Boolean expression formed by ORing two or more product terms.

A product term is formed by ANDing variables or their complements.

In Boolean algebra:

- AND is represented by multiplication or direct joining.
- OR is represented by addition.
- NOT is represented by a complement mark.

For example:

\[
F = AB + AC
\]

This is an SOP expression because:

- \(AB\) is a product term.
- \(AC\) is another product term.
- The two product terms are ORed together.

### More examples of SOP expressions

\[
F = A + BC
\]

\[
F = AB + B'C
\]

\[
F = A'B'C + ABC + AC'
\]

Each expression is in SOP form because it consists of product terms joined by OR.

### How to identify SOP

Look for:

1. Variables joined by AND to form product terms.
2. Product terms joined by OR.

For example:

\[
F = AB + CD + EF
\]

The product terms are \(AB\), \(CD\), and \(EF\).

### Expanding an expression into SOP form

Consider:

\[
F = A(B+C)
\]

Using the distributive law:

\[
F = AB + AC
\]

The expression is now in SOP form.

Another example:

\[
F = AB + B(CD+EF)
\]

Expand the second term:

\[
F = AB + BCD + BEF
\]

This is an SOP expression.

---

## Product-of-Sums (POS) {#t6-pos}

A **Product-of-Sums (POS)** expression is a Boolean expression formed by ANDing two or more sum terms.

A sum term is formed by ORing variables or their complements.

For example:

\[
F = (A+B)(C+D)
\]

This is a POS expression because:

- \((A+B)\) is a sum term.
- \((C+D)\) is another sum term.
- The two sum terms are ANDed together.

### More examples of POS expressions

\[
F = (A+B+C)(D+E)
\]

\[
F = (A+B')(B+C)
\]

\[
F = (A'+B+C)(A+B'+C')
\]

Each expression is in POS form because it consists of sum terms joined by AND.

### How to identify POS

Look for:

1. Variables joined by OR inside brackets.
2. Sum terms joined by AND.

For example:

\[
F = (A+B)(C+D)(E+F)
\]

The sum terms are \((A+B)\), \((C+D)\), and \((E+F)\).

### Expanding an expression into POS form

Consider:

\[
F = (A+B)(B+C+D)
\]

Expanding:

\[
F = AB+AC+AD+B+BC+BD
\]

Using absorption:

\[
AB+B=B
\]

\[
BC+B=B
\]

\[
BD+B=B
\]

Therefore:

\[
F = B+AC+AD
\]

Or:

\[
F = B+A(C+D)
\]

The original expression was already in POS form. The expansion produces an equivalent SOP expression.

---

## Standard SOP and Standard POS {#t6-standard}

A standard Boolean expression is arranged so that the variables in the expression follow a consistent structure.

For the purpose of this note, distinguish between:

- **SOP:** a sum of product terms.
- **POS:** a product of sum terms.
- **Standard SOP:** an SOP expression in which every product term contains every variable in the function's domain.
- **Standard POS:** a POS expression in which every sum term contains every variable in the function's domain.

The last two descriptions are also commonly called **canonical SOP** and **canonical POS** in many textbooks. Terminology can vary between course materials, so pay attention to how the lecturer defines the terms.

### Converting SOP into standard SOP

Consider:

\[
F = AB'C + A'B'
\]

Assume the domain contains \(A\), \(B\), and \(C\).

The first term:

\[
AB'C
\]

Already contains all three variables.

The second term:

\[
A'B'
\]

Is missing \(C\).

To introduce the missing variable, use:

\[
C+C'=1
\]

Therefore:

\[
A'B'=A'B'(C+C')
\]

Expanding:

\[
A'B'C+A'B'C'
\]

The complete expression becomes:

\[
F=AB'C+A'B'C+A'B'C'
\]

Every product term now contains all three variables.

### General rule for SOP expansion

If a product term is missing a variable \(X\), multiply the term by:

\[
X+X'=1
\]

Then expand.

### Example with four variables

Convert the following into standard SOP:

\[
F=AB'C+A'B'+ABC'D
\]

The domain is \(A,B,C,D\).

The first term is missing \(D\):

\[
AB'C(D+D')
\]

\[
=AB'CD+AB'CD'
\]

The second term is missing \(C\) and \(D\):

\[
A'B'(C+C')(D+D')
\]

Expanding:

\[
=A'B'CD+A'B'CD'+A'B'C'D+A'B'C'D'
\]

The third term already contains all four variables:

\[
ABC'D
\]

Therefore:

\[
\begin{aligned}
F={}&AB'CD+AB'CD'\\
&+A'B'CD+A'B'CD'\\
&+A'B'C'D+A'B'C'D'\\
&+ABC'D
\end{aligned}
\]

There are seven product terms.

### Converting POS into standard POS

To introduce a missing variable into a sum term, use:

\[
X\cdot X'=0
\]

Therefore:

\[
P=P+0
\]

\[
P=P+XX'
\]

Using the distributive law:

\[
P=(P+X)(P+X')
\]

This allows us to introduce missing variables into a sum term.

### Example

Convert:

\[
F=(A+B')(B'+C+D')
\]

into standard POS, assuming the domain is \(A,B,C,D\).

The first sum term is missing \(C\) and \(D\) only if the expression is considered over the full domain. Introduce the missing variables one at a time:

\[
(A+B')=(A+B'+C)(A+B'+C')
\]

Then introduce \(D\) into each resulting term:

\[
\begin{aligned}
(A+B')={}&(A+B'+C+D)(A+B'+C+D')\\
&\cdot(A+B'+C'+D)(A+B'+C'+D')
\end{aligned}
\]

The second term:

\[
(B'+C+D')
\]

is missing \(A\):

\[
(B'+C+D')=(A+B'+C+D')(A'+B'+C+D')
\]

The complete expression is obtained by multiplying all the resulting sum terms.

---

## Minterms, Maxterms and Canonical Forms {#t6-minterms}

Minterms and maxterms are important because they provide a systematic way to write Boolean functions directly from a truth table.

### Minterms

A **minterm** is a product term in which every variable in the function appears exactly once, either in its complemented or uncomplemented form.

For three variables \(A,B,C\), an example of a minterm is:

\[
AB'C
\]

It contains all three variables.

Each minterm produces an output of 1 for exactly one row of the truth table.

### Rules for writing minterms

When writing a minterm:

- Binary 0 means the variable is complemented.
- Binary 1 means the variable is uncomplemented.

For example, consider the binary combination:

\[
101
\]

The corresponding minterm is:

\[
AB'C
\]

Because:

- \(A=1\), so \(A\) remains uncomplemented.
- \(B=0\), so \(B\) is complemented.
- \(C=1\), so \(C\) remains uncomplemented.

### Minterm table for three variables

| Decimal |   A |   B |   C | Minterm    |
| ------: | --: | --: | --: | ---------- |
|       0 |   0 |   0 |   0 | \(A'B'C'\) |
|       1 |   0 |   0 |   1 | \(A'B'C\)  |
|       2 |   0 |   1 |   0 | \(A'BC'\)  |
|       3 |   0 |   1 |   1 | \(A'BC\)   |
|       4 |   1 |   0 |   0 | \(AB'C'\)  |
|       5 |   1 |   0 |   1 | \(AB'C\)   |
|       6 |   1 |   1 |   0 | \(ABC'\)   |
|       7 |   1 |   1 |   1 | \(ABC\)    |

### Maxterms

A **maxterm** is a sum term in which every variable in the function appears exactly once, either complemented or uncomplemented.

For three variables \(A,B,C\), an example is:

\[
(A+B'+C)
\]

Each maxterm produces an output of 0 for exactly one row of the truth table.

### Rules for writing maxterms

When writing a maxterm:

- Binary 0 means the variable remains uncomplemented.
- Binary 1 means the variable is complemented.

For example, consider:

\[
101
\]

The corresponding maxterm is:

\[
(A'+B+C')
\]

Because:

- \(A=1\), so \(A\) is complemented.
- \(B=0\), so \(B\) remains uncomplemented.
- \(C=1\), so \(C\) is complemented.

### Maxterm table for three variables

| Decimal |   A |   B |   C | Maxterm        |
| ------: | --: | --: | --: | -------------- |
|       0 |   0 |   0 |   0 | \((A+B+C)\)    |
|       1 |   0 |   0 |   1 | \((A+B+C')\)   |
|       2 |   0 |   1 |   0 | \((A+B'+C)\)   |
|       3 |   0 |   1 |   1 | \((A+B'+C')\)  |
|       4 |   1 |   0 |   0 | \((A'+B+C)\)   |
|       5 |   1 |   0 |   1 | \((A'+B+C')\)  |
|       6 |   1 |   1 |   0 | \((A'+B'+C)\)  |
|       7 |   1 |   1 |   1 | \((A'+B'+C')\) |

### Difference between minterms and maxterms

| Minterms                             | Maxterms                             |
| ------------------------------------ | ------------------------------------ |
| Product terms                        | Sum terms                            |
| Variables are ANDed                  | Variables are ORed                   |
| Used to represent rows where \(F=1\) | Used to represent rows where \(F=0\) |
| 0 means complemented                 | 0 means uncomplemented               |
| 1 means uncomplemented               | 1 means complemented                 |
| Combined using OR                    | Combined using AND                   |

### Canonical SOP

A **canonical SOP** expression is formed by ORing the minterms corresponding to the truth-table rows where the function output is 1.

It is also called the **sum of minterms**.

The notation is:

\[
F(A,B,C)=\Sigma m(\text{indices})
\]

For example:

\[
F(A,B,C)=\Sigma m(1,3,5)
\]

This means the function is 1 at rows 1, 3 and 5.

Expanding:

\[
F=A'B'C+A'BC+AB'C
\]

### Canonical POS

A **canonical POS** expression is formed by ANDing the maxterms corresponding to the truth-table rows where the function output is 0.

It is also called the **product of maxterms**.

The notation is:

\[
F(A,B,C)=\Pi M(\text{indices})
\]

For example:

\[
F(A,B,C)=\Pi M(0,2,4)
\]

Expanding:

\[
F=(A+B+C)(A+B'+C)(A'+B+C)
\]

### Important relationship

For the same row index:

\[
M_i=m_i'
\]

A minterm is 1 for one particular input combination, while the corresponding maxterm is 0 for that same combination.

---

## Deep Study: SOP, POS, Minterms and Maxterms {#t6-deep-canonical}

This section brings the concepts together using truth tables and worked examples.

### Example 1: Obtaining canonical SOP and POS from a truth table

Consider the following truth table:

|   A |   B |   C |   F |
| --: | --: | --: | --: |
|   0 |   0 |   0 |   0 |
|   0 |   0 |   1 |   1 |
|   0 |   1 |   0 |   0 |
|   0 |   1 |   1 |   0 |
|   1 |   0 |   0 |   1 |
|   1 |   0 |   1 |   0 |
|   1 |   1 |   0 |   0 |
|   1 |   1 |   1 |   1 |

**Step 1: Identify the rows where \(F=1\).**

These are rows:

\[
1,4,7
\]

**Step 2: Write their minterms.**

Row 1:

\[
A'B'C
\]

Row 4:

\[
AB'C'
\]

Row 7:

\[
ABC
\]

**Step 3: Combine the minterms.**

\[
F=A'B'C+AB'C'+ABC
\]

Therefore, the canonical SOP is:

\[
\boxed{F=\Sigma m(1,4,7)}
\]

**Step 4: Identify the rows where \(F=0\).**

These are:

\[
0,2,3,5,6
\]

**Step 5: Write their maxterms.**

\[
\begin{aligned}
M_0&=(A+B+C)\\
M_2&=(A+B'+C)\\
M_3&=(A+B'+C')\\
M_5&=(A'+B+C')\\
M_6&=(A'+B'+C)
\end{aligned}
\]

**Step 6: Combine the maxterms.**

\[
\boxed{
F=\Pi M(0,2,3,5,6)
}
\]

Or:

\[
\begin{aligned}
F={}&(A+B+C)(A+B'+C)\\
& (A+B'+C')(A'+B+C')\\
& (A'+B'+C)
\end{aligned}
\]

---

### Example 2: Converting a Boolean expression into canonical SOP

Given:

\[
F=A+B'C
\]

The variables are \(A,B,C\).

**Step 1: Identify the variables missing from each term.**

The term \(A\) is missing \(B\) and \(C\).

The term \(B'C\) is missing \(A\).

**Step 2: Expand the term \(A\).**

\[
A=A(B+B')(C+C')
\]

Expanding:

\[
A=ABC+ABC'+AB'C+AB'C'
\]

**Step 3: Expand the term \(B'C\).**

\[
B'C=B'C(A+A')
\]

\[
=B'CA+B'CA'
\]

Rearranging:

\[
=AB'C+A'B'C
\]

**Step 4: Combine all terms.**

\[
\begin{aligned}
F={}&ABC+ABC'+AB'C+AB'C'\\
&+AB'C+A'B'C
\end{aligned}
\]

Remove the duplicate term \(AB'C\):

\[
F=A'B'C+AB'C'+AB'C+ABC'+ABC
\]

Therefore:

\[
\boxed{F=\Sigma m(1,4,5,6,7)}
\]

---

### Example 3: Converting a Boolean expression into canonical POS

Given:

\[
F=xy+x'z
\]

The variables are \(x,y,z\).

The canonical POS can be obtained by identifying the truth-table rows where the function is 0.

**Step 1: Construct the truth table.**

|   x |   y |   z | \(xy\) | \(x'z\) |   F |
| --: | --: | --: | -----: | ------: | --: |
|   0 |   0 |   0 |      0 |       0 |   0 |
|   0 |   0 |   1 |      0 |       1 |   1 |
|   0 |   1 |   0 |      0 |       0 |   0 |
|   0 |   1 |   1 |      0 |       1 |   1 |
|   1 |   0 |   0 |      0 |       0 |   0 |
|   1 |   0 |   1 |      0 |       0 |   0 |
|   1 |   1 |   0 |      1 |       0 |   1 |
|   1 |   1 |   1 |      1 |       0 |   1 |

**Step 2: Identify the rows where \(F=0\).**

\[
0,2,4,5
\]

**Step 3: Write the corresponding maxterms.**

\[
\begin{aligned}
M_0&=(x+y+z)\\
M_2&=(x+y'+z)\\
M_4&=(x'+y+z)\\
M_5&=(x'+y+z')
\end{aligned}
\]

**Step 4: Combine the maxterms.**

\[
\boxed{F=\Pi M(0,2,4,5)}
\]

Or:

\[
\begin{aligned}
F={}&(x+y+z)(x+y'+z)\\
& (x'+y+z)(x'+y+z')
\end{aligned}
\]

The complementary canonical SOP is:

\[
F=\Sigma m(1,3,6,7)
\]

---

### Example 4: Finding canonical POS from a truth table

Suppose a function \(F(A,B,C)\) has an output of 1 at rows:

\[
1,5,6
\]

**Step 1: Identify the rows where the function is 0.**

There are eight rows in total:

\[
0,1,2,3,4,5,6,7
\]

Remove the rows where the function is 1:

\[
0,2,3,4,7
\]

**Step 2: Write the maxterms.**

\[
\begin{aligned}
M_0&=(A+B+C)\\
M_2&=(A+B'+C)\\
M_3&=(A+B'+C')\\
M_4&=(A'+B+C)\\
M_7&=(A'+B'+C')
\end{aligned}
\]

**Step 3: Write the canonical POS.**

\[
\boxed{F=\Pi M(0,2,3,4,7)}
\]

---

### Example 5: Simplifying before obtaining the canonical form

Given:

\[
F=xy+x'y+yz
\]

**Step 1: Factor the first two terms.**

\[
F=y(x+x')+yz
\]

**Step 2: Apply the complement law.**

\[
x+x'=1
\]

Therefore:

\[
F=y(1)+yz
\]

\[
F=y+yz
\]

**Step 3: Apply the absorption law.**

\[
y+yz=y
\]

Therefore:

\[
\boxed{F=y}
\]

For variable order \(x,y,z\), the function is 1 at rows:

\[
2,3,6,7
\]

Thus:

\[
\boxed{F=\Sigma m(2,3,6,7)}
\]

It is 0 at rows:

\[
0,1,4,5
\]

Thus:

\[
\boxed{F=\Pi M(0,1,4,5)}
\]

---

## Revision Summary {#t6-summary}

| Concept       | Meaning                                         | Main operation                  |
| ------------- | ----------------------------------------------- | ------------------------------- |
| SOP           | Sum of product terms                            | AND terms joined by OR          |
| POS           | Product of sum terms                            | OR terms joined by AND          |
| Standard SOP  | Each product term contains all domain variables | Sum of minterms                 |
| Standard POS  | Each sum term contains all domain variables     | Product of maxterms             |
| Minterm       | Product term containing every variable          | Corresponds to one output-1 row |
| Maxterm       | Sum term containing every variable              | Corresponds to one output-0 row |
| Canonical SOP | OR of minterms                                  | Uses \(\Sigma\)                 |
| Canonical POS | AND of maxterms                                 | Uses \(\Pi\)                    |

### Important rules to remember

1. For SOP, identify the rows where \(F=1\).
2. For POS, identify the rows where \(F=0\).
3. In a minterm, binary 0 means complemented and binary 1 means uncomplemented.
4. In a maxterm, binary 0 means uncomplemented and binary 1 means complemented.
5. A minterm is an AND term.
6. A maxterm is an OR term.
7. Each minterm is 1 for exactly one input combination.
8. Each maxterm is 0 for exactly one input combination.
9. The number of possible minterms or maxterms for \(n\) variables is \(2^n\).
10. A function can be represented by either canonical SOP or canonical POS.

### Circuit implementation

SOP expressions are naturally implemented using:

- AND gates to produce the product terms.
- An OR gate to combine the product terms.

POS expressions are naturally implemented using:

- OR gates to produce the sum terms.
- An AND gate to combine the sum terms.

De Morgan's theorems also allow these forms to be implemented using NAND-only or NOR-only arrangements.

The actual circuit delay and complexity depend on the gates, fan-in, loading and technology used.

---

## Practice Questions

### Section A: Theory

1. Define Sum-of-Products (SOP).
2. Define Product-of-Sums (POS).
3. Explain the difference between SOP and POS.
4. What is a minterm?
5. What is a maxterm?
6. State the difference between a minterm and a maxterm.
7. Explain canonical SOP.
8. Explain canonical POS.
9. What does the symbol \(\Sigma\) represent?
10. What does the symbol \(\Pi\) represent?

### Section B: Short calculations

1. Write the minterm corresponding to binary combination \(101\) for variables \(A,B,C\).
2. Write the maxterm corresponding to binary combination \(101\).
3. How many minterms are possible for four variables?
4. How many maxterms are possible for five variables?
5. Convert \(AB'+C\) into standard SOP for variables \(A,B,C\).
6. Convert \((A+B')(B+C)\) into standard POS for variables \(A,B,C\).

### Section C: Truth-table questions

1. Construct the truth table for:

   \[
   F=A+B'C
   \]

   Obtain its canonical SOP and POS.

2. Given that \(F(A,B,C)=1\) at rows 0, 3 and 6, write its canonical SOP and POS.

3. Given:

   \[
   F(x,y,z)=\Sigma m(1,3,5,7)
   \]

   Write the expanded canonical SOP expression.

4. Given:

   \[
   F(A,B,C)=\Pi M(0,2,4)
   \]

   Write the expanded canonical POS expression.

---

## Answers to Practice Questions

### Section A

1. SOP is a Boolean expression formed by ORing two or more product terms.
2. POS is a Boolean expression formed by ANDing two or more sum terms.
3. SOP combines AND terms using OR, while POS combines OR terms using AND.
4. A minterm is a product term containing every variable exactly once.
5. A maxterm is a sum term containing every variable exactly once.
6. A minterm is 1 for one input combination; a maxterm is 0 for one input combination.
7. Canonical SOP is the OR of all minterms corresponding to output-1 rows.
8. Canonical POS is the AND of all maxterms corresponding to output-0 rows.
9. \(\Sigma\) represents the sum of minterms.
10. \(\Pi\) represents the product of maxterms.

### Section B

1. \(AB'C\)
2. \((A'+B+C')\)
3. \(2^4=16\)
4. \(2^5=32\)
5. The term \(C\) is missing \(A\) and \(B\):

   \[
   C=(A+A')(B+B')C
   \]

   Therefore:

   \[
   \boxed{F=AB'C+ABC+A'B'C+A'BC}
   \]

   Including the original term \(AB'\), the complete expansion is:

   \[
   AB'=AB'C+AB'C'
   \]

   Hence:

   \[
   \boxed{F=AB'C+AB'C'+ABC+A'B'C+A'BC}
   \]

6. The first sum term is missing \(C\), and the second is missing \(A\):

   \[
   \boxed{
   F=(A+B'+C)(A+B'+C')(A+B+C)(A'+B+C)
   }
   \]

### Section C

1. For \(F=A+B'C\):

   \[
   \boxed{F=\Sigma m(1,4,5,6,7)}
   \]

   \[
   \boxed{F=\Pi M(0,2,3)}
   \]

2. The function is 1 at rows 0, 3 and 6:

   \[
   \boxed{F=\Sigma m(0,3,6)}
   \]

   The function is 0 at rows 1, 2, 4, 5 and 7:

   \[
   \boxed{F=\Pi M(1,2,4,5,7)}
   \]

3. Expand the minterms:

   \[
   \boxed{
   F=x'y'z+x'yz+xy'z+xyz
   }
   \]

4. Expand the maxterms:

   \[
   \boxed{
   F=(A+B+C)(A+B'+C)(A'+B+C)
   }
   \]

---

## Self-Test: Key Things to Know

Before moving to the next topic, make sure you can:

- Identify whether an expression is SOP or POS.
- Convert an expression into standard SOP.
- Convert an expression into standard POS.
- Construct minterms from binary combinations.
- Construct maxterms from binary combinations.
- Obtain canonical SOP from a truth table.
- Obtain canonical POS from a truth table.
- Convert between sigma and pi notation.
- Explain the relationship between minterms and maxterms.

**Final exam reminder:** When working from a truth table, do not mix up the two procedures. For canonical SOP, select the rows where the output is 1. For canonical POS, select the rows where the output is 0.
