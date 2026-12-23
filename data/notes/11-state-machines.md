## What Is a State Machine? {#t11-intro}

**Topic 11: State Machines — Detailed Study Notes**

> [!source] **Course alignment and sources**
>
> These notes are based on the submitted Topic 11 material, the IFT 211 course scope, the topic notes Sequential Logic Circuits, Analysis and Design of Digital Systems and Constructing Circuits Using T Flip-Flops, and Mano & Ciletti, Digital Design, Sections 5.5, 5.7 and 5.8. The submitted material reports that no dedicated lecturer slides for this topic were available. The explanations and additional worked examples are therefore identified as textbook-based or supplementary where appropriate.

> [!def] **Finite-state machine (FSM):** a model of a sequential system that has a finite set of internal states. The machine uses its present state and current input to determine its next state. Its output is determined by the present state alone or by the present state together with the current input, depending on whether it is a Moore or Mealy machine.

A state machine is a way of describing a system that must remember what has happened so far in order to decide what to do next. It does not need to remember the entire history of every input. Instead, it stores only the information needed to determine its future behaviour. That stored information is called the state.

For example, a traffic-light controller must remember whether it is currently controlling the north–south road or the east–west road. A vending machine must remember how much money has been inserted. A communication controller must remember which stage of a communication procedure has been reached.

> [!def] **State:** the information stored in a sequential circuit's memory elements at a particular time. In a conventional binary implementation, the state is represented by the outputs of the flip-flops.

### Number of possible states

If a circuit uses \(n\) binary flip-flops, each flip-flop can store either 0 or 1. Therefore, the maximum number of different binary combinations is:

\[
N\_{\text{possible}}=2^n
\]

**Where:**

- \(N\_{\text{possible}}\) = maximum number of binary states.
- \(n\) = number of flip-flops (state bits).

**Examples:**

| Number of flip-flops | Possible binary states |
| -------------------- | ---------------------- |
| 1                    | \(2^1=2\)              |
| 2                    | \(2^2=4\)              |
| 3                    | \(2^3=8\)              |
| 4                    | \(2^4=16\)             |
| 5                    | \(2^5=32\)             |

A circuit may use fewer than the maximum number of available states. For example, a four-bit BCD counter uses ten valid states, from 0000 to 1001, even though four flip-flops can represent sixteen combinations.

### Finding the minimum number of flip-flops

To represent at least \(N\) distinct states, choose the smallest integer \(n\) that satisfies:

\[
2^n\geq N
\]

**Equivalently:**

\[
n=\lceil\log_2N\rceil
\]

**Worked example:** A controller requires six different states. Find the minimum number of flip-flops.

1. One flip-flop provides \(2^1=2\) states.
2. Two flip-flops provide \(2^2=4\) states.
3. Three flip-flops provide \(2^3=8\) states.
4. Eight is the first capacity that can represent at least six states.

**Answer:** Three flip-flops are required. The three-bit encoding has eight possible combinations, so two combinations will be unused if only six states are assigned.

### Main parts of a state machine

A conventional synchronous FSM contains three main functional sections:

1. Memory (flip-flops): stores the present state. The flip-flop outputs form the state variables.
2. Next-state logic: combinational logic that calculates the next state from the present state and the current input.
3. Output logic: produces the machine's output. Its inputs depend on the machine type:
   - A Mealy machine uses the present state and current input.
   - A Moore machine uses the present state only.

The clock controls when the memory elements accept the next-state values in a synchronous FSM.

### General block representation

**A synchronous FSM can be represented as:**

```
                 ┌──────────────────────┐
       Inputs ──►│     Next-state       │──► Flip-flop inputs
                 │       logic          │
                 └──────────────────────┘
                           ▲
                           │
                 Present-state bits
                           │
                 ┌──────────────────────┐
       Clock ───►│   State memory       │
                 │    (flip-flops)      │
                 └──────────────────────┘
                           │
                           └──── Present state

       Present state and, for a Mealy machine, inputs
                           │
                 ┌──────────────────────┐
                 │     Output logic     │──► Outputs
                 └──────────────────────┘
```

The next-state logic and output logic are combinational. The flip-flops provide memory.

> [!note] Important distinction: An FSM is a general model of a finite-state sequential system. The usual circuit-design method in this course focuses on synchronous FSMs, where state changes are controlled by a clock. Not every possible FSM implementation must be synchronous.

### Where state machines are used

- Traffic-light controllers: remember which light phase is active and determine the next phase.
- Vending machines: remember the amount deposited and decide whether to wait, return change or dispense a product.
- Processors: control the sequence of operations used to execute instructions.
- Communication protocols: track stages such as waiting for a request, receiving data and acknowledging a message.
- Elevator controllers: track the current operating condition and requested movement.
- Digital locks: track the sequence of entered digits and decide whether the correct code has been entered.

## Mealy and Moore Machines {#t11-mealy-moore}

There are two common ways of defining the output behaviour of a finite-state machine: the Mealy model and the Moore model.

> [!def] **Mealy machine:** a finite-state machine whose output depends on both the present state and the current input.

\[
Y=f(Q,X)
\]

> [!def] **Moore machine:** a finite-state machine whose output depends only on the present state.

\[
Y=f(Q)
\]

Here, \(Q\) represents the present state, \(X\) represents the input and \(Y\) represents the output.

### Comparison between Mealy and Moore machines

| Feature                 | Mealy machine                                                                                   | Moore machine                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Output depends on       | Present state and current input                                                                 | Present state only                                                                            |
| General output equation | \(Y=f(Q,X)\)                                                                                    | \(Y=f(Q)\)                                                                                    |
| State diagram notation  | Output is written on the transition arrow as input/output, e.g. 1/0                             | Output is written inside or beside the state, e.g. S3/1                                       |
| Response to input       | Can respond to an input change without waiting for a state transition, subject to circuit delay | Does not respond directly to an input change; it changes when the state changes               |
| Output stability        | Input changes can affect the output between clock edges and may cause glitches                  | Usually easier to keep stable between clock edges because it depends only on registered state |
| Number of states        | Often uses fewer states for a given specification                                               | May require more states for the same behaviour                                                |
| Typical advantage       | Can produce a response without adding a separate output state                                   | Output behaviour is simpler to interpret and often more stable                                |
| Design consideration    | Input-to-output timing and glitches must be considered                                          | Additional states may be needed to represent output conditions                                |

