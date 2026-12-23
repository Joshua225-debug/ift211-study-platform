## Sequential Circuits and Memory {#t10-sequential}

> [!source] Sources: Topic notes "Sequential Logic Circuits", "Flip-Flops in Digital Systems (SR, D, JK, T)", "Designing a JK Flip-Flop Using Basic Components" (HTML and PDF), and "Asynchronous Up Counter". Textbook support: M. Morris Mano and Michael D. Ciletti, Digital Design, 5th Edition, Sections 5.1–5.4 and Chapter 6. No dedicated lecturer slides for this topic were identified in the supplied materials.

### 1. Introduction to Sequential Circuits

### 1.1 Definition of a Sequential Circuit

> [!def] **Sequential logic circuit:** a digital logic circuit whose output and future behaviour depend on the present input values and the information stored from previous operations. This stored information is called the state of the circuit.

A combinational circuit produces outputs from its present inputs alone. A sequential circuit is different because it contains one or more storage elements. These elements retain information about an earlier condition and make that information available to the circuit later.

For example, an ordinary combinational adder calculates a sum from the two numbers currently applied to its inputs. A digital counter, however, must remember its current count before it can calculate the next count. The counter therefore requires memory.

**A sequential circuit normally contains:**

1. Combinational logic: performs operations on the present inputs and the current stored state.
2. Storage elements: retain the circuit's state. Common storage elements include latches and flip-flops.
3. Feedback paths: return stored-state information to the logic that determines the next state.
4. A clock, where applicable: provides timing instants at which the state is allowed to change.

A general sequential circuit can be represented conceptually as:

```
                 Present inputs
                       |
                       v
              +------------------+
 Present ---->| Combinational    |----> Outputs
 state        | logic            |
              +------------------+
                       |
                  Next state
                       |
                       v
              +------------------+
 Clock ------>| Storage elements  |
              | (memory)          |
              +------------------+
                       |
                       +------ feedback to combinational logic
```

The combinational logic determines what the next state should be. The storage elements retain that state and make it the present state for the next operation.

### 1.2 State, Present State and Next State

> [!def] **State:** the binary information stored in a sequential circuit at a particular time. It represents the condition of the circuit and helps determine its future behaviour.

The present state is the value currently stored in the memory elements. The next state is the value that will be stored after the next permitted state-changing event, usually an active clock edge in a synchronous circuit.

**The notation commonly used is:**

- \(Q(t)\): present state at time \(t\).
- \(Q(t+1)\), or \(Q^+\): next state after the next active clock event.
- \(X\): an external input to the circuit.
- \(Y\): an output of the circuit.

**For a D flip-flop, for example:**

\[
Q(t+1)=D
\]

This means that at the active clock edge, the next state becomes the value present at input \(D\).

A sequential circuit can therefore be described mathematically using a state equation and an output equation:

\[
Q(t+1)=f(Q(t),X(t))
\]

\[
Y(t)=g(Q(t),X(t))
\]

The exact form depends on the circuit. In a Moore-type machine, the output depends only on the state; in a Mealy-type machine, the output depends on the state and present input. These finite-state-machine models are developed further when state-machine analysis is studied.

### 1.3 Characteristics of Sequential Circuits

**Important characteristics include:**

1. State-dependent behaviour: the output or next state depends on the present stored state, not only on the current inputs.
2. Memory: storage elements retain binary information for later use.
3. Feedback: stored information can be returned to the combinational logic to determine future behaviour.
4. Timing behaviour: synchronous circuits use a clock to coordinate state changes. Asynchronous circuits respond to changes in their inputs and internal conditions without a common clock.
5. State transitions: the circuit moves from one state to another according to its input conditions and internal logic.

### 1.4 Combinational Circuits versus Sequential Circuits

| Feature           | Combinational circuit                                                            | Sequential circuit                                                           |
| ----------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Output dependence | Depends only on present inputs                                                   | Depends on present inputs and stored state                                   |
| Memory            | Does not contain state-storage elements                                          | Contains storage elements                                                    |
| Feedback          | Feedback is not used to provide stored state in the ordinary combinational model | Feedback is commonly used                                                    |
| Timing            | Output responds after gate propagation delay                                     | State changes are controlled by clock events or asynchronous input changes   |
| Description       | Boolean expressions and truth tables                                             | State tables, state diagrams and state equations, as well as logic equations |
| Examples          | Adders, subtractors, decoders, encoders and multiplexers                         | Latches, flip-flops, registers and counters                                  |

**Example:** Consider a circuit that displays the number of times a button has been pressed.

- A combinational circuit cannot remember how many times the button was pressed previously.
- A sequential circuit can store the current count and increase it when another valid button event occurs.

The stored count is the circuit's state.

### 1.5 Memory Cell and Bistable Operation

> [!def] **Memory cell (binary storage element):** a circuit capable of storing one binary digit, either 0 or 1, and retaining that value until an operation changes it.

A basic memory cell is bistable, meaning that it has two stable operating states. One state represents logic 0 and the other represents logic 1.

The two stable states make binary storage possible. A memory cell can therefore preserve one bit of information. Several cells can be combined to store a larger binary word.

**For example:**

- 1 memory cell stores 1 bit.
- 4 memory cells can store 4 bits.
- 8 memory cells can store 8 bits.
- \(n\) independent binary storage elements can represent \(2^n\) different binary patterns.

A memory cell must be able to retain its state when its input is no longer actively requesting a change. This ability to hold information is the foundation of registers and larger memory systems.

### 1.6 Synchronous and Asynchronous Sequential Circuits

> [!def] **Synchronous sequential circuit:** a sequential circuit whose state changes are coordinated by a clock signal. In a typical edge-triggered design, the storage elements update at specified active clock edges.

> [!def] **Asynchronous sequential circuit:** a sequential circuit whose state changes are not controlled by a common clock. Its behaviour depends on input changes and the order and timing in which those changes occur.

A clock is a periodic timing signal used to coordinate operations in a synchronous digital system. It commonly alternates between logic 0 and logic 1.

```
Clock:  ___     ___     ___
       |   |   |   |   |   |
_______|   |___|   |___|   |____
          rising edges
```

**The two common active clock edges are:**

- Positive edge (rising edge): the transition from 0 to 1.
- Negative edge (falling edge): the transition from 1 to 0.

| Feature             | Synchronous circuit                                               | Asynchronous circuit                                              |
| ------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| State changes       | Coordinated by a clock; commonly at active clock edges            | Occur in response to input changes and internal conditions        |
| Timing reference    | Uses a clock                                                      | Does not require a common clock                                   |
| Design and analysis | Usually easier to analyse because events are coordinated          | More difficult because event order and delays matter              |
| Timing risks        | Setup-time, hold-time, clock-skew and clock-distribution problems | Race conditions, hazards and unstable transitions                 |
| Speed               | Limited by the clock period and circuit delays                    | Does not wait for a global clock, but is not automatically faster |
| Common examples     | Processors, registers, digital clocks and synchronous counters    | Specialised control circuits and asynchronous interfaces          |

**Important clarification:** An asynchronous circuit is not necessarily faster than a synchronous circuit. It may respond as soon as an input event occurs, but its internal delays and the order of signal changes can make its behaviour difficult to control. A well-designed synchronous circuit is often preferred because its timing can be analysed against a common clock.

Mano describes synchronous behaviour at discrete time instants and asynchronous behaviour as dependent on inputs at any instant and on the order in which they change. Asynchronous circuits require careful design to avoid unstable behaviour.

### 1.7 Advantages and Disadvantages of Sequential Circuits

| Advantages                | Explanation                                               | Disadvantages          | Explanation                                                                                      |
| ------------------------- | --------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------ |
| Memory                    | They retain information about previous operations.        | Greater complexity     | Storage elements and state-transition logic increase circuit complexity.                         |
| Timing and control        | Clocked designs coordinate operations in an orderly way.  | Timing constraints     | Setup time, hold time and propagation delay limit reliable operating speed.                      |
| State-based operation     | They can implement counters and finite-state controllers. | More difficult testing | The output may depend on the sequence of earlier inputs, so testing must consider circuit state. |
| Data storage and transfer | Registers can hold and move binary data.                  | Power consumption      | Clocked storage elements and clock networks consume power; leakage also occurs in real devices.  |

### 1.8 Applications of Sequential Circuits

Sequential circuits are used wherever a system must remember information or coordinate operations over time.

1. State-machine controllers: traffic-light controllers, vending machines, lift controllers and communication protocols.
2. Counters and timers: digital clocks, stopwatches, event counters and delay-generation circuits.
3. Data storage: registers, processor state, buffers and memory systems.
4. Processors: registers and control units retain information while instructions are executed.
5. Communication systems: shift registers convert data between serial and parallel forms.
6. Frequency division: counters can produce output signals whose frequencies are fractions of the input clock frequency.

**Example — digital clock:** A digital clock stores the current time. Each valid timing pulse advances the stored count. When the seconds count reaches its limit, the circuit resets that count and advances the minutes count. The displayed time therefore depends on the present clock pulse and the time stored previously.

### 1.9 Important Timing Concepts

**Clock period and frequency**

> [!def] **Clock period:** the time taken for one complete clock cycle, measured between equivalent points on consecutive cycles, such as one rising edge and the next rising edge.

> [!def] **Clock frequency:** the number of complete clock cycles occurring per second. It is measured in hertz (Hz).

**The relationship is:**

\[
f=\frac{1}{T}
\]

where:

- \(f\) = frequency in hertz (Hz).
- \(T\) = clock period in seconds (s).

**Worked Example 1 — Finding clock frequency**

A digital circuit has a clock period of \(20\,\text{ns}\). Find its frequency.

**Step 1:** Write the formula.

\[
f=\frac{1}{T}
\]

**Step 2:** Convert the period to seconds.

\[
20\,\text{ns}=20\times10^{-9}\,\text{s}
\]

**Step 3:** Substitute.

\[
f=\frac{1}{20\times10^{-9}}
\]

\[
f=50\times10^6\,\text{Hz}
\]

**Answer:**

\[
\boxed{f=50\,\text{MHz}}
\]

**Propagation delay**

> [!def] **Propagation delay:** the time between a relevant input or clock event and the corresponding change appearing at the output of a logic element or storage element.

Propagation delay is important because a circuit cannot respond instantaneously. The output takes a small amount of time to settle after a change.

In a ripple counter, the delay of one flip-flop can affect when the next flip-flop receives its triggering transition. The delays accumulate through the stages.

**Setup time**

> [!def] **Setup time:** the minimum time for which the data input of a flip-flop must remain stable before the active clock edge to ensure reliable capture.

If the input changes too close to the active clock edge, the flip-flop may not capture the intended value reliably.

**Hold time**

> [!def] **Hold time:** the minimum time for which the data input must remain stable after the active clock edge.

A flip-flop needs the input to remain stable briefly after the clock event. Violating this requirement can cause incorrect capture or metastability.

**Metastability**

> [!def] **Metastability:** a temporary condition in which a storage element does not settle to a valid logic 0 or logic 1 within its expected time after a timing requirement has been violated.

