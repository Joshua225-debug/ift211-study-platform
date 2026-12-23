## 5.1 Introduction {#m5-1}

> [!source] **Mano & Ciletti, Section 5.1** · book p. 190 · PDF p. 208.

- Phones, cameras, computers and almost every electronic product can **send, receive, store, retrieve and process** binary information. This depends on components that can **store** information – that have **memory**.
- The circuits studied so far were **combinational**: the output depends **only and immediately** on the inputs; they have **no memory** of past input values.
- **Sequential circuits** act as storage elements and **have memory**: they can store, keep and later retrieve information.

## 5.2 Sequential Circuits {#m5-2}

> [!source] **Mano & Ciletti, Section 5.2** · book p. 190 · PDF p. 208.

> [!def] **Sequential circuit:** a **combinational circuit with storage elements connected to form a feedback path** (Fig. 5.1).

> [!def] **State:** the binary information stored in the storage elements at a given time.

- The circuit receives **external inputs**. Together with the **present state**, these decide the **outputs** and the **next state** of the storage elements.
- So a sequential circuit is specified by a **time sequence of inputs, outputs and internal states** – unlike combinational logic, whose outputs depend only on present inputs.

### Two types of sequential circuits

| Synchronous | Asynchronous |
|---|---|
| behaviour can be defined from its signals at **discrete instants of time** | behaviour depends on the inputs **at any instant** and on the **order** in which inputs change |
| storage elements change only at clock pulses | storage elements are **time-delay devices** (often just gate propagation delay) – a combinational circuit with feedback |
| seldom unstable; timing splits into independent steps – practical to design | may become **unstable** because of feedback; hard to design – **not covered in this book** |

### Clocked (synchronous) sequential circuits

> [!def] **Clock generator:** a timing device that provides a **clock signal** (clock, clk) – a **periodic train of clock pulses**. Storage elements are affected **only when a pulse arrives**.

- The **clock** decides **when** activity happens; the other signals decide **what** changes. E.g. a circuit that adds and stores two numbers computes the sum from the inputs and **stores it at a clock pulse**.

> [!def] **Clocked sequential circuit:** a synchronous sequential circuit that uses clock pulses to control its storage elements – the type most often met in practice.

> [!def] **Flip-flop:** the storage element used in clocked sequential circuits – a binary storage device that holds **one bit**; in a stable state its output is 0 or 1. A circuit may use many flip-flops.

**Block diagram (Fig. 5.2):**
- The **outputs** are a combinational function of the inputs and/or the flip-flop values.
- The value stored in a flip-flop at the clock pulse also depends on the inputs and/or the present flip-flop values.
- Before the pulse arrives, the combinational logic producing the next value must have **settled** – so combinational speed is critical. **Propagation delays** set the **minimum interval between clock pulses**.
- A change of state happens **only at a clock transition** (e.g. 0 → 1). Between pulses the feedback loop is effectively **broken**, because the flip-flop outputs cannot change even if their inputs do.

## 5.3 Storage Elements: Latches {#m5-3}

> [!source] **Mano & Ciletti, Section 5.3** · book p. 193 · PDF p. 211.

A storage element keeps a binary state **indefinitely** (as long as power is on) until an input tells it to switch. Types differ in the **number of inputs** and **how the inputs affect the state**.

> [!def] **Latch:** a storage element that works with **signal levels** – it is **level-sensitive**.
> **Flip-flop:** a storage element controlled by a **clock transition** – it is **edge-sensitive**.

- **Latches are the basic circuits from which all flip-flops are built.**
- Latches are useful for storing information and in asynchronous circuits, but are **not practical as storage elements in synchronous circuits**.

### SR latch with NOR gates (Fig. 5.3)

> [!def] **SR latch:** a circuit of **two cross-coupled NOR gates** (or two cross-coupled NAND gates) with inputs **S (set)** and **R (reset)**.

- **Set state:** Q = 1, Q' = 0. **Reset state:** Q = 0, Q' = 1. Q and Q' are normally complements.

