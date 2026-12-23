## 7.1 Introduction {#m7-1}

> [!source] **Mano & Ciletti, Section 7.1** · book p. 299 · PDF p. 317.

> [!note] **What this topic covers in Mano.** The outline's "Memory Organization" topic matches Mano **Chapter 7**: **7.1** Introduction, **7.2** Random-Access Memory, **7.3** Memory Decoding and **7.5** Read-Only Memory. (Section 7.4, Error Detection and Correction, is under *Binary Operation Applications*. Sections 7.6 onwards – PLA, PAL, sequential PLDs and FPGAs – are not named in the course outline.)

> [!def] **Memory unit:** a device to which binary information is **transferred for storage** and from which it is **retrieved when needed** for processing. It is a **collection of cells** that can store a large quantity of binary information.

- During processing, information is moved from memory into selected **registers** in the processing unit; intermediate and final results go **back to memory**. Data from input devices is stored in memory; data for output devices is taken from memory.

### Two types of memory

| RAM – random-access memory | ROM – read-only memory |
|---|---|
| stores **new** information for later use | information is **already stored** inside |
| can **write and read** | can **only read** – the information cannot be altered by writing |

> [!def] **Memory write:** storing new information into memory. **Memory read:** transferring stored information out of memory.

### Programmable logic devices (PLDs)

> [!def] **Programmable logic device (PLD):** an integrated circuit with internal logic gates connected through electronic paths that behave like **fuses**. Initially all fuses are intact; **programming** the device means **blowing** the fuses along paths that must be removed to get the desired logic function.

- **ROM is a PLD.** Others are the **PLA** (programmable logic array), **PAL** (programmable array logic) and **FPGA** (field-programmable gate array).
- "Programming" here is a **hardware procedure** that decides which bits are inserted into the device's hardware configuration.
- CMOS FPGAs are configured by **downloading a stream of bits** that set transmission gates to make the required internal connections.
- A PLD may have hundreds to millions of gates, so a special **array logic** symbol is used (Fig. 7.1): instead of many input lines into a gate, a **single line** enters the gate, and the input lines cross it at right angles, connected through internal fuses. AND gates are drawn the same way.

## 7.2 Random-Access Memory {#m7-2}

> [!source] **Mano & Ciletti, Section 7.2** · book p. 300 · PDF p. 318.

> [!def] **Random-access memory (RAM):** a memory in which the time to transfer information to or from **any** location is **always the same** – hence "random access". (By contrast, the time to retrieve data from **magnetic tape** depends on where the data is.)

### Words and bytes

> [!def] **Word:** a group of bits that moves **in and out of storage as a unit**. It may represent a number, an instruction, alphanumeric characters or other binary-coded information.
> **Byte:** a group of **8 bits**.

- Most memories use words that are **multiples of 8 bits**: a 16-bit word = 2 bytes; a 32-bit word = 4 bytes.
- The **capacity** of a memory is usually stated as the **total number of bytes** it can store.

### Block diagram of a memory unit (Fig. 7.2)

| Lines | Purpose |
|---|---|
| **n data input lines** | the information to be stored |
| **n data output lines** | the information coming out |
| **k address lines** | select **one word** out of the 2ᵏ words |
| **Write** control | transfer data **into** memory |
| **Read** control | transfer data **out of** memory |

> [!def] **Address:** the identification number of a word, from **0 to 2ᵏ − 1**, where k is the number of address lines. An **internal decoder** accepts the k-bit address and opens the paths to the selected word.

> [!exam] **Size letters:** **K (kilo) = 2¹⁰**, **M (mega) = 2²⁰**, **G (giga) = 2³⁰**. So **64K = 2¹⁶**, **2M = 2²¹**, **4G = 2³²**. Memories range from 1,024 words (10 address bits) to 2³² words (32 address bits).

### Example: a 1K × 16 memory (Fig. 7.3)

- 1K = 1,024 = 2¹⁰ words of 16 bits (2 bytes) each → capacity **2,048 = 2K bytes**.
- Addresses run from decimal **0 to 1,023**; binary addresses have **10 bits** – the first is ten 0s, the last ten 1s (1,023 = 1111111111).

