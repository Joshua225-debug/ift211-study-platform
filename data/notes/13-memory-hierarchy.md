## Introduction and Programmable Logic Devices (Mano 7.1) {#t12-intro-pld}

**Topic 12: Memory Units and Programmable Logic Devices**

> [!note] **Scope and sources**
>
> This document expands the supplied Topic 12 notes using Mano & Ciletti, Digital Design, Sections 7.1–7.3 and 7.5, together with the memory-address-decoding material and the past-question references supplied with the notes. No dedicated lecturer slides for this topic were identified in the supplied material. The textbook provides the main technical foundation; additional explanations are included where they help clarify the concepts and calculations.

### What is a memory unit?

> [!def] **Memory unit:** an organised collection of storage locations, together with the circuits needed to transfer binary information into storage and retrieve it when required.

**A computer uses memory to hold:**

- Instructions that tell the processor what operations to perform.
- Input data waiting to be processed.
- Intermediate results produced during processing.
- Final results that may later be sent to an output device or stored permanently.

During processing, information is transferred from memory into selected registers in the processor. The processor operates on the information and may return intermediate or final results to memory.

**Simple explanation:** memory is the computer's storage area. The processor takes information from memory, works on it, and can put the result back.

### Memory read and write

> [!def] **Memory write:** storing a new word in a selected memory location.

> [!def] **Memory read:** retrieving the word already stored at a selected location.

A write changes the contents of the selected location. A normal read retrieves the stored information without changing it.

### Two broad memory categories

| RAM                                                               | ROM                                                                                               |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| In the basic computer-memory model, supports reading and writing. | In the basic model, stores information intended to be read rather than routinely rewritten.       |
| Used for data and instructions that may change during operation.  | Commonly used for firmware and other information that must remain available without normal power. |
| Ordinary main-memory RAM is volatile.                             | ROM technologies are non-volatile.                                                                |
| Examples include SRAM and DRAM.                                   | Examples include mask ROM, PROM, EPROM, EEPROM and flash.                                         |

> [!note] Important distinction: “random access” describes the ability to access locations directly with broadly similar access time. It does not, by itself, mean “volatile.” RAM is commonly volatile in computer systems, but the terms describe different properties.

### Programmable logic devices (PLDs)

> [!def] **Programmable logic device (PLD):** an integrated circuit whose internal logic connections or logic configuration can be programmed so that the device implements a required digital function.

A PLD allows a designer to implement logic functions without wiring every individual gate externally. The required connections are established by programming the device.

Early programmable devices often used fuse links. A fuse link initially provides a connection; programming applies a controlled electrical pulse to open selected links. Other technologies use different mechanisms:

- Fuse or antifuse technology: programming opens or permanently creates selected connections, depending on the device.
- EPROM/EEPROM or flash configuration: electrical charge is used to retain configuration information.
- SRAM-based FPGA: configuration bits control internal switches and routing multiplexers. The configuration is normally loaded when the device powers up.

Therefore, the description “programming means blowing fuses” is a useful explanation of some early PLDs, but it is not true of every modern PLD or FPGA.

**Common programmable logic devices include:**

- ROM: a fixed decoder structure with programmable output connections.
- PAL: programmable AND array and fixed OR array.
- PLA: programmable AND array and programmable OR array.
- FPGA: a field-programmable gate array containing configurable logic blocks, programmable interconnections and often other specialised resources.

> [!note] In this topic, programming a PLD means configuring hardware connections or logic resources. It is not the same thing as writing an ordinary software program for a general-purpose computer.

### Array-logic symbols

A large PLD may contain many logic terms and connections. Drawing every individual connection would make the circuit diagram difficult to read. An array-logic diagram therefore uses simplified symbols:

- Input lines run across or into an array.
- Product-term gates are represented by AND-array structures.
- Output functions are represented by OR-array structures.
- A marked crosspoint indicates a programmed connection; an unmarked crosspoint indicates no connection.

The exact meaning of a dot, cross or missing link depends on the diagram's notation. Always read the legend and the stated programming convention.

## Memory Units and Words {#t12-memory-unit}

### Words and bytes

> [!def] **Word:** a group of bits treated and transferred as one unit by a memory organisation or processor.

> [!def] **Byte:** a group of 8 bits.

A word can represent a number, an instruction, a character code or any other binary-coded information.

**Examples:**

- 8-bit word = 1 byte.
- 16-bit word = 2 bytes.
- 32-bit word = 4 bytes.
- 64-bit word = 8 bytes.

The word size is determined by the memory or system organisation. A word is not necessarily 8 bits.

### How a memory unit is organised

**A memory is commonly described by:**

\[
\text{Number of words}\times\text{number of bits per word}
\]

For example, a 1K × 16 memory contains 1K words, each 16 bits wide.

A memory unit normally has the following signal groups:

| Signal group      | Number            | Function                                 |
| ----------------- | ----------------- | ---------------------------------------- |
| Address lines     | \(k\)             | Select one of the memory words           |
| Data input lines  | \(n\)             | Carry the \(n\)-bit word to be written   |
| Data output lines | \(n\)             | Carry the \(n\)-bit word being read      |
| Control lines     | Depends on design | Enable the chip and select read or write |

