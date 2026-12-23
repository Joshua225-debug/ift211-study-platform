# WHAT IS A KARNAUGH MAP (K-MAP)?

## What You Should Know Before Starting

A **Karnaugh Map (K-Map)** is a graphical method used to simplify Boolean expressions. It provides a visual way of reducing Boolean functions without having to apply several Boolean algebra laws repeatedly.

K-Maps are especially useful when working with Boolean functions containing two, three, or four variables. They can also be used for five and six variables, although the maps become more difficult to work with.

The main purpose of a K-Map is to obtain a simplified Boolean expression that uses fewer variables, terms, and logic gates.

### Why Do We Need Karnaugh Maps?

Consider the Boolean expression:

F(A, B, C) = A'B'C + A'BC + AB'C + ABC

Using Boolean algebra, we can simplify it:

F = A'C(B' + B) + AC(B' + B)

Since B' + B = 1:

F = A'C + AC

Taking C as a common factor:

F = C(A' + A)

Since A' + A = 1:

F = C

Therefore:

F = C

The expression initially contained four product terms, but after simplification, only one variable remains.

A Karnaugh Map helps us achieve this type of simplification visually by grouping adjacent cells.

---

## 1. Introduction to Karnaugh Maps {#t7-intro}

A Karnaugh Map is a diagram made up of cells, with each cell representing one possible combination of the input variables.

Each cell corresponds to a minterm or maxterm of a Boolean function.

The number of cells depends on the number of variables:

Number of cells = 2ⁿ

Where:

- n = number of Boolean variables.
- 2ⁿ = total number of possible input combinations.

| Number of variables | Number of cells |
| ------------------- | --------------: |
| 2 variables         |          2² = 4 |
| 3 variables         |          2³ = 8 |
| 4 variables         |         2⁴ = 16 |
| 5 variables         |         2⁵ = 32 |
| 6 variables         |         2⁶ = 64 |

For example, a Boolean function with three variables A, B, and C has eight possible input combinations.

These combinations are:

| Minterm |   A |   B |   C |
| ------- | --: | --: | --: |
| m₀      |   0 |   0 |   0 |
| m₁      |   0 |   0 |   1 |
| m₂      |   0 |   1 |   0 |
| m₃      |   0 |   1 |   1 |
| m₄      |   1 |   0 |   0 |
| m₅      |   1 |   0 |   1 |
| m₆      |   1 |   1 |   0 |
| m₇      |   1 |   1 |   1 |

Each combination occupies a particular cell in the K-Map.

### What Makes a K-Map Different from an Ordinary Table?

In an ordinary truth table, binary combinations are usually arranged in normal counting order:

00, 01, 10, 11.

However, K-Maps use **Gray code order**:

00, 01, 11, 10.

This arrangement is important because adjacent cells must differ by only one variable.

For example:

- 00 and 01 differ in the second bit.
- 01 and 11 differ in the first bit.
- 11 and 10 differ in the second bit.
- 10 and 00 differ in the first bit when the map wraps around.

This arrangement makes it possible to identify adjacent minterms and simplify Boolean expressions.

### What Does Adjacency Mean?

Two cells are adjacent when their binary combinations differ in exactly one bit.

For example, consider:

- 010
- 011

Only the last bit changes. Therefore, they are adjacent.

However:

- 010
- 101

All three bits differ. Therefore, they are not adjacent.

**Important:** In a K-Map, adjacency includes cells that touch across opposite edges. The first and last columns are adjacent, and the first and last rows are adjacent.

This is called wrap-around adjacency.

### Why Does Adjacency Help Us Simplify?

Consider:

A'B'C + A'BC

The first two variables are not both constant:

- A is 0 in both terms.
- B changes from 0 to 1.
- C is 1 in both terms.

Therefore, B disappears during simplification:

A'B'C + A'BC

= A'C(B' + B)

= A'C(1)

= A'C

The K-Map represents this process by placing the two 1s in adjacent cells and grouping them together.

### Key Points to Remember

1. Every K-Map cell represents one input combination.
2. The number of cells is 2ⁿ.
3. K-Maps use Gray code ordering.
4. Adjacent cells differ in only one variable.
5. Opposite edges of a K-Map are also adjacent.
6. Grouping adjacent cells helps eliminate changing variables.

---

## 2. K-Map Layouts for Different Variables {#t7-layouts}

The arrangement of a K-Map depends on the number of variables in the Boolean function.

The most common K-Maps used in introductory digital logic design are:

- 2-variable K-Map.
- 3-variable K-Map.
- 4-variable K-Map.

### A. Two-Variable K-Map

A two-variable K-Map contains four cells because:

2² = 4

Let the variables be A and B.

A is used for the rows, while B is used for the columns.

| A \ B | 0   | 1   |
| ----- | --- | --- |
| 0     | m₀  | m₁  |
| 1     | m₂  | m₃  |

The corresponding minterms are:

| Minterm | Binary | Boolean term |
| ------- | ------ | ------------ |
| m₀      | 00     | A'B'         |
| m₁      | 01     | A'B          |
| m₂      | 10     | AB'          |
| m₃      | 11     | AB           |

**Example:**

If:

F(A,B) = Σm(0,1)

Place 1 in cells m₀ and m₁.

| A \ B |   0 |   1 |
| ----- | --: | --: |
| 0     |   1 |   1 |
| 1     |   0 |   0 |

The two 1s form a group of two.

Observe that:

- A remains 0.
- B changes from 0 to 1.

Since B changes, it disappears.

Since A remains 0, it becomes A'.

Therefore:

**F = A'**

### B. Three-Variable K-Map

A three-variable K-Map contains eight cells because:

2³ = 8

Let the variables be A, B, and C.

A is used for the rows, while BC is used for the columns.

The column headings follow Gray code order:

00, 01, 11, 10.

| A \ BC | 00  | 01  | 11  | 10  |
| ------ | --- | --- | --- | --- |
| 0      | m₀  | m₁  | m₃  | m₂  |
| 1      | m₄  | m₅  | m₇  | m₆  |

Notice that the minterm arrangement is not in normal numerical order.

For example:

- m₁ is in column 01.
- m₃ is in column 11.
- m₂ is in column 10.

This arrangement ensures that neighbouring columns differ by one bit.

**Example:**

Simplify:

F(A,B,C) = Σm(1,3,5,7)

First, place 1 in cells 1, 3, 5, and 7.

| A \ BC |  00 |  01 |  11 |  10 |
| ------ | --: | --: | --: | --: |
| 0      |   0 |   1 |   1 |   0 |
| 1      |   0 |   1 |   1 |   0 |

All four 1s form one group of four.

Observe the binary combinations:

| Minterm |   A |   B |   C |
| ------- | --: | --: | --: |
| m₁      |   0 |   0 |   1 |
| m₃      |   0 |   1 |   1 |
| m₅      |   1 |   0 |   1 |
| m₇      |   1 |   1 |   1 |

A changes, B changes, but C remains 1.

Therefore:

**F = C**

### C. Four-Variable K-Map

A four-variable K-Map contains sixteen cells because:

2⁴ = 16

Let the variables be A, B, C, and D.

AB represents the rows, while CD represents the columns.

Both the row and column headings follow Gray code order.

| AB \ CD | 00  | 01  | 11  | 10  |
| ------- | --- | --- | --- | --- |
| 00      | m₀  | m₁  | m₃  | m₂  |
| 01      | m₄  | m₅  | m₇  | m₆  |
| 11      | m₁₂ | m₁₃ | m₁₅ | m₁₄ |
| 10      | m₈  | m₉  | m₁₁ | m₁₀ |

This arrangement is important because it allows horizontal, vertical, and wrap-around grouping.

**Example:**

Simplify:

F(A,B,C,D) = Σm(0,2,8,10)

Place 1 in cells 0, 2, 8, and 10.

These four cells occupy the four corners of the K-Map.

The four corners form one valid group because the map wraps around horizontally and vertically.

Examine their binary values:

| Minterm |   A |   B |   C |   D |
| ------- | --: | --: | --: | --: |
| m₀      |   0 |   0 |   0 |   0 |
| m₂      |   0 |   0 |   1 |   0 |
| m₈      |   1 |   0 |   0 |   0 |
| m₁₀     |   1 |   0 |   1 |   0 |

The variables A and C change.

The variables B and D remain constant at 0.

Therefore:

**F = B'D'**

### Alternative Three-Variable Layout

Another arrangement can use AB as the rows and C as the columns.

| AB \ C | 0   | 1   |
| ------ | --- | --- |
| 00     | m₀  | m₁  |
| 01     | m₂  | m₃  |
| 11     | m₆  | m₇  |
| 10     | m₄  | m₅  |

This is also a valid three-variable K-Map.

For this layout:

- The row headings follow Gray code order: 00, 01, 11, 10.
- The columns represent C = 0 and C = 1.

For example, the upper-left cell represents 000, while the lower-right cell represents 101.

### Important Observation About K-Map Layouts

The layout may change, but the rules remain the same:

1. Use Gray code order.
2. Each cell represents one minterm or maxterm.
3. Adjacent cells differ in only one variable.
4. Opposite edges are adjacent.

---

## 3. Steps for Solving a K-Map {#t7-steps}

To simplify a Boolean function using a K-Map, follow these steps.

### Step 1: Identify the Number of Variables

Count the variables in the Boolean expression.

For example:

F(A,B,C) = Σm(1,3,5,7)

The function contains three variables.

Therefore, use a three-variable K-Map with eight cells.

### Step 2: Draw the Correct K-Map

Choose the appropriate layout based on the number of variables.

For three variables, use an 8-cell K-Map.

For four variables, use a 16-cell K-Map.

### Step 3: Fill the K-Map

For an SOP function given in minterm notation, place 1 in every cell whose minterm appears in the function.

Place 0 in the remaining cells.

For example:

F(A,B,C) = Σm(1,3,5,7)

Place 1 in cells:

m₁, m₃, m₅, m₇.

### Step 4: Group Adjacent 1s

For SOP simplification, group adjacent 1s.

Valid group sizes are powers of two:

- 1 cell.
- 2 cells.
- 4 cells.
- 8 cells.
- 16 cells.

A group must contain a power-of-two number of cells.

Groups must form rectangular or square shapes. Diagonal grouping is not allowed.

### Step 5: Make the Groups as Large as Possible

Larger groups eliminate more variables.

| Group size | Number of variables eliminated |
| ---------- | -----------------------------: |
| 1 cell     |                              0 |
| 2 cells    |                              1 |
| 4 cells    |                              2 |
| 8 cells    |                              3 |
| 16 cells   |                              4 |

For example, a group of four cells in a four-variable K-Map produces a term containing only two variables.

However, the aim is not simply to create the largest possible groups individually. The overall goal is to obtain a minimum expression with as few necessary terms and literals as possible.

### Step 6: Write the Simplified Terms

For each group:

- A variable that remains 1 appears normally.
- A variable that remains 0 appears complemented.
- A variable that changes is eliminated.

For example, consider these binary combinations:

| A   | B   | C   |
| --- | --- | --- |
| 0   | 1   | 0   |
| 0   | 1   | 1   |

A remains 0, B remains 1, and C changes.

Therefore, the simplified term is:

A'B

### Step 7: Combine the Terms

For SOP simplification, combine all the simplified product terms using OR.

For example:

F = A'B + BC

### Important Grouping Rules

1. Groups must contain 1, 2, 4, 8, or 16 cells.
2. Groups must be rectangular or square.
3. Diagonal cells cannot be grouped.
4. Opposite edges can be grouped because of wrap-around adjacency.
5. Groups may overlap when doing so helps simplify the function.
6. Every required 1 must be covered at least once.
7. Use the largest useful groups to reduce the number of variables.
8. A group may be used more than once if it helps cover different minterms.
9. A singleton group is used when a required 1 cannot be included in a larger valid group.

### Worked Example

Simplify:

F(A,B,C) = Σm(1,3,6,7)

**Step 1: Draw the K-Map.**

| A \ BC |  00 |  01 |  11 |  10 |
| ------ | --: | --: | --: | --: |
| 0      |   0 |   1 |   1 |   0 |
| 1      |   0 |   0 |   1 |   1 |

**Step 2: Identify possible groups.**

Group 1: m₁ and m₃.

Their binary values are:

- m₁ = 001
- m₃ = 011

A = 0 and C = 1 remain constant. B changes.

Therefore:

Group 1 = A'C

Group 2: m₆ and m₇.

Their binary values are:

- m₆ = 110
- m₇ = 111

A = 1 and B = 1 remain constant. C changes.

Therefore:

Group 2 = AB

**Step 3: Combine the terms.**

F = A'C + AB

**Final Answer:**

F = A'C + AB

---

## 4. SOP Simplification Using K-Maps {#t7-sop}

SOP means **Sum of Products**.

A Sum of Products expression consists of two or more product terms connected by OR.

For example:

F = A'B + BC + AC'

Each product term contains variables connected by AND, while the product terms are connected by OR.

### How to Simplify SOP Using a K-Map

When a Boolean function is given in minterm notation:

1. Draw the appropriate K-Map.
2. Place 1 in the cells corresponding to the given minterms.
3. Place 0 in all other cells.
4. Group adjacent 1s.
5. Simplify each group.
6. OR the resulting product terms.

### SOP Grouping Rules

For SOP:

- Group 1s, not 0s.
- Use groups of 1, 2, 4, 8, or 16 cells.
- Make groups as large as useful.
- Every 1 must be covered.
- A cell may belong to more than one group.

### Understanding How Variables Disappear

Consider the expression:

A'B'C + A'BC

The terms differ only in B.

A'B'C + A'BC

= A'C(B' + B)