| S | R | Q | Q' | |
|---|---|---|---|---|
| 1 | 0 | 1 | 0 | set |
| 0 | 0 | 1 | 0 | (after S = 1, R = 0) – stays set |
| 0 | 1 | 0 | 1 | reset |
| 0 | 0 | 0 | 1 | (after S = 0, R = 1) – stays reset |
| 1 | 1 | 0 | 0 | **forbidden** |

- Normally both inputs stay at **0**. A momentary 1 on S sets the latch; S must return to 0 before any other change. A momentary 1 on R resets it.
- With S = R = 0, the latch can be in **either** state, depending on **which input was most recently 1** – this is the memory.
- **S = R = 1** makes both outputs 0 (they are no longer complements). If both inputs then return to 0 together, the next state is **unpredictable / undefined (metastable)** – it depends on which input returns to 0 first. So **S = R = 1 is forbidden**.

### SR latch with NAND gates – the S'R' latch (Fig. 5.4)

| S | R | Q | Q' | |
|---|---|---|---|---|
| 1 | 0 | 0 | 1 | (reset) |
| 1 | 1 | 0 | 1 | (after S = 1, R = 0) |
| 0 | 1 | 1 | 0 | (set) |
| 1 | 1 | 1 | 0 | (after S = 0, R = 1) |
| 0 | 0 | 1 | 1 | **forbidden** |

- Both inputs are normally at **1**. A **0 on S sets** the latch (Q = 1); a **0 on R resets** it.
- The forbidden condition is **both inputs 0**.
- Its inputs are the complements of the NOR latch's, so it is called an **S'R' latch** (the primes show the inputs are active when 0).

### SR latch with control (enable) input (Fig. 5.5)

- The basic NAND latch plus **two extra NAND gates**; input **En** enables S and R.

| En | S | R | Next state of Q |
|---|---|---|---|
| 0 | X | X | no change |
| 1 | 0 | 0 | no change |
| 1 | 0 | 1 | Q = 0; reset state |
| 1 | 1 | 0 | Q = 1; set state |
| 1 | 1 | 1 | **indeterminate** |

- When **En = 0**, the extra NAND outputs stay at 1 (the **quiescent** condition) – the state cannot change.
- When **En = 1**, S and R can affect the latch.
- En = S = R = 1 puts the basic latch into its undefined state; when En returns to 0 the next state depends on which of S, R falls first. This makes the circuit hard to manage and it is **seldom used** – but it matters because other latches and flip-flops are built from it.

### D latch – the transparent latch (Fig. 5.6)

> [!def] **D latch:** a latch with only two inputs, **D (data)** and **En (enable)**. D goes to the S input and **D' goes to the R input**, so S and R can **never both be 1** – the indeterminate state is removed.

| En | D | Next state of Q |
|---|---|---|
| 0 | X | no change |
| 1 | 0 | Q = 0; reset state |
| 1 | 1 | Q = 1; set state |

- While **En = 0**, the circuit cannot change, whatever D is.
- D is **sampled when En = 1**: D = 1 sets Q to 1; D = 0 resets Q to 0.
- The name comes from its ability to **hold data**; it is suited to **temporary storage** of information between a unit and its environment.
- While En is asserted, **Q follows D** – there is a path from D to the output, so it is called a **transparent latch**. When En is de-asserted, the value of D at that moment is **kept** at Q until En is asserted again.
- An inverter on En makes it active-low instead of active-high.

### Graphic symbols (Fig. 5.7)

A latch is drawn as a rectangle with inputs on the left and outputs on the right; the complement output has a bubble. SR latch: S and R inside the block. **S'R' (NAND) latch:** bubbles on the inputs (set/reset with logic 0). **D latch:** D and En inside the block.

## 5.4 Storage Elements: Flip-Flops {#m5-4}

> [!source] **Mano & Ciletti, Section 5.4** · book p. 196 · PDF p. 214.

> [!def] **Trigger:** the momentary change in the control input that switches a latch or flip-flop; the transition it causes is said to **trigger** the flip-flop.

### Why latches cause problems in clocked circuits