Some memory devices use a shared bidirectional data bus rather than separate data-input and data-output pins.

### Address lines and number of words

Each address line can be either 0 or 1. Therefore, \(k\) address lines can represent:

\[
2^k
\]

different binary combinations.

If a memory has \(M\) words, the minimum number of address lines is the smallest integer \(k\) satisfying:

\[
2^k\geq M
\]

For a memory containing exactly \(2^k\) words, every possible address combination selects one word.

The addresses of a \(2^k\)-word memory range from:

\[
0\quad\text{to}\quad 2^k-1
\]

**Example:** A memory has 10 address lines.

\[
2^{10}=1024
\]

It can therefore select 1,024 words. The addresses range from 0 to 1,023.

### Memory capacity

> [!important] **Total storage capacity**
>
> \[\boxed{\text{Capacity}=\text{number of words}\times\text{bits per word}}\]

If a memory contains \(M\) words, each with \(n\) bits:

\[
C=M\times n\text{ bits}
\]

**To convert bits to bytes:**

\[
\text{Bytes}=\frac{\text{Number of bits}}{8}
\]

| Memory organisation | Number of words | Address bits | Bits per word | Total capacity            |
| ------------------- | --------------- | ------------ | ------------- | ------------------------- |
| \(1K\times16\)      | 1,024           | 10           | 16            | 16,384 bits = 2,048 bytes |
| \(64K\times10\)     | 65,536          | 16           | 10            | 655,360 bits              |
| \(4\times4\)        | 4               | 2            | 4             | 16 bits                   |
| \(2K\times8\)       | 2,048           | 11           | 8             | 16,384 bits = 2,048 bytes |

> [!exam] Common examination point: the number of address bits depends on the number of words, not on the number of bits in each word. The word width determines the number of data bits transferred in one word operation.

### Binary memory-size units

Many digital-design textbooks use the following powers-of-two convention:

| Textbook notation | Number                   |
| ----------------- | ------------------------ |
| \(1K\)            | \(2^{10}=1,024\)         |
| \(1M\)            | \(2^{20}=1,048,576\)     |
| \(1G\)            | \(2^{30}=1,073,741,824\) |

In modern technical writing, the corresponding precise binary names are KiB, MiB and GiB:

- 1 KiB = 1,024 bytes.
- 1 MiB = 1,024 KiB.
- 1 GiB = 1,024 MiB.

Decimal units (KB, MB and GB) can mean powers of 10 in some contexts. In an examination, follow the convention stated in the question or taught in the course.

### Worked example 1: a 1K × 16 memory

**Question:** Find the number of words, address lines, bits and bytes in a \(1K\times16\) memory.

**Step 1:** Convert 1K to a number of words.

\[
1K=2^{10}=1024\text{ words}
\]

**Step 2:** Find the number of address lines.

\[
2^{10}=1024
\]

Therefore, 10 address lines are required.

**Step 3:** Find the total number of bits.

\[
1024\times16=16,384\text{ bits}
\]

**Step 4:** Convert to bytes.

\[
\frac{16,384}{8}=2,048\text{ bytes}
\]

**Answer:** 1,024 words, 10 address lines, 16 bits per word, 16,384 bits or 2,048 bytes (2 KiB).

### Worked example 2: a 64K × 10 memory

**Question:** Determine the address-line requirement and total capacity of a \(64K\times10\) memory.

\[
64K=64\times1024=65,536=2^{16}\text{ words}
\]

**Address lines:**

\[
k=16
\]

**Total capacity:**

\[
65,536\times10=655,360\text{ bits}
\]

**In bytes:**

\[
655,360/8=81,920\text{ bytes}
\]

**Answer:** 16 address lines and 655,360 bits (81,920 bytes).

### Worked example 3: digital-camera storage

**Question:** A camera has 3 million pixels. Each pixel stores 8 bits for each of the red, green and blue components. How many pictures can fit on a 128-megabyte card?

**Step 1:** Find the bits used by one pixel.

\[
3\text{ colour components}\times8\text{ bits}=24\text{ bits}
\]

**Step 2:** Convert to bytes.

\[
24/8=3\text{ bytes per pixel}
\]

**Step 3:** Find the size of one picture.

\[
3,000,000\times3=9,000,000\text{ bytes}
\]

**Using decimal MB:**

\[
9,000,000\text{ bytes}=9\text{ MB}
\]

**Step 4:** Divide the card capacity by the picture size.

\[
128/9=14.22\ldots
\]

Only complete pictures can be stored, so the maximum is 14 pictures, assuming no space is used by file-system overhead, metadata or compression.

> [!note] If the question uses binary MiB rather than decimal MB, the numerical result can differ slightly. State the unit convention used.

## Read and Write Operations {#t12-read-write}

### Write operation

A write operation stores a new word in the memory location selected by the address.

**The general steps are:**

1. Place the required binary address on the address lines.
2. Place the data word on the data-input lines.
3. Select or enable the memory chip.
4. Activate the write control for the required time.
5. Ensure the address and data meet the memory's setup and hold requirements.

