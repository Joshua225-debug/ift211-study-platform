## 5.5 Analysis of Clocked Sequential Circuits {#m5-5}

> [!source] **Mano & Ciletti, Section 5.5** · book p. 204 · PDF p. 222.

> [!note] **What this topic covers in Mano.** The course outline's "State Machines" topic matches Mano **Section 5.5** (Analysis of Clocked Sequential Circuits, incl. Mealy and Moore models), **5.7** (State Reduction and Assignment), **5.8** (Design Procedure) and **6.4–6.5** (Synchronous and Other Counters). Section 5.6 (HDL) is skipped.

> [!def] **Analysis:** describing what a given circuit will do under certain conditions. For a clocked sequential circuit, it means obtaining a **table or diagram** for the **time sequence of inputs, outputs and internal states**. (Boolean expressions that include the time sequence can also be written.)

- A logic diagram is a **clocked sequential circuit** if it contains **flip-flops with clock inputs**. The flip-flops can be any type; there may or may not be combinational gates.
- The **outputs** and the **next state** are both functions of the **inputs** and the **present state**.

### State equations

> [!def] **State equation (transition equation):** an algebraic expression giving the **next state** of a flip-flop as a function of the **present state and inputs**. The left side, with (t + 1), is the next state one clock edge later; the right side is the Boolean condition that makes the next state **1**.

**Example – circuit of Fig. 5.15** (two D flip-flops A and B, input x, output y). It acts as a **0-detector**: it asserts its output when a **0 is detected in a stream of 1s**.

- A(t + 1) = A(t)x(t) + B(t)x(t)
- B(t + 1) = A'(t)x(t)
- Dropping (t) for compactness: **A(t + 1) = Ax + Bx**, **B(t + 1) = A'x**
- Output: y(t) = [A(t) + B(t)]x'(t), i.e. **y = (A + B)x'**

The state equations come straight from the gates feeding the D inputs, because a D input decides the next state.

### State table

> [!def] **State table (transition table):** lists the time sequence of inputs, outputs and flip-flop states. It has four sections: **present state, input, next state, output**.

**Table 5.2 – state table for Fig. 5.15**

| Present A | Present B | x | Next A | Next B | y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 |

- Next A has 1s where A = x = 1 or B = x = 1. Next B is 1 when A = 0 and x = 1. y = Ax' + Bx'.

> [!exam] A sequential circuit with **m flip-flops** and **n inputs** needs **2^(m+n) rows** in its state table. The next-state section has **m columns** (one per flip-flop); the output section has one column per output.

**Table 5.3 – second form** (input conditions listed under next state and output):

| Present AB | Next (x = 0) | Next (x = 1) | y (x = 0) | y (x = 1) |
|---|---|---|---|---|
| 00 | 00 | 01 | 0 | 0 |
| 01 | 00 | 11 | 1 | 0 |
| 10 | 00 | 10 | 1 | 0 |
| 11 | 00 | 10 | 1 | 0 |

### State diagram

> [!def] **State diagram:** a graphical form of the state table. A **state is a circle**; a clock-triggered **transition is a directed line** between circles. The binary number in a circle is the flip-flop state. A line is labelled **input/output** (e.g. **1/0**).

- **Fig. 5.16** (diagram of Fig. 5.15): the line from 00 to 01 is labelled **1/0** – in present state 00 with input 1, the output is 0; after the next clock, the circuit goes to 01.
- **Important:** the output written on a line occurs **during the present state with that input** – it has nothing to do with the transition to the next state.
- A line from a circle back to **itself** means **no change of state**.

> [!exam] **Analysis steps:** **Circuit diagram → Equations → State table → State diagram.**
> A state table and state diagram carry the **same information**. The table is easier to derive from the logic diagram; the diagram gives a **pictorial view** that is easier for humans to interpret. From Fig. 5.16: starting from 00, the output stays 0 while the input is 1; the **first 0 after a string of 1s** gives output 1 and sends the circuit back to 00 – a **zero detector**.

### Flip-flop input equations