= A'C(1)

= A'C

This is exactly what happens when two adjacent 1s are grouped in a K-Map.

### Worked Example 1: Three Variables

Simplify:

F(A,B,C) = Σm(1,3,6,7)

The minterms are:

| Minterm |   A |   B |   C |
| ------- | --: | --: | --: |
| m₁      |   0 |   0 |   1 |
| m₃      |   0 |   1 |   1 |
| m₆      |   1 |   1 |   0 |
| m₇      |   1 |   1 |   1 |

Group m₁ and m₃:

- A remains 0.
- B changes.
- C remains 1.

This gives A'C.

Group m₆ and m₇:

- A remains 1.
- B remains 1.
- C changes.

This gives AB.

Therefore:

**F = A'C + AB**

### Worked Example 2: Four Variables

Simplify:

F(A,B,C,D) = Σm(0,2,5,7,8,10,13,15)

**Step 1: Draw the K-Map.**

| AB \ CD |  00 |  01 |  11 |  10 |
| ------- | --: | --: | --: | --: |
| 00      |   1 |   0 |   0 |   1 |
| 01      |   0 |   1 |   1 |   0 |
| 11      |   0 |   1 |   1 |   0 |
| 10      |   1 |   0 |   0 |   1 |

**Step 2: Form the groups.**

