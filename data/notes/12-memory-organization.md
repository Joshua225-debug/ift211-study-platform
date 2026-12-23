## Introduction and Programmable Logic Devices (Mano 7.1) {#t12-intro-pld}

> [!source] **Mano & Ciletti, Section 7.1** · book p. 299 · PDF p. 317.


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

## Memory Units and Words {#t12-memory-unit}

> [!source] **Source:** Mano & Ciletti Sections 7.1–7.3 and 7.5 (Memory and Programmable Logic), the combinational lecture note on *memory address decoding*, and the memory questions in the 2016/2017 paper (Q51–Q65 and theory Q1c). No dedicated lecturer slides for this topic were found in the uploads.

> [!def] **Memory unit:** a collection of storage cells together with the circuits needed to transfer information **into** and **out of** them.

> [!def] **Word:** a group of bits that moves in and out of memory **as a single unit**. A word may represent a number, an instruction, characters or any binary-coded information. A group of 8 bits is a **byte**.

### Block diagram of a memory unit

A memory unit has:

| Lines | Number | Purpose |
|---|---|---|
| **Address lines** | *k* | select one word out of **2ᵏ** words |
| **Data input lines** | *n* | carry the word to be stored |
| **Data output lines** | *n* | carry the word read out |
| **Control lines** | 2 | Read and Write (or Memory Enable + Read/Write) |

- Each word has an **address** from 0 to 2ᵏ − 1.
- An **internal decoder** takes the *k*-bit address and selects the word.

### Memory size notation

A memory is described as **(number of words) × (bits per word)**.

| Memory | Address bits | Bits per word | Total capacity |
|---|---|---|---|
| 1K × 16 | 10 (2¹⁰ = 1024) | 16 | 16K bits = 2K bytes |
| 64K × 10 | 16 (2¹⁶ = 65,536) | 10 | 640K bits |
| 4 × 4 | 2 | 4 | 16 bits |

> [!exam] **Capacity = M words × n bits = M·n bits.** The number of address bits *k* depends **only** on the number of words: 2ᵏ ≥ M. (2016/2017 MCQ: "A memory of M words with each word having n bits has a total capacity of … bits" → **M × n**.)

> [!example] **Test question:** *"A 3-megapixel digital camera stores an eight-bit number for the brightness of each of the primary colours (red, green, blue) in each pixel. If every bit is stored, how many pictures can be stored on a 128-megabyte card?"* Each pixel = 3 × 8 bits = **3 bytes**; one picture = 3M pixels × 3 bytes = **9 MB**; 128 MB ÷ 9 MB = 14.2 → **14 pictures** (using the same "mega" for pixels and bytes).

### More detail from Mano 7.2

#### Words and bytes

> [!def] **Word:** a group of bits that moves **in and out of storage as a unit**. It may represent a number, an instruction, alphanumeric characters or other binary-coded information.
> **Byte:** a group of **8 bits**.

- Most memories use words that are **multiples of 8 bits**: a 16-bit word = 2 bytes; a 32-bit word = 4 bytes.
- The **capacity** of a memory is usually stated as the **total number of bytes** it can store.

#### Block diagram of a memory unit (Fig. 7.2)

| Lines | Purpose |
|---|---|
| **n data input lines** | the information to be stored |
| **n data output lines** | the information coming out |
| **k address lines** | select **one word** out of the 2ᵏ words |
| **Write** control | transfer data **into** memory |
| **Read** control | transfer data **out of** memory |

> [!def] **Address:** the identification number of a word, from **0 to 2ᵏ − 1**, where k is the number of address lines. An **internal decoder** accepts the k-bit address and opens the paths to the selected word.

> [!exam] **Size letters:** **K (kilo) = 2¹⁰**, **M (mega) = 2²⁰**, **G (giga) = 2³⁰**. So **64K = 2¹⁶**, **2M = 2²¹**, **4G = 2³²**. Memories range from 1,024 words (10 address bits) to 2³² words (32 address bits).

#### Example: a 1K × 16 memory (Fig. 7.3)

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

## Read and Write Operations {#t12-read-write}

> [!def] **Write operation:** transferring a new word **into** a selected memory location. **Read operation:** transferring a stored word **out** of a selected location (the stored word is not changed – reading is non-destructive).

### Steps for a write

1. Apply the **binary address** of the word to the address lines.
2. Apply the **data bits** to the data input lines.
3. Activate the **write** input.

### Steps for a read

1. Apply the **binary address** of the word to the address lines.
2. Activate the **read** input.

### Control inputs on memory chips (Mano Table 7.1)

| Memory Enable (chip select) | Read/Write | Operation |
|---|---|---|
| 0 | X | **None** – chip not selected |
| 1 | 0 | **Write** to the selected word |
| 1 | 1 | **Read** from the selected word |

> [!exam] In this convention, a **0** on Read/Write means **write** and a **1** means **read**. The **memory enable / chip select** picks one chip in a multi-chip memory; when it is 0, **no word is selected** and nothing happens.

### Timing terms

- **Access time:** time needed to select a word and **read** it.
- **Cycle time:** time needed to complete a **write** operation.