### Mealy state-diagram notation

In a Mealy machine, a transition label normally has the form:

\[
\text{input}/\text{output}
\]

**For example, 1/0 means:**

- The transition occurs when the input is 1.
- The output associated with that transition is 0.

Example notation: `S0 ── 1/0 ──> S1`

The output is associated with the transition because it depends on both the state being occupied and the input that causes the transition.

### Moore state-diagram notation

In a Moore machine, the output is associated with the state itself. A state may be labelled as S3/1, meaning that when the machine is in state S3, its output is 1.

Example notation: `(S3/1)`

The output remains associated with S3 regardless of the current input. It changes when the machine enters a state with a different output.

### Timing behaviour and glitches

A Mealy output can change when an input changes, even if the clock has not yet caused a state transition. This can make the response faster, but it also means that an input transition or unequal propagation delays in the logic may produce a short unwanted output pulse called a glitch.

A Moore output is determined by the state stored in the flip-flops. In a conventional synchronous design, it normally changes after a clock edge updates the state, followed by the flip-flop and output-logic propagation delays. It is not correct to say that a Moore output is perfectly glitch-free in every physical implementation; output decoding logic can still glitch if it is not designed carefully.

> [!exam] 2018/2019 examination clue: A state diagram whose arrows are labelled in the form x/y, such as 0/1 or 1/0, is using Mealy notation. A question asking you to implement that diagram as a Mealy machine using T flip-flops requires you to derive the T-input equations from the state transitions.

**Worked example:** identify the machine type

**Question:** A state diagram shows circles labelled S0/0 and S1/1. Its arrows are labelled only 0 or 1. Is it a Mealy or Moore machine?

**Solution:**

1. The outputs 0 and 1 are written with the state labels.
2. The transition arrows contain only the input values.
3. This is the standard notation for a Moore machine.

**Answer:** Moore machine.

**Question:** A state diagram has arrows labelled 0/0 and 1/1. What type of machine is represented?

**Solution:** The labels contain both input and output values on the arrows. This is Mealy notation.

**Answer:** Mealy machine.

## State Tables and State Diagrams {#t11-tables}

> [!def] **State table (transition table):** a table showing the next state and output for every relevant combination of present state and input.

> [!def] **State diagram:** a graphical representation of a state machine. Each state is represented by a circle or node, and each directed arrow represents a transition from one state to another.

A state table and state diagram describe the same state-machine behaviour in two different forms:

- The state table is useful for systematic calculations.
- The state diagram makes the transitions and sequence of operation easier to visualise.

### Structure of a state table

**A typical state table contains:**

| Column        | Meaning                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| Present state | The state stored before the active clock edge                                                           |
| Input         | The input combination applied to the machine                                                            |
| Next state    | The state the machine should enter after the active clock edge                                          |
| Output        | The output produced for that present-state/input condition, or for the present state in a Moore machine |

For a machine with two state bits A and B and one input x, there are four possible present states and two possible input values. The complete table therefore contains:

\[
2^2\times2^1=8\text{ rows}
\]

In general, with \(n\) state bits and \(m\) binary inputs, a complete state table has up to:

\[
2^n\times2^m=2^{n+m}\text{ rows}
\]

This assumes every state and input combination is included. A specification may identify some combinations as don't-cares, but they should not be treated as don't-cares without justification.

### Analysis of a clocked sequential circuit

Mano & Ciletti's analysis method can be organised into four main steps:

1. Obtain the flip-flop input equations and output equations. Read the logic diagram and write the Boolean expression connected to each flip-flop input.
2. Derive the state equations. Substitute each flip-flop input expression into the correct characteristic equation.
3. Construct the state table. Evaluate every present-state and input combination to find the next state and output.
4. Draw the state diagram. Convert the state-table entries into labelled transitions.

### Characteristic equations required for analysis

The characteristic equation describes the next output of a flip-flop in terms of its current output and its inputs.

| Flip-flop | Characteristic equation |
| --------- | ----------------------- |
| D         | \(Q^+=D\)               |
| T         | \(Q^+=T\oplus Q\)       |
| JK        | \(Q^+=JQ'+K'Q\)         |

**Here:**

- \(Q\) = present flip-flop output.
- \(Q^+\) = next flip-flop output after the active clock edge.
- \(D,T,J,K\) = inputs to the relevant flip-flop.
- \(Q'\) = complement of the present output.
- \(\oplus\) = XOR operation.

Use the characteristic equation that matches the flip-flop in the circuit. Do not use \(Q^+=D\) for a T or JK flip-flop.

### Worked example 1 — Analysis using D flip-flops (Mano Example 5.1)

A sequential circuit contains two D flip-flops with present-state variables A and B, one input x and one output y. The input and output equations are:

\[
D_A=Ax+Bx
\]

\[
D_B=A'x
\]

\[
y=(A+B)x'
\]

**Step 1:** Write the characteristic equations.

**For a D flip-flop:**

\[
Q^+=D
\]

**Therefore:**

\[
A^+=D_A=Ax+Bx
\]

\[
B^+=D_B=A'x
\]

**The output equation is:**

\[
y=(A+B)x'
\]

**Step 2:** Evaluate every present-state and input combination.

There are two state bits, so the present states are 00, 01, 10 and 11. The input x can be 0 or 1. Therefore, there are eight rows.

| Present A B | x   | \(A^+B^+\) | y   |
| ----------- | --- | ---------- | --- |
| 00          | 0   | 00         | 0   |
| 00          | 1   | 01         | 0   |
| 01          | 0   | 00         | 1   |
| 01          | 1   | 11         | 0   |
| 10          | 0   | 00         | 1   |
| 10          | 1   | 10         | 0   |
| 11          | 0   | 00         | 1   |
| 11          | 1   | 10         | 0   |

**Step 3:** Show selected calculations.

**For present state \(AB=01\) and input \(x=0\):**

\[
A^+=Ax+Bx=(0)(0)+(1)(0)=0
\]

\[
B^+=A'x=(0')(0)=0
\]