Group 1 contains:

m₅, m₇, m₁₃, m₁₅.

Their binary values are:

- 0101
- 0111
- 1101
- 1111

Observe the variables:

- A changes.
- B remains 1.
- C changes.
- D remains 1.

Therefore:

Group 1 = BD

Group 2 contains the four corner cells:

m₀, m₂, m₈, m₁₀.

Their binary values are:

- 0000
- 0010
- 1000
- 1010

Observe the variables:

- A changes.
- B remains 0.
- C changes.
- D remains 0.

Therefore:

Group 2 = B'D'

**Final Answer:**

F = BD + B'D'

### Important Note

A K-Map may have more than one valid grouping arrangement. Different arrangements can sometimes produce different but logically equivalent simplified expressions.

The objective is to obtain a minimum expression, not necessarily the only possible expression.

---

## 5. POS Simplification Using K-Maps {#t7-pos}

POS means **Product of Sums**.

A Product of Sums expression consists of two or more sum terms connected by AND.

For example:

F = (A + B)(B' + C)(A' + C')

Each sum term contains variables connected by OR, while the sum terms are connected by AND.

### Difference Between SOP and POS

| SOP                          | POS                           |
| ---------------------------- | ----------------------------- |
| Sum of Products              | Product of Sums               |
| Groups 1s                    | Groups 0s                     |
| Uses minterms                | Uses maxterms                 |
| Produces product terms       | Produces sum terms            |
| Final terms are joined by OR | Final terms are joined by AND |

### How to Simplify POS Using a K-Map

When a Boolean function is given in maxterm notation:

1. Draw the appropriate K-Map.
2. Place 0 in the cells corresponding to the given maxterms.
3. Place 1 in the remaining cells.
4. Group adjacent 0s.
5. Simplify each zero-group into a sum term.
6. AND the resulting sum terms.

### The Most Important POS Rule

When simplifying POS, examine the variables that remain constant in each group of zeros.

- A constant 0 appears as an uncomplemented variable.
- A constant 1 appears as a complemented variable.
- A changing variable disappears.

This is different from SOP.

For example, suppose a group of zeros has:

A = 1, B = 1, while C changes.

The corresponding POS term is:

(A' + B')

Why?

A and B are both 1 in the zero-group, so they appear complemented in the sum term.

C changes, so it disappears.

### Worked Example 1: Three Variables

Simplify:

F(A,B,C) = Π(0,3,6,7)

The function is given in maxterm notation, so place 0 in cells:

m₀, m₃, m₆, m₇.

| A \ BC |  00 |  01 |  11 |  10 |
| ------ | --: | --: | --: | --: |
| 0      |   0 |   1 |   0 |   1 |
| 1      |   1 |   1 |   0 |   0 |

**Group 1: m₆ and m₇**

- A = 1.
- B = 1.
- C changes.

Therefore:

(A' + B')

**Group 2: m₃ and m₇**

- A changes.
- B = 1.
- C = 1.

Therefore:

(B' + C')

**Group 3: m₀**

This is an isolated zero.

Its binary value is 000.

- A = 0.
- B = 0.
- C = 0.

Therefore:

(A + B + C)

**Final Answer:**

F = (A' + B')(B' + C')(A + B + C)

### Worked Example 2: Four Variables

Simplify:

F(A,B,C,D) = Π(3,5,7,8,10,11,12,13)

Place zeros in the specified cells.

The zero-groups are:

**Group 1: m₅ and m₁₃**

Binary values:

- m₅ = 0101
- m₁₃ = 1101

A changes, while B = 1, C = 0, and D = 1.

Therefore:

(B' + C + D')

**Group 2: m₃ and m₇**

Binary values:

- m₃ = 0011
- m₇ = 0111

B changes, while A = 0, C = 1, and D = 1.

Therefore:

(A + C' + D')

**Group 3: m₈ and m₁₀**

Binary values:

- m₈ = 1000
- m₁₀ = 1010

C changes, while A = 1, B = 0, and D = 0.

Therefore:

(A' + B + D)

**Group 4: m₁₁ and m₁₀**

Binary values:

- m₁₁ = 1011
- m₁₀ = 1010

D changes, while A = 1, B = 0, and C = 1.

Therefore:

(A' + B + C')

**Final Answer:**

F = (B' + C + D')(A + C' + D')(A' + B + D)(A' + B + C')

### Important POS Rules

1. Group zeros, not ones.
2. Use groups containing 1, 2, 4, 8, or 16 cells.
3. A constant 0 appears uncomplemented.
4. A constant 1 appears complemented.
5. Changing variables disappear.
6. Join the sum terms using AND.

### Relationship Between SOP and POS

A useful relationship is:

POS of F = [SOP of F']'

In other words:

1. Complement the function.
2. Find the SOP expression of the complemented function.
3. Complement the entire expression using De Morgan's theorem.

This is a useful alternative method, but it is not the same as simply complementing an SOP expression for F.

---

## 6. K-Map Grouping Guide {#t7-guide}

This section explains how to identify simplified terms directly from K-Map groups.

### Rule 1: Group of One

A group containing one cell retains all variables.

For example:

A = 0, B = 1, C = 0, D = 1

The product term is:

A'BC'D

No variable changes, so none can be eliminated.

### Rule 2: Group of Two

A group of two adjacent cells eliminates one changing variable.

Example:

0000 and 0001

A, B, and C remain 0.

D changes.

Therefore:

A'B'C'

### Rule 3: Group of Four

A group of four adjacent cells eliminates two changing variables.

Example:

0000, 0001, 0010, 0011

A = 0 and B = 0 remain constant.

C and D change.

Therefore:

A'B'

### Rule 4: Group of Eight

A group of eight adjacent cells eliminates three changing variables.

Only one variable remains constant.

For example, if A = 1 in all eight cells:

The simplified term is:

A

### Rule 5: Group of Sixteen

A group of sixteen covers every cell in a four-variable K-Map.

All four variables change.

Therefore:

F = 1

### Example 1: Identifying a Four-Cell Group

A four-variable K-Map uses variables w, x, y, and z.

Suppose the group contains cells:

4, 6, 12, 14.

Convert the minterm numbers to binary:

| Minterm |   w |   x |   y |   z |
| ------- | --: | --: | --: | --: |
| 4       |   0 |   1 |   0 |   0 |
| 6       |   0 |   1 |   1 |   0 |
| 12      |   1 |   1 |   0 |   0 |
| 14      |   1 |   1 |   1 |   0 |

Observe:

- w changes.
- x remains 1.
- y changes.
- z remains 0.

Therefore:

**F = xz'**

### Example 2: Another Four-Cell Group

Consider cells:

4, 5, 12, 13.

| Minterm |   w |   x |   y |   z |
| ------- | --: | --: | --: | --: |
| 4       |   0 |   1 |   0 |   0 |
| 5       |   0 |   1 |   0 |   1 |
| 12      |   1 |   1 |   0 |   0 |
| 13      |   1 |   1 |   0 |   1 |

The variables w and z change.

The variables x and y remain constant:

- x = 1.
- y = 0.

Therefore:

**F = xy'**

### Example 3: Three-Variable Grouping

Simplify:

F(x,y,z) = Σm(0,2,3,7)

The minterms are:

| Minterm |   x |   y |   z |
| ------- | --: | --: | --: |
| 0       |   0 |   0 |   0 |
| 2       |   0 |   1 |   0 |
| 3       |   0 |   1 |   1 |
| 7       |   1 |   1 |   1 |

Group m₀ and m₂:

- x = 0.
- y changes.
- z = 0.

Term:

x'z'

Group m₃ and m₇:

- x changes.
- y = 1.
- z = 1.

Term:

yz

Therefore:

**F = x'z' + yz**

### Example 4: Overlapping Groups

Simplify:

F(w,x,y,z) = Σm(1,5,7,9,13,15)

Possible groups:

Group 1:

m₅, m₇, m₁₃, m₁₅

This gives:

xz

Group 2:

m₁, m₅, m₉, m₁₃

This gives:

y'z

Therefore:

**F = xz + y'z**

Notice that m₅ and m₁₃ are included in both groups.

This is allowed. Overlapping groups are useful when they produce a simpler expression.

### Example 5: Identifying Essential Groups

Simplify:

F(w,x,y,z) = Σm(5,6,7,13)

Possible useful groups:

- m₆ and m₇ produce w'xy.
- m₅ and m₁₃ produce xy'z.

Therefore:

**F = w'xy + xy'z**

Each group is necessary because the minterms cannot all be covered by one larger valid group.

### Example 6: A Function Requiring Four Terms

Simplify:

F(w,x,y,z) = Σm(1,2,3,5,7,11,13)

A minimum cover is:

- m₁, m₃, m₅, m₇ → w'z
- m₂ → w'x'y
- m₃, m₇, m₁₁, m₁₅ would form a group, but m₁₅ is not included. Instead, use m₃ and m₁₁ → x'yz.
- m₅ and m₁₃ → xy'z

Therefore:

**F = w'z + w'x'y + x'yz + xy'z**

All four terms are required for this cover:

- m₁ is covered only by w'z.
- m₂ is covered only by w'x'y.
- m₁₁ is covered only by x'yz.
- m₁₃ is covered only by xy'z.

### Example 7: POS Grouping

Suppose a zero-group contains cells:

10, 11, 14, 15.

Their binary values are:

| Minterm |   w |   x |   y |   z |
| ------- | --: | --: | --: | --: |
| 10      |   1 |   0 |   1 |   0 |
| 11      |   1 |   0 |   1 |   1 |
| 14      |   1 |   1 |   1 |   0 |
| 15      |   1 |   1 |   1 |   1 |

The variables x and z change.

The variables w and y remain 1.

For POS, constant 1 variables are complemented.

Therefore:

**(w' + y')**

### Quick Reference Table

| Group size | Variables eliminated | Variables remaining |
| ---------- | -------------------: | ------------------: |
| 1          |                    0 |                   n |
| 2          |                    1 |               n − 1 |
| 4          |                    2 |               n − 2 |
| 8          |                    3 |               n − 3 |
| 16         |                    4 |               n − 4 |

---

## 7. Don't-Care Conditions in K-Maps {#t7-dont-care}

A don't-care condition is an input combination for which the output of a Boolean function does not matter.

It is represented using:

X or d

Don't-care conditions are useful because they give us additional flexibility when simplifying Boolean functions.

We can treat a don't-care cell as either:

- 0, or
- 1.

The choice depends on which option produces the simplest expression.

### Why Are Don't-Care Conditions Needed?

Some digital systems do not use every possible input combination.

For example, a BCD (Binary-Coded Decimal) system represents decimal digits from 0 to 9.

It uses four bits, giving sixteen possible combinations.

However, only ten combinations are valid.

The remaining six combinations are not used for valid decimal digits.

These unused combinations can be treated as don't-care conditions.

### How to Use Don't-Care Conditions

1. Draw the K-Map.
2. Enter 1 in the required minterm cells.
3. Enter X in the don't-care cells.
4. Group the required 1s.
5. Use X cells when they help create larger groups.
6. Ignore X cells when they do not help simplify the function.

**Important:** A don't-care cell does not have to be included in a group.

You should only use it when it helps produce a simpler expression.

### Worked Example 1

Simplify:

F(A,B,C,D) = Σm(1,3,4,6,8,9,11,13,15) + Σd(0,2,14)

The minterms are:

1, 3, 4, 6, 8, 9, 11, 13, 15.

The don't-care terms are:

0, 2, 14.

The remaining cells are zeros.

A useful grouping arrangement is:

**Group 1: m₀, m₂, m₄, m₆**

m₀ and m₂ are don't-care cells, while m₄ and m₆ are required 1s.

Across these four cells:

- A = 0.
- B changes.
- C changes.
- D = 0.

Therefore:

A'D'

**Group 2: m₉, m₁₁, m₁₃, m₁₅**

Across these four cells:

- A = 1.
- B changes.
- C changes.
- D = 1.

Therefore:

AD

**Group 3: m₀, m₁, m₈, m₉**

Across these four cells:

- A changes.
- B = 0.
- C = 0.
- D changes.

Therefore:

B'C'

**Group 4: m₁, m₃, m₉, m₁₁**

Across these four cells:

- A changes.
- B = 0.
- C changes.
- D = 1.

Therefore:

B'D

Combining the terms:

**F = A'D' + AD + B'C' + B'D**

An alternative minimum grouping can use m₀, m₁, m₂, and m₃ instead of the fourth group.

That group gives A'B'.

The alternative expression is:

F = A'D' + AD + B'C' + A'B'

Both expressions cover the required 1s and have the same number of terms and literals.

### Worked Example 2: Simplification Using Don't-Cares

Suppose:

F(w,x,y,z) = Σm(5,6,7,13,14,15)

Don't-care cells:

Σd(0,4,8,12)

The required 1s are:

5, 6, 7, 13, 14, 15.

The don't-care cells are:

0, 4, 8, 12.

We can use the don't-care cells 4 and 12 to create a group of eight:

4, 5, 6, 7, 12, 13, 14, 15.

All these cells have x = 1.

The remaining variables change.

Therefore:

**F = x**

The don't-care cells allowed us to reduce the function to one variable.

### Worked Example 3: BCD Simplification

A BCD system uses four variables A, B, C, and D.

The required output is 1 for decimal digits 7, 8, and 9.

Therefore:

F(A,B,C,D) = Σm(7,8,9)

The invalid BCD combinations 10, 11, 12, 13, 14, and 15 are treated as don't-cares.

Therefore:

F(A,B,C,D) = Σm(7,8,9) + Σd(10,11,12,13,14,15)

Using the don't-care cells, we can form two useful groups.

**Group 1: m₈, m₉, m₁₀, m₁₁, m₁₂, m₁₃, m₁₄, m₁₅**

This group contains all combinations where A = 1.

Therefore:

A

**Group 2: m₇ and m₁₅**

The binary values are:

- m₇ = 0111
- m₁₅ = 1111

A changes, while B = 1, C = 1, and D = 1.

Therefore:

BCD

Combining:

**F = A + BCD**

### What Happens If We Do Not Use Don't-Cares?

Without don't-care conditions, the function is:

F = Σm(7,8,9)

The simplified expression is:

F = AB'C' + A'BCD

This is more complicated than:

F = A + BCD

Therefore, don't-care conditions can significantly reduce circuit complexity.

### Important Don't-Care Rules

1. Don't-care cells are represented by X or d.
2. They may be treated as either 0 or 1.
3. They can be used to create larger groups.
4. They do not have to be included in any group.
5. Every required 1 must still be covered.
6. Do not create a group using only don't-care cells if it does not help cover a required 1.

---

## 8. Important K-Map Topic Notes and Common Mistakes {#t7-topic-notes}

This section covers common mistakes students make when solving K-Map questions.

### Mistake 1: Grouping Diagonal Cells

Diagonal cells are not adjacent.

For example, in a two-variable K-Map:

| A \ B | 0   | 1   |
| ----- | --- | --- |
| 0     | 1   | 0   |
| 1     | 0   | 1   |

The two 1s are diagonal.

They cannot be grouped together.

The expression is:

F = A'B' + AB

This is the XNOR function.

### Mistake 2: Confusing XOR with a Single Variable

Consider:

F = A'B + AB'

This is the XOR function:

F = A ⊕ B

It cannot be simplified to B.

The two product terms represent different input combinations.

### Mistake 3: Assuming Every Pair of 1s Can Be Combined

Consider:

F = A'B'C + A'BC' + ABC

The minterms are:

m₁, m₂, and m₇.

Their binary values are:

- m₁ = 001
- m₂ = 010
- m₇ = 111

No two of these minterms differ in exactly one bit.

Therefore, none of the 1s can be grouped.

The expression remains:

F = A'B'C + A'BC' + ABC

### Mistake 4: Forgetting Wrap-Around Adjacency

The first and last columns of a K-Map are adjacent.

The first and last rows are also adjacent.

For example, in a four-variable K-Map, cells m₀ and m₂ can be adjacent because their column headings are 00 and 10.

They differ in only one bit.

Similarly, the four corner cells can form a group of four.

### Mistake 5: Using the Wrong POS Rule

For SOP:

- Constant 1 becomes a normal variable.
- Constant 0 becomes a complemented variable.

For POS:

- Constant 0 becomes a normal variable.
- Constant 1 becomes a complemented variable.

Do not use the SOP rule when simplifying a POS expression.

### Mistake 6: Assuming a Four-Variable Function Has Only Four Cells

A four-variable function has:

2⁴ = 16 cells.

A four-variable K-Map must contain sixteen cells.

### Mistake 7: Grouping More Cells Than Necessary Without Checking the Result

Larger groups are generally useful because they eliminate more variables.

However, the overall goal is a minimum expression.

A group should contribute to covering the required minterms. Do not add unnecessary groups that introduce redundant terms.

### Mistake 8: Confusing the Number of Variables with the Number of Groups

The number of variables determines the size of the K-Map.

The number of groups depends on the locations of the 1s or 0s.

A four-variable function may simplify to:

- One term.
- Two terms.
- Several terms.
- A constant value.

### Mistake 9: Incorrectly Simplifying A + B + C + D

The expression:

F = A + B + C + D

cannot be simplified to:

F = A + D

The original expression produces 1 whenever at least one of the four variables is 1.

Removing B and C would change the function's output.

Therefore, the original expression is already minimal.

### Important Reminder

Always check your final expression against the original truth table or minterm list when possible.

A simplified expression must produce exactly the same output as the original Boolean function.

---

## 9. Implicants, Prime Implicants and Essential Prime Implicants {#t7-prime}

These terms are important in K-Map simplification and in the Quine–McCluskey method.

### A. Implicant

An implicant is a product term that covers one or more 1s in a Boolean function.

In a K-Map, any valid group of 1s represents an implicant.

For example:

If a group of two adjacent 1s produces:

A'B

Then A'B is an implicant.

### B. Prime Implicant

A prime implicant is an implicant that cannot be combined with another adjacent implicant to form a larger valid group.

In simple terms:

A prime implicant is a group that cannot be expanded any further without including a cell that is not allowed.

For SOP K-Maps, this means the group cannot be enlarged using additional 1s or usable don't-care cells.

**Important distinction:**

Every prime implicant is an implicant, but not every implicant is a prime implicant.

A group of two 1s may be an implicant, but if it can be expanded into a group of four, the smaller group is not prime.

### C. Essential Prime Implicant (EPI)

An essential prime implicant is a prime implicant that covers at least one required minterm that no other prime implicant covers.

In simple terms:

An EPI covers a 1 that cannot be covered by any other prime implicant.

Every essential prime implicant must be included in every valid minimum cover.

### Example

Suppose a Boolean function has three prime implicants:

- P₁ covers minterms 0, 1, 4, 5.
- P₂ covers minterms 4, 5, 6, 7.
- P₃ covers minterms 8, 9, 12, 13.

If minterms 0 and 1 are covered only by P₁, then P₁ is essential.

If minterms 8, 9, 12, and 13 are covered only by P₃, then P₃ is essential.

P₂ may or may not be essential depending on whether it uniquely covers any required minterm.

### How to Identify an Essential Prime Implicant

1. Identify all possible prime implicants.
2. List the minterms covered by each prime implicant.
3. Look for minterms covered by only one prime implicant.
4. The prime implicant covering such a minterm is essential.
5. Include every essential prime implicant in the final expression.
6. Cover any remaining minterms using the smallest suitable combination of other prime implicants.

### Distinguished 1-Cell

A distinguished 1-cell is a required 1 that is covered by only one prime implicant.

The prime implicant covering that cell is therefore essential.

### Summary

| Term                      | Meaning                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Implicant                 | Any valid product term covering one or more required 1s                              |
| Prime implicant           | An implicant that cannot be expanded further                                         |
| Essential prime implicant | A prime implicant covering at least one minterm that no other prime implicant covers |
| Distinguished 1-cell      | A 1-cell covered by only one prime implicant                                         |

---

## 10. Quine–McCluskey Method {#t7-qm}

The Quine–McCluskey method is a systematic tabular method used to simplify Boolean functions.

It performs a similar task to a Karnaugh Map, but instead of using a visual diagram, it uses tables and binary combinations.

It is particularly useful when dealing with Boolean functions containing many variables or when simplification needs to be performed systematically.

### Why Is the Quine–McCluskey Method Needed?

K-Maps are convenient for two, three, and four variables.

However, as the number of variables increases, the K-Map becomes more difficult to draw and interpret.

The Quine–McCluskey method provides a structured approach to identifying and combining minterms.

It is also suitable for computer implementation.

### Steps in the Quine–McCluskey Method

**Step 1: List the Minterms**

Write all the minterms in decimal and convert them into binary.

**Step 2: Group by Number of 1s**

Arrange the binary minterms according to the number of 1s they contain.

For example:

- 0000 contains zero 1s.
- 0001 contains one 1.
- 0011 contains two 1s.
- 0111 contains three 1s.

**Step 3: Compare Adjacent Groups**

Compare terms from neighbouring groups.

Two terms can be combined if they differ in exactly one bit.

**Step 4: Replace the Differing Bit with a Dash**

For example:

0000 and 0001 differ only in the last bit.

They combine to give:

000-

The dash means that the corresponding variable can be either 0 or 1.

**Step 5: Repeat the Combination Process**

Compare the newly generated terms.

Terms can only be combined when:

- Their dash positions are identical.
- They differ in exactly one remaining bit.

Continue until no more combinations are possible.

**Step 6: Identify Prime Implicants**

Terms that cannot be combined further are prime implicants.

**Step 7: Construct the Prime Implicant Chart**

Create a table showing which prime implicants cover which original minterms.

**Step 8: Identify Essential Prime Implicants**

A prime implicant is essential if it is the only one covering at least one required minterm.

**Step 9: Obtain the Minimum Expression**

Include all essential prime implicants and select the smallest additional combination needed to cover the remaining minterms.

### Important Rules

1. Compare terms that differ in exactly one bit.
2. Combine terms from adjacent groups based on their number of 1s.
3. Replace the differing bit with a dash.
4. Dash positions must match when combining terms at later stages.
5. Unticked terms are prime implicants.
6. A prime implicant chart helps identify essential prime implicants.

### Worked Example

Simplify:

F(A,B,C,D) = Σm(0,1,2,4,6,8,9,11,13,15)

**Step 1: Convert the minterms into binary.**

| Minterm | Binary | Number of 1s |
| ------- | ------ | -----------: |
| 0       | 0000   |            0 |
| 1       | 0001   |            1 |
| 2       | 0010   |            1 |
| 4       | 0100   |            1 |
| 6       | 0110   |            2 |
| 8       | 1000   |            1 |
| 9       | 1001   |            2 |
| 11      | 1011   |            3 |
| 13      | 1101   |            3 |
| 15      | 1111   |            4 |

**Step 2: Group the minterms according to the number of 1s.**

Group 0:

0000

Group 1:

0001, 0010, 0100, 1000

Group 2:

0110, 1001

Group 3:

1011, 1101

Group 4:

1111

**Step 3: Combine terms that differ in one bit.**

Some valid first-stage combinations are:

| First term | Second term | Combined term |
| ---------- | ----------- | ------------- |
| 0000       | 0001        | 000-          |
| 0000       | 0010        | 00-0          |
| 0000       | 0100        | 0-00          |
| 0000       | 1000        | -000          |
| 0010       | 0110        | 0-10          |
| 1001       | 1011        | 10-1          |
| 1001       | 1101        | 1-01          |
| 1011       | 1111        | 1-11          |
| 1101       | 1111        | 11-1          |

The process continues by comparing compatible combined terms.

For example:

000- and 010- can combine to give:

0-0-

Likewise, 0-00 and 0-10 can combine to give:

0-0-

The final prime implicants are:

| Prime implicant | Boolean term | Minterms covered |
| --------------- | ------------ | ---------------- |
| -00-            | B'C'         | 0, 1, 8, 9       |
| 0--0            | A'D'         | 0, 2, 4, 6       |
| 1--1            | AD           | 9, 11, 13, 15    |

**Step 4: Construct the Prime Implicant Chart.**

| Prime implicant |   0 |   1 |   2 |   4 |   6 |   8 |   9 |  11 |  13 |  15 |
| --------------- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| B'C'            |   ✓ |   ✓ |     |     |     |   ✓ |   ✓ |     |     |     |
| A'D'            |   ✓ |     |   ✓ |   ✓ |   ✓ |     |     |     |     |     |
| AD              |     |     |     |     |     |     |   ✓ |   ✓ |   ✓ |   ✓ |

**Step 5: Identify Essential Prime Implicants.**

- Minterm 1 is covered only by B'C'.
- Minterms 2, 4, and 6 are covered only by A'D'.
- Minterms 11, 13, and 15 are covered only by AD.

Therefore, all three prime implicants are essential.

**Final Answer:**

F = B'C' + A'D' + AD

### Advantages of the Quine–McCluskey Method

1. It provides a systematic method of Boolean simplification.
2. It is suitable for functions with more variables than are convenient for K-Maps.
3. It can be implemented using computer programs.
4. It helps identify prime implicants and essential prime implicants.

### Disadvantages

1. The number of combinations can become very large.
2. It may require many tables.
3. It becomes computationally expensive for functions with many variables and minterms.

---

## 11. Summary of Karnaugh Maps {#t7-summary}

A Karnaugh Map is a graphical method used to simplify Boolean expressions.

The most important points are:

### Basic Concepts

- A K-Map is made up of cells representing input combinations.
- The number of cells is 2ⁿ.
- K-Maps use Gray code ordering.
- Adjacent cells differ in exactly one variable.
- Opposite edges are adjacent because of wrap-around.

### SOP Simplification

- SOP means Sum of Products.
- Place 1s in the minterm cells.
- Group adjacent 1s.
- Constant 1 becomes a normal variable.
- Constant 0 becomes a complemented variable.
- Changing variables disappear.
- Join the final product terms using OR.

### POS Simplification

- POS means Product of Sums.
- Place 0s in the maxterm cells.
- Group adjacent 0s.
- Constant 0 becomes a normal variable.
- Constant 1 becomes a complemented variable.
- Changing variables disappear.
- Join the final sum terms using AND.

### Grouping Rules

- Valid groups contain 1, 2, 4, 8, or 16 cells.
- Diagonal grouping is not allowed.
- Groups may overlap.
- Wrap-around grouping is allowed.
- Every required 1 or 0 must be covered.
- Use larger groups when they help produce a simpler expression.

### Don't-Care Conditions

- Represented by X or d.
- Can be treated as 0 or 1.
- Used when they help create larger groups.
- Do not have to be included in a group.

### Quine–McCluskey

- A tabular method of Boolean simplification.
- Groups minterms according to the number of 1s.
- Combines terms differing in one bit.
- Uses dashes to represent eliminated variables.
- Identifies prime implicants and essential prime implicants.

### Important Formula

Number of K-Map cells:

2ⁿ

Where n is the number of variables.

### Quick Comparison

| Feature              | SOP                   | POS                   |
| -------------------- | --------------------- | --------------------- |
| Full meaning         | Sum of Products       | Product of Sums       |
| Group                | 1s                    | 0s                    |
| Input representation | Minterms              | Maxterms              |
| Constant 0           | Complemented variable | Normal variable       |
| Constant 1           | Normal variable       | Complemented variable |
| Final operation      | OR                    | AND                   |

---

## 12. Deeper Understanding and Additional Worked Examples {#t7-deep-method}

This section reinforces the most important K-Map ideas through additional examples.

### Example 1: Two-Variable Simplification

Given:

F(A,B) = Σm(0,1)

The K-Map is:

| A \ B |   0 |   1 |
| ----- | --: | --: |
| 0     |   1 |   1 |
| 1     |   0 |   0 |

The two 1s form a group of two.

A remains 0.

B changes.

Therefore:

**F = A'**

### Example 2: Three-Variable Simplification

Given:

F(A,B,C) = Σm(4,5,6,7)

The minterms are:

| Minterm |   A |   B |   C |
| ------- | --: | --: | --: |
| 4       |   1 |   0 |   0 |
| 5       |   1 |   0 |   1 |
| 6       |   1 |   1 |   0 |
| 7       |   1 |   1 |   1 |

All four minterms can be grouped.

A remains 1.

B and C change.

Therefore:

**F = A**

### Example 3: Simplification Using Four Minterms

Given:

F(A,B,C) = Σm(1,3,5,7)

The minterms are:

- 001
- 011
- 101
- 111

C remains 1 in every minterm.

A and B change.

Therefore:

**F = C**

### Example 4: Wrap-Around Grouping

Given:

F(A,B,C) = Σm(0,2,4,6)

The minterms are:

- m₀ = 000
- m₂ = 010
- m₄ = 100
- m₆ = 110

In the three-variable K-Map, these cells occupy the first and last columns of both rows.

The first and last columns are adjacent because of wrap-around.

Across the four cells:

- A changes.
- B changes.
- C remains 0.

Therefore:

**F = C'**

### Example 5: POS Simplification Using a Single Zero

Suppose a four-variable K-Map contains an isolated zero at:

m₀ = 0000.

Because the zero cannot be grouped with another zero, it remains a single-cell group.

For POS, all variables appear in the sum term.

Since every variable is 0, none is complemented.

Therefore:

**(A + B + C + D)**

### Example 6: Five-Variable K-Map

A five-variable K-Map contains:

2⁵ = 32 cells.

It is commonly represented using two separate four-variable K-Maps.

One map represents A = 0.

The other represents A = 1.

The corresponding cells in both maps are adjacent to each other.

For example:

- Cell m₀ in the A = 0 map.
- Cell m₁₆ in the A = 1 map.

These two cells differ only in A.

Therefore, if they are grouped, A disappears.

This is the same principle used in ordinary K-Maps, but the fifth variable is represented by the two maps.

### Five-Variable Worked Example

Simplify:

F(A,B,C,D,E) = Σ(2,3,6,7,9,11,16,18,20,21,22,23,24,25,27,28,29)

A simplified expression is:

F = BC'E + A'B'D + AB'E' + AB'C + ABD'

The terms represent the following groups:

- BC'E covers the required minterms 2, 6, 18, and 22.
- A'B'D covers 9 and 11.
- AB'E' covers 16, 18, 24, and 26; however, 26 is not in the given minterm list, so this term must not be used unless 26 is a specified don't-care.
- AB'C covers 20, 21, 22, and 23.
- ABD' covers 24, 25, 28, and 29.

**Important correction:** The expression above contains a term that covers minterm 26, which is not in the specified function. It is therefore not a valid implicant for the given minterm list unless 26 is a don't-care. Do not use that expression as a verified final answer.

For five-variable problems, carefully check every proposed group against the original minterm list. A group must not include a zero cell.

### Additional Practice Questions

**Question 1**

Simplify:

F(A,B) = Σm(2,3)

**Answer:**

m₂ = 10 and m₃ = 11.

A remains 1, while B changes.

F = A

**Question 2**

Simplify:

F(A,B,C) = Σm(0,1,2,3)

**Answer:**

All four minterms have A = 0.

F = A'

**Question 3**

Simplify:

F(A,B,C) = Σm(4,5,6,7)

**Answer:**

All four minterms have A = 1.

F = A

**Question 4**

Simplify:

F(A,B,C) = Σm(0,2,4,6)

**Answer:**

C remains 0.

F = C'

**Question 5**

Simplify:

F(A,B,C) = Π(6,7)

**Answer:**

The zero cells are m₆ = 110 and m₇ = 111.

A = 1 and B = 1 remain constant, while C changes.

For POS, constant 1 variables are complemented.

F = (A' + B')

**Question 6**

Simplify:

F(A,B,C) = Σm(0,1,6,7)

**Answer:**

Group m₀ and m₁:

A = 0, B = 0, C changes.

Term = A'B'

Group m₆ and m₇:

A = 1, B = 1, C changes.

Term = AB

Therefore:

F = A'B' + AB

**Question 7**

Simplify:

F(A,B,C,D) = Σm(0,1,2,3,8,9,10,11)

**Answer:**

All eight minterms have B = 0.

Therefore:

F = B'

**Question 8**

Simplify:

F(A,B,C,D) = Σm(0,2,8,10)

**Answer:**

These four corner cells form a group of four.

B = 0 and D = 0 remain constant.

F = B'D'

### Final Examination Reminders

Before submitting a K-Map answer, check the following:

1. Did you draw the correct map for the number of variables?
2. Did you use Gray code ordering?
3. Did you place the correct 1s or 0s?
4. Are all groups valid powers of two?
5. Did you avoid diagonal grouping?
6. Did you check wrap-around adjacency?
7. Did you cover every required minterm or maxterm?
8. Did you eliminate every changing variable?
9. Did you apply the correct SOP or POS rule?
10. Does your final expression reproduce the original Boolean function?

**The most important principle to understand is this:**

In a K-Map, variables that remain constant within a group appear in the simplified term. Variables that change within the group disappear.