| Binary address | Decimal | Memory content |
|---|---|---|
| 0000000000 | 0 | 1011010101011101 |
| 0000000001 | 1 | 1010101110001001 |
| 0000000010 | 2 | 0000110101000110 |
| ⋮ | ⋮ | ⋮ |
| 1111111101 | 1021 | 1001110100010100 |
| 1111111110 | 1022 | 0000110100011110 |
| 1111111111 | 1023 | 1101111000100101 |

- When a word is read or written, all **16 bits** are handled **as one unit**.
- Another example: a **64K × 10** memory has **16 address bits** (64K = 2¹⁶) and 10 bits per word.

> [!exam] The number of **address bits** depends only on the **number of words**, not on the bits per word: choose k so that **2ᵏ ≥ m**, where m is the total number of words.

### Write and read operations

**To write (store) a new word:**
1. Apply the binary **address** of the desired word to the address lines.
2. Apply the **data bits** to the data input lines.
3. Activate the **write** input.

**To read a stored word:**
1. Apply the binary **address** to the address lines.
2. Activate the **read** input.

- The memory puts the selected word on the output data lines. The word's contents **do not change** after reading – the read is **nondestructive**.

**Table 7.1 – control inputs to a memory chip** (commercial chips use one input to select the chip and another to choose the operation)

| Memory enable | Read/Write | Memory operation |
|---|---|---|
| 0 | X | none |
| 1 | 0 | **write** to selected word |
| 1 | 1 | **read** from selected word |

> [!def] **Memory enable (chip select):** enables one particular chip in a multichip memory. When inactive, the chip is not selected and nothing happens; when active, **Read/Write** decides the operation.

### Timing waveforms (Fig. 7.4)

- Memory is controlled by an external device such as the **CPU**, which has its own clock. The memory has **no internal clock** – its operations are set by the control inputs.

> [!def] **Access time:** the time needed to **select a word and read it**.
> **Cycle time:** the time needed to **complete a write operation**.

- Access time and cycle time must fit within a **fixed number of CPU clock cycles**.

**Example:** CPU clock **50 MHz** → period **20 ns**. Memory access and cycle time ≤ **50 ns**. So each memory request needs at least **2½, possibly 3** clock cycles (T₁, T₂, T₃).

- **Write cycle:** the CPU supplies the address and input data at the start of T₁. Memory enable and Read/Write are activated **after the address lines are stable** (so other words are not destroyed): memory enable goes **high**, Read/Write goes **low** (write). Both stay active for at least 50 ns; address and data stay stable a short time after. The write finishes at the end of T₃; the CPU can use memory again at the next T₁.
- **Read cycle:** the CPU supplies the address; memory enable and Read/Write are both **high** (read). The memory puts the selected word on the output lines within **50 ns** of memory enable; the CPU takes the data into a register on the **negative transition of T₃**.

### Types of memories

| Random-access memory | Sequential-access memory |
|---|---|
| words are separated in space; each occupies one location | information is available **only at certain intervals of time** (e.g. magnetic disk or tape) |
| access time is **always the same** | access time is **variable** – depends on the word's position relative to the read head |

| Static RAM (SRAM) | Dynamic RAM (DRAM) |
|---|---|
| stores bits in **internal latches** | stores bits as **electric charge on capacitors** (MOS transistors) |
| information stays valid as long as **power is applied** | charge leaks away, so it must be **refreshed** – cycling through the words every few milliseconds |
| **easier to use**, **shorter** read and write cycles | **lower power** and **larger capacity** per chip |

> [!def] **Volatile memory:** loses its information when power is turned off – e.g. **CMOS RAMs, both static and dynamic**.
> **Nonvolatile memory:** keeps its information after power is removed – e.g. **magnetic disk** (data stored as direction of magnetisation) and **ROM**.

- Nonvolatile memory lets computers keep programs needed after power-on. Programs/data that cannot be altered are in **ROM**; large programs are kept on **magnetic disks** and moved into RAM as needed. Before power-off, information in RAM is transferred to disk so it is kept.

## 7.3 Memory Decoding {#m7-3}

> [!source] **Mano & Ciletti, Section 7.3** · book p. 307 · PDF p. 325.