> [!def] **Output equations:** Boolean functions for the part of the circuit producing external outputs.
> **Flip-flop input equations (excitation equations):** Boolean functions for the part of the circuit producing the **inputs to the flip-flops**.

- Notation: the flip-flop input symbol with the flip-flop name as subscript. E.g. **D_Q = x + y** means an OR gate of x and y drives the D input of flip-flop Q.
- Fig. 5.15 written this way: **D_A = Ax + Bx**, **D_B = A'x**, **y = (A + B)x'**.
- Input equations imply the **flip-flop type** (from the letter) and fully specify the combinational part.
- For a **D flip-flop**, the input equation is **identical to the state equation**, because Q(t + 1) = D_Q.

### Analysis with D flip-flops (Fig. 5.17)

Circuit specified by **D_A = A ⊕ x ⊕ y** (inputs x and y; no output equation, so the output is the flip-flop output).

- State table: columns A, x, y (000 to 111) and next A. A(t + 1) = A ⊕ x ⊕ y is an **odd function** – 1 when exactly one variable is 1 or all three are 1.

| A | x | y | Next A |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

- State diagram: **two circles** (one flip-flop, two states). No slash is needed (no combinational output). Input combinations for one transition are separated by **commas** (e.g. 00, 11 keeps the state; 01, 10 changes it).

> [!note] For D flip-flops, the state equation = input equation. For **JK or T** flip-flops you must use the **characteristic table or characteristic equation** to find the next state.

### Analysis with JK flip-flops (Fig. 5.18)

**Method 1 – using the characteristic table:**
1. Find the flip-flop input equations in terms of present state and inputs.
2. List the binary value of each input equation.
3. Use the flip-flop's characteristic table to find the next state.

Circuit (two JK flip-flops A and B, input x, no outputs):
**J_A = B, K_A = Bx', J_B = x', K_B = A'x + Ax' = A ⊕ x**

**Table 5.4**

| A | B | x | Next A | Next B | J_A | K_A | J_B | K_B |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |

- The flip-flop input columns are **not part of the state table**; they are only used to work out the next state.
- Four cases: J = 1, K = 0 → 1; J = 0, K = 1 → 0; J = K = 0 → no change; J = K = 1 → complement.
- Example: present AB = 10, x = 0: J_A = K_A = 0, so A stays 1; J_B = K_B = 1, so B (0) is complemented to 1.

**Method 2 – using the characteristic equation:**
1. Find the input equations.
2. **Substitute** them into the characteristic equation to get the state equations.
3. Use the state equations to fill the next-state columns.

- A(t + 1) = J_A A' + K_A' A = BA' + (Bx')'A = **A'B + AB' + Ax**
- B(t + 1) = J_B B' + K_B' B = x'B' + (A ⊕ x)'B = **B'x' + ABx + A'Bx'**
- With state equations, the "flip-flop inputs" columns are not needed.
- State diagram (Fig. 5.19): no outputs, so each line carries **one number – the value of x**.

### Analysis with T flip-flops (Fig. 5.20)

Same procedure, using **Q(t + 1) = T ⊕ Q = T'Q + TQ'**.

Circuit: **T_A = Bx, T_B = x, y = AB**

- A(t + 1) = (Bx)'A + (Bx)A' = **AB' + Ax' + A'Bx**
- B(t + 1) = **x ⊕ B**

**Table 5.5**

| A | B | x | Next A | Next B | y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 1 |

- While **x = 1**, the circuit is a **binary counter**: 00 → 01 → 10 → 11 → 00. While **x = 0**, it stays in the same state.
- **y = 1 when the present state is 11** – the output depends on the present state **only**, not the input. In the state diagram the circle shows **state/output** (e.g. 11/1).

### Mealy and Moore models of finite state machines

> [!def] **Finite state machine (FSM):** the general model of a sequential circuit, with inputs, outputs and internal states.
> - **Mealy model (Mealy machine):** the output is a function of **both the present state and the input**.
> - **Moore model (Moore machine):** the output is a function of **the present state only**.
> A circuit may have both kinds of output (Fig. 5.21).