The selected word is updated. Other unselected words should retain their contents.

### Read operation

A read operation retrieves the word stored at the selected address.

**The general steps are:**

1. Place the required binary address on the address lines.
2. Enable the memory chip.
3. Activate the read control.
4. Allow the memory's access time to elapse.
5. Read the resulting data from the output lines.

**A normal RAM read is non-destructive:** it does not intentionally change the stored word.

### Memory enable and read/write control

The following is the control convention used in the supplied Mano table:

| Memory enable | Read/Write | Operation                          |
| ------------- | ---------- | ---------------------------------- |
| 0             | X          | No operation; chip is not selected |
| 1             | 0          | Write                              |
| 1             | 1          | Read                               |

**Here, \(X\) means “don't care”:** when the chip is disabled, the Read/Write value does not affect the operation.

> [!warning] Check the polarity of real memory pins. Some devices use active-low chip select, output enable or write enable pins. A bar over a signal name (for example, \(\overline{WE}\)) means that the signal is active when low. Do not assume every manufacturer's pin convention matches the simplified table above.

### Access time and memory cycle time

> [!def] **Access time:** the time between applying a valid address/control condition and the point at which valid data is available from the memory during a read.

> [!def] **Memory cycle time:** the minimum interval between the starts of successive memory operations of the specified type, allowing the memory to complete the previous operation and recover.

Some introductory treatments describe the cycle time in connection with completing a write. In practical memory specifications, cycle time is not simply another name for write duration; its exact definition depends on the memory device and operation.

### Worked example: memory and CPU clock

**Question:** A CPU operates at 50 MHz. A memory has an access time of 50 ns. How many CPU clock periods are needed to cover at least this access time?

**Step 1:** Calculate the CPU clock period.

\[
T=\frac{1}{f}
\]

\[
T=\frac{1}{50\times10^6}=20\times10^{-9}\text{ s}=20\text{ ns}
\]

**Step 2:** Divide the memory access time by the CPU period.

\[
\frac{50\text{ ns}}{20\text{ ns}}=2.5\text{ clock periods}
\]

**Step 3:** Determine a whole number of periods.

A design that allocates whole clock periods must allow at least 3 periods, subject to the processor's actual timing and interface requirements.

**Answer:** 2.5 clock periods mathematically; at least 3 whole CPU clock periods in the simplified example.

### Reading memory timing diagrams

A timing diagram shows how address, data and control signals change over time.

**For a write operation:**

- The address must be valid and stable before the write is accepted.
- The data input must be valid during the required write interval.
- The write control is activated.
- Address and data must remain stable for the specified hold interval.
- The memory completes the write before another operation is started, as required by its cycle-time specification.

**For a read operation:**

- The address is applied.
- The chip and read controls are activated.
- The memory decodes the address and retrieves the selected word.
- Valid data appears after the access delay.
- The receiving register samples the data at a time when it is guaranteed to be valid.

A CPU may use wait states or multiple clock periods when the memory is slower than the processor.

> [!exam] Do not confuse clock period with memory access time. The clock period is determined by the CPU clock frequency. Access time is a property of the memory and its operating conditions.

## Types of Memory {#t12-types}

### Random-access and sequential-access memory

> [!def] **Random-access memory:** memory in which any location can be selected directly, and access time is approximately independent of the location selected.

| Random access                                                | Sequential access                                                                     |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| The required location is selected directly using an address. | Information is reached in sequence or at positions that depend on the storage medium. |
| Access time is broadly independent of the selected location. | Access time can depend on where the information is located.                           |
| Examples include semiconductor RAM.                          | Traditional magnetic tape is a clear example.                                         |

A magnetic disk can support direct access to blocks, although seek and rotational delays can make access time variable. It should not be treated as identical to tape.

### Static RAM (SRAM)

> [!def] **SRAM:** a random-access memory that stores each bit using a bistable circuit, commonly a latch or flip-flop-based cell.

**Characteristics:**

- Retains its stored bit while power is supplied.
- Does not require periodic refresh in the way DRAM does.
- Usually has lower access latency than comparable DRAM.
- Uses more transistors per bit, so its cell is larger.
- Commonly used for processor caches, buffers and other high-speed storage.

An SRAM cell is commonly implemented using six transistors, although particular cell designs can differ.

### Dynamic RAM (DRAM)

> [!def] **DRAM:** a random-access memory that stores information as electrical charge in a capacitor controlled by a transistor.

**Characteristics:**

- The capacitor's charge gradually leaks away.
- Stored data must be refreshed periodically.
- A basic DRAM cell uses fewer components than a typical SRAM cell.
- Its higher cell density makes it suitable for large main-memory capacities.
- DRAM access involves additional sensing and refresh operations.

### SRAM compared with DRAM

| Feature       | SRAM                               | DRAM                      |
| ------------- | ---------------------------------- | ------------------------- |
| Basic storage | Bistable latch-like circuit        | Capacitor charge          |
| Refresh       | No periodic refresh required       | Periodic refresh required |
| Typical speed | Faster                             | Typically slower          |
| Cell size     | Larger                             | Smaller                   |
| Density       | Lower                              | Higher                    |
| Cost per bit  | Usually higher                     | Usually lower             |
| Common use    | Cache and small high-speed buffers | Main memory               |