**Example (Mano):** a CPU with a 50 MHz clock has a 20 ns period; a memory with 50 ns access/cycle time therefore needs **at least 2½ (in practice 3) clock cycles** per memory request.

### Timing waveforms in detail (Fig. 7.4)

- Memory is controlled by an external device such as the **CPU**, which has its own clock. The memory has **no internal clock** – its operations are set by the control inputs.

> [!def] **Access time:** the time needed to **select a word and read it**.
> **Cycle time:** the time needed to **complete a write operation**.

- Access time and cycle time must fit within a **fixed number of CPU clock cycles**.

**Example:** CPU clock **50 MHz** → period **20 ns**. Memory access and cycle time ≤ **50 ns**. So each memory request needs at least **2½, possibly 3** clock cycles (T₁, T₂, T₃).

- **Write cycle:** the CPU supplies the address and input data at the start of T₁. Memory enable and Read/Write are activated **after the address lines are stable** (so other words are not destroyed): memory enable goes **high**, Read/Write goes **low** (write). Both stay active for at least 50 ns; address and data stay stable a short time after. The write finishes at the end of T₃; the CPU can use memory again at the next T₁.
- **Read cycle:** the CPU supplies the address; memory enable and Read/Write are both **high** (read). The memory puts the selected word on the output lines within **50 ns** of memory enable; the CPU takes the data into a register on the **negative transition of T₃**.

## Types of Memory {#t12-types}

> [!def] **Random-Access Memory (RAM):** memory in which the time to read or write **any** location is the **same**, wherever the location is. (In contrast, data on magnetic tape takes longer to reach depending on its position.)

| Type | Meaning |
|---|---|
| **SRAM (static RAM)** | stores bits in internal **latches**; keeps data as long as power is on; fast |
| **DRAM (dynamic RAM)** | stores bits as **charge on capacitors**; must be **refreshed** periodically; denser and cheaper per bit |
| **Volatile memory** | loses its contents when power is switched off (RAM) |
| **Non-volatile memory** | keeps its contents without power (ROM, magnetic disk, flash) |
| **ROM (read-only memory)** | permanent binary information stored by the designer; only read operations; k address inputs select one of 2ᵏ words; no data inputs |

ROM variants: mask-programmed ROM, **PROM** (programmable once), **EPROM** (erasable with UV light), **EEPROM** (electrically erasable), **flash** – see the Read-Only Memory section.

### Types of memories in detail (Mano 7.2)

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

Full ROM details (types, programming, combinational use) are in the **Read-Only Memory** section below.

## Memory Cells and Internal Organisation {#t12-decoding}

> [!def] **Binary (memory) cell:** the basic storage circuit for **one bit**, usually modelled as a latch with gates that control reading and writing.

### Inputs of a binary cell (Mano Fig. 7.5)

| Input | Purpose |
|---|---|
| **Select** | enables the cell for **reading or writing** (from the address decoder) |
| **Read/Write** | decides the **type of operation**: 1 = read, 0 = write |
| **Input** | the data bit to store (during write) |
| **Output** | the stored bit (during read) |

> [!exam] **2016/2017 MCQs (D latch memory):** the **select** input is used for "enabling the cell for reading or writing"; the **read/write** input "determines the type of operation"; a **zero** on read/write signifies a **write**; a **one** signifies a **read**.

### A 4 × 4 RAM (memory decoding)

1. A **2-to-4 decoder** with a **memory enable** input decodes the 2-bit address.
2. Each decoder output selects **one word** (a row of 4 binary cells).
3. When **memory enable = 0**, all decoder outputs are 0 – **no word is selected**.
4. When **memory enable = 1**, the word whose number is on the address lines is selected, and Read/Write chooses the operation.
5. During a read, the bits of the selected word go through OR gates to the output lines.

> [!example] **2016/2017 theory Q1(c): "Describe how to construct a memory chip of 2 words where each word has 2 bits using a D latch decoder."** Use **4 D-latch cells** arranged as 2 rows (words) × 2 columns (bits). A **1-to-2 decoder** (one address bit) with an enable selects word 0 or word 1. Each cell's enable = (word select) AND (write); each cell's output is gated by (word select) AND (read) and ORed per bit column to give the 2 output lines. Data input lines go to the D inputs of both cells in the same column.

### Internal construction (Mano 7.3)

- A RAM of **m words × n bits** contains **m × n binary storage cells** plus decoding circuits.

> [!def] **Binary cell (BC):** the basic building block of a memory – stores **one bit**. Modelled (Fig. 7.5) as an **SR latch with gates forming a D latch**; in reality an electronic circuit of **four to six transistors**. Inputs: **Select**, **Read/Write**, **Input**; one **Output**.

- **Select** enables the cell for reading or writing.
- **Read/Write = 1 → read:** a path from the latch to the output.
- **Read/Write = 0 → write:** a path from the input to the latch.
- A cell must be **very small** so that many can be packed onto a chip.

### The 4 × 4 RAM in Mano's words (Fig. 7.6)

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

### Building bigger memories from chips