| | Mealy | Moore |
|---|---|---|
| Output depends on | present state **and** input | present state **only** |
| State diagram | input/output on the **lines** | output inside the **circle** (with the state) |
| Examples in Mano | Fig. 5.15 (zero detector) | Fig. 5.18 (outputs = flip-flop states), Fig. 5.20 (y = AB) |
| Synchronised with clock? | outputs **may change if inputs change** during the clock cycle; may have momentary **false values** | **yes** – outputs depend only on flip-flops, which are synchronised with the clock |

> [!exam] To synchronise a **Mealy** circuit: synchronise its inputs with the clock and **sample the outputs immediately before the clock edge**. Inputs are changed at the **inactive edge** so the flip-flop inputs settle before the active edge. So the Mealy output is the value present **just before** the active clock edge.

## 5.7 State Reduction and Assignment {#m5-7}

> [!source] **Mano & Ciletti, Section 5.7** · book p. 231 · PDF p. 249.

- **Analysis** starts from a circuit and ends with a state table/diagram. **Design (synthesis)** starts from specifications and ends with a logic diagram.
- Two circuits can have the **same input–output behaviour** but a different number of states.

> [!def] **State-reduction problem:** reducing the number of flip-flops (states) in a sequential circuit **while keeping the external input–output requirements unchanged**.

- m flip-flops give 2^m states, so fewer states **may or may not** mean fewer flip-flops. Sometimes the circuit with fewer flip-flops needs **more combinational gates**.

### State reduction example (Fig. 5.25)

Only the **input–output sequences** matter, so states are named with **letters** (a–g) rather than binary values.

**Input sequence 01010110100 starting in state a:**

| state | a | a | b | c | d | e | f | f | g | f | g | a |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| input | 0 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 0 | |
| output | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 0 | |

> [!def] **Equivalent circuits:** if identical input sequences always give identical output sequences, two circuits are equivalent (as far as input–output is concerned) and one can replace the other.

**Table 5.6 – state table**

| Present state | Next (x = 0) | Next (x = 1) | Output (x = 0) | Output (x = 1) |
|---|---|---|---|---|
| a | a | b | 0 | 0 |
| b | c | d | 0 | 0 |
| c | a | d | 0 | 0 |
| d | e | f | 0 | 1 |
| e | a | f | 0 | 1 |
| f | g | f | 0 | 1 |
| g | a | f | 0 | 1 |

> [!exam] **Rule for equivalent states:** "Two states are said to be **equivalent** if, for each member of the set of inputs, they give **exactly the same output** and send the circuit either to the **same state or to an equivalent state**." When two states are equivalent, one can be **removed** without changing the input–output relationship.

**Step 1:** States **e and g** both go to a and f, with outputs 0 and 1 → **e ≡ g**. Remove row g and replace every g with e (Table 5.7).

**Step 2:** Now f goes to e and f with outputs 0 and 1 – the same as d → **d ≡ f**. Remove f and replace it with d.

**Table 5.8 – reduced state table**

| Present state | Next (x = 0) | Next (x = 1) | Output (x = 0) | Output (x = 1) |
|---|---|---|---|---|
| a | a | b | 0 | 0 |
| b | c | d | 0 | 0 |
| c | a | d | 0 | 0 |
| d | e | d | 0 | 1 |
| e | a | d | 0 | 1 |

The reduced diagram (Fig. 5.26) has **five states** and gives the **same output sequence** for the same input:

| state | a | a | b | c | d | e | d | d | e | d | e | a |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| input | 0 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 0 | |
| output | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 0 | |

- Pairs can be checked systematically with an **implication table** (one square per suspected pair).
- Reducing states (here **seven → five**) **does not guarantee** fewer flip-flops or gates; in practice designers may skip this step because target devices have plenty of flip-flops.

### State assignment

> [!def] **State assignment:** giving each state a **unique binary code**. For **m states**, codes need **n bits where 2ⁿ ≥ m**.

