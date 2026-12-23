## 1.1 Digital Systems {#m1-1}

> [!source] **Mano & Ciletti, Section 1.1** · book p. 1 · PDF p. 19. Dr. Fasina taught this section in Class 1.

> [!def] **Digital system:** a system that works with **discrete** (separate, countable) pieces of information, stored inside it as **0s and 1s (binary)**.

### Key ideas from the book

- Digital systems are so important that the present period is called the **digital age**. They are used in communication, business transactions, traffic control, spacecraft guidance, medical treatment, weather monitoring, the Internet and many other areas. Examples: digital telephones and televisions, DVDs, digital cameras, handheld devices and computers.
- These devices have **graphical user interfaces (GUIs)**: commands look simple to the user but involve the precise execution of a sequence of complex internal instructions. Most of them have a **special-purpose digital computer embedded** inside.
- The most striking property of a digital computer is its **generality**: it follows a sequence of instructions called a **program** that works on given data, and the user can change the program or the data. So general-purpose computers can do a very wide range of information-processing tasks.
- **Discrete information:** any set restricted to a **finite number of elements**, e.g. the 10 decimal digits, the 26 letters, the 52 playing cards, the 64 squares of a chessboard.
- Early computers worked mainly with digits, which is where the word **digital** came from.
- Inside the system, discrete information is represented by physical quantities called **signals** – most commonly electrical **voltages and currents**. Electronic devices called **transistors** dominate the circuits that produce these signals.
- Most present-day systems use signals with just **two discrete values** – they are **binary**. A binary digit, a **bit**, has two values: **0 and 1**.
- Groups of bits form **binary codes**. Example: decimal digits 0–9 can be coded with 4 bits, so 7 = **0111**.

> [!exam] How a bit pattern is read depends on its code system: **(0111)₂ = 7₁₀**, which is **not** the same as **(0111)₁₀ = one hundred and eleven**. The base subscript is written only when it is needed for clarity.

- Groups of bits can also represent **symbols that are not numbers**.