> [!note] Avoid absolute claims such as “DRAM always consumes less power.” Power depends on capacity, technology, refresh rate, access pattern and operating conditions. The key introductory comparison is that DRAM offers higher density and lower cost per bit, at the cost of refresh and generally more complex timing.

### Volatile and non-volatile memory

> [!def] **Volatile memory:** memory that requires power to retain its stored information.

> [!def] **Non-volatile memory:** memory that retains stored information when power is removed.

**Examples:**

- SRAM and DRAM are volatile.
- ROM, flash memory and magnetic storage are non-volatile.

RAM and volatility are not exact synonyms. “RAM” refers to the access organisation and read/write capability; “volatile” describes whether data survives power loss.

### Read-only memory (ROM)

> [!def] **Read-only memory (ROM):** non-volatile memory that stores information intended to be read during normal operation. In a basic ROM model, the stored contents are fixed and there is no ordinary write operation.

**A ROM has:**

- Address inputs to select a stored word.
- Data outputs to provide the selected word.
- One or more enable inputs.
- No ordinary data-input lines for writing a new word during normal operation.

Different ROM families can be programmed or erased during manufacturing or by special procedures. Therefore, “read-only” describes its normal use, not necessarily an inability to change the contents under any circumstances.

## Memory Cells and Internal Organisation {#t12-decoding}

### Binary memory cell

> [!def] **Binary memory cell:** the basic storage element that holds one binary bit, either 0 or 1.

**A simplified memory cell has:**

- A Select input to enable the cell.
- A Read/Write control to choose the operation.
- A Data input used during a write.
- A Data output used during a read.
- An internal storage element, commonly represented by a latch in introductory diagrams.

The exact transistor-level circuit depends on the memory technology.

### Cell operation

Using the convention in the supplied Mano example:

| Select | Read/Write | Cell operation                              |
| ------ | ---------- | ------------------------------------------- |
| 0      | X          | Cell disabled; stored bit remains unchanged |
| 1      | 0          | Input data is written into the cell         |
| 1      | 1          | Stored bit is made available at the output  |

The Select input determines whether the cell is enabled. The Read/Write input determines what operation is performed while it is enabled.

### Constructing a 4 × 4 RAM

**A \(4\times4\) RAM contains:**

- 4 words.
- 4 bits per word.
- 16 binary storage cells.
- 2 address lines, because \(2^2=4\).
- A 2-to-4 decoder to select one word.

The four rows represent the four words. Each row contains four cells, one for each bit position.

**Operation:**

1. The two address bits enter the decoder.
2. The decoder activates the select line for one word.
3. During a write, the four data-input bits are stored in the four cells of the selected row.
4. During a read, the selected row's four stored bits are connected to the data outputs.
5. Unselected rows retain their stored information.

### Worked example: construct a 2-word × 2-bit memory

**Question:** Describe how to construct a memory chip with 2 words, each containing 2 bits, using D-latch cells and a decoder.

**Step 1:** Find the number of storage cells.

\[
2\text{ words}\times2\text{ bits per word}=4\text{ cells}
\]

**Step 2:** Find the address lines.

\[
2^k=2\Rightarrow k=1
\]

One address line is needed.

**Step 3:** Select the word.

Use a 1-to-2 decoder. Its two outputs select word 0 or word 1.

**Step 4:** Arrange the cells.

**Use two rows and two columns:**

- Row 0 stores the two bits of word 0.
- Row 1 stores the two bits of word 1.

**Step 5:** Connect the data inputs.

The first data-input line connects to the D input of the first bit cell in both rows; the second data-input line connects to the second bit cell in both rows. Only the selected row is enabled for writing.

**Step 6:** Connect the read paths.

Gate the output of each selected row onto the corresponding data-output line. The outputs from the two rows must not drive the same output simultaneously.

**Answer:** four D-latch storage cells arranged as two 2-bit words, a 1-to-2 decoder, two data-input lines, two data-output lines and appropriate read/write gating.

### General RAM construction

A RAM containing \(M\) words of \(n\) bits requires:

\[
M\times n
\]

binary storage cells.

If \(M=2^k\), the memory requires \(k\) address lines and a decoder with \(2^k\) word-select outputs.

Each decoder output enables one complete word containing \(n\) cells.

### Coincident (two-dimensional) decoding

A single decoder for a memory with \(2^k\) words requires \(2^k\) output terms. A two-dimensional arrangement divides the address into row and column portions.

Instead of using one large \(k\)-to-\(2^k\) decoder:

- One decoder selects a row.
- Another decoder selects a column.
- The intersection of the selected row and column identifies the required word.

For an even value of \(k\), the address can be divided into two groups of \(k/2\) bits.

### Worked example: 1K-word memory

**A 1K-word memory contains:**

\[
1K=1024=2^{10}\text{ words}
\]

It needs 10 address bits.

**Single-decoder arrangement:**

- One 10-to-1,024 decoder.
- 1,024 output terms, each representing one word selection.