- 3 bits can code 8 states. Table 5.6 (7 states) leaves **1 unused**; Table 5.8 (5 states) leaves **3 unused**.
- **Unused states are treated as don't-care conditions**, which usually (not certainly) gives a simpler circuit.

**Table 5.9 – three possible assignments**

| State | Assignment 1: Binary | Assignment 2: Gray code | Assignment 3: One-hot |
|---|---|---|---|
| a | 000 | 000 | 00001 |
| b | 001 | 001 | 00010 |
| c | 010 | 011 | 00100 |
| d | 011 | 010 | 01000 |
| e | 100 | 110 | 10000 |

| Assignment | Idea |
|---|---|
| **Binary** | first five integers in counting order – the simplest |
| **Gray code** | only **one bit changes** from one code to the next – easier to place on the map |
| **One-hot** | **as many bits as states**; only **one bit is 1** at any time (one flip-flop per state). Often used for state machines controlling data-path units; usually gives **simpler decoding logic** and can be **faster**; extra flip-flops are no issue in register-rich FPGAs. The trade-off is not guaranteed. |

**Table 5.10 – reduced table with binary assignment 1**

| Present | Next (x = 0) | Next (x = 1) | Output (x = 0) | Output (x = 1) |
|---|---|---|---|---|
| 000 | 000 | 001 | 0 | 0 |
| 001 | 010 | 011 | 0 | 0 |
| 010 | 000 | 011 | 0 | 0 |
| 011 | 100 | 011 | 0 | 1 |
| 100 | 000 | 011 | 0 | 1 |

- The complexity of the combinational circuit **depends on the assignment** chosen. A state table with binary assignment is sometimes called a **transition table**.

## 5.8 Design Procedure {#m5-8}

> [!source] **Mano & Ciletti, Section 5.8** · book p. 236 · PDF p. 254.

- Small circuits can be designed by hand; industry uses **automated synthesis tools**, whose sequential building block is the **D flip-flop**.
- A combinational circuit is fully specified by a **truth table**; a sequential circuit needs a **state table**.
- Once the type and number of flip-flops are chosen, the design becomes a **combinational circuit problem** (finding the flip-flop input equations and output equations).

> [!exam] **Design steps for synchronous sequential circuits:**
> 1. From the word description, derive a **state diagram**.
> 2. **Reduce** the number of states if necessary.
> 3. **Assign binary values** to the states.
> 4. Obtain the **binary-coded state table**.
> 5. **Choose the type of flip-flops**.
> 6. Derive the simplified **flip-flop input equations and output equations**.
> 7. Draw the **logic diagram**.

- Step 1 is critical – everything depends on it; word specifications may be incomplete, so intuition and experience are needed.
- Formal reduction/assignment (steps 2–3) are seldom used by experienced designers. Steps 4–7 follow exact algorithms and can be automated – this part is called **synthesis**.

### Example: sequence detector – three or more consecutive 1s (Fig. 5.27)

- **S0** = reset state. Input 0 → stay in S0; input 1 → **S1** (one 1 detected).
- From S1: 1 → **S2** (two 1s); 0 → back to S0.
- From S2: 1 → **S3** (three 1s); 0 → S0.
- In S3: more 1s keep it in S3; any 0 → S0.
- **Output is 1 in state S3** – it is a **Moore** circuit (output depends only on the state).

### Synthesis using D flip-flops

Assign S0 = 00, S1 = 01, S2 = 10, S3 = 11; flip-flops A and B, input x, output y.

**Table 5.11 – state table for sequence detector**

| A | B | x | Next A | Next B | y |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 |

- With D flip-flops, Q(t + 1) = D, so the next-state columns **are** the D input conditions:
  - A(t + 1) = D_A(A, B, x) = **Σ(3, 5, 7)**
  - B(t + 1) = D_B(A, B, x) = **Σ(1, 5, 7)**
  - y(A, B, x) = **Σ(6, 7)**