A memory unit needs storage components **and decoding circuits** to select the word given by the address.

### Internal construction

- A RAM of **m words × n bits** contains **m × n binary storage cells** plus decoding circuits.

> [!def] **Binary cell (BC):** the basic building block of a memory – stores **one bit**. Modelled (Fig. 7.5) as an **SR latch with gates forming a D latch**; in reality an electronic circuit of **four to six transistors**. Inputs: **Select**, **Read/Write**, **Input**; one **Output**.

- **Select** enables the cell for reading or writing.
- **Read/Write = 1 → read:** a path from the latch to the output.
- **Read/Write = 0 → write:** a path from the input to the latch.
- A cell must be **very small** so that many can be packed onto a chip.

### A 4 × 4 RAM (Fig. 7.6)

- **4 words × 4 bits = 16 binary cells**. Four words need **2 address lines**, which go through a **2 × 4 decoder** to select one word.
- The decoder is enabled by **memory enable**: if 0, all decoder outputs are 0 and **no word is selected**; if 1, the address picks one of the four words.
- **Read:** the 4 bits of the selected word go through **OR gates** (drawn with array logic) to the outputs.
- **Write:** the input data goes into the 4 cells of the selected word.
- Unselected cells are **disabled** and keep their values. With memory enable = 0, all cells stay unchanged whatever Read/Write is.

> [!exam] A memory with **2ᵏ words of n bits** needs **k address lines** feeding a **k × 2ᵏ decoder**; each decoder output selects one n-bit word. Commercial RAMs may have thousands of words of 1 to 64 bits.

### Coincident (two-dimensional) decoding (Fig. 7.7)

- A decoder with k inputs and 2ᵏ outputs needs **2ᵏ AND gates with k inputs each**.
- **Idea:** arrange the cells in an array **as close to square as possible** and use **two k/2-input decoders** – one for **rows (X)**, one for **columns (Y)**. A word is selected by the **coincidence** of one X line and one Y line.

**1K-word memory:**

| | One decoder | Two decoders |
|---|---|---|
| Decoder(s) | one **10 × 1,024** | two **5 × 32** |
| AND gates | **1,024** gates, 10 inputs each | **64** gates, 5 inputs each |

- The **5 most significant** address bits go to **X**, the **5 least significant** to **Y**. 32 rows × 32 columns = 1,024 words; each intersection is a word of any number of bits.

> [!example] **Word at address 404:** 404 in 10-bit binary = **01100 10100**. So **X = 01100 = 12** and **Y = 10100 = 20**. The word is at **X decoder output 12** and **Y decoder output 20**.

### Address multiplexing (Fig. 7.8)

- An **SRAM cell** typically has **six transistors**; a **DRAM cell** has **one MOS transistor and a capacitor**, which must be refreshed.

> [!exam] **Why DRAM for large memories:** about **4 times the density** of SRAM, cost per bit **3–4 times less**, and **lower power**. This makes DRAM the preferred technology for large memories in personal computers. DRAM chips range from **64K to 256M bits**; most have a **1-bit word**, so several chips are combined for a larger word.

> [!def] **Address multiplexing:** using **one set of address pins** for both parts of the address – the **row address first, then the column address** – to reduce the number of pins and the package size.

**64K-word DRAM example:**
- Cells in **256 rows × 256 columns** = 2⁸ × 2⁸ = 2¹⁶ = 64K words; one data-in line, one data-out line, a read/write control, an **8-bit address input** and two strobes.
- **RAS (row address strobe)** enables the 8-bit **row register**; **CAS (column address strobe)** enables the 8-bit **column register**. The bar over the names means they are **active at 0**.

**Steps (16-bit address applied in two parts):**
1. Both strobes start at **1**.
2. Apply the 8-bit **row address**; drive **RAS to 0** → the row address is loaded and the row decoder selects one row.
3. After the row selection settles, **RAS returns to 1**.
4. Apply the 8-bit **column address**; drive **CAS to 0** → the column address is loaded and the column decoder is enabled.
5. Both decoders have selected the **one cell**; a read or write is performed.
6. **CAS must return to 1** before another memory operation.