**Two-dimensional arrangement:**

- Split the 10 address bits into two groups of 5.
- Use two 5-to-32 decoders.
- Arrange the words as 32 rows by 32 columns.
- The selected row and selected column identify one of the 1,024 word locations.

The two-dimensional arrangement uses 64 decoder output terms (32 from each decoder), rather than 1,024 word-select terms from a single decoder. The complete memory still needs the necessary selection and gating circuitry at the intersections.

### Worked example: address 404

**Question:** In a 1K-word memory arranged as 32 rows × 32 columns, identify the row and column for address 404.

**Convert 404 to 10-bit binary:**

\[
404=256+128+16+4
\]

\[
404\_{10}=0110010100_2
\]

**Split the address into two 5-bit groups:**

\[
01100\quad10100
\]

**Therefore:**

- Row address \(X=01100_2=12\).
- Column address \(Y=10100_2=20\).

**Answer:** row 12, column 20.

### Address multiplexing in DRAM

DRAM arrays use row and column selection. To reduce the number of physical address pins, a DRAM can use the same address pins first for the row address and then for the column address. This is called address multiplexing.

> [!def] **Address multiplexing:** using one set of address pins to carry different portions of an address at different times.

**For a 64K-word memory:**

\[
64K=2^{16}=2^8\times2^8
\]

The array can be arranged as 256 rows × 256 columns. Eight row-address bits and eight column-address bits make the full 16-bit address.

### RAS and CAS

> [!def] **RAS (Row Address Strobe):** a control signal used to capture or select the row-address portion.

> [!def] **CAS (Column Address Strobe):** a control signal used to capture or select the column-address portion.

**In the active-low convention:**

- \(\overline{RAS}\) is asserted low to capture the row address.
- \(\overline{CAS}\) is asserted low to capture the column address.

**Simplified sequence:**

1. Place the row address on the address pins.
2. Assert RAS to capture the row address.
3. Place the column address on the same pins.
4. Assert CAS to capture the column address.
5. The row and column selections identify the required memory location.
6. The memory performs the requested read or write according to its control signals and timing requirements.

Modern DRAM interfaces use more advanced command and timing protocols, but the row-then-column principle explains the introductory concept.

### Building a larger memory from smaller chips

Smaller memory chips can be combined to create a memory with more words.

**The general method is:**

- Connect the lower-order address lines to the address inputs of all chips.
- Use the higher-order address bits and a decoder to select one chip.
- Connect corresponding data lines to the system data bus.
- Ensure only the selected chip drives the shared output bus during a read.

### Worked example: build 4K × 8 from 1K × 8 chips

**Question:** How many \(1K\times8\) chips are required to construct a \(4K\times8\) memory?

**Step 1:** Divide the required number of words by the words in each chip.

\[
\frac{4K}{1K}=4
\]

Four chips are required.

**Step 2:** Find the address lines within each chip.

\[
1K=2^{10}
\]

Each chip therefore needs 10 address bits.

**Step 3:** Find the extra address bits.

\[
4K=4096=2^{12}
\]

The complete memory needs 12 address bits. Ten select the location inside a chip; the remaining two select one of the four chips.

**Step 4:** Connect the chips.

- Connect the lower 10 address bits to all four chips.
- Connect the upper 2 address bits to a 2-to-4 decoder.
- Connect the decoder outputs to the chip-select inputs.
- Share the eight data lines, ensuring only the selected chip drives the output.

**Answer:** four \(1K\times8\) chips, with 10 within-chip address lines and a 2-to-4 decoder controlled by the two high-order address bits.

## Read-Only Memory (Mano 7.5) {#t12-rom}

### What is ROM?

> [!def] **Read-only memory (ROM):** a non-volatile memory that stores a defined pattern of binary information and supplies the selected word when an address is applied.

The information is represented by an internal connection or configuration pattern. The contents remain stored when power is removed.

### ROM organisation

**A ROM is described as:**

\[
2^k\times n
\]

where:

- \(k\) is the number of address inputs.
- \(2^k\) is the number of stored words.
- \(n\) is the number of output bits per word.

**A ROM has:**

- \(k\) address inputs.
- \(n\) data outputs.
- Enable input(s), depending on the device.
- No ordinary data-input lines in the basic read-only model.

### Internal logic of a ROM

A ROM can be understood as a decoder followed by OR gates.

**For a \(32\times8\) ROM:**

- There are 32 words.
- Each word contains 8 bits.
- Five address bits are required because \(2^5=32\).
- A 5-to-32 decoder produces 32 word-select signals.
- Eight OR gates generate the eight output bits.
- The programmed connections determine which word-select signals contribute to each output.

In the textbook's simplified array model, there can be up to:

\[
32\times8=256
\]

programmable crosspoints.

### Crosspoints and programming

> [!def] **Crosspoint:** a programmable intersection between a decoder output line and an output-function line. It determines whether the selected word contributes to a particular output bit.

A programmed connection allows a decoder output to reach an OR gate. An unprogrammed connection prevents that contribution.