- Simplified with maps (Fig. 5.28): **D_A = Ax + Bx**, **D_B = Ax + B'x**, **y = AB** (logic diagram Fig. 5.29).

> [!note] **Advantage of D flip-flops:** the input equations come **directly from the state table**. Software tools automatically choose D flip-flops from an HDL model.

### Excitation tables

> [!def] **Excitation table:** lists the **flip-flop inputs required** for a given change of state (present → next). It is the "reverse" of the characteristic table – used in **design**, while the characteristic table is used in **analysis**. X = don't-care.

**Table 5.12(a) – JK flip-flop**

| Q(t) | Q(t + 1) | J | K |
|---|---|---|---|
| 0 | 0 | 0 | X |
| 0 | 1 | 1 | X |
| 1 | 0 | X | 1 |
| 1 | 1 | X | 0 |

- 0 → 0: J must be 0; K can be 0 or 1.
- 0 → 1: J = 1; K = X (J = 1, K = 0 sets; J = K = 1 complements – both give 1).
- 1 → 0: K = 1; J = X (K clears; or J = K = 1 complements).
- 1 → 1: K must be 0; J = X.

**Table 5.12(b) – T flip-flop**

| Q(t) | Q(t + 1) | T |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

T = 0 when the state must stay the same; T = 1 when it must be complemented.

### Synthesis using JK flip-flops (Table 5.13)

Same procedure as with D, but the input equations come from the **excitation table**.

**Table 5.13 – state table and JK inputs**

| A | B | x | Next A | Next B | J_A | K_A | J_B | K_B |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | X | 0 | X |
| 0 | 0 | 1 | 0 | 1 | 0 | X | 1 | X |
| 0 | 1 | 0 | 1 | 0 | 1 | X | X | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | X | X | 0 |
| 1 | 0 | 0 | 1 | 0 | X | 0 | 0 | X |
| 1 | 0 | 1 | 1 | 1 | X | 0 | 1 | X |
| 1 | 1 | 0 | 1 | 1 | X | 0 | X | 0 |
| 1 | 1 | 1 | 0 | 0 | X | 1 | X | 1 |

- Row 1: A goes 0 → 0 → J_A = 0, K_A = X; B goes 0 → 0 → J_B = 0, K_B = X. Row 2: B goes 0 → 1 → J_B = 1, K_B = X. And so on.
- The flip-flop input columns are a truth table in A, B, x. Simplified (Fig. 5.30):
  - **J_A = Bx'**, **K_A = Bx**
  - **J_B = x**, **K_B = (A ⊕ x)'**
- Logic diagram: Fig. 5.31.

> [!exam] **JK advantage (manual design):** the many **don't-care entries** usually give **simpler** input equations. Unused states add further don't-cares. But **D flip-flops suit automated design** better.

### Synthesis using T flip-flops – 3-bit binary counter

- An **n-bit binary counter** has n flip-flops and counts from 0 to 2ⁿ − 1. The 3-bit counter's state diagram (Fig. 5.32) repeats 000 → 001 → … → 111 → 000.
- The lines have **no input/output labels**: the only input is the **clock**, which is never shown as an input variable in a state diagram or table; the outputs are the flip-flop states. The next state depends **only on the present state**.
- **Binary counters are built most efficiently with T flip-flops** because of their complement property.

**Table 5.14 – state table for 3-bit counter**

| A₂ | A₁ | A₀ | Next A₂ | Next A₁ | Next A₀ | T_A2 | T_A1 | T_A0 |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 | 1 |

- Row 001 → 010: A₂ 0 → 0 (T = 0), A₁ 0 → 1 (T = 1), A₀ 1 → 0 (T = 1). Row 111 → 000: all three complement.
- Maps (Fig. 5.33): **T_A0 = 1** (1s in all eight minterms – a constant), **T_A1 = A₀**, **T_A2 = A₁A₀**. Logic diagram: Fig. 5.34.
- Every design should include a **reset** signal (not drawn for simplicity).

## 6.4 Synchronous Counters {#m6-4}