\[
y=(A+B)x'=(0+1)(0')=1
\]

Therefore, the next state is 00 and the output is 1.

**For present state \(AB=01\) and input \(x=1\):**

\[
A^+=(0)(1)+(1)(1)=1
\]

\[
B^+=(0')(1)=1
\]

\[
y=(0+1)(1')=0
\]

Therefore, the next state is 11 and the output is 0.

**Step 4:** Identify the machine type.

**The output equation is:**

\[
y=(A+B)x'
\]

The output depends on the present-state variables A and B and on the current input x. Therefore, this is a Mealy machine.

**Step 5:** Draw the state diagram.

Use the state names 00, 01, 10 and 11. Each arrow is labelled x/y:

- From 00: input 0 gives 00 with output 0; input 1 gives 01 with output 0.
- From 01: input 0 gives 00 with output 1; input 1 gives 11 with output 0.
- From 10: input 0 gives 00 with output 1; input 1 gives 10 with output 0.
- From 11: input 0 gives 00 with output 1; input 1 gives 10 with output 0.

A transition list is often useful when drawing the diagram:

| Present state | Input/output | Next state |
| ------------- | ------------ | ---------- |
| 00            | 0/0          | 00         |
| 00            | 1/0          | 01         |
| 01            | 0/1          | 00         |
| 01            | 1/0          | 11         |
| 10            | 0/1          | 00         |
| 10            | 1/0          | 10         |
| 11            | 0/1          | 00         |
| 11            | 1/0          | 10         |

### Analysis using T flip-flops

**For a T flip-flop:**

\[
Q^+=T\oplus Q
\]

The flip-flop toggles when T=1 and holds its current value when T=0.

**Worked example (Mano):** A circuit has two T flip-flops with:

\[
T_A=Bx,\qquad T_B=x,\qquad y=AB
\]

Derive the state equations.

**For flip-flop A:**

\[
A^+=T_A\oplus A
\]

**Substitute \(T_A=Bx\):**

\[
\boxed{A^+=Bx\oplus A}
\]

**For flip-flop B:**

\[
B^+=T_B\oplus B
\]

**Substitute \(T_B=x\):**

\[
\boxed{B^+=x\oplus B}
\]

**The output equation is:**

\[
\boxed{y=AB}
\]

**Check the behaviour for x=0:**

\[
T_A=B(0)=0,\qquad T_B=0
\]

Both flip-flops hold their values. The machine remains in its present state.

**Check the behaviour for x=1:**

\[
T_A=B,\qquad T_B=1
\]

B toggles on every clock. A toggles when B=1. Starting from 00:

| Present AB | \(T_A\) | \(T_B\) | Next AB |
| ---------- | ------- | ------- | ------- |
| 00         | 0       | 1       | 01      |
| 01         | 1       | 1       | 10      |
| 10         | 0       | 1       | 11      |
| 11         | 1       | 1       | 00      |

**Therefore, when x=1, the machine follows:**

\[
00\rightarrow01\rightarrow10\rightarrow11\rightarrow00
\]

It behaves as a two-bit binary up-counter while x=1, and holds when x=0.

> [!exam] 2018/2019 examination Q4(b): The question asks for the flip-flop input equations, state equations, state table and state diagram of a circuit containing two T flip-flops. These are the four analysis stages described above. Keep the flip-flop input equations separate from the state equations.

### Analysis using JK flip-flops

**For a JK flip-flop:**

\[
Q^+=JQ'+K'Q
\]

**Example:** suppose a JK flip-flop has \(J=X\) and \(K=Y\). Its state equation is:

\[
Q^+=XQ'+Y'Q
\]

The next step is to evaluate this equation for each present-state and input combination when constructing the state table.

## Designing a State Machine {#t11-design}

> [!def] **State-machine design:** the process of converting a description of required sequential behaviour into a state diagram, state table, Boolean equations and a working sequential circuit.

Analysis starts with an existing circuit and determines what it does. Design starts with a written requirement and develops a circuit that performs the required behaviour.

### General design procedure

The design procedure can be organised into the following steps:

1. Understand the specification. Identify the inputs, outputs, required sequence and conditions that change the machine's behaviour.
2. Identify the required states. Decide what information the circuit must remember. Give each distinct operating condition a state name.
3. Draw the state diagram. Show every state and every transition for the possible input conditions. Include outputs using the correct Mealy or Moore notation.
4. Reduce the states where possible. Check whether any states are equivalent and can be merged without changing the required external behaviour.
5. Assign binary codes. Give each state a binary representation.
6. Construct the binary state table. Replace state names with their assigned binary codes and list present state, input, next state and output.
7. Choose the flip-flop type. The design may use D, JK or T flip-flops, depending on the requirements.
8. Determine the flip-flop input equations. Use the characteristic or excitation table appropriate to the selected flip-flop.
9. Simplify the equations. Use Boolean algebra or Karnaugh maps, taking care with any justified don't-care conditions.
10. Derive the output equations. Use the Moore or Mealy output definition.
11. Draw and verify the logic diagram. Check that the circuit implements every required transition and output.

> [!note] Once the flip-flop type and state assignment have been selected, the logic design becomes a combinational design problem. Each flip-flop input is a Boolean function of the present-state variables and external inputs.

### State assignment

State assignment means giving each named state a binary code.

**For four states, one possible assignment is:**

| State name | Binary code |
| ---------- | ----------- |
| S0         | 00          |
| S1         | 01          |
| S2         | 10          |
| S3         | 11          |

Different assignments can produce different logic complexity. Common approaches include:

- Binary assignment: uses the minimum number of state bits needed to represent the states.
- Gray-code assignment: assigns codes so that adjacent states in a chosen sequence differ by one bit.
- One-hot assignment: uses one flip-flop for each state, with exactly one state bit set to 1 in each valid state.

**For \(N\) states:**

- Binary assignment requires \(\lceil\log_2N\rceil\) flip-flops.
- One-hot assignment normally requires \(N\) flip-flops.
- Gray-code assignment uses a sufficient number of bits to encode the states, but the codes are arranged to reduce bit changes between selected adjacent states.

Binary encoding saves flip-flops, while one-hot encoding can make some next-state logic simpler. The best choice depends on the circuit, technology and design requirements.

### Worked example — Sequence detector for three or more consecutive 1s

**Requirement:** Design a Moore machine that produces output y=1 after the input has contained at least three consecutive 1s. The output should remain 1 while further consecutive 1s arrive. Any input 0 resets the sequence count.

This machine must remember how many consecutive 1s have been received, up to the point where three or more have been received.

**Step 1:** Define the states

- S0: no consecutive 1s have been received.
- S1: one consecutive 1 has been received.
- S2: two consecutive 1s have been received.
- S3: three or more consecutive 1s have been received.

Because this is a Moore machine, the output is attached to each state:

| State | Meaning                      | Output y |
| ----- | ---------------------------- | -------- |
| S0    | Zero consecutive 1s          | 0        |
| S1    | One consecutive 1            | 0        |
| S2    | Two consecutive 1s           | 0        |
| S3    | Three or more consecutive 1s | 1        |

**Step 2:** Determine the transitions

- From S0, input 0 keeps the machine in S0; input 1 moves it to S1.
- From S1, input 0 returns it to S0; input 1 moves it to S2.
- From S2, input 0 returns it to S0; input 1 moves it to S3.
- From S3, input 0 returns it to S0; input 1 keeps it in S3.

**Step 3:** Assign binary codes

**Use two flip-flops A and B:**

| State | A B |
| ----- | --- |
| S0    | 00  |
| S1    | 01  |
| S2    | 10  |
| S3    | 11  |

**Step 4:** Construct the state table

| Present A B | Input x | Next A B | Output y |
| ----------- | ------- | -------- | -------- |
| 00          | 0       | 00       | 0        |
| 00          | 1       | 01       | 0        |
| 01          | 0       | 00       | 0        |
| 01          | 1       | 10       | 0        |
| 10          | 0       | 00       | 0        |
| 10          | 1       | 11       | 0        |
| 11          | 0       | 00       | 1        |
| 11          | 1       | 11       | 1        |

The output is based on the present state because the machine is Moore.

**Step 5:** Derive the D flip-flop equations

**For D flip-flops:**

\[
D_A=A^+,\qquad D_B=B^+
\]

From the table, \(A^+=1\) for present-state/input combinations:

- \(ABx=011\)
- \(ABx=101\)
- \(ABx=111\)

**Therefore:**

\[
D_A=\Sigma m(3,5,7)
\]

**Simplifying:**

\[
\boxed{D_A=Ax+Bx=x(A+B)}
\]

**For B, \(B^+=1\) for:**

- \(ABx=001\)
- \(ABx=101\)
- \(ABx=111\)

**Therefore:**

\[
D_B=\Sigma m(1,5,7)
\]

**Simplifying:**

\[
\boxed{D_B=Ax+B'x=x(A+B')}
\]

**The output is 1 in state 11 only:**

\[
\boxed{y=AB}
\]

**Step 6:** Verify the equations

**For present state 01 and input x=1:**

\[
D_A=0(1)+1(1)=1
\]

\[
D_B=0(1)+0'(1)=1
\]

The next state is 11, which is S3. This is correct because the input has now completed a run of three consecutive 1s.

**For present state 11 and input x=0:**

\[
D_A=1(0)+1(0)=0
\]

\[
D_B=1(0)+1'(0)=0
\]

The next state is 00, which is S0. This is correct because a 0 breaks the consecutive-1 sequence.

**Final equations:**

\[
\boxed{D_A=Ax+Bx}
\]

\[
\boxed{D_B=Ax+B'x}
\]

\[
\boxed{y=AB}
\]

### Designing with JK or T flip-flops

When D flip-flops are used, the required next-state bit is connected directly to D. For JK and T flip-flops, the required transition must first be translated into the appropriate excitation inputs.

**Use the excitation table:**

| Present Q | Required next Q⁺ | J   | K   | T   |
| --------- | ---------------- | --- | --- | --- |
| 0         | 0                | 0   | X   | 0   |
| 0         | 1                | 1   | X   | 1   |
| 1         | 0                | X   | 1   | 1   |
| 1         | 1                | X   | 0   | 0   |

Here, X means that either 0 or 1 can be used for that input in the particular transition.

**Method:**

1. Complete the state table.
2. For each state bit, compare its present value with its required next value.
3. Use the excitation table to determine the required J and K inputs, or the T input.
4. Make a separate column for each required flip-flop input.
5. Simplify each input column using a Karnaugh map.
6. Verify the resulting equations against the original state table.

### Worked example — Three-bit binary counter using T flip-flops

A three-bit binary up-counter follows this sequence:

\[
000\rightarrow001\rightarrow010\rightarrow011\rightarrow100
\rightarrow101\rightarrow110\rightarrow111\rightarrow000
\]

Let A2 be the most significant bit, A1 the middle bit and A0 the least significant bit.

A T flip-flop toggles when T=1.

- A0 changes on every count, so \(T_0=1\).
- A1 changes whenever A0=1, so \(T_1=A_0\).
- A2 changes whenever both lower bits are 1, so \(T_2=A_1A_0\).

**Therefore:**

\[
\boxed{T_0=1,\qquad T_1=A_0,\qquad T_2=A_1A_0}
\]

These equations produce the required binary count sequence.

## Counters as State Machines {#t11-counters}

A counter is a sequential circuit that moves through a prescribed sequence of states in response to clock pulses. It is therefore a special type of state machine.

**A counter may:**

- Count upward.
- Count downward.
- Count in a repeating sequence other than ordinary binary order.
- Stop or hold when an enable input is inactive.
- Produce decoded timing or control signals.

### Counters and state-machine design

A counter can be designed using the same process as any other FSM:

1. List the required count sequence.
2. Draw the state diagram.
3. Construct the state table.
4. Assign state codes if the states are not already represented by binary count values.
5. Select the flip-flop type.
6. Derive the flip-flop input equations.
7. Simplify the equations and draw the circuit.
8. Check unused states and recovery behaviour.

### Exam example — Counter that counts in steps of three

The 2015/2016 examination Q4(b), as described in the submitted topic notes, involves a counter with input E and T flip-flops A, B and C. It counts in steps of three when E=1 and stops when E=0.

**The important method is to:**

1. Identify the intended sequence of states.
2. Determine what “in steps of three” means for the specified count representation and starting state.
3. Include the enable condition E in the transition table.
4. When E=0, make the next state equal to the present state if the question says the counter stops.
5. When E=1, move to the next required count state.
6. Derive the T inputs by comparing each present-state bit with its next-state bit.

**For each T flip-flop:**

\[
T_i=Q_i\oplus Q_i^+
\]

This equation is useful because the T input is 1 exactly when the bit must change.

> [!note] Do not assume a starting state or a particular modulo sequence if the examination question supplies a different one. Use the sequence and state assignments given in the actual question.

### Exam example — Mod-6 counter and decoded timing signals

The 2015/2016 examination Q5(b), as described in the submitted topic notes, involves a decoder producing six repeated timing signals \(T_0\) to \(T_5\).

A mod-6 counter has six valid states. The minimum number of state bits is:

\[
2^2=4<6,\qquad 2^3=8\geq6
\]

Therefore, three flip-flops are required.

**A possible sequence is:**

\[
000\rightarrow001\rightarrow010\rightarrow011\rightarrow100
\rightarrow101\rightarrow000
\]

A decoder can use the three state bits to activate one output for each valid state. For example:

- \(T_0\) is active in state 000.
- \(T_1\) is active in state 001.
- \(T_2\) is active in state 010.
- \(T_3\) is active in state 011.
- \(T_4\) is active in state 100.
- \(T_5\) is active in state 101.

The exact active-high or active-low output convention depends on the decoder and the question's circuit.

### Worked example — Two-bit synchronous up/down counter using T flip-flops

**A two-bit counter has:**

- Input IN=1: count upward.
- Input IN=0: count downward.
- A is the most significant bit (MSB).
- B is the least significant bit (LSB).

The two flip-flops share the same clock, so this is a synchronous counter.

**Step 1:** Write the counting sequences

**For counting upward:**

\[
00\rightarrow01\rightarrow10\rightarrow11\rightarrow00
\]

**For counting downward:**

\[
00\rightarrow11\rightarrow10\rightarrow01\rightarrow00
\]

The downward sequence is a cyclic two-bit down-count sequence. It is equivalent to subtracting one modulo four.

**Step 2:** Construct the state table

| Present A B | IN  | Next A B |
| ----------- | --- | -------- |
| 00          | 0   | 11       |
| 00          | 1   | 01       |
| 01          | 0   | 00       |
| 01          | 1   | 10       |
| 10          | 0   | 01       |
| 10          | 1   | 11       |
| 11          | 0   | 10       |
| 11          | 1   | 00       |

**Step 3:** Find the T inputs

**For a T flip-flop:**

\[
T=Q\oplus Q^+
\]

**Therefore:**

- T=0 if the bit stays the same.
- T=1 if the bit changes.

**Apply this separately to A and B:**

| Present AB | IN  | Next AB | \(T_A\) | \(T_B\) |
| ---------- | --- | ------- | ------- | ------- |
| 00         | 0   | 11      | 1       | 1       |
| 00         | 1   | 01      | 0       | 1       |
| 01         | 0   | 00      | 0       | 1       |
| 01         | 1   | 10      | 1       | 1       |
| 10         | 0   | 01      | 1       | 1       |
| 10         | 1   | 11      | 0       | 1       |
| 11         | 0   | 10      | 0       | 1       |
| 11         | 1   | 00      | 1       | 1       |

**Notice that B changes in every row. Therefore:**

\[
\boxed{T_B=1}
\]

**Step 4:** Derive \(T_A\)

**Read the \(T_A\) column:**

| IN  | Present B | \(T_A\) |
| --- | --------- | ------- |
| 0   | 0         | 1       |
| 0   | 1         | 0       |
| 1   | 0         | 0       |
| 1   | 1         | 1       |

Thus, \(T_A=1\) when IN and B are equal.

**The Boolean expression is:**

\[
\boxed{T_A=IN'B'+INB}
\]

**This is the XNOR function:**

\[
\boxed{T_A=IN\odot B=(IN\oplus B)'}
\]

**Step 5:** Final input equations

\[
\boxed{T_A=IN'B'+INB}
\]

\[
\boxed{T_B=1}
\]

**Step 6:** Explain the circuit

- Connect both clock inputs to the same clock signal.
- Connect \(T_B\) to logic 1 so B toggles on every active clock edge.
- Generate \(T_A\) using an XNOR gate with inputs IN and B, or using the equivalent inverter, AND and OR implementation.
- The outputs A and B form the two-bit count.

> [!note] Correction to the supplied K-map presentation: The two K-map rows correspond to IN=0 and IN=1. If both rows are labelled 0 in a source diagram, the second row should be labelled 1. The final expression \(T_A=IN'B'+INB\) is consistent with the state table.

### Unused states and self-correction

A circuit with \(n\) flip-flops can represent \(2^n\) states. If the design uses fewer states, the remaining combinations are unused or invalid states.

For example, a mod-6 counter using three flip-flops has six valid states and two unused states.

A robust design should determine what happens if the circuit enters an unused state due to noise, power-up conditions or a fault.

> [!def] **Self-correcting state machine:** a state machine designed so that an invalid or unused state eventually leads back to a valid operating state without requiring an external reset.

**To check self-correction:**

1. List every unused state.
2. Determine the next state from each unused state using the circuit equations.
3. Check whether the machine returns to a valid state.
4. If it does not, decide whether the design needs different logic or a recovery path.

Do not assume an unused state automatically returns to the reset state. Its behaviour must be checked from the actual equations or circuit.

## State Reduction and Assignment {#t11-reduction}

> [!def] **State reduction:** the process of reducing the number of states in a state machine by identifying and merging states that are equivalent with respect to the machine's observable behaviour.

Reducing the number of states may reduce the number of flip-flops required and can simplify the logic. However, states must not be merged simply because they have similar names or produce the same output at the present moment.

### Equivalent states

**Two states are equivalent when:**

1. For every possible input, they produce the same observable output; and
2. For every possible input, their next states are identical or are themselves equivalent.

The second condition is important. Two states that currently produce the same output may still behave differently after a future input. If so, they cannot be merged.

For a Moore machine, begin by comparing the outputs associated with the states. States with different outputs cannot be equivalent. States with the same outputs may be compared further by examining their next-state behaviour for every input.

For a Mealy machine, compare the outputs produced for every input and then compare the corresponding next states.

### Simple illustration of state equivalence

Suppose two Moore states S1 and S2 both produce output 0.

- If input 0 sends both to S3, and input 1 sends both to S4, then they have the same output and identical next-state behaviour. They may be equivalent.
- If input 0 sends S1 to S3 but sends S2 to S5, and S3 and S5 are not equivalent, then S1 and S2 are not equivalent.

The comparison must consider all possible future input sequences, not just the current output.

### State assignment methods

State assignment gives each state a binary code.

| Method    | Description                                                     | Main advantage                                              | Main consideration                                                        |
| --------- | --------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| Binary    | Uses the minimum number of bits needed to encode the states     | Fewer flip-flops                                            | Logic may be more complex                                                 |
| Gray code | Adjacent states in a chosen sequence differ by one bit          | Can reduce simultaneous bit changes between adjacent states | Not every transition in an arbitrary FSM can be made a one-bit transition |
| One-hot   | Uses one flip-flop per state; one state bit is active at a time | Can produce simple next-state logic                         | Requires more flip-flops                                                  |

**For a machine with \(N\) states:**

- Binary encoding requires \(\lceil\log_2N\rceil\) state bits.
- One-hot encoding normally requires \(N\) state bits.
- Gray encoding requires enough bits to represent all states, with the code assignments chosen to provide one-bit changes along selected transitions.

### Worked example — State assignment for five states

**A controller has five states:** S0, S1, S2, S3 and S4.

**Binary assignment:**

**Since:**

\[
2^2=4<5,\qquad2^3=8\geq5
\]

three flip-flops are required. One possible assignment is:

| State | Code |
| ----- | ---- |
| S0    | 000  |
| S1    | 001  |
| S2    | 010  |
| S3    | 011  |
| S4    | 100  |

Three of the eight possible codes remain unused.

**One-hot assignment:**

**Five flip-flops are required:**

| State | One-hot code |
| ----- | ------------ |
| S0    | 00001        |
| S1    | 00010        |
| S2    | 00100        |
| S3    | 01000        |
| S4    | 10000        |

Only one bit is 1 in each valid state.

## Revision Summary {#t11-summary}

- An FSM has a finite set of states, transitions between states, and outputs.
- Flip-flops store the present state; next-state logic calculates the next state; output logic generates the output.
- With \(n\) binary state flip-flops, the maximum number of encodings is \(2^n\).
- The minimum number of binary state bits for \(N\) states is \(\lceil\log_2N\rceil\).
- A Mealy output depends on the present state and current input: \(Y=f(Q,X)\).
- A Moore output depends only on the present state: \(Y=f(Q)\).
- Mealy outputs are normally shown on transition arrows as input/output; Moore outputs are associated with state nodes.
- Analysis: flip-flop input equations → state equations → state table → state diagram.
- Design: specification → states/state diagram → reduction → state assignment → state table → flip-flop selection → input/output equations → logic diagram.
- D flip-flop: \(Q^+=D\).
- T flip-flop: \(Q^+=T\oplus Q\).
- JK flip-flop: \(Q^+=JQ'+K'Q\).
- For a T flip-flop, \(T=Q\oplus Q^+\).
- A counter is a state machine that follows a prescribed sequence of states.
- Check unused states rather than assuming the circuit will recover automatically.
- Merge states only when their outputs and future transition behaviour are equivalent.

### Essential equations

| Purpose                           | Equation                  |
| --------------------------------- | ------------------------- |
| Maximum binary state combinations | \(2^n\)                   |
| Minimum binary state bits         | \(n=\lceil\log_2N\rceil\) |
| D flip-flop                       | \(Q^+=D\)                 |
| T flip-flop                       | \(Q^+=T\oplus Q\)         |
| T excitation                      | \(T=Q\oplus Q^+\)         |
| JK flip-flop                      | \(Q^+=JQ'+K'Q\)           |
| Mealy output                      | \(Y=f(Q,X)\)              |
| Moore output                      | \(Y=f(Q)\)                |

## Deep Study: State Tables, State Diagrams and Machine Design {#t11-deep-design}

This section develops the ideas further and provides additional worked examples and exam-focused guidance.

### What information does a state represent?

A state represents the relevant memory of the system. It is not necessarily a physical location or a single input value. It is a compact description of the information from the past that is needed to determine the system's future behaviour.

For example, a sequence detector for three consecutive 1s does not need to store every input received since it was switched on. It only needs to know whether the most recent uninterrupted run contains:

- Zero consecutive 1s.
- One consecutive 1.
- Two consecutive 1s.
- Three or more consecutive 1s.

These four conditions are sufficient to determine what happens when the next input arrives.

### Present state and next state

The present state is the value currently stored in the flip-flops before the active clock edge.

The next state is the value that the machine is required to store after the active clock edge.

In a synchronous FSM, the next-state logic may continuously calculate a next-state value, but the flip-flops update their stored state only at the active clock edge (subject to the flip-flop's timing requirements).

**Do not confuse:**

- \(Q(t)\): present state.
- \(Q(t+1)\) or \(Q^+\): next state.

### Worked example 1 — Find the number of state bits

**A controller has three states:** Idle, Busy and Done. Find the minimum number of state bits.

**Step 1:** Count the required states.

\[
N=3
\]

**Step 2:** Find the smallest n for which \(2^n\geq3\).

\[
2^1=2<3
\]

\[
2^2=4\geq3
\]

**Answer:** Two state bits are required. One of the four binary codes will be unused.

### Worked example 2 — Read a state-table transition

A state table indicates that when the present state is S0 and the input X=1, the next state is S1.

The machine is currently in S0, and the input is 1 at the sampling event.

1. Find the row for present state S0.
2. Select the entry corresponding to X=1.
3. Read the next-state entry.

**Answer:** The next state is S1. The machine does not become S1 before the active clock edge in a conventional synchronous implementation.

### Worked example 3 — Derive equations for a two-bit binary up-counter

**A two-bit counter follows:**

\[
00\rightarrow01\rightarrow10\rightarrow11\rightarrow00
\]

Let Q1 be the most significant bit and Q0 the least significant bit.

| Present Q1Q0 | Next Q1⁺Q0⁺ |
| ------------ | ----------- |
| 00           | 01          |
| 01           | 10          |
| 10           | 11          |
| 11           | 00          |

**Step 1:** Find the next-state equation for Q0.

**Q0 changes on every transition:**

| Q0  | Q0⁺ |
| --- | --- |
| 0   | 1   |
| 1   | 0   |

**Therefore:**

\[
\boxed{Q_0^+=Q_0'}
\]

**Step 2:** Find the next-state equation for Q1.

Q1 changes when Q0=1 and holds when Q0=0. Therefore:

\[
\boxed{Q_1^+=Q_1\oplus Q_0}
\]

**Answer:**

\[
\boxed{Q_0^+=Q_0',\qquad Q_1^+=Q_1\oplus Q_0}
\]

### Worked example 4 — Find unused state codes

A sequence controller requires six distinct states.

1. Two bits provide \(2^2=4\) codes, which is insufficient.
2. Three bits provide \(2^3=8\) codes.
3. Six codes are assigned to valid states.
4. The remaining number is \(8-6=2\).

**Answer:** Three flip-flops are required, and two binary codes are unused.

A complete design should define the next-state behaviour from those two unused codes.

### Worked example 5 — Determine whether an output is Mealy or Moore

A machine has state variables A and B and output equation:

\[
y=AB
\]

The output depends only on the present-state variables. Therefore, the machine uses a Moore output function.

**Now consider:**

\[
y=(A+B)x'
\]

This output depends on A, B and the current input x. Therefore, it uses a Mealy output function.

### How to avoid mistakes when drawing a state diagram

1. Draw one node for every assigned state.
2. For a Moore machine, write the output with the state.
3. For a Mealy machine, write input/output on every transition.
4. For each state, account for every possible input combination.
5. Use arrow directions to show the next state.
6. Check that each arrow agrees with the state table.
7. If two inputs lead to the same next state but produce different Mealy outputs, they must still be shown as distinct labelled transitions or clearly represented.

### Timing and implementation considerations

A logical state diagram describes the intended behaviour, but a physical circuit also has timing constraints.

- Clock edge: the active rising or falling transition of the clock that triggers the flip-flops.
- Propagation delay: the time required for a change at a flip-flop input or output to produce the corresponding output change.
- Setup time: the minimum time the data input must be stable before the active clock edge.
- Hold time: the minimum time the data input must remain stable after the active clock edge.
- Clock skew: the difference in arrival time of the same clock edge at different flip-flops.

A design must satisfy the timing requirements of its flip-flops and logic. A correct Boolean state table does not by itself prove that a physical circuit will operate reliably at every clock frequency.

### Common examination mistakes

- Using the wrong characteristic equation for the flip-flop type.
- Writing a flip-flop input equation and calling it the state equation without substituting into the characteristic equation.
- Omitting input combinations from a state table.
- Confusing a Mealy transition output with a Moore state output.
- Forgetting that a Moore output is determined by the present state, not the input.
- Using too few flip-flops for the number of required states.
- Merging states because their present outputs match without checking their future transitions.
- Failing to include the enable or hold condition in a counter's state table.
- Assuming unused states automatically return to a valid state.
- Failing to verify simplified equations against the original state table.

## Examination Practice: State Machines

The following questions are organised into foundational and more challenging problems. The solutions show the method, not only the final answer.

### Question 1 — Foundational: definitions and state capacity

(a) Define a finite-state machine.

(b) State the three main parts of a conventional synchronous FSM.

(c) How many possible binary states can be represented by four flip-flops?

**Solution**

(a) A finite-state machine is a sequential model with a finite set of internal states. Its next state is determined by its present state and current inputs, and its output is determined by the present state alone or by the present state and inputs, depending on the model.

(b)

1. State memory (flip-flops).
2. Next-state combinational logic.
3. Output combinational logic.

(c) Use:

\[
N=2^n
\]

**With \(n=4\):**

\[
N=2^4=16
\]

**Answer:** 16 possible binary states.

### Question 2 — Foundational: Mealy and Moore machines

(a) Explain the difference between Mealy and Moore machines.

(b) Identify the machine type represented by arrows labelled 0/1 and 1/0.

(c) Identify the machine type where the output is written inside each state circle.

**Solution**

(a) A Mealy machine's output depends on the present state and current input. A Moore machine's output depends only on the present state.

(b) The arrows contain input/output labels, so the diagram represents a Mealy machine.

(c) The output is associated with the state, so the diagram represents a Moore machine.

### Question 3 — Challenging: analyse a D flip-flop circuit

A sequential circuit has two D flip-flops A and B, input x, and output:

\[
D_A=Ax+Bx
\]

\[
D_B=A'x
\]

\[
y=(A+B)x'
\]

(a) Derive the state equations.

(b) Construct the complete state table.

(c) Identify the machine type.

**Solution**

(a) For a D flip-flop:

\[
Q^+=D
\]

**Therefore:**

\[
\boxed{A^+=Ax+Bx}
\]

\[
\boxed{B^+=A'x}
\]

(b) Evaluate all four present states for x=0 and x=1.

| Present AB | x   | \(A^+B^+\) | y   |
| ---------- | --- | ---------- | --- |
| 00         | 0   | 00         | 0   |
| 00         | 1   | 01         | 0   |
| 01         | 0   | 00         | 1   |
| 01         | 1   | 11         | 0   |
| 10         | 0   | 00         | 1   |
| 10         | 1   | 10         | 0   |
| 11         | 0   | 00         | 1   |
| 11         | 1   | 10         | 0   |

(c) Since:

\[
y=(A+B)x'
\]

the output depends on both the present state and current input. It is a Mealy machine.

### Question 4 — Challenging: design a T flip-flop up/down counter

A two-bit synchronous counter counts upward when IN=1 and downward when IN=0. A is the MSB and B is the LSB.

(a) Construct the state table.

(b) Derive \(T_A\) and \(T_B\).

**Solution**

(a) The required sequences are:

**Up:**

\[
00\rightarrow01\rightarrow10\rightarrow11\rightarrow00
\]

**Down:**

\[
00\rightarrow11\rightarrow10\rightarrow01\rightarrow00
\]

**The state table is:**

| Present AB | IN  | Next AB |
| ---------- | --- | ------- |
| 00         | 0   | 11      |
| 00         | 1   | 01      |
| 01         | 0   | 00      |
| 01         | 1   | 10      |
| 10         | 0   | 01      |
| 10         | 1   | 11      |
| 11         | 0   | 10      |
| 11         | 1   | 00      |

(b) For T flip-flops:

\[
T=Q\oplus Q^+
\]

Comparing each present bit with its next value gives:

| Present AB | IN  | Next AB | \(T_A\) | \(T_B\) |
| ---------- | --- | ------- | ------- | ------- |
| 00         | 0   | 11      | 1       | 1       |
| 00         | 1   | 01      | 0       | 1       |
| 01         | 0   | 00      | 0       | 1       |
| 01         | 1   | 10      | 1       | 1       |
| 10         | 0   | 01      | 1       | 1       |
| 10         | 1   | 11      | 0       | 1       |
| 11         | 0   | 10      | 0       | 1       |
| 11         | 1   | 00      | 1       | 1       |

**Therefore:**

\[
\boxed{T_B=1}
\]

**For A, the input is 1 when IN and B are equal:**

\[
\boxed{T_A=IN'B'+INB}
\]

### Question 5 — Challenging: sequence detector

Design a Moore machine that produces y=1 after three or more consecutive 1s. Use the state assignment S0=00, S1=01, S2=10 and S3=11.

(a) Define the states.

(b) Construct the state table.

(c) Derive the D flip-flop and output equations.

**Solution**

(a)

- S0: no consecutive 1s; output 0.
- S1: one consecutive 1; output 0.
- S2: two consecutive 1s; output 0.
- S3: three or more consecutive 1s; output 1.

(b) A 0 returns the machine to S0. A 1 advances it until S3, where further 1s keep it in S3.

| Present AB | x   | Next AB | y   |
| ---------- | --- | ------- | --- |
| 00         | 0   | 00      | 0   |
| 00         | 1   | 01      | 0   |
| 01         | 0   | 00      | 0   |
| 01         | 1   | 10      | 0   |
| 10         | 0   | 00      | 0   |
| 10         | 1   | 11      | 0   |
| 11         | 0   | 00      | 1   |
| 11         | 1   | 11      | 1   |

(c) For D flip-flops:

\[
D_A=A^+=Ax+Bx
\]

\[
D_B=B^+=Ax+B'x
\]

**The Moore output is 1 only in state 11:**

\[
y=AB
\]

**Final answer:**

\[
\boxed{D_A=x(A+B)}
\]

\[
\boxed{D_B=x(A+B')}
\]

\[
\boxed{y=AB}
\]

## Final Examination Checklist

Before submitting a state-machine analysis or design question, check the following:

- [ ] Have I identified the present-state variables and external inputs?
- [ ] Have I identified whether the output is Mealy or Moore?
- [ ] Have I used the correct characteristic equation for each flip-flop?
- [ ] Have I distinguished flip-flop input equations from state equations?
- [ ] Does the state table include every required present-state/input combination?
- [ ] Have I assigned enough binary state bits?
- [ ] Does every state-diagram arrow agree with the state table?
- [ ] Have I used the correct excitation table for JK or T flip-flops?
- [ ] Have I simplified the equations without changing the required behaviour?
- [ ] Have I checked unused states and recovery behaviour?
- [ ] Have I verified the final equations by substituting representative rows from the state table?

## Continuation Summary

- Course: IFT 211 — Digital Logic Design.
- Topic completed: Topic 11 — State Machines.
- Main sections: FSM fundamentals; Mealy and Moore machines; state tables and diagrams; analysis; design; counters as FSMs; state reduction and assignment; revision and examination practice.
- Source status: The user-provided Topic 11 notes and the course outline were available in the conversation. The submitted notes identify topic notes and Mano & Ciletti Sections 5.5, 5.7 and 5.8 as sources; no dedicated lecturer slides were reported as available.
- Important checks/corrections retained: FSMs are not necessarily all synchronous; the standard course design method focuses on synchronous FSMs. Moore outputs depend on state only; Mealy outputs depend on state and input. State count is at most \(2^n\). State reduction requires equivalent future behaviour. Unused states must be checked rather than assumed to recover automatically. The two-bit up/down counter equations are \(T_A=IN'B'+INB\) and \(T_B=1\).
- Next step: Submit the next topic's original notes and any relevant lecturer materials. Do not assume another chat or account can access files from this conversation; provide the source material and this continuation summary there if continuing in a new chat.