- A D latch with pulses on its control input is triggered every time the pulse goes to 1, and **while the pulse stays at 1**, any change in D changes the output.
- A sequential circuit has a **feedback path** from flip-flop outputs back to their inputs. With latches, the new state appears **while the clock pulse is still active**; it feeds back through the combinational logic and may change the latch inputs again – so the state may **keep changing** as long as the pulse is high. This is **unreliable**.
- **Therefore the output of a latch cannot be applied (directly or through logic) to the input of the same or another latch when all are triggered by a common clock.**

> [!exam] The key to correct flip-flop operation is to **trigger it only during a signal transition** (an **edge**). A clock pulse has a **positive edge** (0 → 1) and a **negative edge** (1 → 0) (Fig. 5.8). A latch can be turned into a flip-flop in two ways:
> 1. Use **two latches** in a special arrangement that isolates the output while the input is changing (**master–slave**).
> 2. Build a flip-flop that triggers **only during a transition** of the clock and is disabled for the rest of the pulse (**edge-triggered**).

### Master–slave D flip-flop (Fig. 5.9)

- Two D latches and an inverter: the first is the **master**, the second the **slave**.
- **Clk = 0:** the inverter output is 1 → the **slave is enabled** and Q = Y (the master output). The master is disabled.
- **Clk = 1:** D is transferred into the **master**. The slave is disabled, so changes in Y cannot reach Q.
- **Clk returns to 0:** the master is disabled and isolated from D; the slave is enabled and **Y is transferred to Q**.

> [!exam] So the master–slave flip-flop: (1) its output may change **only once**, (2) the change is triggered by the **negative edge** of the clock, and (3) the change can occur only during the clock's negative level. The output is the value stored in the master **just before the negative edge**. Adding another inverter makes a version that changes on the **positive** edge.

### Edge-triggered D flip-flop (Fig. 5.10)

- Built from **three SR latches**: two respond to D and Clk; the third provides the outputs.
- **Clk = 0:** S and R of the output latch are held at 1 → the output keeps its present state.
- If **D = 0** when Clk goes to 1, **R becomes 0** → Q = 0 (reset). If D now changes while Clk = 1, R stays at 0 – the flip-flop is **locked out** and ignores further input changes. When Clk returns to 0, R goes back to 1 (quiescent) without changing Q.
- If **D = 1** when Clk goes 0 → 1, **S becomes 0** → Q = 1 (set). Changes in D while Clk = 1 have no effect.

> [!def] **Positive-edge-triggered D flip-flop:** on a **positive (0 → 1) clock transition**, the value of D is transferred to Q. A negative transition does not affect the output, and neither do changes in D while Clk is steady at 1 or 0.

### Timing parameters

| Parameter | Meaning |
|---|---|
| **Setup time** | the minimum time **before** the clock edge during which D must be held constant |
| **Hold time** | the minimum time **after** the clock edge during which D must not change |
| **Propagation delay** | the time from the triggering edge until the output settles to its new state |

### Graphic symbol (Fig. 5.11)

Like the D latch symbol, but with an arrowhead **(>)** in front of Clk – the **dynamic indicator**, showing the flip-flop responds to an **edge**. A **bubble** outside the block next to it means **negative-edge** triggering; no bubble means positive-edge.

### Other flip-flops

- The **edge-triggered D flip-flop** is the most **economical and efficient**, needing the fewest gates. Other types can be built from it with external logic. **JK and T** flip-flops are less widely used.
- A flip-flop can perform three operations: **set** to 1, **reset** to 0, or **complement** its output. The D flip-flop can only set or reset (depending on D just before the clock edge).

### JK flip-flop (Fig. 5.12)

> [!def] **JK flip-flop:** a clocked flip-flop with two inputs that performs **all three operations**: **J sets** it to 1, **K resets** it to 0, and when **both are enabled the output is complemented**.

Built from a D flip-flop and gates with **D = JQ' + K'Q**:

| J | K | D | Next clock edge |
|---|---|---|---|
| 1 | 0 | Q' + Q = 1 | **sets** Q to 1 |
| 0 | 1 | 0 | **resets** Q to 0 |
| 1 | 1 | Q' | **complements** Q |
| 0 | 0 | Q | **no change** |