> [!source] **Mano & Ciletti, Section 6.4** · book p. 271 · PDF p. 289.

> [!def] **Synchronous counter:** clock pulses go to the clock inputs of **all** flip-flops – a **common clock triggers all flip-flops at the same time**, not one after another as in a ripple counter. Whether a flip-flop complements is decided by its data inputs (T, or J and K) at the clock edge: T = 0 or J = K = 0 → no change; T = 1 or J = K = 1 → complement.

### Binary counter (Fig. 6.12)

> [!exam] In a synchronous binary counter, the **least significant flip-flop is complemented with every pulse**; a flip-flop in any other position is complemented **when all the lower bits are 1**.

- Example: present 0011 → next 0100. A₀ always complements; A₁ complements because A₀ = 1; A₂ complements because A₁A₀ = 11; A₃ does **not** because A₂A₁A₀ = 011 (not all 1s).
- **Four-bit synchronous binary counter (Fig. 6.12):** all C inputs on a common clock; enabled by **Count_enable** (if 0, all J and K are 0 and nothing changes). A₀ has J = K = 1 when enabled; each other stage has J = K = 1 when all previous stages are 1 and counting is enabled – produced by a **chain of AND gates**. Extend by adding a flip-flop and an AND gate per stage.
- Clock polarity does not matter here (it does matter for the ripple counter). The complementing flip-flops can be **JK, T, or D with XOR gates**.

### Up–down binary counter (Fig. 6.13)

- **Countdown counter:** 1111 down to 0000 and back to 1111. The LSB complements on every pulse; any other bit complements **if all lower bits are 0**. Example: 0100 → 0011.
- Built like Fig. 6.12 but the AND gates take the **complemented outputs** of the previous flip-flops.
- **Up–down counter with T flip-flops (Fig. 6.13)** – inputs **up** and **down**:

| up | down | Operation |
|---|---|---|
| 1 | X | count **up** (T inputs from normal outputs) |
| 0 | 1 | count **down** (T inputs from complemented outputs) |
| 0 | 0 | no change |

The **up input has priority** over down (both 1 → counts up), so only one operation happens at a time.

### BCD counter (Table 6.5)

- Counts 0000 to 1001 and back to 0000. Because of the return after 9 there is **no regular pattern**, so a full design procedure is needed.

**Table 6.5 – state table for BCD counter (T flip-flops)**

| Q₈ Q₄ Q₂ Q₁ | Next | y | T_Q8 | T_Q4 | T_Q2 | T_Q1 |
|---|---|---|---|---|---|---|
| 0000 | 0001 | 0 | 0 | 0 | 0 | 1 |
| 0001 | 0010 | 0 | 0 | 0 | 1 | 1 |
| 0010 | 0011 | 0 | 0 | 0 | 0 | 1 |
| 0011 | 0100 | 0 | 0 | 1 | 1 | 1 |
| 0100 | 0101 | 0 | 0 | 0 | 0 | 1 |
| 0101 | 0110 | 0 | 0 | 0 | 1 | 1 |
| 0110 | 0111 | 0 | 0 | 0 | 0 | 1 |
| 0111 | 1000 | 0 | 1 | 1 | 1 | 1 |
| 1000 | 1001 | 0 | 0 | 0 | 0 | 1 |
| 1001 | 0000 | 1 | 1 | 0 | 0 | 1 |

- Output **y = 1 when the present state is 1001**, so it can enable the next-higher decade while the same pulse takes this decade from 1001 to 0000.
- Unused states (minterms 10–15) are don't-cares. Simplified:
  - **T_Q1 = 1**
  - **T_Q2 = Q₈'Q₁**
  - **T_Q4 = Q₂Q₁**
  - **T_Q8 = Q₈Q₁ + Q₄Q₂Q₁**
  - **y = Q₈Q₁**
- Built with **four T flip-flops, five AND gates and one OR gate**. Cascade like Fig. 6.11, with **y** driving the count input of the next decade.

### Binary counter with parallel load (Fig. 6.14)