> [!def] **Digital system (book's definition):** a system that **manipulates discrete elements of information represented internally in binary form**. Binary systems are the most practical today because they can be built with electronic components.

### Discrete vs continuous data

Discrete quantities either come from the **nature of the data** or are **quantized** from a continuous process.

| Discrete by nature | Quantized from a continuous process |
|---|---|
| A **payroll**: employee names (letters), social security numbers, weekly salaries and income taxes (digits), special symbols such as **$** | A research scientist observes a **continuous** process but records only **specific values** in a table |
| The values are already separate | Each number in the table becomes a discrete quantity – the data has been **quantized** |

> [!def] **Analog-to-digital converter (ADC):** a device that changes a continuous (analog) quantity into a discrete (digital) form automatically.

### The general-purpose digital computer

| Part | Job |
|---|---|
| **Memory unit** | stores programs plus input, output and intermediate data |
| **Central processing unit (CPU)** | does arithmetic and other data-processing operations given by the program |
| **Input devices** (e.g. keyboard) | put programs and data into memory |
| **Output devices** (e.g. printer) | give results to the user |
| **Communication unit** | lets the computer talk to other users, e.g. through the Internet |

- A computer can have many input and output devices.
- A computer can do **arithmetic**, **logical operations**, and can be programmed to **make decisions** based on internal and external conditions.

### Why digital devices are so common (the book's reasons)

1. **Programmability** – most digital devices are programmable. Changing the program lets the **same hardware** be used for many applications, so its development cost is spread over a wider customer base.
2. **Lower cost** – advances in digital **integrated-circuit** technology put more and more transistors on a piece of silicon, so the cost per unit falls and devices get cheaper.
3. **Speed** – equipment built with digital ICs can perform **hundreds of millions of operations per second**.
4. **Reliability** – digital systems can be made extremely reliable with **error-correcting codes**. Example: a **DVD** records video and audio without losing a single item; the code in each sample is examined before playback, and any error is automatically found and corrected.
5. **Modularity** – a digital system is an **interconnection of digital modules**. To understand each module you need basic knowledge of digital circuits and their logical function.

> [!def] **Hardware description language (HDL):** a language that looks like a programming language but describes digital circuits in **text form**. It is used to **simulate** a digital system to check it before hardware is built and, with **logic synthesis** tools, to automate the design process. (The book uses Verilog.) Badly written HDL may simulate but **cannot be synthesized**, or wastes silicon area.

### Binary concepts used in the rest of the book

| Idea | Meaning |
|---|---|
| Binary numbers | operands for calculations may be in the binary number system |
| Binary codes | other discrete elements (decimal digits, letters) are represented in binary codes |
| **Logic circuits** (digital circuits) | process data with binary logic elements (**logic gates**) using binary signals |
| **Flip-flops** | binary (two-valued) **storage elements** that store quantities |

> [!exam] 2025/2026 exam asked for **five reasons** why digital logic design is important – use the five reasons above.

## 1.8 Binary Storage and Registers {#m1-8}

> [!source] **Mano & Ciletti, Section 1.8** · book p. 27 · PDF p. 45.

Binary information in a computer must physically exist in some medium that stores individual bits.

> [!def] **Binary cell:** a device that has **two stable states** and can store **one bit** (0 or 1). Its **input** receives excitation signals that set it to one of the two states; its **output** is a physical quantity that tells the two states apart. It stores 1 in one stable state and 0 in the other.

> [!def] **Register:** a group of binary cells. A register with **n cells can store n bits**, i.e. any value with n bits.

### Key ideas from the book

- The state of a register is an **n-tuple** of 1s and 0s. Its meaning depends on how we interpret it – the same 16 bits can be a binary number or two ASCII characters.
**Book example:** a 16-bit register holds **1100001111001001**. A register with 16 cells can be in one of **2¹⁶** states, so as a binary integer it can store 0 to 2¹⁶ − 1.

| Interpretation | Content |
|---|---|
| Binary integer | **50,121** |
| Two 8-bit characters (ASCII, **even parity** in the 8th, most significant bit) | **C** (11000011) and **I** (11001001) |
| Four decimal digits in **excess-3** (4-bit groups 1100 0011 1100 1001) | **9,096** |
| Four decimal digits in **BCD** | **meaningless** – 1100 is not assigned to any decimal digit |

> [!exam] The **same bit configuration** can mean different things for different types of data – it depends on the **interpretation**.

### Register transfer

A digital system is characterised by its **registers** and the **components that process data**.

> [!def] **Register transfer:** a basic operation that transfers binary information **from one set of registers into another**. The transfer may be **direct** (register to register) or may pass through **data-processing circuits** that perform an operation.

**Fig. 1.1 – keyboard to memory:**
1. The **input unit** has a keyboard, a control circuit and an **8-cell input register**. Each key press makes the control circuit enter an 8-bit character code (**ASCII with an odd-parity bit**) into the input register.
2. The code is transferred into the **8 least significant cells** of a **32-bit processor register**; the input register is then **cleared** for the next key.
3. Before each new character is transferred, the previous characters are **shifted 8 cells to the left**.
4. After **four** characters the processor register is full, and its contents go into a **memory register**. In the figure the memory register holds **J O H N** = 01001010 01001111 11001000 11001110.

**Fig. 1.2 – binary information processing (adding two 10-bit numbers):**
- The **register** is the device most commonly used to hold data; **digital logic circuits** manipulate the bits.
- Operand 1 (0011100001) and operand 2 (0001000010) are transferred from memory registers into processor registers **R2** and **R1**.
- Digital logic circuits for binary addition put their sum into **R3**: 0001000010 + 0011100001 = **0100100011**. R3 can then be transferred back to a memory register.
- **Memory registers store** information but **cannot process** the operands; processing happens in the processor registers.

> [!note] Registers and storage cells are covered in detail later in the course (Topic 10, Memory Cells; Mano Chapters 5 and 6).

## Chapter Summary {#m1-summary}

- Digital system = discrete information in binary form; bit = 0 or 1; binary codes group bits.
- Continuous data are **quantized** (ADC).
- Computer = memory, CPU, input, output, communication.
- Digital advantages: programmability, low cost, speed, reliability, modularity. HDL describes circuits as text.
- **Binary cell** stores 1 bit; **register** = n cells = n bits; the same bits can be read as binary, ASCII, excess-3 (or be meaningless in BCD).
- **Register transfer** moves data between registers, directly or through processing circuits (Fig. 1.1 JOHN; Fig. 1.2 R1 + R2 → R3).