## 7.5 Read-Only Memory {#m7-5}

> [!source] **Mano & Ciletti, Section 7.5** · book p. 315 · PDF p. 333.

> [!def] **Read-only memory (ROM):** a memory device in which **permanent** binary information is stored. The designer specifies the information, which is embedded in the unit as an **interconnection pattern**; it stays even when **power is turned off and on again**.

### ROM block diagram (Fig. 7.9)

- **k inputs (address)** and **n outputs (data)** – a **2ᵏ × n ROM** stores 2ᵏ words of n bits.
- **ROM has no data inputs**, because it has **no write operation**.
- ROM chips have one or more **enable** inputs and sometimes **three-state outputs**, to build large ROM arrays.

### Internal logic of a 32 × 8 ROM (Fig. 7.10)

- 32 words of 8 bits; **5 address inputs** (0–31) go into a **5 × 32 decoder**; each decoder output is one address.
- The 32 decoder outputs connect to each of **8 OR gates**; each OR gate has 32 inputs.
- **32 × 8 = 256 internal connections**, all **programmable**.

> [!exam] In general, a **2ᵏ × n ROM** has an internal **k × 2ᵏ decoder** and **n OR gates**, each with **2ᵏ inputs** connected to every decoder output.

> [!def] **Crosspoint:** a programmable intersection between two lines – like a switch that is **closed** (connected) or **open** (disconnected). A simple way: a **fuse** that normally connects the two points and is **blown** (opened) by a high-voltage pulse.

### Programming a ROM from a truth table (Table 7.3, Fig. 7.11)

**Table 7.3 – ROM truth table (partial)**

| I₄ I₃ I₂ I₁ I₀ | A₇ A₆ A₅ A₄ A₃ A₂ A₁ A₀ |
|---|---|
| 00000 | 1 0 1 1 0 1 1 0 |
| 00001 | 0 0 0 1 1 1 0 1 |
| 00010 | 1 1 0 0 0 1 0 1 |
| 00011 | 1 0 1 1 0 0 1 0 |
| ⋮ | ⋮ |
| 11100 | 0 0 0 0 1 0 0 1 |
| 11101 | 1 1 1 0 0 0 1 0 |
| 11110 | 0 1 0 0 1 0 1 0 |
| 11111 | 0 0 1 1 0 0 1 1 |

- Every **0** in the table = **no connection** (fuse blown); every **1** = a **connection**.
- **Example – address 3 stores 10110010:** the fuses between decoder output 3 and the OR gates for **A₆, A₃, A₂, A₀** (the 0s) are blown. With input 00011, only decoder output 3 is 1; it reaches the OR gates of **A₇, A₅, A₄, A₁**, so the word **10110010** appears on the outputs. (In the figure, connections are marked with × instead of a dot.)

### Combinational circuit implementation

- A **decoder generates all 2ᵏ minterms**; adding OR gates gives any combinational circuit (Section 4.9). A **ROM contains both the decoder and the OR gates** – it is a **minterm generator**.

> [!exam] Two ways to view a ROM:
> 1. A **memory unit** holding a fixed pattern of stored words.
> 2. A unit that **implements a combinational circuit** – each output is a Boolean function written as a **sum of minterms**.
> E.g. in Fig. 7.11, A₇(I₄, I₃, I₂, I₁, I₀) = Σ(0, 2, 3, …, 29).

- To design with a ROM you only need to name the ROM (IC number) and give the **truth table** – no internal logic diagram is needed.

### Example 7.1 – squaring circuit with a ROM