### T (toggle) flip-flop (Fig. 5.13)

> [!def] **T flip-flop:** a **complementing** flip-flop. It is a JK flip-flop with **J and K tied together**: T = 0 → no change; T = 1 → the clock edge **complements** the output.

- It is useful for designing **binary counters**.
- From a D flip-flop and an XOR gate: **D = T ⊕ Q = TQ' + T'Q**. T = 0 → D = Q (no change); T = 1 → D = Q' (complement).

### Characteristic tables (Table 5.1)

> [!def] **Characteristic table:** defines a flip-flop's logical properties by giving the **next state Q(t + 1)** (after a clock edge) as a function of the **inputs** and the **present state Q(t)** (just before the edge). The clock edge is not listed but is implied between t and t + 1.

**JK flip-flop**

| J | K | Q(t + 1) | |
|---|---|---|---|
| 0 | 0 | Q(t) | no change |
| 0 | 1 | 0 | reset |
| 1 | 0 | 1 | set |
| 1 | 1 | Q'(t) | complement |

**D flip-flop**

| D | Q(t + 1) | |
|---|---|---|
| 0 | 0 | reset |
| 1 | 1 | set |

**T flip-flop**

| T | Q(t + 1) | |
|---|---|---|
| 0 | Q(t) | no change |
| 1 | Q'(t) | complement |

> [!note] The D flip-flop has **no "no-change" condition**. To keep its state you must either **disable the clock** or connect the **output back into D**, so the output circulates.

### Characteristic equations

> [!def] **Characteristic equation:** the algebraic form of the characteristic table.
> - **D flip-flop: Q(t + 1) = D**
> - **JK flip-flop: Q(t + 1) = JQ' + K'Q**
> - **T flip-flop: Q(t + 1) = T ⊕ Q = TQ' + T'Q**

### Direct (asynchronous) inputs

> [!def] **Asynchronous inputs:** inputs that force a flip-flop to a state **independently of the clock**. **Preset (direct set)** forces it to 1; **clear (direct reset)** forces it to 0.

- At power-on the flip-flops' states are unknown; direct inputs bring all flip-flops to a **known starting state** before clocked operation.
- **Fig. 5.14 – positive-edge D flip-flop with active-low asynchronous reset:** when **R = 0**, Q' is forced to 1 and Q is cleared to 0, whatever D or Clk are. Normal clocked operation resumes only when R = 1; then D is transferred to Q on every positive edge.

| R | Clk | D | Q | Q' |
|---|---|---|---|---|
| 0 | X | X | 0 | 1 |
| 1 | ↑ | 0 | 0 | 1 |
| 1 | ↑ | 1 | 1 | 0 |

- Symbol: an input marked **R** with a **bubble** (active at logic 0). A direct set uses **S**.

## 6.1 Registers {#m6-1}

> [!source] **Mano & Ciletti, Section 6.1** · book p. 255 · PDF p. 273.

- A clocked sequential circuit = flip-flops + combinational gates. Without flip-flops it is purely combinational; with flip-flops it is sequential even with no gates.
- Circuits with flip-flops are usually named by their **function** – two such are **registers** and **counters**.

> [!def] **Register:** a group of flip-flops, each sharing a **common clock** and storing **one bit**. An **n-bit register** has **n flip-flops** and stores n bits. More broadly, a register is a group of flip-flops **plus gates** that affect their operation: the flip-flops **hold** the information and the gates decide **how it is transferred** into the register.

> [!def] **Counter:** a register that goes through a **predetermined sequence of binary states**. Its gates are connected to produce that sequence.

### Simplest register (Fig. 6.1)

- **Four D flip-flops** with a common clock form a **4-bit data-storage register**. On each positive clock edge, the inputs I₃I₂I₁I₀ are transferred into A₃A₂A₁A₀. The outputs can be read at any time.
- **Clear_b** goes to the active-low reset of all four flip-flops: when it is 0, they are all **reset asynchronously** (useful before clocked operation). It must stay at 1 during normal operation.

### Register with parallel load (Fig. 6.2)

> [!def] **Loading (updating):** transferring new information into a register. If all bits are loaded at the same clock pulse, the loading is done **in parallel**.