- Counters often need to **load an initial number** before counting.
- **Load = 1** disables counting and loads the four data inputs. If **Load and Count are both 0**, clock pulses do not change the register.
- **Carry output (C_out)** = 1 when all flip-flops are 1 and counting is enabled – used to **expand** the counter beyond four bits. Generating the carry (and each stage's AND) **directly from all flip-flop outputs** gives one gate delay instead of four in the AND chain → faster.

**Table 6.6 – function table**

| Clear | CLK | Load | Count | Function |
|---|---|---|---|---|
| 0 | X | X | X | **clear to 0** (asynchronous) |
| 1 | ↑ | 1 | X | **load** inputs I₀–I₃ |
| 1 | ↑ | 0 | 1 | **count** next binary state |
| 1 | ↑ | 0 | 0 | **no change** |

- Clear is asynchronous and active at 0. Load overrides Count (Count is inhibited when Load = 1).

### Making a BCD counter from a parallel-load counter (Fig. 6.15)

Count = 1 in both cases.

| (a) Using the **load** input | (b) Using the **clear** input |
|---|---|
| an **AND gate detects 1001** (A₃ and A₀ both 1) and activates Load; the data inputs are all 0 | a **NAND gate detects 1010** and clears the register immediately |
| on the next clock edge, 0000 is loaded → counts 0000…1001, 0000 | 1010 lasts only a moment; a **momentary spike** appears on A₀ (1010 → 1011 → 0000) |
| recommended | **not recommended** (the spike may be undesirable). With a synchronous clear, the counter could be cleared with the clock after 1001. |

## 6.5 Other Counters {#m6-5}

> [!source] **Mano & Ciletti, Section 6.5** · book p. 278 · PDF p. 296.

> [!def] **Divide-by-N counter (modulo-N counter):** a counter that goes through a **repeated sequence of N states** – binary or any arbitrary sequence. Counters generate **timing signals** that control the order of operations in a digital system. Counters can also be built from shift registers.

### Counter with unused states (Table 6.7)

- n flip-flops give 2ⁿ states; a circuit may use fewer. Unused states can be treated as **don't-cares** or given specific next states.
- Outside interference may push the circuit into an unused state, so it must be checked that it **eventually returns to a valid state**; otherwise it could circulate among unused states for ever.

**Example:** a repeated sequence of **six states**; B and C repeat 00, 01, 10, and A alternates between 0 and 1 every three counts. States **011 and 111 are unused**.

**Table 6.7**

| A B C | Next A B C | J_A | K_A | J_B | K_B | J_C | K_C |
|---|---|---|---|---|---|---|---|
| 000 | 001 | 0 | X | 0 | X | 1 | X |
| 001 | 010 | 0 | X | 1 | X | X | 1 |
| 010 | 100 | 1 | X | X | 1 | 0 | X |
| 100 | 101 | X | 0 | 0 | X | 1 | X |
| 101 | 110 | X | 0 | 1 | X | X | 1 |
| 110 | 000 | X | 1 | X | 1 | 0 | X |

- K_B and K_C have only 1s and Xs → always 1. Using minterms 3 and 7 as don't-cares:
  - **J_A = B, K_A = B**
  - **J_B = C, K_B = 1**
  - **J_C = B', K_C = 1**
- Effect of unused states: **011 → 100** and **111 → 000** after one clock (when B = 1 the clock complements A and clears C; when C = 1 it complements B).

> [!def] **Self-correcting counter:** if it enters an unused state, it reaches the **normal count sequence** after one or more clock pulses. The counter above is self-correcting (Fig. 6.16). An alternative is extra logic to send every unused state to a chosen next state.

### Ring counter (Fig. 6.17)

> [!def] **Ring counter:** a **circular shift register** with **only one flip-flop set** at any time; all others are cleared. The single bit is shifted from one flip-flop to the next to produce a sequence of **timing signals**.

- Four-bit ring counter: initial value **1000** (needs preset/clear flip-flops). The bit shifts right on each clock and circulates from T₃ back to T₀. Each flip-flop is 1 once every **four** clock cycles, giving timing signals T₀–T₃.
- **Alternative:** a **2-bit counter + 2×4 decoder** produces the same four timing signals.

> [!exam] To generate **2ⁿ timing signals** you need either a **shift register with 2ⁿ flip-flops** (ring counter) or an **n-bit binary counter + an n-to-2ⁿ decoder**. E.g. 16 timing signals: a 16-bit ring counter (16 flip-flops) **or** a 4-bit counter (4 flip-flops) and a 4-to-16 decoder (16 four-input AND gates). A shift register plus decoder combination – the **Johnson counter** – uses fewer flip-flops than a ring counter and only **two-input** decoding gates.

### Johnson counter (Fig. 6.18)

> [!def] **Switch-tail ring counter:** a circular shift register with the **complemented output of the last flip-flop** connected to the **input of the first**. A **k-bit** switch-tail ring counter goes through **2k states**.
> **Johnson counter:** a k-bit switch-tail ring counter **plus 2k decoding gates** giving 2k timing signals.

**Four-stage example (flip-flops A, B, C, E), starting from all 0s:**

| Sequence | A | B | C | E | AND gate for output |
|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 | A'E' |
| 2 | 1 | 0 | 0 | 0 | AB' |
| 3 | 1 | 1 | 0 | 0 | BC' |
| 4 | 1 | 1 | 1 | 0 | CE' |
| 5 | 1 | 1 | 1 | 1 | AE |
| 6 | 0 | 1 | 1 | 1 | A'B |
| 7 | 0 | 0 | 1 | 1 | B'C |
| 8 | 0 | 0 | 0 | 1 | C'E |

- Each shift inserts 1s from the left until all 1s, then 0s until all 0s again.
- **Decoding pattern:** all-0s state = complements of the **two extreme** flip-flops (A'E'); all-1s state = normal outputs of the two extreme flip-flops (AE); every other state = the adjacent **1,0 or 0,1** pair (e.g. sequence 7 has 0,1 in B and C → **B'C**).
- **Disadvantage:** if it enters an unused state, it keeps moving between invalid states and never recovers. **Fix:** disconnect B's output from C's D input and use **D_C = (A + C)B**.

> [!exam] Johnson counter facts: **flip-flops = ½ × number of timing signals**; **decoding gates = number of timing signals**; only **two-input** gates are needed.

## Chapter Summary {#m11-summary}

- **Analysis:** circuit → equations → state table → state diagram. State table has 2^(m+n) rows. Line label = input/output.
- D flip-flop: input equation = state equation. JK/T: use the characteristic table or substitute into the characteristic equation.
- **Mealy:** output = f(state, input) – on the lines. **Moore:** output = f(state) – in the circles; synchronised with the clock.
- **State reduction:** equivalent states give the same outputs and go to the same/equivalent next states (Table 5.6 → 5.8: e ≡ g, d ≡ f; 7 → 5 states).
- **State assignment:** 2ⁿ ≥ m; binary, Gray, one-hot; unused states = don't-cares.
- **Design steps:** state diagram → reduce → assign → binary state table → choose flip-flops → input/output equations → logic diagram.
- **Sequence detector (≥ three 1s):** D_A = Ax + Bx, D_B = Ax + B'x, y = AB.
- **Excitation tables:** JK 0→0 (0,X), 0→1 (1,X), 1→0 (X,1), 1→1 (X,0); T = 1 when the bit changes.
- **3-bit T counter:** T_A0 = 1, T_A1 = A₀, T_A2 = A₁A₀.
- **Synchronous counters:** binary (complement when all lower bits are 1), up–down (up has priority), BCD (T_Q2 = Q₈'Q₁, T_Q4 = Q₂Q₁, T_Q8 = Q₈Q₁ + Q₄Q₂Q₁, y = Q₈Q₁), parallel-load counter (Table 6.6).
- **Other counters:** modulo-N, unused states and self-correcting counters, ring counter, Johnson counter (k flip-flops → 2k states).