Several memory chips can be combined: a **decoder drives the chip-select (CS) inputs**, so the high address bits choose a chip and the low address bits choose the word inside it (see the memory address decoder in Topic 8).

## Read-Only Memory (Mano 7.5) {#t12-rom}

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

## Revision Summary {#t12-summary}

- PLDs: ROM, PLA, PAL, FPGA – programmed by blowing fuses (or downloading bits). RAM = read/write; ROM = read only.
- Coincident decoding: 1K words with two 5 × 32 decoders (64 gates); address 404 → X = 01100 (12), Y = 10100 (20). DRAM address multiplexing: RAS then CAS.
- ROM: 2ᵏ × n ROM = k × 2ᵏ decoder + n OR gates; 32 × 8 ROM has 256 programmable crosspoints; Example 7.1 squarer → 8 × 4 ROM; PROM fixed AND/programmable OR, PAL programmable AND/fixed OR, PLA both programmable.

- Memory unit = storage cells + circuits for transferring data in and out.
- *k* address lines → 2ᵏ words; capacity = words × bits per word (M·n bits).
- Write: address → data → write. Read: address → read (non-destructive).
- Memory enable 0 → no operation; 1 with R/W = 0 → write, R/W = 1 → read.
- **Access time** (read) and **cycle time** (write).
- **RAM** – same access time for every location; SRAM (latches) vs DRAM (capacitors, refresh). **ROM** – non-volatile, read only.
- Binary cell: **select** enables read/write; **read/write** decides which.
- 4 × 4 RAM: decoder + enable selects one word; coincident decoding reduces decoder size.
## Deep Study: Memory Capacity, Addressing and Decoding {#t12-deep-memory}

> [!source] **Source:** Mano & Ciletti, Sections 7.1–7.3 and 7.5, together with the uploaded memory-decoder lecture note and past-question material.

### What memory organisation means

> [!def] **Textbook-based definition — memory unit:** a collection of storage locations in which binary information is stored and from which it can be retrieved.

**Simpler definition:** memory is an organised set of places where the computer keeps bits or words so it can read them later.

A memory is described by the number of words and the number of bits in each word. If a memory has 2ᵏ addressable words, it needs k address bits because k bits can select 2ᵏ different addresses.

### Four worked examples

**Example 1 — Easy: find the number of addresses.** A memory has 5 address lines.

1. Number of address combinations = 2ᵏ.
2. Here k=5.
3. 2^5=32.

**Answer: 32 addressable locations.**

**Example 2 — Easy: calculate storage capacity.** A memory contains 16 words, each 8 bits wide.

1. Number of words = 16.
2. Bits per word = 8.
3. Total capacity = 16×8=128 bits.
4. Convert to bytes: 128/8=16 bytes.

**Answer: 128 bits or 16 bytes.**

**Example 3 — Exam style: interpret a memory organisation.** A chip is organised as 1K × 8. Find the number of words, address lines, bits and bytes.

1. 1K words = 1,024 words = 2¹⁰, so 10 address lines are required.
2. Each word is 8 bits wide.
3. Total bits = 1,024×8=8,192 bits.
4. Since 8 bits = 1 byte, capacity = 1,024 bytes = 1 KiB.

**Answer: 1,024 words; 10 address lines; 8,192 bits; 1,024 bytes (1 KiB).**

**Example 4 — Exam style: build a larger memory from chips.** Construct a 4K × 8 memory using 1K × 8 chips. How many chips are needed, and how are the address lines used?

1. Required words = 4K = 4,096; each chip stores 1K = 1,024 words.
2. Number of chips = 4,096 / 1,024 = 4.
3. Each chip has 10 address inputs because 1K = 2¹⁰.
4. The lower 10 address bits connect in parallel to all four chips.
5. The remaining two high-order address bits select which one of the four chips is enabled through a 2-to-4 decoder.
6. The eight data lines are shared, while chip enable ensures only the selected chip responds.

**Answer: four 1K × 8 chips, with 10 shared within-chip address lines and a 2-to-4 decoder using the two high-order address bits.**

### Address lines, data lines and control lines

- **Address lines** identify the location to access.
- **Data lines** carry the word being read or written.
- **Read/write control** indicates the operation.
- **Chip select/enable** activates the required memory device.

The number of address lines determines how many locations can be selected. The data width determines how many bits are transferred as one word in a normal access.

### RAM and ROM

- **RAM:** read/write memory used for data that may change during operation. In ordinary usage it is volatile, meaning its stored contents are lost when power is removed.
- **ROM:** read-only memory in the basic model, used to retain fixed or pre-programmed information. Different ROM technologies have different programming and erasure properties.

### Decoder role in memory

A decoder activates one output corresponding to an input address. In a memory, address decoding selects the word or group of cells to be accessed. A k-to-2ᵏ decoder can select one of 2ᵏ outputs for each k-bit input code.

### Capacity questions: units matter

- 1 byte = 8 bits.
- 1 KiB = 1,024 bytes; 1 MiB = 1,024 KiB.
- A notation such as 4K × 8 means 4K words, each 8 bits wide; it does not mean 4K bits total.
- Always state whether a capacity is in bits, bytes, words or addresses.