> [!example] **Design a combinational circuit with a ROM that takes a 3-bit number and outputs its square.**
>
> **Table 7.4**
>
> | A₂ A₁ A₀ | B₅ B₄ B₃ B₂ B₁ B₀ | Decimal |
> |---|---|---|
> | 000 | 000000 | 0 |
> | 001 | 000001 | 1 |
> | 010 | 000100 | 4 |
> | 011 | 001001 | 9 |
> | 100 | 010000 | 16 |
> | 101 | 011001 | 25 |
> | 110 | 100100 | 36 |
> | 111 | 110001 | 49 |
>
> - 3 inputs and **6 outputs** are needed.
> - **B₀ = A₀** always → no ROM needed for it.
> - **B₁ = 0** always → a known constant.
> - So only **four outputs** (B₂–B₅) come from the ROM. Minimum size: 3 inputs (8 words) × 4 outputs = an **8 × 4 ROM** (Fig. 7.12).
>
> | A₂ A₁ A₀ | B₅ B₄ B₃ B₂ |
> |---|---|
> | 000 | 0000 |
> | 001 | 0000 |
> | 010 | 0001 |
> | 011 | 0010 |
> | 100 | 0100 |
> | 101 | 0110 |
> | 110 | 1001 |
> | 111 | 1100 |

### Types of ROMs

| Type | How it is programmed | Notes |
|---|---|---|
| **Mask-programmed ROM** | by the **semiconductor company** in the last fabrication step, from the customer's truth table | costly custom mask fee – economical **only for large quantities** |
| **PROM** (programmable ROM) | by the **user** in the laboratory, using a **PROM programmer**: fuses are blown with a high-voltage pulse | arrives with all fuses intact (**all 1s**); **blown fuse = 0, intact = 1**; for small quantities; **irreversible** – once programmed it cannot be changed |
| **EPROM** (erasable PROM) | erased under **ultraviolet light** for a given time (discharges the internal floating gates) | returns to its initial state and can be **reprogrammed** |
| **EEPROM / E²PROM** (electrically erasable PROM) | erased with an **electrical signal** | can be erased **without removing it from its socket** |
| **Flash memory** | like EEPROM, with built-in circuitry to program and erase **in-circuit**, without a special programmer | erases **blocks** (e.g. 16–64 KB) at once; low power; used in phones, cameras, set-top boxes, laptops; about **10⁵ block-erase cycles** (subject to fatigue) |

> [!note] All ROM programming procedures are **hardware procedures**, even though the word "programming" is used.

### Combinational PLDs (Fig. 7.13)

> [!def] **Combinational PLD:** an IC with programmable gates divided into an **AND array** and an **OR array**, giving an **AND–OR (sum-of-products)** implementation.

| PLD | AND array | OR array | Notes |
|---|---|---|---|
| **PROM** | **fixed** (a decoder) | **programmable** | implements functions as **sum of minterms** |
| **PAL** | **programmable** | **fixed** | AND gates give the product terms; each OR gate sums them |
| **PLA** | **programmable** | **programmable** | the **most flexible**; product terms can be **shared** by any OR gate |

## Chapter Summary {#m12-summary}

- **Memory unit** = cells storing binary information. **RAM** = read and write; **ROM** = read only. ROM, PLA, PAL, FPGA are **PLDs** (programmed by blowing fuses / downloading bits).
- **Word** = bits moved as a unit; **byte** = 8 bits; capacity in bytes. **k address lines → 2ᵏ words**; choose **2ᵏ ≥ m**. K = 2¹⁰, M = 2²⁰, G = 2³⁰.
- **Write:** address → data → write. **Read:** address → read (nondestructive). Table 7.1: enable 0 = none; 1,0 = write; 1,1 = read.
- **Access time** (select and read) vs **cycle time** (complete a write); 50 MHz CPU + 50 ns memory → 3 clock cycles.
- Random vs sequential access; **SRAM** (latches, faster, easier) vs **DRAM** (capacitors, refresh, denser, cheaper, lower power); volatile vs nonvolatile.
- **Binary cell** = latch + gates; **4 × 4 RAM** with 2 × 4 decoder; **coincident decoding** (1K: two 5 × 32 decoders, 64 gates; address 404 → X = 12, Y = 20); **address multiplexing** with RAS then CAS (64K DRAM, 256 × 256).
- **ROM:** 2ᵏ × n ROM = k × 2ᵏ decoder + n OR gates of 2ᵏ inputs; programmed from a truth table (1 = connection); ROM as a minterm generator; **Example 7.1** squarer → 8 × 4 ROM.
- **ROM types:** mask, PROM, EPROM (UV), EEPROM (electrical), flash. **PLDs:** PROM (fixed AND), PAL (fixed OR), PLA (both programmable).