- Synchronous systems have a **master clock generator** feeding all flip-flops – "a drum that supplies a constant beat". A separate **control signal** decides which register operation happens at each pulse.
- To keep a register's contents unchanged, you could hold the inputs constant (ties up the data bus) or block the clock with a gate. **Gating the clock is ill-advised**: it does logic with clock pulses and creates **uneven delays**, so flip-flops no longer trigger simultaneously and the system may go out of synchronism.
- The better way is to **control the D inputs** instead of the clock.
- **4-bit register with a load input (Fig. 6.2):** gates form a **two-channel MUX** in front of each D input:
  - **Load = 1:** the four external inputs are transferred into the register on the next positive edge.
  - **Load = 0:** each flip-flop's **output is fed back to its own input**, so the next edge reloads the same value – no change. This feedback is needed because a D flip-flop has no "no-change" condition.
- Clock pulses reach the flip-flops **without interruption**; the load input decides whether each pulse accepts new data.

## 6.2 Shift Registers {#m6-2}

> [!source] **Mano & Ciletti, Section 6.2** · book p. 258 · PDF p. 276.

> [!def] **Shift register:** a register that can **shift** the binary information in each cell to its **neighbouring cell** in a chosen direction. It is a **chain of flip-flops in cascade**, each output connected to the next input, with a **common clock**.

### Simplest shift register (Fig. 6.3)

- Each flip-flop's output goes to the D input of the flip-flop on its **right** – a **unidirectional** (left-to-right) shift register. Each clock pulse shifts the contents **one position right**.
- The **serial input** decides what enters the leftmost flip-flop; the **serial output** is the rightmost flip-flop's output.
- To shift only on certain pulses, the clock could be gated with an AND gate (not preferred); the preferred method recirculates each cell's output through a **two-channel MUX**.
- Practical designs also need a **reset** signal.

### Serial transfer

> [!def] **Serial mode:** information is transferred and manipulated **one bit at a time** (shifting out of the source register into the destination register). **Parallel transfer:** all bits are transferred at the same time.

**Serial transfer from register A to B (Fig. 6.4):** A's serial output (SO) → B's serial input (SI). A's SO is also connected back to A's SI so A's information is **not lost** (it circulates). B's old contents are shifted out and lost. A **shift control** enables the registers for exactly **four clock pulses (T₁–T₄)** for 4-bit registers.

**Table 6.1 – serial transfer example**

| Timing pulse | Shift register A | Shift register B |
|---|---|---|
| Initial value | 1 0 1 1 | 0 0 1 0 |
| After T₁ | 1 1 0 1 | 1 0 0 1 |
| After T₂ | 1 1 1 0 | 1 1 0 0 |
| After T₃ | 0 1 1 1 | 0 1 1 0 |
| After T₄ | 1 0 1 1 | 1 0 1 1 |

After four shifts, B holds a copy of A (1011) and A is **restored** to its original value.

> [!exam] **Serial vs parallel:** parallel operation is **faster** (all bits in one clock pulse), so computers usually work in parallel. Serial operation is **slower** (several clock cycles) but needs **fewer hardware components** – less silicon area in VLSI.

### Serial addition (Fig. 6.5)

- The two numbers are stored in **shift registers A and B**. Starting with the least significant pair, they pass **one pair at a time through a single full adder**.
- The full adder's **carry out goes into a D flip-flop**, whose output is the carry in for the next pair.
- The sum bit is shifted **into register A** as A's bits shift out, so A holds the augend and then the sum. B's serial input can load a new number while the addend shifts out.
- **Operation:** initially A = augend, B = addend, carry flip-flop cleared to 0. A's and B's serial outputs feed the full adder's x and y; Q feeds z. On each clock pulse both registers shift right, the sum bit enters A's leftmost flip-flop, and the carry goes into Q. This repeats for as many pulses as there are bits.
- Repeating with new numbers in B **accumulates** a sum of two, three or more numbers in A.

| Parallel adder (Section 4.5) | Serial adder |
|---|---|
| registers with **parallel load** | **shift** registers |
| **one full adder per bit** | **one full adder + one carry flip-flop** |
| combinational (excluding registers) | **sequential** (the carry must be stored) |