The exact physical meaning of a programmed or removed link depends on the technology. In a traditional fuse PROM, an intact fuse may represent a connection and a blown fuse may represent no connection. Do not assume the same physical convention applies to every ROM or FPGA technology.

### Programming a ROM from a truth table

A ROM can implement a combinational function by storing the output value for every possible input combination.

The input variables form the address. The output variables form the stored word.

**For example, with five input variables:**

- There are \(2^5=32\) possible input combinations.
- A ROM needs 32 addressable words.
- If there are eight output functions, each word is eight bits wide.
- The required ROM organisation is \(32\times8\).

For each input combination, the truth-table output is stored at the corresponding address.

### ROM as a combinational logic circuit

A decoder generates all minterms of its input variables. OR gates combine the required minterms to produce Boolean functions.

Therefore, a ROM can implement a combinational circuit:

1. Apply the circuit inputs to the ROM address pins.
2. The decoder activates the minterm corresponding to the input combination.
3. The programmed connections determine the output bits.
4. The ROM produces the required output word.

Each output can be written as a sum of minterms:

\[
F*i(I_0,I_1,\ldots,I*{k-1})=\Sigma m(\text{selected minterm indices})
\]

**A ROM is therefore both:**

- A memory that stores a fixed table of output words.
- A hardware implementation of one or more Boolean functions.

### Worked example: 32 × 8 ROM

**Question:** How many address inputs and output functions are needed for a \(32\times8\) ROM? How many crosspoints are present in the simplified full array?

**Step 1:** Find address inputs.

\[
2^k=32\Rightarrow k=5
\]

**Step 2:** Find output lines.

The word width is 8 bits, so there are eight output lines.

**Step 3:** Find the maximum number of crosspoints in the full array.

\[
32\times8=256
\]

**Answer:** 5 address inputs, 8 output lines and 256 possible programmable crosspoints in the simplified array model.

### Example 7.1: squaring circuit with a ROM

**Question:** Design a combinational circuit that accepts a 3-bit unsigned number and produces its square.

**The input is:**

\[
A=A_2A_1A_0
\]

The largest 3-bit unsigned number is 7.

\[
7^2=49
\]

**Since:**

\[
49\_{10}=110001_2
\]

six output bits are required to represent every possible square from 0 to 49.

| Input \(A_2A_1A_0\) | Decimal input | Square | Output \(B_5B_4B_3B_2B_1B_0\) |
| ------------------- | ------------- | ------ | ----------------------------- |
| 000                 | 0             | 0      | 000000                        |
| 001                 | 1             | 1      | 000001                        |
| 010                 | 2             | 4      | 000100                        |
| 011                 | 3             | 9      | 001001                        |
| 100                 | 4             | 16     | 010000                        |
| 101                 | 5             | 25     | 011001                        |
| 110                 | 6             | 36     | 100100                        |
| 111                 | 7             | 49     | 110001                        |

**Step 1:** Find the number of address inputs.

**There are three input bits, so the ROM needs:**

\[
2^3=8\text{ words}
\]

**Step 2:** Identify constant or directly available outputs.

**From the table:**

- \(B_0=A_0\), so this output can be connected directly to \(A_0\).
- \(B_1=0\) for every input, so it can be connected to logic 0.

**Step 3:** Find the ROM output width.

The remaining outputs are \(B_2,B_3,B_4,B_5\), so four ROM output bits are required.

**Answer:** an \(8\times4\) ROM is sufficient, together with a direct connection for \(B_0\) and a logic-0 connection for \(B_1\).

| \(A_2A_1A_0\) | ROM outputs \(B_5B_4B_3B_2\) |
| ------------- | ---------------------------- |
| 000           | 0000                         |
| 001           | 0000                         |
| 010           | 0001                         |
| 011           | 0010                         |
| 100           | 0100                         |
| 101           | 0110                         |
| 110           | 1001                         |
| 111           | 1100                         |

### Types of ROM

| Type                | Programming or erasing method                                                  | Important feature                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Mask-programmed ROM | Contents are established during chip manufacture using a mask.                 | Economical for large quantities of identical devices; changing the contents requires a new manufacturing process. |
| PROM                | User programs the device, commonly by permanently changing fuse links.         | Usually programmable once; programming is irreversible.                                                           |
| EPROM               | Erased using ultraviolet light in traditional EPROM devices.                   | Can be erased and programmed again; many devices must be removed from the circuit for erasure.                    |
| EEPROM              | Erased and programmed electrically.                                            | Can be updated electrically, often without removing the chip from the circuit.                                    |
| Flash memory        | A form of electrically erasable non-volatile memory, usually erased in blocks. | Widely used in USB drives, memory cards, phones, solid-state drives and embedded systems.                         |

> [!note] Flash memory is closely related to EEPROM technology. A common distinction in introductory courses is that EEPROM supports more fine-grained electrical updates, while flash generally erases larger blocks. Actual erase and write granularity depends on the device.

## Combinational Programmable Logic Devices {#t12-combinational-pld}

### AND–OR implementation

A combinational PLD can be represented by two logic arrays:

1. An AND array that generates product terms.
2. An OR array that combines product terms to form output functions.

This structure naturally implements sum-of-products (SOP) Boolean expressions.