Metastability can occur when an input changes too close to the active clock edge, violating setup or hold time. The output may temporarily remain at an intermediate voltage or take longer than expected to settle to a valid logic level.

Metastability is especially important when a signal generated in one clock domain is transferred into another clock domain.

**Important distinction:** Metastability is not simply an ordinary stable third logic value. It is a temporary analogue behaviour of a physical storage element. Designers reduce the probability that metastability affects the rest of the system by using synchroniser circuits and following appropriate timing practices.

**Clock skew**

> [!def] **Clock skew:** the difference in arrival time of the same clock event at different storage elements in a synchronous circuit.

Ideally, all flip-flops that share a clock should receive the clock edge at the intended time. In practice, differences in wiring length, buffers and loading can cause the clock to arrive at different times.

Clock skew can reduce timing margins and contribute to setup-time or hold-time violations.

It is managed through careful clock distribution, balanced routing, clock buffers and timing analysis.

**Power consumption**

Digital storage elements consume power while operating. Dynamic power is associated with switching activity and charging or discharging capacitances. Static power includes leakage currents in transistors.

Reducing unnecessary switching, controlling clock activity and using suitable low-power design techniques can reduce power consumption.

## Latches {#t10-latches}

### 2.1 Definition of a Latch

> [!def] **Latch:** a bistable storage element that is level-sensitive. It can respond to its data or control inputs while its enable condition is active, and it retains its last stored value when the enable condition is inactive.

A latch stores one bit of information. Unlike an edge-triggered flip-flop, it does not wait for one specific clock transition. It responds during an active signal level.

**Two operating modes are important:**

- Transparent mode: the enable signal is active, so the output can follow changes at the data input.
- Latched or hold mode: the enable signal is inactive, so the output retains its previously stored value.

**For an active-HIGH D latch:**

- En = 1: Q follows D.
- En = 0: Q holds its previous value.

### 2.2 Latch versus Flip-Flop

| Feature                      | Latch                                           | Flip-flop                                           |
| ---------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| Sensitivity                  | Level-sensitive                                 | Edge-triggered                                      |
| Control                      | Enable level                                    | Active clock edge                                   |
| When input can affect output | During the active enable level                  | At the specified active clock edge                  |
| Storage                      | Stores one bit                                  | Stores one bit                                      |
| Common use                   | Gated storage and some timing-sensitive designs | Registers, counters and clocked sequential circuits |

A latch may be transparent for an interval. A flip-flop normally captures data at a short clock transition and holds the captured value until another active edge.

**Important:** A latch is not simply a flip-flop with a different name. Their timing behaviour is different, and that difference affects circuit design.

### 2.3 SR Latch Using NOR Gates

> [!def] **SR latch:** a set-reset storage circuit with two control inputs, S and R, and complementary outputs Q and Q'. It can set the stored state to 1, reset it to 0, or hold the previous state.

A basic active-HIGH SR latch can be built using two cross-coupled NOR gates. The output of each NOR gate is connected to an input of the other gate.

- S (Set): requests that Q becomes 1.
- R (Reset): requests that Q becomes 0.
- Q: the main output.
- Q' (or \(\overline Q\)): the complementary output during valid operation.

**Operation of the NOR SR latch**

| S   | R   | Q(next) | Q'(next) | Operation           |
| --- | --- | ------- | -------- | ------------------- |
| 0   | 0   | Q       | Q'       | Hold previous state |
| 0   | 1   | 0       | 1        | Reset               |
| 1   | 0   | 1       | 0        | Set                 |
| 1   | 1   | 0       | 0        | Forbidden / invalid |

**Explanation of each condition**

1. S = 0, R = 0 — Hold: neither input requests a change. Feedback maintains the previously stored state.
2. S = 0, R = 1 — Reset: the reset input forces Q to 0.
3. S = 1, R = 0 — Set: the set input forces Q to 1.
4. S = 1, R = 1 — Forbidden: both NOR outputs become 0. They are no longer complements, so the normal stored-state relationship is violated.

The forbidden condition is not a valid stored state. If both inputs return to 0 at nearly the same time, the final state may depend on small physical timing differences between the gates. The latch may become metastable or settle unpredictably.

**Why the SR latch has a hold condition**

The hold condition is what allows the circuit to act as memory. When S and R are both 0, the cross-coupled feedback preserves the output produced by the previous valid set or reset operation.

**Active-LOW NAND SR latch**

An SR latch can also be built using two cross-coupled NAND gates. In this version, the inputs are active-LOW and are commonly written as \(\overline S\) and \(\overline R\), or S' and R'.

| S'  | R'  | Q(next) | Operation |
| --- | --- | ------- | --------- |
| 1   | 1   | Q       | Hold      |
| 0   | 1   | 1       | Set       |
| 1   | 0   | 0       | Reset     |
| 0   | 0   | Invalid | Forbidden |

The forbidden input combination is different from the NOR version:

- NOR SR latch: S = R = 1 is forbidden.
- NAND SR latch: S' = R' = 0 is forbidden.

**Exam point:** Always identify whether an SR latch uses NOR gates with active-HIGH inputs or NAND gates with active-LOW inputs before writing its truth table.

### 2.4 Limitations and Applications of the SR Latch

**Limitations**

1. The forbidden input combination can produce an invalid output condition.
2. Releasing the forbidden condition can lead to an unpredictable final state.
3. The circuit is sensitive to the timing and order of input changes.
4. It is not suitable for every clocked storage application without additional control.

**Applications**

- Simple one-bit storage.
- Set/reset control circuits.
- Switch-debouncing circuits in suitable implementations.
- Basic asynchronous control and memory structures.

### 2.5 Gated SR Latch (SR Latch with Enable)

A gated SR latch adds an enable input, usually labelled En or C.

The enable determines when the S and R inputs are allowed to affect the storage circuit.

**For an active-HIGH enable:**

- En = 0: the latch holds its previous state.
- En = 1: the latch responds to S and R.

| En  | S   | R   | Q(next) | Operation |
| --- | --- | --- | ------- | --------- |
| 0   | X   | X   | Q       | Hold      |
| 1   | 0   | 0   | Q       | Hold      |
| 1   | 0   | 1   | 0       | Reset     |
| 1   | 1   | 0   | 1       | Set       |
| 1   | 1   | 1   | Invalid | Forbidden |

Here, X means that the input can be either 0 or 1 because its value does not affect the result in that row.

The enable input provides control over when the latch can respond. However, adding an enable does not remove the SR latch's forbidden input combination while it is enabled.

Mano describes a gated SR latch implementation using a NAND latch and additional NAND gates. The condition in which both set and reset are asserted while enabled remains indeterminate, so this form is not generally preferred as a standalone data-storage element.

### 2.6 D Latch (Data Latch or Transparent Latch)

> [!def] **D latch:** a level-sensitive storage element with one data input D and an enable input En. When En is active, the output follows D; when En is inactive, the output retains its previous value.

The D latch is developed from a gated SR latch. The data input is applied to one control path, while its complement is applied to the other path.

**For an active-HIGH D latch:**

\[
S=En\cdot D
\]

\[
R=En\cdot \overline D
\]

When En = 1, D determines whether the latch sets or resets. Since D and its complement cannot both be 1 at the same time, the forbidden SR condition is removed.

**D latch truth table**

| En  | D   | Q(next) | Operation |
| --- | --- | ------- | --------- |
| 0   | X   | Q       | Hold      |
| 1   | 0   | 0       | Store 0   |
| 1   | 1   | 1       | Store 1   |

**How the D latch works**

**Case 1:** En = 0

The latch is disabled. Changes at D do not change Q. The previous value is retained.

**Case 2:** En = 1 and D = 0

The latch resets, making Q = 0.

**Case 3:** En = 1 and D = 1

The latch sets, making Q = 1.

When the enable returns to 0, the last value is retained.

**Example — D latch operation**

A D latch initially stores Q = 0. Its enable is then activated and D changes through the sequence 1, 0, 1. Finally, the enable is deactivated while D = 1.

| Stage                | En  | D   | Q        |
| -------------------- | --- | --- | -------- |
| Initial              | 0   | X   | 0        |
| First enabled value  | 1   | 1   | 1        |
| Second enabled value | 1   | 0   | 0        |
| Third enabled value  | 1   | 1   | 1        |
| Disabled             | 0   | 1   | 1 (held) |

**Answer:** The final stored output is Q = 1.

> [!note] Connection to memory: D latches are useful in level-sensitive storage structures. In the later memory topic, a word-select or enable signal can control when a storage cell is allowed to accept new data.

## Flip-Flops {#t10-flipflops}

### 3.1 Definition of a Flip-Flop

> [!def] **Flip-flop:** a bistable storage element that stores one bit of binary information and changes its state in response to a specified active transition of a clock signal.

A flip-flop is a basic building block of synchronous sequential circuits. It can store either 0 or 1 and retain that value until a later permitted state-changing event.

**Flip-flops are used to construct:**

- Registers.
- Shift registers.
- Binary counters.
- State-machine circuits.
- Processor and control-unit storage.
- Other sequential digital systems.

### 3.2 Positive-Edge and Negative-Edge Triggering

A flip-flop may respond to either the rising edge or the falling edge of the clock.

**Positive-edge-triggered flip-flop:** changes state in response to the clock transition from 0 to 1.

**Negative-edge-triggered flip-flop:** changes state in response to the clock transition from 1 to 0.

```
Clock:       ___       ___
            |   |     |   |
____________|   |_____|   |____
             ^             ^
          rising         rising
```

```
Clock:       ___       ___
            |   |     |   |
____________|   |_____|   |____
                v             v
             falling       falling
```

A flip-flop does not continuously follow its data input throughout the clock's HIGH or LOW level. It samples the relevant input at its active edge, subject to setup-time and hold-time requirements.

### 3.3 Why Edge Triggering Is Useful

Edge triggering provides a defined instant at which the flip-flop captures data. This helps coordinate state changes across a synchronous system.

If all flip-flops use the same clock edge, they can update in a controlled way. This makes it easier to design and analyse registers, counters and state machines.

Edge triggering does not eliminate all timing problems. The design must still satisfy setup time, hold time, propagation delay and clock-skew requirements.

### 3.4 Master–Slave Flip-Flop

> [!def] **Master–slave flip-flop:** a flip-flop arrangement formed from two level-sensitive latches connected in series. The master latch captures data during one clock level, and the slave latch transfers the stored value during the opposite clock level.

The two latches are controlled by opposite clock phases.

**A common arrangement works as follows:**

1. During one clock level, the master is enabled and captures the input.
2. During the opposite clock level, the master is disabled and the slave is enabled.
3. The slave receives the value held by the master.
4. The external output changes at the transition between the two phases.

The exact active edge depends on the clocking arrangement and circuit polarity.

In Mano's D master–slave example, the output changes on the negative clock edge and takes the value captured by the master just before that edge.

**Advantages**

- Prevents the input from passing directly through both latches at the same time.
- Provides controlled transfer from the master to the slave.
- Helps prevent repeated changes during one clock level in suitable designs.