### Serial adder designed with a state table (Table 6.2)

The circuit has inputs x, y, output S, and flip-flop Q storing the carry.

| Present Q | x | y | Next Q | S | J_Q | K_Q |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | X |
| 0 | 0 | 1 | 0 | 1 | 0 | X |
| 0 | 1 | 0 | 0 | 1 | 0 | X |
| 0 | 1 | 1 | 1 | 0 | 1 | X |
| 1 | 0 | 0 | 0 | 1 | X | 1 |
| 1 | 0 | 1 | 1 | 0 | X | 0 |
| 1 | 1 | 0 | 1 | 0 | X | 0 |
| 1 | 1 | 1 | 1 | 1 | X | 0 |

- The table is the full-adder truth table, with the **input carry = present state of Q** and the **output carry = next state of Q**.
- With a **D flip-flop**, the circuit is Fig. 6.5. With a **JK flip-flop**, using the excitation table: **J_Q = xy**, **K_Q = x'y' = (x + y)'**, **S = x ⊕ y ⊕ Q** (Fig. 6.6 – three gates and a JK flip-flop).

### Universal shift register

The most general shift register has:
1. a **clear** control,
2. a **clock** input,
3. a **shift-right** control with its serial input and output,
4. a **shift-left** control with its serial input and output,
5. a **parallel-load** control with n input lines,
6. **n parallel output** lines,
7. a control state that leaves the register **unchanged**.

> [!def] **Unidirectional** shift register: shifts in one direction only. **Bidirectional:** shifts both ways. **Universal shift register:** has both shifts **and** parallel load.

**Four-bit universal shift register (Fig. 6.7):** four D flip-flops and four **4-to-1 MUXes** sharing selection inputs s₁, s₀.

**Table 6.3**

| s₁ | s₀ | Register operation |
|---|---|---|
| 0 | 0 | **no change** (each output recirculates to its own input) |
| 0 | 1 | **shift right** (serial input MSB_in enters A₃) |
| 1 | 0 | **shift left** (serial input LSB_in enters A₀) |
| 1 | 1 | **parallel load** |

Clear_b is active-low and clears all flip-flops.

### Use in communication

Sending n bits over a long distance on n parallel lines is expensive. Instead the **transmitter** loads the n bits **in parallel** into a shift register and sends them **serially** on one line (**parallel-to-serial conversion**); the **receiver** shifts them in serially and reads them out in parallel (**serial-to-parallel conversion**).

## 6.3 Ripple Counters {#m6-3}

> [!source] **Mano & Ciletti, Section 6.3** · book p. 266 · PDF p. 284.

> [!def] **Counter:** a register that goes through a **prescribed sequence of states** when input pulses are applied. The pulses may be clock pulses or come from another source, at fixed or random times.

> [!def] **Binary counter:** a counter that follows the **binary number sequence**. An **n-bit binary counter** has **n flip-flops** and counts from **0 to 2ⁿ − 1**.

| Ripple counter | Synchronous counter |
|---|---|
| a flip-flop's **output transition triggers** other flip-flops – their C inputs are **not** driven by the common clock | the C inputs of **all** flip-flops receive the **common clock** |

### Binary ripple counter

> [!def] **Binary ripple counter:** a series of **complementing flip-flops**, each output connected to the **C (clock) input of the next higher-order flip-flop**. The LSB flip-flop receives the incoming count pulses.

- A complementing flip-flop can be: a **JK with J and K tied together**, a **T flip-flop**, or a **D flip-flop with Q' connected to D**.
- **Fig. 6.8:** a 4-bit binary ripple counter (a) with T flip-flops, T = 1 permanently; (b) with D flip-flops. The **bubble** at C means they trigger on the **negative edge** – when the previous flip-flop's output goes **1 → 0**.

**Table 6.4 – binary count sequence (first nine counts)**

| A₃ | A₂ | A₁ | A₀ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |

- **A₀** is complemented with **every** count pulse. Every time **A₀ goes 1 → 0**, it complements **A₁**; every time A₁ goes 1 → 0, it complements A₂; and so on. After 15 the counter returns to 0.
- **Example 0011 → 0100:** A₀ complements (1 → 0) → triggers A₁ (1 → 0) → triggers A₂ (0 → 1). A₂'s positive transition does **not** trigger A₃. So the count passes through **0011 → 0010 → 0000 → 0100** – the flip-flops change **one at a time**, the change **ripples** through the counter.

### Binary countdown counter

> [!def] **Binary countdown counter:** a counter that **decrements** by 1 on each pulse: 15, 14, 13, … 0, then back to 15.

- The LSB is complemented on every pulse; any other bit is complemented when the **previous bit goes 0 → 1**.
- So the diagram is the same as Fig. 6.8 but with **positive-edge** flip-flops (no bubbles). With negative-edge flip-flops, connect each C input to the **complemented output** of the previous flip-flop.

### BCD ripple counter

> [!def] **Decimal counter:** a counter with **10 states** that returns to 0 after 9. It needs at least **four flip-flops**. In BCD, the state after **1001** is **0000** (Fig. 6.9).

- **Fig. 6.10** – BCD ripple counter with **JK flip-flops**, outputs **Q₁, Q₂, Q₄, Q₈** (subscripts = BCD weights). Q₁ drives the C inputs of **Q₂ and Q₈**; Q₂ drives the C input of **Q₄**. J and K are tied to 1 or to other flip-flop outputs.
- A ripple counter is an **asynchronous** sequential circuit. Its operation is explained by the conditions for each flip-flop transition (a JK flip-flop, when C goes 1 → 0: J = 1 sets, K = 1 clears, J = K = 1 complements, J = K = 0 leaves it unchanged):
  - **Q₁** changes state on **every** clock pulse.
  - **Q₂** complements every time Q₁ goes 1 → 0, **as long as Q₈ = 0**. When Q₈ = 1, Q₂ stays at 0.
  - **Q₄** complements every time Q₂ goes 1 → 0.
  - **Q₈** stays 0 as long as Q₂ or Q₄ is 0. When **both Q₂ and Q₄ are 1**, Q₈ complements when Q₁ goes 1 → 0. Q₈ is **cleared on the next** transition of Q₁.

### Decade counters in cascade

- The BCD counter is a **decade counter** (0 to 9).
- To count 0–99 you need a **two-decade** counter; 0–999 needs a **three-decade** counter (Fig. 6.11) – BCD counters **in cascade**, one per decade.
- Each decade's input comes from **Q₈ of the previous decade**: when Q₈ goes 1 → 0 (its decade goes 9 → 0), it triggers the next higher decade.

## Chapter Summary {#m10-summary}

- **Sequential circuit** = combinational circuit + storage elements in a feedback path; **state** = stored information. Synchronous (clocked) vs asynchronous.
- **Latch** = level-sensitive; **flip-flop** = edge-sensitive; latches are the building blocks of flip-flops.
- **SR (NOR) latch:** S = R = 1 forbidden. **S'R' (NAND) latch:** S = R = 0 forbidden. **SR with En:** En = S = R = 1 indeterminate. **D latch:** transparent while En = 1.
- Latches fail with a common clock because of feedback → use **master–slave** or **edge-triggered** flip-flops. Setup time, hold time, propagation delay.
- **JK:** D = JQ' + K'Q; 11 complements. **T:** J = K; D = T ⊕ Q.
- Characteristic equations: **Q⁺ = D; Q⁺ = JQ' + K'Q; Q⁺ = T ⊕ Q**. Preset/clear are asynchronous.
- **Register** = n flip-flops with common clock; parallel load via D-input MUX (don't gate the clock).
- **Shift register:** serial transfer (Table 6.1), serial adder (one full adder + carry flip-flop; J = xy, K = x'y', S = x ⊕ y ⊕ Q), universal shift register (00 hold, 01 right, 10 left, 11 load).
- **Ripple counter:** each flip-flop clocked by the previous output; countdown version; **BCD ripple counter** (Q₁, Q₂, Q₄, Q₈); decades in cascade.