**For example:**

\[
F=A'B+AC
\]

The AND array can generate the product terms \(A'B\) and \(AC\). The OR array combines them to produce \(F\).

### PROM, PAL and PLA comparison

| Device | AND array               | OR array     | Main characteristic                                                        |
| ------ | ----------------------- | ------------ | -------------------------------------------------------------------------- |
| PROM   | Fixed decoder structure | Programmable | Generates all minterms, then selects the required minterms for each output |
| PAL    | Programmable            | Fixed        | Programmable product terms feed fixed OR structures                        |
| PLA    | Programmable            | Programmable | Product terms can be selected and shared flexibly among outputs            |

**PROM**

**A PROM uses:**

- A fixed AND structure, normally a decoder that generates all minterms.
- A programmable OR structure that selects which minterms contribute to each output.

It is suitable when the required functions are conveniently represented by a truth table or sum of minterms.

**PAL**

**A PAL uses:**

- A programmable AND array to create selected product terms.
- A fixed OR array to combine those terms into outputs.

It is less flexible than a PLA in its product-term-to-output connections, but its structure can be simpler and efficient for many logic functions.

**PLA**

**A PLA uses:**

- A programmable AND array.
- A programmable OR array.

The designer can create only the required product terms and connect them to the required output functions. A product term may be shared by more than one output, reducing duplicated logic.

### Worked example: identify the PLD

**Question:** A device has a programmable AND array and a fixed OR array. Identify it.

**Step 1:** Check the AND array. It is programmable.

**Step 2:** Check the OR array. It is fixed.

**Step 3:** Compare with the PLD structures.

A programmable AND array and fixed OR array describe a PAL.

### Choosing between PROM, PAL and PLA

- Use the PROM model when the design is naturally expressed as a complete truth table or minterm selection.
- Use a PAL when programmable product terms and a fixed output structure are sufficient.
- Use a PLA when both product-term generation and output-term connections need flexibility.

Do not assume that one device is always best. The choice depends on the number of inputs and outputs, available product terms, sharing opportunities, device architecture and implementation constraints.

## Revision Summary {#t12-summary}

### Memory fundamentals

- A memory unit stores binary information and provides it when required.
- A word is a group of bits transferred as one unit.
- A byte contains 8 bits.
- \(k\) address lines can select \(2^k\) locations.
- Address range for \(2^k\) words: 0 to \(2^k-1\).
- Capacity = number of words × bits per word.
- Address width depends on the number of words, not the word width.

### Read and write

- Write stores new information at the selected address.
- Read retrieves the stored information.
- Access time describes the delay to obtain valid read data.
- Memory cycle time describes the minimum interval between successive memory operations, according to the device specification.
- Check active-high and active-low control conventions.

### Memory technologies

- SRAM stores bits in latch-like circuits and does not need periodic refresh.
- DRAM stores bits as capacitor charge and requires refresh.
- Volatile memory loses data when power is removed.
- Non-volatile memory retains data without power.
- ROM stores information intended to remain available for reading.

### Memory organisation

- A binary cell stores one bit.
- A decoder selects a word.
- A \(4\times4\) RAM has 16 storage cells and needs two address bits.
- Coincident decoding uses row and column decoders.
- DRAM address multiplexing presents row and column address portions at different times using RAS and CAS.
- Larger memories can be built from smaller chips using shared address/data lines and chip selection.

### ROM and PLDs

- A \(2^k\times n\) ROM has \(k\) address inputs and \(n\) output bits.
- A ROM can be viewed as a memory or as a combinational logic circuit.
- PROM: fixed AND/decoder, programmable OR.
- PAL: programmable AND, fixed OR.
- PLA: programmable AND, programmable OR.
- FPGA configuration technology varies; not every FPGA is programmed by blowing fuses.

## Examination Questions and Worked Solutions {#t12-exam-questions}

### Question 1 — Foundational: memory capacity

A memory contains 256 words, each 16 bits wide. Determine:

1. The number of address lines.
2. The total capacity in bits.
3. The total capacity in bytes.

**Solution**

**1. Address lines**

\[
256=2^8
\]

Therefore, 8 address lines are required.

**2. Capacity in bits**

\[
256\times16=4096\text{ bits}
\]

**3. Capacity in bytes**

\[
4096/8=512\text{ bytes}
\]

**Final answer:** 8 address lines, 4,096 bits and 512 bytes.

### Question 2 — Foundational: identify memory technology

State the main difference between SRAM and DRAM. Give one typical use of each.

**Solution**

SRAM stores each bit in a bistable circuit and does not require periodic refresh while power is supplied. It is fast and commonly used for processor cache.

DRAM stores each bit as charge in a capacitor. The charge leaks away, so the memory must be refreshed periodically. Its high density makes it suitable for main memory.

### Question 3 — Challenging: memory-chip expansion

A designer must construct a \(8K\times8\) memory using \(2K\times8\) memory chips.

1. How many chips are required?
2. How many address lines does each chip have?
3. How many address lines are required by the complete memory?
4. How should the address lines be connected?

**Solution**

**1. Number of chips**

\[
\frac{8K}{2K}=4\text{ chips}
\]

**2. Address lines per chip**

\[
2K=2048=2^{11}
\]

Each chip needs 11 address lines.

**3. Address lines for the complete memory**

\[
8K=8192=2^{13}
\]

The complete memory needs 13 address lines.

**4. Connections**

- Connect the lower 11 address bits to the address inputs of all four chips.
- Use the two remaining high-order address bits as inputs to a 2-to-4 decoder.
- Connect the four decoder outputs to the four chip-select inputs.
- Share the eight data lines, ensuring that only the selected chip drives the output bus.

**Final answer:** four chips, 11 address lines per chip, 13 address lines overall and a 2-to-4 chip-selection decoder.

### Question 4 — Challenging: ROM design

A combinational circuit has four input variables and three output functions. It is to be implemented using a ROM. Determine the minimum ROM organisation and the number of address combinations.

**Solution**

There are four input variables, so the number of possible input combinations is:

\[
2^4=16
\]

The ROM therefore needs 16 addressable words.

There are three output functions, so each stored word must contain three bits.

**Therefore, the minimum ROM organisation is:**

\[
\boxed{16\times3}
\]

**Final answer:** a \(16\times3\) ROM, with 16 address combinations and 3 output bits per word.

### Question 5 — Challenging: distinguish PROM, PAL and PLA

A digital designer needs a device with programmable product-term generation and programmable connections from those terms to the outputs. Which device is appropriate? Explain why it differs from a PAL and PROM.

**Solution**

The required device is a PLA.

- A PLA has a programmable AND array, allowing the required product terms to be generated.
- It also has a programmable OR array, allowing product terms to be connected flexibly to output functions.
- A PAL has a programmable AND array but a fixed OR array.
- A PROM has a fixed decoder/AND structure and a programmable OR structure.

**Final answer:** PLA, because both its AND and OR arrays are programmable.

## Common Examination Mistakes {#t12-common-mistakes}

1. Confusing words with bits. A \(1K\times8\) memory contains 1K words, not 1K bits.
2. Using the word width to calculate address lines. Address lines depend on the number of words.
3. Forgetting to convert bits into bytes. Divide the total number of bits by 8.
4. Confusing access time and cycle time. Access time concerns obtaining valid read data; cycle time concerns the minimum interval between operations.
5. Assuming all control inputs are active-high. A bar over a signal name indicates active-low operation.
6. Saying RAM always means volatile. Random access and volatility describe different properties.
7. Saying DRAM does not retain data. DRAM retains data while powered and refreshed.
8. Confusing SRAM and DRAM storage mechanisms. SRAM uses bistable circuits; DRAM uses capacitor charge.
9. Confusing the decoder with the storage cells. The decoder selects a word; the cells store the bits.
10. Mixing up PROM, PAL and PLA. Memorise which arrays are fixed and which are programmable.
11. Assuming every FPGA uses blown fuses. FPGA configuration technologies differ.
12. Forgetting chip selection when combining memory chips. Shared address lines alone do not select the correct chip.

## Final Examination Checklist {#t12-checklist}

**Before an examination, make sure you can:**

- [ ] Define a memory unit, word, byte, address and memory capacity.
- [ ] Calculate address lines from the number of words.
- [ ] Calculate total capacity in bits and bytes.
- [ ] Interpret memory organisations such as \(1K\times16\) and \(64K\times10\).
- [ ] Explain memory read and write operations.
- [ ] Distinguish access time from memory cycle time.
- [ ] Compare SRAM and DRAM.
- [ ] Distinguish volatile from non-volatile memory.
- [ ] Explain the function of a binary memory cell and an address decoder.
- [ ] Explain how a \(4\times4\) RAM is organised.
- [ ] Explain coincident decoding and solve row/column address questions.
- [ ] Explain DRAM address multiplexing, RAS and CAS.
- [ ] Construct a larger memory from smaller chips.
- [ ] Explain ROM organisation and implement a truth table using ROM.
- [ ] Compare mask ROM, PROM, EPROM, EEPROM and flash.
- [ ] Compare PROM, PAL and PLA.
- [ ] Explain at a high level how an FPGA is configured.

## Continuation Summary {#t12-continuation}

- Course: IFT 211 — Digital Logic Design.
- Topic completed: Topic 12 — Memory Units and Programmable Logic Devices.
- Main source basis: supplied Topic 12 notes; Mano & Ciletti Sections 7.1–7.3 and 7.5; memory-address-decoding note; past-question references supplied by the user.
- Lecturer material: no dedicated lecturer slides were identified in the supplied source description.
- Original structure retained: introduction/PLDs, memory units, read/write, memory types, memory cells/decoding, ROM, combinational PLDs, revision summary and deep-study material.
- Important clarifications included: random access is not the same as volatility; memory cycle time is not simply another name for write duration; real control-pin polarities vary; modern FPGA configuration is not universally fuse-based; binary and decimal memory units should not be confused.
- Next step: continue with Topic 13 when its source notes are supplied. Do not assume files from this conversation are available in a different chat or account; provide the relevant notes and this continuation summary if continuing elsewhere.