**Important:** Do not assume every master–slave arrangement is negative-edge-triggered. Identify the clock polarity and latch-enable arrangement in the given diagram.

### 3.5 Characteristic Tables and Characteristic Equations

> [!def] **Characteristic table:** a table showing the next state of a flip-flop for every possible combination of its inputs and present state.

> [!def] **Characteristic equation:** a Boolean equation describing the next state of a particular flip-flop type in terms of its inputs and present state.

The characteristic equation is a mathematical description of the flip-flop's behaviour.

**The following notation is used:**

- \(Q(t)\): present output state.
- \(Q(t+1)\): next output state.
- \(Q'\): complement of the present state.
- \(X\): don't-care input condition.

### 3.6 D Flip-Flop

> [!def] **D flip-flop:** a clocked storage element whose next state equals the value at its data input D at the active clock edge.

The letter D is commonly interpreted as Data. The flip-flop captures the input value when the active clock edge occurs.

**Characteristic equation**

\[
\boxed{Q(t+1)=D}
\]

**D flip-flop characteristic table**

| D   | Q(t+1) | Operation |
| --- | ------ | --------- |
| 0   | 0      | Store 0   |
| 1   | 1      | Store 1   |

**The D flip-flop has a simple operation:** the next state is exactly the value of D at the active clock edge.

**Important behaviour**

1. When D = 0 at the active edge, Q becomes 0.
2. When D = 1 at the active edge, Q becomes 1.
3. After the edge, Q retains the captured value until another active edge or an asynchronous control input changes it.
4. Changes at D between active clock edges do not immediately change Q.

**Example — D flip-flop**

A positive-edge-triggered D flip-flop initially stores 0. The data input changes as follows:

| Event                    | D   | Q after event |
| ------------------------ | --- | ------------- |
| Initial                  | 0   | 0             |
| Before first rising edge | 1   | 0             |
| First rising edge        | 1   | 1             |
| Between edges            | 0   | 1             |
| Second rising edge       | 0   | 0             |

The output changes only at the active rising edges. It does not follow D continuously.

**Advantages and uses**

- Simple input and next-state relationship.
- No SR-style forbidden data-input combination.
- Widely used in registers and memory structures.
- Commonly used in synchronous sequential-circuit design.
- Convenient for implementing state equations because the D input is simply the required next-state function.

### 3.7 JK Flip-Flop

> [!def] **JK flip-flop:** a clocked bistable storage element with two inputs, J and K. It provides set, reset, hold and toggle operations. Unlike the active-HIGH SR flip-flop, the condition J = K = 1 produces toggling rather than a forbidden state.

The JK flip-flop is an improved form of the SR flip-flop.

- J performs the set function.
- K performs the reset function.
- When both are 0, the flip-flop holds its previous state.
- When both are 1, the flip-flop complements its previous state.

**JK flip-flop characteristic table**

| J   | K   | Q(t+1) | Operation |
| --- | --- | ------ | --------- |
| 0   | 0   | Q(t)   | Hold      |
| 0   | 1   | 0      | Reset     |
| 1   | 0   | 1      | Set       |
| 1   | 1   | Q'(t)  | Toggle    |

**Characteristic equation of JK flip-flop**

\[
\boxed{Q(t+1)=JQ'+K'Q}
\]

where:

- \(J\) = set input.
- \(K\) = reset input.
- \(Q\) = present state.
- \(Q'\) = complement of the present state.
- \(K'\) = complement of K.

**Derivation from the characteristic table**

**The next state is 1 in these cases:**

- J = 1 and Q = 0.
- K = 0 and Q = 1.

**The corresponding Boolean expression is:**

\[
Q(t+1)=JQ'+K'Q
\]

This expression agrees with all four rows of the characteristic table.

**Explanation of JK operation**

**J = 0, K = 0:** No set or reset is requested. The state remains unchanged.

**J = 0, K = 1:** The reset condition is active. The next state becomes 0.

**J = 1, K = 0:** The set condition is active. The next state becomes 1.

**J = 1, K = 1:** The next state becomes the complement of the present state. If Q was 0, it becomes 1; if Q was 1, it becomes 0.

**Worked Example — JK next state**

A JK flip-flop has present state Q = 0, J = 1 and K = 1. Determine its next state.

**Step 1:** Identify the input condition.

\[
J=1,\quad K=1
\]

**Step 2:** Use the characteristic table.

When J = K = 1, the flip-flop toggles.

**Step 3:** Complement the present state.

\[
Q(t+1)=Q'=1
\]

**Answer:**

\[
\boxed{Q(t+1)=1}
\]

If the present state had been 1, the next state would have been 0.

**Race-around condition**

A level-triggered JK implementation can experience a race-around condition when J = K = 1 and the clock pulse remains active long enough for the output change to feed back and cause another change during the same pulse.

The output may toggle repeatedly, making the final state uncertain when the clock pulse ends.

This problem is avoided or controlled by using edge-triggered JK flip-flops, master–slave arrangements or suitable pulse-width design.

**Exam distinction:** The JK characteristic table says J = K = 1 means toggle at the triggering event. The race-around problem concerns a level-triggered implementation that may toggle repeatedly during one active clock pulse.

**Applications**

- Binary counters.
- Toggle circuits.
- Frequency dividers.
- Sequential control circuits.
- State-machine implementations.

### 3.8 T Flip-Flop

> [!def] **T flip-flop:** a clocked storage element with one input T. When T = 0, it holds its current state; when T = 1, it toggles to the opposite state at the active clock edge.

The letter T stands for Toggle.

A T flip-flop can be formed conceptually from a JK flip-flop by connecting J and K together:

\[
J=K=T
\]

**T flip-flop characteristic table**

| T   | Q(t+1) | Operation |
| --- | ------ | --------- |
| 0   | Q(t)   | Hold      |
| 1   | Q'(t)  | Toggle    |

**Characteristic equation**

\[
\boxed{Q(t+1)=T\oplus Q}
\]

**The equivalent sum-of-products form is:**

\[
Q(t+1)=TQ'+T'Q
\]

**Explanation**

**When T = 0:**

\[
Q(t+1)=0\oplus Q=Q
\]

The output remains unchanged.

**When T = 1:**

\[
Q(t+1)=1\oplus Q=Q'
\]

The output changes to its complement.

**Worked Example — T flip-flop sequence**

A T flip-flop starts at Q = 0. The input sequence at four consecutive active clock edges is 1, 1, 0, 1. Find the state after each edge.

| Clock edge | T   | Present state | Next state | Explanation   |
| ---------- | --- | ------------- | ---------- | ------------- |
| Initial    | —   | —             | 0          | Initial state |
| 1          | 1   | 0             | 1          | Toggle        |
| 2          | 1   | 1             | 0          | Toggle        |
| 3          | 0   | 0             | 0          | Hold          |
| 4          | 1   | 0             | 1          | Toggle        |

**Answer:** The final state is Q = 1.

**Applications**

- Binary counters.
- Frequency-divider circuits.
- Toggle control circuits.
- Sequential circuits in which a bit changes state conditionally.

### 3.9 Comparison of SR, D, JK and T Flip-Flops

| Flip-flop | Inputs | Main operation                                                                 | Characteristic equation         |
| --------- | ------ | ------------------------------------------------------------------------------ | ------------------------------- |
| SR        | S, R   | Set, reset, hold; one forbidden input condition in the common active-HIGH form | \(Q^+=S+R'Q\), for valid inputs |
| D         | D      | Next state equals D                                                            | \(Q^+=D\)                       |
| JK        | J, K   | Set, reset, hold and toggle                                                    | \(Q^+=JQ'+K'Q\)                 |
| T         | T      | Hold or toggle                                                                 | \(Q^+=T\oplus Q\)               |

For the SR equation shown, the forbidden S = R = 1 condition is excluded. The equation must not be used to treat that invalid condition as a valid operating mode.

### 3.10 Asynchronous Direct Inputs

Some flip-flops have direct control inputs that can change the stored state independently of the clock.

> [!def] **Preset (direct set):** an asynchronous input that forces the flip-flop output Q to 1, independently of the clock.

> [!def] **Clear (direct reset):** an asynchronous input that forces the flip-flop output Q to 0, independently of the clock.

These inputs are useful when a digital system is powered on and its storage elements need to be placed in a known initial state.

For example, a counter may need to start at 0000. An asynchronous clear input can reset all its flip-flops before normal clocked counting begins.

Direct inputs may be active-HIGH or active-LOW depending on the device. A bubble on a logic symbol commonly indicates an active-LOW input.

**Important:** Asynchronous preset and clear inputs are different from ordinary data inputs. They can override normal clocked operation while asserted. Their release must also be handled carefully to avoid timing problems.

## Excitation Tables and Flip-Flop Design {#t10-excitation}

### 4.1 Definition of an Excitation Table

> [!def] **Excitation table:** a table that shows the input conditions required for a flip-flop to move from a specified present state to a specified next state.

**A characteristic table answers:**

Given the inputs and present state, what will the next state be?

**An excitation table answers:**

Given the present state and desired next state, what inputs are required?

This distinction is important in sequential-circuit design. When designing a counter or state machine, the designer first determines the required state transitions. The excitation table is then used to determine the inputs needed to make the flip-flops perform those transitions.

### 4.2 Excitation Table for D, JK and T Flip-Flops

| Present state Q(t) | Required next state Q(t+1) | D   | J   | K   | T   |
| ------------------ | -------------------------- | --- | --- | --- | --- |
| 0                  | 0                          | 0   | 0   | X   | 0   |
| 0                  | 1                          | 1   | 1   | X   | 1   |
| 1                  | 0                          | 0   | X   | 1   | 1   |
| 1                  | 1                          | 1   | X   | 0   | 0   |

X represents a don't-care condition. It means either 0 or 1 can be used for that input without changing the required transition.

**Explanation of the D column**

**For a D flip-flop:**

\[
Q(t+1)=D
\]

Therefore, D must always equal the required next state.

- 0 to 0 requires D = 0.
- 0 to 1 requires D = 1.
- 1 to 0 requires D = 0.
- 1 to 1 requires D = 1.

**Explanation of the JK columns**

The JK inputs are selected to produce the required transition.

- 0 to 0: J = 0; K may be either value.
- 0 to 1: J = 1; K may be either value.
- 1 to 0: K = 1; J may be either value.
- 1 to 1: K = 0; J may be either value.

**Explanation of the T column**

A T flip-flop holds when T = 0 and toggles when T = 1.

- 0 to 0: hold, so T = 0.
- 0 to 1: toggle, so T = 1.
- 1 to 0: toggle, so T = 1.
- 1 to 1: hold, so T = 0.

### 4.3 Worked Example — Selecting Flip-Flop Inputs

A flip-flop must change from present state 1 to next state 0. Determine the required input for a D, JK and T flip-flop.

**D flip-flop**

**Since \(Q^+=D\), the required D input is:**

\[
D=0
\]

**JK flip-flop**

**A transition from 1 to 0 requires reset:**

\[
J=X,\quad K=1
\]

**T flip-flop**

**A transition from 1 to 0 requires toggling:**

\[
T=1
\]

**Answer:**

| Flip-flop | Required input |
| --------- | -------------- |
| D         | D = 0          |
| JK        | J = X, K = 1   |
| T         | T = 1          |

### 4.4 Characteristic Equation, State Equation and Flip-Flop Input Equation

> [!exam] 2017/2018 examination question: Explain the difference among a characteristic equation, a state equation and a flip-flop input equation.

These three expressions are related, but they describe different parts of a sequential circuit.

**Characteristic equation**

A characteristic equation describes the behaviour of a particular flip-flop type.

**Example for a JK flip-flop:**

\[
Q^+=JQ'+K'Q
\]

It tells us how the JK flip-flop's next state depends on J, K and its present state.

**State equation**

A state equation describes the next state of a storage element in a particular sequential circuit, as a function of the circuit's present state and external inputs.

**For example:**

\[
A^+=Ax+B x'
\]

This is an example of a circuit-specific next-state expression. The actual equation depends on the circuit being analysed.

**Flip-flop input equation**

A flip-flop input equation gives the Boolean expression for the signal connected to a particular flip-flop input.

**For example:**

\[
D_A=Ax+Bx'
\]

This equation specifies the logic that drives the D input of flip-flop A.

**Comparison table**

| Equation                 | What it describes                         | Example         |
| ------------------------ | ----------------------------------------- | --------------- |
| Characteristic equation  | General behaviour of a flip-flop type     | \(Q^+=JQ'+K'Q\) |
| State equation           | Next state in a particular circuit        | \(A^+=Ax+Bx'\)  |
| Flip-flop input equation | Logic signal applied to a flip-flop input | \(D_A=Ax+Bx'\)  |

**How to remember the difference:**

- Characteristic equation: behaviour of the flip-flop.
- State equation: behaviour of the circuit's state.
- Input equation: logic connected to the flip-flop input.

## Building One Flip-Flop From Another {#t10-conversion}

### 5.1 Definition of Flip-Flop Conversion

> [!def] **Flip-flop conversion:** the process of using one type of flip-flop, together with suitable combinational logic, to reproduce the required behaviour of another flip-flop type.

A conversion is possible when the available flip-flop is driven with an input expression that makes its next-state behaviour match the characteristic equation of the desired flip-flop.

**The general procedure is:**

1. Identify the flip-flop available.
2. Identify the flip-flop behaviour required.
3. Write the characteristic equation of the required flip-flop.
4. Use the characteristic equation of the available flip-flop.
5. Derive the logic that must drive the available input.
6. Verify the result using a truth table.

### 5.2 Constructing a JK Flip-Flop Using a D Flip-Flop

**A D flip-flop has the characteristic equation:**

\[
Q^+=D
\]

**A JK flip-flop has the characteristic equation:**

\[
Q^+=JQ'+K'Q
\]

To make a D flip-flop behave like a JK flip-flop, its D input must be:

\[
\boxed{D=JQ'+K'Q}
\]

The output Q and its complement Q' are fed back into the combinational logic.

**Connection**

```
        J --------\
                   \
                    AND ----\
        Q' --------/         \
                              OR ----> D input
        K' -------\         /
                   AND ----/
        Q --------/
                                  +-----------+
        Clock ------------------->| D flip-flop|----> Q
                                  +-----------+
                                       |
                                       +---- feedback
```

The logic generates the next state required by the JK characteristic equation. The D flip-flop then captures that value at its active clock edge.

**Verification table**

| J   | K   | Required JK next state | D input |
| --- | --- | ---------------------- | ------- |
| 0   | 0   | Q                      | Q       |
| 0   | 1   | 0                      | 0       |
| 1   | 0   | 1                      | 1       |
| 1   | 1   | Q'                     | Q'      |

The D input produces exactly the next-state behaviour of a JK flip-flop.

### 5.3 Constructing a JK Flip-Flop Using a D Flip-Flop and a 4-to-1 Multiplexer

A 4-to-1 multiplexer selects one of four data inputs according to two select bits.

**For this conversion:**

- J and K are used as the select lines.
- The MUX output is connected to the D input of the D flip-flop.
- Q and Q' are fed back from the flip-flop.

**The required JK next-state values are:**

| J   | K   | Required Q(t+1) | MUX data input |
| --- | --- | --------------- | -------------- |
| 0   | 0   | Q               | I₀ = Q         |
| 0   | 1   | 0               | I₁ = 0         |
| 1   | 0   | 1               | I₂ = 1         |
| 1   | 1   | Q'              | I₃ = Q'        |

**The MUX output is:**

\[
D=Y
\]

where \(Y\) is the selected MUX output.

Because the MUX data inputs are chosen to match the JK characteristic table, the D flip-flop behaves like a JK flip-flop.

### 5.4 Constructing a T Flip-Flop Using a D Flip-Flop

**The T flip-flop characteristic equation is:**

\[
Q^+=T\oplus Q
\]

**Since a D flip-flop has:**

\[
Q^+=D
\]

connect:

\[
\boxed{D=T\oplus Q}
\]

The XOR gate receives T and the present state Q. Its output drives the D input.

**Using a 2-to-1 MUX**

A 2-to-1 MUX can implement the same expression.

| T (select) | Required next state | MUX input |
| ---------- | ------------------- | --------- |
| 0          | Q                   | I₀ = Q    |
| 1          | Q'                  | I₁ = Q'   |

**Connections:**

- Select line = T.
- I₀ = Q.
- I₁ = Q'.
- MUX output connects to D.

When T = 0, the MUX passes Q, so the state holds. When T = 1, it passes Q', so the state toggles.

### 5.5 Designing a JK Flip-Flop From Basic Components: D Flip-Flop, 2-to-1 MUX and Inverter

> [!source] Source: Topic note "Designing a JK Flip-Flop Using Basic Components" (HTML and PDF copies).

**This implementation uses:**

1. A D flip-flop.
2. A 2-to-1 multiplexer.
3. An inverter.

The purpose is to reproduce the characteristic behaviour of a JK flip-flop using these components.

**Step 1:** Start with the JK characteristic equation

\[
Q^+=JQ'+K'Q
\]

The D flip-flop captures the value connected to D, so:

\[
D=JQ'+K'Q
\]

**Step 2:** Rewrite the equation according to Q

Consider the two possible values of the present state.

**When Q = 0:**

\[
Q'=1
\]

**Therefore:**

\[
D=J(1)+K'(0)=J
\]

**When Q = 1:**

\[
Q'=0
\]

**Therefore:**

\[
D=J(0)+K'(1)=K'
\]

**Thus:**

- When Q = 0, D must equal J.
- When Q = 1, D must equal K'.

**Step 3:** Use Q as the MUX select line

**A 2-to-1 MUX operates as follows:**

- S = 0 selects I₀.
- S = 1 selects I₁.

**Therefore, connect:**

| Component connection | Signal                         |
| -------------------- | ------------------------------ |
| MUX select S         | Q                              |
| MUX input I₀         | J                              |
| MUX input I₁         | K'                             |
| Inverter input       | K                              |
| Inverter output      | K'                             |
| MUX output Y         | D input of the D flip-flop     |
| Clock                | Clock input of the D flip-flop |

**The resulting circuit implements:**

\[
D=JQ'+K'Q
\]

**Step 4:** Verify the operation

**Case 1:** Q = 0

The MUX selects I₀, which is J.

- J = 0: D = 0, so the state remains 0.
- J = 1: D = 1, so the state becomes 1.

**Case 2:** Q = 1

The MUX selects I₁, which is K'.

- K = 0: K' = 1, so D = 1 and the state remains 1.
- K = 1: K' = 0, so D = 0 and the state becomes 0.

**Complete verification table**

| J   | K   | Present Q | Selected MUX input | D = Q(next) | Result      |
| --- | --- | --------- | ------------------ | ----------- | ----------- |
| 0   | 0   | 0         | J = 0              | 0           | Hold        |
| 0   | 0   | 1         | K' = 1             | 1           | Hold        |
| 0   | 1   | 0         | J = 0              | 0           | Hold at 0   |
| 0   | 1   | 1         | K' = 0             | 0           | Reset       |
| 1   | 0   | 0         | J = 1              | 1           | Set         |
| 1   | 0   | 1         | K' = 1             | 1           | Hold at 1   |
| 1   | 1   | 0         | J = 1              | 1           | Toggle to 1 |
| 1   | 1   | 1         | K' = 0             | 0           | Toggle to 0 |

> [!warning] Correction to the supplied topic note: The note's wiring diagram lists I₀ = K' and I₁ = J, but its own operation description says that Q = 0 selects J. Given the standard MUX rule that S = 0 selects I₀, the correct connections are I₀ = J and I₁ = K', with Q as the select line. The equation \(D=JQ'+K'Q\) confirms this wiring.

**Why the circuit works**

The MUX selects the correct value for the D input based on the present state Q. The inverter supplies K'. The D flip-flop captures the selected value at the active clock edge. Since the selected value equals the JK next-state function, the resulting circuit behaves like a JK flip-flop.

## Registers and Shift Registers {#t10-registers}

### 6.1 Definition of a Register

> [!def] **Register:** a group of binary storage elements, usually flip-flops sharing a common clock, used to store a multi-bit binary word.

An n-bit register contains n flip-flops and can store n bits of information.

**For example:**

- A 4-bit register stores four binary digits.
- An 8-bit register stores eight binary digits.
- A 16-bit register stores sixteen binary digits.

The number of distinct binary patterns that an n-bit register can store is:

\[
\boxed{2^n}
\]

where n is the number of storage bits.

**For an 8-bit register:**

\[
2^8=256
\]

Therefore, it can represent 256 different binary patterns, from 00000000 to 11111111.

Mano describes a register as a group of flip-flops sharing a common clock. A register may also include combinational gates that control how information is transferred into or out of the flip-flops. Therefore, a practical register is not necessarily just a collection of flip-flops; it may include data-selection and control logic.

### 6.2 Basic Parallel Register

A basic parallel register accepts several data bits simultaneously.

For a 4-bit register constructed from four D flip-flops:

- Four D flip-flops are used.
- Each flip-flop stores one bit.
- All flip-flops share a common clock.
- Each input bit is connected to the D input of its corresponding flip-flop.
- Each Q output provides the stored bit.

```
D3 ---> [D flip-flop] ---> Q3
D2 ---> [D flip-flop] ---> Q2
D1 ---> [D flip-flop] ---> Q1
D0 ---> [D flip-flop] ---> Q0

             Common clock
```

At the active clock edge, all four input bits are captured together.

**Example — Loading a 4-bit register**

**Suppose the inputs are:**

\[
D_3D_2D_1D_0=1101
\]

**At the active clock edge:**

\[
Q_3Q_2Q_1Q_0=1101
\]

The register stores the binary word 1101 until a later operation changes it.

**Bit-order clarification:** If the outputs are labelled Q₀, Q₁, Q₂ and Q₃, writing them in that label order gives Q₀Q₁Q₂Q₃. The conventional MSB-to-LSB representation is Q₃Q₂Q₁Q₀. Always state the bit order when reporting a stored word.

### 6.3 Register Loading

**Parallel loading:** all bits are entered into the register at the same time, normally at one active clock edge.

**Serial loading:** bits enter the register one at a time through a serial input. The stored bits move through the register as clock events occur.

| Feature                             | Parallel loading                               | Serial loading                                      |
| ----------------------------------- | ---------------------------------------------- | --------------------------------------------------- |
| Number of bits loaded per operation | Several bits together                          | One bit at a time                                   |
| Hardware connections                | Requires separate data inputs for the word     | Uses a serial data path                             |
| Transfer time                       | Usually fewer clock cycles                     | Requires multiple clock cycles for a multi-bit word |
| Typical use                         | Processor registers and parallel data transfer | Serial communication and shift-register operations  |

### 6.4 Definition of a Shift Register

> [!def] **Shift register:** a sequential circuit made from flip-flops connected so that stored bits move from one stage to another when clock pulses are applied.

In a shift register, the output of one flip-flop is connected to the input of the next stage. Each active clock event moves the stored information in the selected direction.

Shift registers may shift data to the left or right. The exact bit sequence depends on the circuit connections and the stated convention.

### 6.5 Types of Shift Registers

Shift registers are commonly classified by how data enters and leaves the circuit.

**Serial-In Serial-Out (SISO)**

Data enters one bit at a time and leaves one bit at a time.

- Input: serial.
- Output: serial.
- Used for serial data transfer and delay operations.

**Serial-In Parallel-Out (SIPO)**

Data enters one bit at a time. After the required clock pulses, all stored bits can be read simultaneously from the parallel outputs.

- Input: serial.
- Output: parallel.
- Used to convert serial data into parallel form.

**Parallel-In Serial-Out (PISO)**

Several bits are loaded simultaneously, then shifted out one bit at a time.

- Input: parallel.
- Output: serial.
- Used to convert parallel data into serial form.

**Parallel-In Parallel-Out (PIPO)**

Several bits are loaded together and read together.

- Input: parallel.
- Output: parallel.
- Used for temporary storage and parallel data transfer.

| Type | Data input | Data output | Main purpose                  |
| ---- | ---------- | ----------- | ----------------------------- |
| SISO | Serial     | Serial      | Serial transfer and delay     |
| SIPO | Serial     | Parallel    | Serial-to-parallel conversion |
| PISO | Parallel   | Serial      | Parallel-to-serial conversion |
| PIPO | Parallel   | Parallel    | Parallel storage and transfer |

### 6.6 Worked Example — 4-Bit Shift-Right Register

A 4-bit shift-right register initially contains 0000. A new serial bit enters the leftmost position on each clock edge. The input sequence is 1, then 0, then 1.

Assume the register is written from left to right as:

\[
Q_3Q_2Q_1Q_0
\]

**At each shift-right operation:**

- The new input enters Q₃.
- The old Q₃ moves to Q₂.
- The old Q₂ moves to Q₁.
- The old Q₁ moves to Q₀.
- The old Q₀ leaves the register.

| Clock event | Serial input | Register contents Q₃Q₂Q₁Q₀ |
| ----------- | ------------ | -------------------------- |
| Initial     | —            | 0000                       |
| 1           | 1            | 1000                       |
| 2           | 0            | 0100                       |
| 3           | 1            | 1010                       |

**Answer:** After three clock edges, the register contains:

\[
\boxed{1010}
\]

The direction of shifting and the position where the serial input enters must always be stated. A different convention can produce a different written bit sequence.

### 6.7 Applications of Registers and Shift Registers

1. Temporary data storage: registers hold binary values during processing.
2. Serial-to-parallel conversion: SIPO registers receive serial data and make the bits available simultaneously.
3. Parallel-to-serial conversion: PISO registers transmit a parallel word one bit at a time.
4. Data delay: a shift register can delay a bit sequence by a number of clock cycles.
5. Serial arithmetic: shift registers can move operand bits into an arithmetic circuit one at a time.
6. Digital systems: processor registers store addresses, instructions, data and intermediate results.

### 6.8 Serial Adder

> [!note] Serial adder: a sequential arithmetic circuit that adds two binary numbers one bit at a time, commonly using two shift registers, one full adder and a storage element for the carry.

**A typical serial adder contains:**

- Register A: stores the first binary number.
- Register B: stores the second binary number.
- Full adder: adds the current pair of operand bits and the carry from the previous position.
- Carry flip-flop: stores the carry for the next bit position.
- A shift path for returning sum bits to a register.

The operands are usually shifted out least-significant bit first.

**Serial-adder operation**

1. Load the two binary operands into their shift registers.
2. Set the carry flip-flop to the required initial value, usually 0.
3. Present the current operand bits and stored carry to the full adder.
4. The full adder produces a sum bit and a carry-out.
5. Store the carry-out in the carry flip-flop.
6. Shift the registers to present the next pair of bits.
7. Repeat until all operand bits have been processed.

A serial adder uses fewer full-adder stages than a parallel adder, but it requires multiple clock cycles to add a multi-bit word.

> [!note] The supplied study-guide reference mentions a March 2025 examination question on a 4-bit serial adder, but the referenced paper was not included in the available uploads. The explanation above gives the standard serial-adder structure; it does not claim to reproduce that unavailable question.

## Counters {#t10-counters}

### 7.1 Definition of a Counter

> [!def] **Counter:** a sequential circuit that passes through a prescribed sequence of binary states in response to clock pulses or other triggering events.

A counter is essentially a register whose stored value changes according to a counting sequence.

A binary counter with n flip-flops can represent:

\[
2^n
\]

different states.

For a standard n-bit binary up-counter, the count sequence is:

\[
0,1,2,\ldots,2^n-1
\]

After reaching the maximum count, it returns to zero.

The maximum unsigned value represented by an n-bit binary counter is:

\[
\boxed{2^n-1}
\]

### 7.2 Types of Counters

Counters can be classified in several ways.

**According to clocking method:**

- Asynchronous (ripple) counters.
- Synchronous counters.

**According to counting direction:**

- Up counters.
- Down counters.
- Up/down counters.

**According to counting sequence or modulus:**

- Binary counters.
- Decade (BCD) counters.
- Ring counters.
- Other modulo-N counters.

### 7.3 Asynchronous (Ripple) Counter

> [!def] **Asynchronous counter:** a counter in which the external clock is applied to the first flip-flop, while the output of one stage provides the clock or triggering signal for the next stage.

It is called a ripple counter because a state change propagates from one flip-flop stage to the next rather than reaching all stages simultaneously.

**A common implementation uses:**

- T flip-flops with T = 1, or
- JK flip-flops with J = K = 1.

With these inputs, each flip-flop toggles whenever it receives its active triggering edge.

### 7.4 Three-Bit Asynchronous Up Counter

**A 3-bit counter uses three flip-flops:**

- Q₀: least significant bit (LSB).
- Q₁: middle bit.
- Q₂: most significant bit (MSB).

**The counter has:**

\[
2^3=8
\]

possible states, from 000 to 111.

**Its maximum unsigned count is:**

\[
2^3-1=7
\]

**The sequence is:**

| Clock pulse | Q₂  | Q₁  | Q₀  | Binary count | Decimal value |
| ----------- | --- | --- | --- | ------------ | ------------- |
| 0           | 0   | 0   | 0   | 000          | 0             |
| 1           | 0   | 0   | 1   | 001          | 1             |
| 2           | 0   | 1   | 0   | 010          | 2             |
| 3           | 0   | 1   | 1   | 011          | 3             |
| 4           | 1   | 0   | 0   | 100          | 4             |
| 5           | 1   | 0   | 1   | 101          | 5             |
| 6           | 1   | 1   | 0   | 110          | 6             |
| 7           | 1   | 1   | 1   | 111          | 7             |
| 8           | 0   | 0   | 0   | 000          | 0             |

The counter repeats after eight states.

### 7.5 How the Three-Bit Ripple Counter Works

Assume the circuit uses negative-edge-triggered JK flip-flops, with J = K = 1 for every stage.

1. The external clock is connected to the first flip-flop, which produces Q₀.
2. Q₀ is connected to the clock input of the second flip-flop.
3. Q₁ is connected to the clock input of the third flip-flop.
4. Each flip-flop toggles when its own active clock edge occurs.

**For this negative-edge-triggered arrangement:**

- Q₀ toggles on every falling edge of the external clock.
- Q₁ toggles when Q₀ changes from 1 to 0.
- Q₂ toggles when Q₁ changes from 1 to 0.

This produces the binary up-counting sequence.

**Important:** The exact output connection and triggering edge determine whether a particular ripple arrangement counts upward or downward. Always inspect the flip-flop edge symbol and the signal connected to the next clock input.

### 7.6 Frequency Division in Ripple Counters

Each toggle flip-flop divides the frequency of its triggering signal by 2.

For a counter driven by a clock of frequency \(f\):

\[
f\_{Q_0}=\frac{f}{2}
\]

\[
f\_{Q_1}=\frac{f}{4}
\]

\[
f\_{Q_2}=\frac{f}{8}
\]

For an n-stage binary ripple counter, the final stage output frequency is:

\[
\boxed{f*{\text{out}}=\frac{f*{\text{in}}}{2^n}}
\]

This is why ripple counters can also be used as frequency dividers.

**Worked Example — Frequency division**

A 4-bit ripple counter is supplied with a 1 MHz clock. Find the frequency at the output of the fourth flip-flop.

**Step 1:** Identify the number of stages.

\[
n=4
\]

**Step 2:** Use the frequency-divider formula.

\[
f*{\text{out}}=\frac{f*{\text{in}}}{2^n}
\]

**Step 3:** Substitute.

\[
f\_{\text{out}}=\frac{1,000,000}{2^4}
\]

\[
f\_{\text{out}}=\frac{1,000,000}{16}
\]

\[
f\_{\text{out}}=62,500\,\text{Hz}
\]

**Answer:**

\[
\boxed{f\_{\text{out}}=62.5\,\text{kHz}}
\]

### 7.7 Propagation Delay in Ripple Counters

The main disadvantage of a ripple counter is cumulative propagation delay.

Each flip-flop must respond before its output can trigger the next stage. Therefore, a change may take several flip-flop delays to reach the most significant stage.

If each stage has a clock-to-output propagation delay of \(t\_{pd}\), a simple worst-case estimate for an n-stage ripple chain is:

\[
\boxed{t*{\text{ripple}}\approx n\,t*{pd}}
\]

This is an approximate stage-delay calculation. Actual timing depends on the flip-flop specifications, loading, triggering arrangement and which output transition is being measured.

**Worked Example — Maximum ripple delay**

A 4-stage ripple counter uses flip-flops with a propagation delay of 3 ns per stage. Estimate the cumulative delay through the four stages.

**Step 1:** Identify the values.

\[
n=4,\quad t\_{pd}=3\,\text{ns}
\]

**Step 2:** Apply the approximate delay formula.

\[
t*{\text{ripple}}\approx n\,t*{pd}
\]

**Step 3:** Substitute.

\[
t\_{\text{ripple}}\approx4\times3
\]

\[
\boxed{t\_{\text{ripple}}\approx12\,\text{ns}}
\]

**Answer:** The approximate cumulative ripple delay is 12 ns.

A transition such as 0111 to 1000 can require several stages to change. During propagation, intermediate output combinations may briefly appear before the final count becomes stable.

### 7.8 Advantages and Disadvantages of Asynchronous Counters

**Advantages**

1. Simple construction: each stage can be connected to the preceding stage.
2. Fewer combinational logic gates: a basic ripple counter can be built with toggling flip-flops.
3. Low hardware complexity: useful for simple counting and frequency division.
4. Convenient frequency division: each stage divides the input frequency by two.

**Disadvantages**

1. Cumulative propagation delay: the output of a later stage changes after earlier stages.
2. Limited high-speed operation: accumulated delay restricts the maximum reliable operating frequency.
3. Temporary incorrect states: during transitions, the output may briefly pass through intermediate combinations.
4. Timing complications: downstream logic must not sample the counter before the outputs have settled.

### 7.9 Synchronous Counter

> [!def] **Synchronous counter:** a counter in which all flip-flops receive the same clock signal, so their state changes are coordinated by the same active clock edge.

Unlike a ripple counter, the clock is not passed from one flip-flop to the next. Instead, all flip-flops receive the external clock directly.

Combinational logic determines which flip-flops should toggle at each clock edge.

**Three-bit synchronous binary up counter using T flip-flops**

**For a 3-bit binary up counter:**

- Q₀ toggles on every active clock edge.
- Q₁ toggles when Q₀ = 1.
- Q₂ toggles when Q₁Q₀ = 11.

**Therefore:**

\[
\boxed{T_0=1}
\]

\[
\boxed{T_1=Q_0}
\]

\[
\boxed{T_2=Q_1Q_0}
\]

All three T flip-flops receive the same clock.

**Why these equations work**

**For Q₀:**

The least significant bit changes on every count. Therefore:

\[
T_0=1
\]

**For Q₁:**

The second bit changes whenever the present least significant bit is 1, because that is when the lower bit rolls over during an increment.

\[
T_1=Q_0
\]

**For Q₂:**

The third bit changes when both lower bits are 1.

\[
T_2=Q_1Q_0
\]

This gives the sequence 000, 001, 010, 011, 100, 101, 110, 111, then 000.

### 7.10 Asynchronous Counter versus Synchronous Counter

| Feature                 | Asynchronous (ripple) counter                            | Synchronous counter                                                                |
| ----------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Clock connection        | External clock goes to the first flip-flop only          | Same clock goes to every flip-flop                                                 |
| State change            | Propagates from stage to stage                           | All flip-flops respond to the common active edge                                   |
| Design                  | Usually simpler                                          | Requires additional combinational logic                                            |
| Propagation delay       | Accumulates through the stages                           | Avoids the stage-by-stage clock ripple                                             |
| Speed                   | Generally more limited as stages increase                | Generally suitable for higher-speed operation                                      |
| Temporary output states | Ripple transitions can produce intermediate combinations | Outputs are coordinated by the common clock, though propagation delays still exist |
| Typical use             | Simple counters and frequency dividers                   | Faster digital systems and precise counting                                        |

**Important:** A synchronous counter still has propagation delay through its flip-flops and combinational logic. It is not instantaneous. Its advantage is that the clock does not ripple through the stages one after another.

### 7.11 BCD (Decade) Ripple Counter

> [!def] **Decade counter:** a counter that passes through ten distinct states before repeating.

A BCD decade counter counts decimal digits from 0 to 9 using four binary storage bits.

**The valid sequence is:**

\[
0000,0001,0010,\ldots,1001
\]

After 1001 (decimal 9), the counter returns to 0000.

A four-bit binary register can represent sixteen states, but a BCD decade counter uses only ten of them.

| Decimal digit | BCD representation |
| ------------- | ------------------ |
| 0             | 0000               |
| 1             | 0001               |
| 2             | 0010               |
| 3             | 0011               |
| 4             | 0100               |
| 5             | 0101               |
| 6             | 0110               |
| 7             | 0111               |
| 8             | 1000               |
| 9             | 1001               |
| Next state    | 0000               |

The counter requires logic that detects the transition condition after 1001 and returns the circuit to 0000. The exact reset implementation depends on the flip-flops and whether their clear inputs are active-HIGH or active-LOW.

**Applications:** digital clocks, decimal event counters, digital meters and display systems.

### 7.12 Other Counter Types

**Binary counter**

A binary counter follows a binary counting sequence. An n-bit binary counter has \(2^n\) states.

**Ring counter**

> [!def] **Ring counter:** a shift-register counter in which the output of the final stage is fed back to the input of the first stage, causing a stored pattern to circulate.

A common n-stage ring counter uses a one-hot pattern: one flip-flop stores 1 while the others store 0. The 1 moves from stage to stage on each clock event.

For a 4-stage ring counter with initial state 1000, one possible sequence is:

\[
1000\rightarrow0100\rightarrow0010\rightarrow0001\rightarrow1000
\]

The sequence depends on the shift direction and initial pattern.

A basic n-stage one-hot ring counter normally has n distinct states, unlike an n-bit binary counter, which has \(2^n\) possible states.

**Other examples**

Johnson counters and up/down counters are additional counter structures. Their detailed design depends on the required state sequence and is treated as an extension unless specifically required by the course materials.

## Revision Summary {#t10-summary}

**Essential Definitions**

- Sequential circuit: a circuit whose behaviour depends on present inputs and stored state.
- State: the binary information currently stored in a sequential circuit.
- Memory cell: a bistable circuit that stores one bit.
- Clock: a periodic timing signal used to coordinate synchronous state changes.
- Latch: a level-sensitive one-bit storage element.
- Flip-flop: an edge-triggered one-bit storage element.
- Register: a group of storage elements used to hold a multi-bit word.
- Shift register: a register that moves stored bits from stage to stage.
- Counter: a sequential circuit that follows a prescribed sequence of states.

**Important Comparisons**

- Combinational circuits depend only on present inputs; sequential circuits depend on present inputs and stored state.
- Latches are level-sensitive; flip-flops are edge-triggered.
- Synchronous counters use a common clock for all stages; ripple counters pass triggering transitions from one stage to the next.
- Characteristic tables describe what a flip-flop does; excitation tables describe the inputs needed for a required transition.

**Flip-Flop Characteristic Equations**

| Flip-flop | Characteristic equation |
| --------- | ----------------------- |
| D         | \(Q^+=D\)               |
| JK        | \(Q^+=JQ'+K'Q\)         |
| T         | \(Q^+=T\oplus Q\)       |

For the common active-HIGH SR form, the forbidden input condition is S = R = 1.

**Excitation Table**

| Q(t) | Q(t+1) | D   | J   | K   | T   |
| ---- | ------ | --- | --- | --- | --- |
| 0    | 0      | 0   | 0   | X   | 0   |
| 0    | 1      | 1   | 1   | X   | 1   |
| 1    | 0      | 0   | X   | 1   | 1   |
| 1    | 1      | 1   | X   | 0   | 0   |

**Flip-Flop Conversions**

- JK using D: \(D=JQ'+K'Q\).
- T using D: \(D=T\oplus Q\).
- JK using D, MUX and inverter: select = Q, I₀ = J, I₁ = K'.

**Register and Shift-Register Types**

- SISO: serial input, serial output.
- SIPO: serial input, parallel output.
- PISO: parallel input, serial output.
- PIPO: parallel input, parallel output.

**Counter Facts**

- n flip-flops provide \(2^n\) possible binary states.
- Maximum unsigned binary count: \(2^n-1\).
- Each toggle stage divides frequency by 2.
- n-stage ripple-counter final-stage frequency: \(f\_{\text{in}}/2^n\).
- Ripple delay is cumulative because the stages respond one after another.
- Synchronous counters apply a common clock to all flip-flops.

**Timing Terms**

- Setup time: minimum data-stability time before the active clock edge.
- Hold time: minimum data-stability time after the active clock edge.
- Propagation delay: time between an event and the resulting output response.
- Clock skew: difference in clock arrival time at different storage elements.
- Metastability: temporary unsettled behaviour caused by a timing violation.

## Deep Study: Latches, Flip-Flops, Registers and Counters {#t10-deep-sequential}

This section develops the main ideas further through worked examples and additional examination-oriented explanations. It reinforces the concepts introduced above rather than replacing the original sections.

### 1. Understanding Why Memory Changes Circuit Behaviour

Consider two circuits that receive the same input value.

A combinational circuit produces an output based only on the input currently applied. If the input changes, the output changes after the relevant gate delays.

A sequential circuit can produce different outputs for the same present input because its stored state may be different.

For example, suppose a sequential controller receives input X = 0.

- If its stored state is 00, its next state may be 01.
- If its stored state is 10, its next state may be 11.

The same input can therefore produce different next-state behaviour depending on the present state.

This is the central reason sequential circuits are required for counting, storing information and controlling processes over time.

### 2. Worked Example — Number of States in a Register

**Question:** How many different binary patterns can be stored in a 5-bit register?

**Step 1:** Identify the number of bits.

\[
n=5
\]

**Step 2:** Apply the number-of-states formula.

\[
N=2^n
\]

**Step 3:** Substitute.

\[
N=2^5=32
\]

**Answer:**

\[
\boxed{32\text{ different patterns}}
\]

The patterns range from 00000 to 11111.

### 3. Worked Example — D Flip-Flop Output from a Timing Sequence

**Question:** A positive-edge-triggered D flip-flop starts with Q = 0. The D input is 1 at the first rising edge, changes to 0 between the first and second rising edges, and is 1 at the second rising edge. Determine Q after each rising edge.

**Solution:**

**At the first rising edge:**

\[
D=1\Rightarrow Q^+=1
\]

Between the edges, D changes to 0, but Q remains 1 because the flip-flop is edge-triggered.

**At the second rising edge:**

\[
D=1\Rightarrow Q^+=1
\]

**Answer:** Q is 1 after both rising edges.

The important point is that the D flip-flop samples D at the active edge, not continuously.

### 4. Worked Example — JK Flip-Flop State Sequence

**Question:** A JK flip-flop starts at Q = 0. The input pairs applied at successive active clock edges are (1,0), (0,0), (1,1), and (0,1). Find the state after each edge.

| Clock edge | J   | K   | Present Q | Next Q | Operation     |
| ---------- | --- | --- | --------- | ------ | ------------- |
| Initial    | —   | —   | —         | 0      | Initial state |
| 1          | 1   | 0   | 0         | 1      | Set           |
| 2          | 0   | 0   | 1         | 1      | Hold          |
| 3          | 1   | 1   | 1         | 0      | Toggle        |
| 4          | 0   | 1   | 0         | 0      | Reset         |

**Answer:** The final state is 0.

### 5. Worked Example — T Flip-Flop and Frequency Division

**Question:** A T flip-flop has T = 1 and receives a clock signal of 800 Hz. What is the output frequency?

When T = 1, the flip-flop toggles at every active clock edge. One complete output cycle requires two input clock cycles.

**Therefore:**

\[
f*{\text{out}}=\frac{f*{\text{in}}}{2}
\]

\[
f\_{\text{out}}=\frac{800}{2}
\]

\[
\boxed{f\_{\text{out}}=400\,\text{Hz}}
\]

### 6. Worked Example — Tracing a Shift Register

**Question:** A 4-bit shift-right register starts at 0000. The serial input sequence is 1, 1, 0, 1. The new input enters the leftmost bit. Find the register contents after each clock edge.

| Clock edge | Serial input | Register contents |
| ---------- | ------------ | ----------------- |
| Initial    | —            | 0000              |
| 1          | 1            | 1000              |
| 2          | 1            | 1100              |
| 3          | 0            | 0110              |
| 4          | 1            | 1011              |

**Answer:** The final register contents are 1011.

### 7. Worked Example — Binary Counter Capacity

**Question:** A counter uses six flip-flops. Determine the number of possible states and its maximum unsigned count.

**Step 1:** Number of states

\[
N=2^n
\]

\[
N=2^6=64
\]

**Step 2:** Maximum count

\[
C\_{\max}=2^n-1
\]

\[
C\_{\max}=64-1=63
\]

**Answer:**

- Number of possible states = 64.
- Maximum unsigned count = 63.
- Counting sequence = 000000 through 111111.

### 8. Worked Example — Three-Bit Counter Sequence

**Question:** A 3-bit binary up-counter begins at 000. List the next six states.

| Count event | State | Decimal value |
| ----------- | ----- | ------------- |
| Initial     | 000   | 0             |
| 1           | 001   | 1             |
| 2           | 010   | 2             |
| 3           | 011   | 3             |
| 4           | 100   | 4             |
| 5           | 101   | 5             |
| 6           | 110   | 6             |

**Answer:** After six count transitions, the counter is at 110.

### 9. Worked Example — Ripple-Counter Output Frequency

**Question:** A 5-stage ripple counter receives a 3.2 MHz clock. Find the frequency at the output of the fifth stage.

**Step 1:** Identify the number of stages.

\[
n=5
\]

**Step 2:** Apply the frequency-divider relationship.

\[
f*{\text{out}}=\frac{f*{\text{in}}}{2^n}
\]

**Step 3:** Substitute.

\[
f\_{\text{out}}=\frac{3.2\,\text{MHz}}{2^5}
\]

\[
f\_{\text{out}}=\frac{3.2}{32}\,\text{MHz}
\]

\[
\boxed{f\_{\text{out}}=0.1\,\text{MHz}=100\,\text{kHz}}
\]

### 10. Worked Example — Maximum Ripple Delay

**Question:** A 5-stage ripple counter uses flip-flops with a propagation delay of 2.5 ns per stage. Estimate the cumulative ripple delay.

\[
t*{\text{ripple}}\approx n\,t*{pd}
\]

\[
t\_{\text{ripple}}\approx5\times2.5\,\text{ns}
\]

\[
\boxed{t\_{\text{ripple}}\approx12.5\,\text{ns}}
\]

This is an approximate cumulative delay. A full timing analysis should use the actual clock-to-output and loading specifications of the selected flip-flops.

## Examination Questions and Solutions {#t10-exam}

The questions below cover the major concepts in this topic. The first two questions in each group focus on foundational understanding, while the remaining questions require more detailed reasoning or application.

### A. Sequential Circuits and Timing

**Question 1 — Foundational (5 marks)**

Define a sequential circuit and state four characteristics of sequential circuits.

**Solution / marking guide**

A sequential circuit is a digital logic circuit whose behaviour depends on its present inputs and the state stored from previous operations.

**Characteristics include:**

1. It contains memory or storage elements.
2. Its behaviour depends on the present state.
3. It commonly uses feedback.
4. Synchronous forms use a clock to coordinate state changes.
5. It undergoes state transitions according to its inputs and stored state.

Award marks for a correct definition and four clearly stated characteristics.

**Question 2 — Foundational (5 marks)**

Distinguish between combinational and sequential circuits. Give two examples of each.

**Solution**

| Combinational circuit                  | Sequential circuit                                               |
| -------------------------------------- | ---------------------------------------------------------------- |
| Output depends only on present inputs. | Output or next state depends on present inputs and stored state. |
| Does not store a previous state.       | Contains storage elements.                                       |
| Examples: adder and decoder.           | Examples: register and counter.                                  |

Other valid examples include multiplexers and comparators for combinational circuits, and latches and flip-flops for sequential circuits.

**Question 3 — Examination (8 marks)**

Explain the difference between synchronous and asynchronous sequential circuits. Discuss two timing problems associated with practical sequential-circuit design.

**Solution / marking guide**

A synchronous sequential circuit uses a clock to coordinate state changes, normally at specified active clock edges. An asynchronous sequential circuit does not use a common clock; state changes depend on input changes and the order and timing of events.

**Two timing problems include:**

1. Metastability: a storage element may temporarily fail to settle to a valid logic level when setup or hold time is violated.
2. Clock skew: the same clock edge may reach different flip-flops at different times, reducing timing margins.

Other relevant issues include propagation delay, setup time and hold time. A good answer should explain each problem rather than merely listing its name.

**Question 4 — Examination calculation (6 marks)**

A synchronous digital circuit uses a clock period of 40 ns. Calculate the clock frequency in MHz.

**Solution**

**Formula:**

\[
f=\frac{1}{T}
\]

**Convert:**

\[
T=40\times10^{-9}\,\text{s}
\]

**Substitute:**

\[
f=\frac{1}{40\times10^{-9}}
\]

\[
f=25\times10^6\,\text{Hz}
\]

\[
\boxed{f=25\,\text{MHz}}
\]

**Question 5 — Challenge (8 marks)**

A data signal generated by one clocked circuit is connected directly to a flip-flop controlled by a different clock. Explain why this may cause a problem and describe one method used to reduce the risk.

**Solution / marking guide**

The two clock domains may not have a fixed timing relationship. The data signal may change too close to the receiving flip-flop's active clock edge, violating setup or hold time. This can cause metastability.

A common method is a synchroniser, often using two or more flip-flops in series in the receiving clock domain. The first stage may become metastable, while the additional stage provides time for the signal to settle before it is used by later logic.

The synchroniser reduces the probability of metastability propagating; it does not make the probability mathematically zero.

### B. Latches and Flip-Flops

**Question 1 — Foundational (5 marks)**

Define a latch and explain the difference between transparent mode and hold mode.

**Solution**

A latch is a level-sensitive bistable storage element that stores one bit.

- Transparent mode occurs when the enable is active and the output can follow the input.
- Hold mode occurs when the enable is inactive and the output retains its previous value.

**Question 2 — Foundational (6 marks)**

State the truth table of an active-HIGH NOR SR latch and identify its forbidden input condition.

**Solution**

| S   | R   | Q(next) | Operation |
| --- | --- | ------- | --------- |
| 0   | 0   | Q       | Hold      |
| 0   | 1   | 0       | Reset     |
| 1   | 0   | 1       | Set       |
| 1   | 1   | Invalid | Forbidden |

The forbidden condition is S = R = 1 because both outputs become 0 and are no longer complementary.

**Question 3 — Examination (8 marks)**

Explain how a D latch removes the forbidden condition of the SR latch. Include its truth table.

**Solution / marking guide**

A D latch is formed by deriving the set and reset controls from a single data input and its complement:

\[
S=EnD
\]

\[
R=EnD'
\]

Since D and D' cannot both be 1 at the same time, S and R cannot both be 1 in the active-HIGH implementation.

**Truth table:**

| En  | D   | Q(next) |
| --- | --- | ------- |
| 0   | X   | Q       |
| 1   | 0   | 0       |
| 1   | 1   | 1       |

**Question 4 — Examination (8 marks)**

A D flip-flop initially stores 0. At successive rising clock edges, its D input values are 1, 0, 0, 1 and 1. Determine the output after each edge.

**Solution**

The D flip-flop copies D at each rising edge.

| Rising edge | D   | Q after edge |
| ----------- | --- | ------------ |
| Initial     | —   | 0            |
| 1           | 1   | 1            |
| 2           | 0   | 0            |
| 3           | 0   | 0            |
| 4           | 1   | 1            |
| 5           | 1   | 1            |

**Answer:** The output sequence after the five edges is 1, 0, 0, 1, 1.

**Question 5 — Challenge (10 marks)**

A JK flip-flop has an initial state of 1. The input pairs applied at five successive active clock edges are (0,0), (0,1), (1,1), (1,0) and (1,1). Determine the state after each edge and explain the operation.

**Solution**

| Edge    | J   | K   | Present Q | Next Q | Operation     |
| ------- | --- | --- | --------- | ------ | ------------- |
| Initial | —   | —   | —         | 1      | Initial state |
| 1       | 0   | 0   | 1         | 1      | Hold          |
| 2       | 0   | 1   | 1         | 0      | Reset         |
| 3       | 1   | 1   | 0         | 1      | Toggle        |
| 4       | 1   | 0   | 1         | 1      | Set           |
| 5       | 1   | 1   | 1         | 0      | Toggle        |

**Answer:** The final state is 0.

### C. Characteristic and Excitation Tables

**Question 1 — Foundational (5 marks)**

Define a characteristic table and an excitation table. State one difference between them.

**Solution**

A characteristic table gives the next state for specified flip-flop inputs and present state. An excitation table gives the input conditions required to produce a specified transition from present state to next state.

The characteristic table predicts the next state; the excitation table works backwards from the required next state to find the inputs.

**Question 2 — Foundational (5 marks)**

For a T flip-flop, state the input required for each transition:

(a) 0 to 0<br>
(b) 0 to 1<br>
(c) 1 to 0<br>
(d) 1 to 1

**Solution**

| Transition | T   |
| ---------- | --- |
| 0 to 0     | 0   |
| 0 to 1     | 1   |
| 1 to 0     | 1   |
| 1 to 1     | 0   |

**Question 3 — Examination (8 marks)**

Explain the difference among a characteristic equation, a state equation and a flip-flop input equation. Give an example of each.

**Solution**

- A characteristic equation describes the general behaviour of a flip-flop type, e.g. \(Q^+=JQ'+K'Q\).
- A state equation gives the next state of a particular circuit as a function of its present state and external inputs, e.g. \(A^+=Ax+Bx'\).
- A flip-flop input equation gives the Boolean expression applied to a particular flip-flop input, e.g. \(D_A=Ax+Bx'\).

**Question 4 — Examination (8 marks)**

A flip-flop must undergo the transition from Q = 1 to Q(next) = 0. Determine the required input conditions for D, JK and T flip-flops.

**Solution**

- D flip-flop: \(D=0\).
- JK flip-flop: \(J=X,\ K=1\).
- T flip-flop: \(T=1\).

These values are read directly from the excitation table.

**Question 5 — Challenge (10 marks)**

A two-bit state register uses D flip-flops. The required next-state equations are:

\[
A^+=A'B+X
\]

\[
B^+=AX'
\]

Write the flip-flop input equations.

**Solution**

For a D flip-flop, the D input equals the required next state.

**Therefore:**

\[
D_A=A^+=A'B+X
\]

\[
D_B=B^+=AX'
\]

These equations are the required signals connected to the D inputs of flip-flops A and B.

### D. Flip-Flop Conversion

**Question 1 — Foundational (5 marks)**

What is flip-flop conversion? State the main steps involved.

**Solution**

Flip-flop conversion is the process of using one type of flip-flop with additional logic to reproduce the behaviour of another type.

The designer writes the required characteristic equation, compares it with the available flip-flop's behaviour, derives the required input logic and verifies the result.

**Question 2 — Foundational (5 marks)**

Write the D input equation required to make a D flip-flop behave like a T flip-flop.

**Solution**

**The T characteristic equation is:**

\[
Q^+=T\oplus Q
\]

**Since a D flip-flop has \(Q^+=D\):**

\[
\boxed{D=T\oplus Q}
\]

**Question 3 — Examination (10 marks)**

Show how a D flip-flop can be made to behave like a JK flip-flop. Derive the required input equation and verify it using a table.

**Solution**

**The JK characteristic equation is:**

\[
Q^+=JQ'+K'Q
\]

**For a D flip-flop:**

\[
Q^+=D
\]

**Therefore:**

\[
\boxed{D=JQ'+K'Q}
\]

**Verification:**

| J   | K   | D   | Required JK operation |
| --- | --- | --- | --------------------- |
| 0   | 0   | Q   | Hold                  |
| 0   | 1   | 0   | Reset                 |
| 1   | 0   | 1   | Set                   |
| 1   | 1   | Q'  | Toggle                |

The D input equals the JK next-state function for all four input combinations.

**Question 4 — Examination (10 marks)**

A JK flip-flop is to be implemented using a D flip-flop and a 4-to-1 MUX. State the MUX select lines and the values connected to its four data inputs.

**Solution**

Use J and K as the two select lines.

| JK selection | Data input |
| ------------ | ---------- |
| 00           | I₀ = Q     |
| 01           | I₁ = 0     |
| 10           | I₂ = 1     |
| 11           | I₃ = Q'    |

Connect the MUX output to the D input of the D flip-flop. The MUX output then produces the required JK next state.

**Question 5 — Challenge (12 marks)**

A JK flip-flop is to be constructed using a D flip-flop, a 2-to-1 MUX and an inverter. Derive the correct MUX connections and explain why connecting I₀ = K' and I₁ = J would be incorrect when Q is the select input.

**Solution**

**The JK characteristic equation is:**

\[
Q^+=JQ'+K'Q
\]

**For a D flip-flop:**

\[
D=JQ'+K'Q
\]

**When Q = 0:**

\[
D=J
\]

**When Q = 1:**

\[
D=K'
\]

A 2-to-1 MUX selects I₀ when S = 0 and I₁ when S = 1. Therefore:

- S = Q.
- I₀ = J.
- I₁ = K'.
- The inverter receives K and produces K'.
- The MUX output connects to D.

Connecting I₀ = K' and I₁ = J would select K' when Q = 0 and J when Q = 1. That would produce the wrong next-state function.

### E. Registers and Shift Registers

**Question 1 — Foundational (5 marks)**

Define a register and state how many flip-flops are required to construct a 12-bit register.

**Solution**

A register is a group of binary storage elements used to store a multi-bit word. Each flip-flop stores one bit.

**A 12-bit register requires:**

\[
\boxed{12\text{ flip-flops}}
\]

**Question 2 — Foundational (6 marks)**

Distinguish among SISO, SIPO, PISO and PIPO shift registers.

**Solution**

| Type | Input    | Output   |
| ---- | -------- | -------- |
| SISO | Serial   | Serial   |
| SIPO | Serial   | Parallel |
| PISO | Parallel | Serial   |
| PIPO | Parallel | Parallel |

**Question 3 — Examination (8 marks)**

A 4-bit shift-right register initially contains 0000. The serial input enters the leftmost position and has the sequence 1, 0, 1, 1. Determine the contents after each clock edge.

**Solution**

| Edge    | Input | Register contents |
| ------- | ----- | ----------------- |
| Initial | —     | 0000              |
| 1       | 1     | 1000              |
| 2       | 0     | 0100              |
| 3       | 1     | 1010              |
| 4       | 1     | 1101              |

**Answer:** The final register contents are 1101.

**Question 4 — Examination (8 marks)**

Explain how a serial adder performs the addition of two binary numbers. Identify its main components.

**Solution / marking guide**

A serial adder adds two operands one bit at a time, usually beginning with the least significant bits. Its main components are two shift registers, a full adder and a carry storage flip-flop.

At each clock event, the current operand bits and stored carry are added. The sum bit is stored or shifted into a register, while the carry-out is saved for the next bit position. The process repeats until all bits have been added.

**Question 5 — Challenge (10 marks)**

A 4-bit register is loaded with 1011 using parallel loading. Explain what happens at the active clock edge and compare the operation with serial loading.

**Solution**

In parallel loading, all four input bits are captured simultaneously at the active clock edge. The register stores 1011 after that edge.

In serial loading, the bits enter one at a time through a serial input. Loading a four-bit word normally requires four clock events, assuming one bit is entered per event.

Parallel loading transfers the complete word in one loading event, while serial loading uses fewer data connections but takes multiple clock events.

### F. Counters

**Question 1 — Foundational (5 marks)**

Define a counter and state the number of states available in a 4-bit binary counter.

**Solution**

A counter is a sequential circuit that follows a prescribed sequence of states in response to clock events.

**For four flip-flops:**

\[
N=2^4=16
\]

Therefore, it has 16 possible states.

**Question 2 — Foundational (5 marks)**

State three differences between asynchronous and synchronous counters.

**Solution**

1. An asynchronous counter clocks the first flip-flop externally and uses preceding outputs to trigger later stages; a synchronous counter applies a common clock to all flip-flops.
2. An asynchronous counter has cumulative ripple delay; a synchronous counter avoids the stage-by-stage clock ripple.
3. An asynchronous counter is generally simpler; a synchronous counter requires additional logic to control toggling.

**Question 3 — Examination (8 marks)**

A 4-bit binary up-counter starts at 0000. Write the states after the first six clock pulses.

**Solution**

| Pulse | State |
| ----- | ----- |
| 0     | 0000  |
| 1     | 0001  |
| 2     | 0010  |
| 3     | 0011  |
| 4     | 0100  |
| 5     | 0101  |
| 6     | 0110  |

**Answer:** After six pulses, the counter is at 0110.

**Question 4 — Examination calculation (8 marks)**

A 6-stage ripple counter receives a 12.8 MHz clock. Calculate the output frequency of the sixth stage.

**Solution**

\[
f*{\text{out}}=\frac{f*{\text{in}}}{2^n}
\]

\[
f\_{\text{out}}=\frac{12.8\,\text{MHz}}{2^6}
\]

\[
f\_{\text{out}}=\frac{12.8}{64}\,\text{MHz}
\]

\[
\boxed{f\_{\text{out}}=0.2\,\text{MHz}=200\,\text{kHz}}
\]

**Question 5 — Challenge calculation (10 marks)**

A 5-stage ripple counter uses flip-flops with a propagation delay of 4 ns per stage. Estimate the cumulative delay through the counter. Explain why this delay limits high-frequency operation.

**Solution**

\[
t*{\text{ripple}}\approx n\,t*{pd}
\]

\[
t\_{\text{ripple}}\approx5\times4\,\text{ns}
\]

\[
\boxed{t\_{\text{ripple}}\approx20\,\text{ns}}
\]

The later stages cannot respond until the triggering transition has propagated through earlier stages. If another clock event occurs before the counter has settled, downstream logic may read an incorrect intermediate state. This limits the maximum reliable operating frequency.

## Final Revision Checklist {#t10-checklist}

Use this checklist to confirm that you understand the major learning points in Topic 10.

**Sequential Circuit Fundamentals**

- [ ] I can define a sequential circuit.
- [ ] I can explain what a state is.
- [ ] I can distinguish present state from next state.
- [ ] I can explain the role of memory and feedback.
- [ ] I can distinguish combinational and sequential circuits.
- [ ] I can compare synchronous and asynchronous circuits.

**Timing Concepts**

- [ ] I can define clock period and frequency.
- [ ] I can calculate frequency from a clock period.
- [ ] I can explain propagation delay.
- [ ] I can distinguish setup time from hold time.
- [ ] I can explain metastability.
- [ ] I can explain clock skew.

**Latches and Flip-Flops**

- [ ] I can explain the difference between a latch and a flip-flop.
- [ ] I can construct or interpret the NOR SR latch truth table.
- [ ] I can explain the forbidden condition of a NAND SR latch.
- [ ] I can explain how a D latch removes the forbidden SR condition.
- [ ] I can distinguish positive-edge and negative-edge triggering.
- [ ] I can explain master–slave operation.
- [ ] I can use the characteristic tables and equations of D, JK and T flip-flops.
- [ ] I can explain asynchronous preset and clear inputs.
- [ ] I can identify the JK race-around condition.

**Excitation and Conversion**

- [ ] I can distinguish characteristic tables from excitation tables.
- [ ] I can obtain required flip-flop inputs for a desired state transition.
- [ ] I can distinguish characteristic equations, state equations and input equations.
- [ ] I can derive a JK flip-flop using a D flip-flop.
- [ ] I can implement a T flip-flop using a D flip-flop.
- [ ] I can determine the correct MUX connections for the JK conversion.

**Registers and Shift Registers**

- [ ] I can define a register.
- [ ] I can calculate the number of patterns an n-bit register can store.
- [ ] I can explain parallel and serial loading.
- [ ] I can distinguish SISO, SIPO, PISO and PIPO.
- [ ] I can trace a shift-register sequence.
- [ ] I can explain the basic operation of a serial adder.

**Counters**

- [ ] I can define a counter.
- [ ] I can calculate the number of states in an n-bit counter.
- [ ] I can trace a binary up-counter sequence.
- [ ] I can explain asynchronous ripple-counter operation.
- [ ] I can explain frequency division.
- [ ] I can calculate approximate ripple delay.
- [ ] I can distinguish asynchronous and synchronous counters.
- [ ] I can explain the operation of a BCD decade counter.
- [ ] I can describe a ring counter.

**Source and Scope Notes**

1. The supplied topic notes and the prescribed Mano and Ciletti textbook form the basis of this document.
2. The core textbook coverage is aligned with Mano and Ciletti, Digital Design, 5th Edition, Chapter 5 (synchronous sequential logic, latches and flip-flops) and Chapter 6 (registers, shift registers and counters).
3. The source notes did not include dedicated lecturer slides for this topic. Therefore, textbook-based explanations have been used to develop concepts where the topic notes were brief.
4. The JK flip-flop MUX wiring discrepancy has been corrected using the characteristic equation and the stated MUX selection rule.
5. The description of asynchronous circuits has been clarified to avoid the misleading claim that asynchronous operation is automatically faster.
6. The ripple-counter timing calculation is presented as an approximate cumulative-delay estimate; actual circuit timing must be determined from the relevant device specifications.
