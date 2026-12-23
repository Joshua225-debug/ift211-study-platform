## Digital Systems {#t1-digital-systems}

> [!source] **Source:** IFT 211 Class 1 recording (Dr. E. Fasina reading and explaining Mano & Ciletti, _Digital Design_, 5th ed., Section 1.1, PDF pp. 19–21) and the textbook itself.

### The digital age

The present technological period is commonly referred to as the **digital age** because digital technology has become fundamental to how information is created, processed, stored, communicated and distributed.

Digital systems have become essential in modern society because they provide efficient methods of handling information. They are used in almost every area of human activity, including education, medicine, communication, transportation, business, scientific research and entertainment.

- **Where digital systems are used:**
  1. **Communication:** Mobile phones, computers, email systems and the Internet use digital systems to transmit and receive information.
  2. **Business transactions:** Banking systems, automated payment platforms, point-of-sale terminals and online shopping platforms process financial information digitally.
  3. **Traffic control:** Digital systems control traffic lights, monitor road conditions and coordinate transportation systems.
  4. **Spacecraft guidance:** Computers process information from sensors and make calculations required to control spacecraft.
  5. **Medical treatment:** Digital equipment such as patient monitors, digital scanners and diagnostic machines processes medical information.
  6. **Weather monitoring:** Computers process information collected from weather sensors and satellites to produce weather forecasts.
  7. **Scientific research:** Digital systems collect, process, analyse and store experimental data.
  8. **Industrial applications:** Automated machines use digital controllers to monitor and regulate manufacturing processes.

- **Everyday digital devices:** Digital telephones, digital televisions, digital versatile discs (DVDs), digital cameras, handheld devices, portable media players (e.g. iPod Touch) and digital computers.

- These devices commonly have **graphical user interfaces (GUIs)**.

> [!def] **Graphical User Interface (GUI):** A graphical user interface is a type of user interface that allows a person to interact with a computer or digital device through graphical elements such as icons, menus, windows and buttons rather than entering every instruction directly through commands.

**Simpler definition:** A GUI is the visual part of a computer or device that allows users to operate it by clicking, touching or selecting things on the screen.

**Detailed explanation:**

A GUI makes computer operation easier because users do not need to understand all the complicated instructions taking place inside the computer.

For example, when you click the icon of a web browser:

1. You provide an instruction through the GUI.
2. The computer interprets the instruction.
3. The operating system and processor execute the necessary operations.
4. The browser application is loaded.
5. The browser window appears on the screen.

An operation that looks simple to the user may require the precise execution of several complex internal instructions.

- Most, if not all, of these devices have a **special-purpose digital computer embedded** inside them.

> [!def] **Embedded Computer:** A computer incorporated into another device to perform specific control or processing functions within that device.

**Simpler definition:** An embedded computer is a small computer built into another machine to help it perform its particular job.

**Examples:**

- A washing machine uses an embedded computer to control washing cycles.
- A digital camera uses an embedded computer to process images.
- A microwave oven uses an embedded computer to control heating time and other operations.
- A car uses embedded computers to monitor and control different vehicle functions.

**Important distinction:**

An embedded computer is generally designed for a particular device or application, while a general-purpose computer can perform many different tasks depending on the programs it executes.

### Generality of the digital computer

> [!def] **Program:** A sequence of instructions that the computer follows, operating on given data.

**Simpler definition:** A program is a set of instructions that tells a computer what to do and how to do it.

**Detailed explanation:**

A computer does not independently decide what task to perform. It executes instructions provided through a program.

A program contains instructions that specify the operations to be performed on particular data.

For example, consider a computer program designed to calculate the average of three examination scores.

The input data may be:

- Score 1 = 70
- Score 2 = 80
- Score 3 = 90

The program contains instructions to:

1. Receive the three scores.
2. Add the scores together.
3. Divide the total by three.
4. Display the result.

\[
\text{Average}=\frac{70+80+90}{3}=80
\]

The computer follows the instructions in the program to produce the result.

- The **most striking property** of the digital computer is its **generality**.
- It follows a **program** that works on given **data**, and the user can **specify and change** the program or the data for a particular need.
- Because of this **flexibility**, general-purpose digital computers can perform a wide variety of information-processing tasks across a wide spectrum of applications.

> [!def] **Generality of a Digital Computer:** The ability of a digital computer to perform different types of information-processing tasks by executing different programs on supplied data.

**Simpler definition:** Generality means that the same computer can perform many different tasks simply by changing the program or the data.

**Detailed explanation:**

The generality of a digital computer distinguishes it from a machine designed to perform only one fixed operation.

For example, the same laptop can be used to:

- Perform mathematical calculations.
- Write documents.
- Browse the Internet.
- Edit photographs.
- Play games.
- Develop software.
- Analyse scientific data.

The physical computer remains essentially the same. What changes is the program being executed and the data being processed.

**Why generality is important:**

1. **Flexibility:** One computer can perform many different tasks.
2. **Reduced cost:** Users do not need separate computers for every application.
3. **Adaptability:** New applications can be introduced by installing or developing new programs.
4. **Efficiency:** Existing hardware resources can be reused for different purposes.

**Important distinction:**

- Hardware refers to the physical components of a computer.
- Software refers to the programs and instructions that control the hardware.
- Data refers to the information that the computer processes.

The generality of a digital computer comes largely from its ability to execute different programs using the same underlying hardware.

### Discrete information

> [!def] **Discrete information:** Information in any set that is restricted to a **finite number of elements**. In simple words, a discrete quantity can take only a limited, countable set of separate values.

**Simpler definition:** Discrete information consists of separate, distinguishable values rather than a continuously changing range of values.

**Detailed explanation:**

A digital system must represent information in a form that its electronic circuits can process.

One important characteristic of digital systems is their ability to represent and manipulate discrete elements of information.

A discrete set contains distinguishable elements. These elements can be identified individually and represented using symbols or codes.

For example, the decimal number system contains ten different digits. These digits are:

\[
\{0,1,2,3,4,5,6,7,8,9\}
\]

Each digit is a separate element of the set.

| Discrete set (book's examples) | Number of elements |
| ------------------------------ | -----------------: |
| Decimal digits                 |                 10 |
| Letters of the alphabet        |                 26 |
| Playing cards                  |                 52 |
| Squares of a chessboard        |                 64 |

**Explanation of the examples:**

1. **Decimal digits:** There are ten distinct symbols, from 0 to 9.
2. **Letters of the alphabet:** The English alphabet has 26 distinct letters.
3. **Playing cards:** A standard deck contains 52 cards, with each card representing a distinct element.
4. **Chessboard:** A standard chessboard contains 64 individual squares.

- One key characteristic of digital systems is their ability to **represent and manipulate discrete elements of information**.
- **Where the word "digital" came from:** Early digital computers were used for **numeric computations**, and the discrete elements they handled were the **digits**. From this use came the term **digital computer**.

**Further explanation:**

Digital systems are not restricted to processing numerical information.

They can also process:

- Letters of the alphabet.
- Punctuation marks.
- Mathematical symbols.
- Images.
- Audio information.
- Instructions.
- Other forms of encoded information.

All these forms of information can be represented using groups of binary digits.

**Important note:**

The textbook's definition describes a finite set of elements. In broader mathematical usage, a discrete set may also be countably infinite. For this introductory discussion, focus on the textbook's finite-set examples.

### Signals, transistors and bits

> [!def] **Signals:** Physical quantities that represent discrete elements of information inside a digital system. **Electrical signals – voltages and currents – are the most common.**

**Simpler definition:** A signal is a physical quantity used to carry information from one part of a system to another.

**Detailed explanation:**

Information inside a digital electronic system must be represented physically so that electronic components can process it.

The most common physical quantities used for this purpose are electrical voltages and currents.

For example, a digital circuit may use one voltage range to represent binary 0 and another voltage range to represent binary 1.

A signal therefore acts as a carrier of information.

- Electronic devices called **transistors** dominate (predominate in) the circuits that implement these signals.
- Most present-day electronic digital systems use signals with **just two discrete values**, so they are said to be **binary**.

> [!def] **Transistor:** An electronic semiconductor device that can be used to control electrical current and voltage, and can operate as an electronic switch or amplifier.

**Simpler definition:** A transistor is a tiny electronic component that can control the flow of electricity and act like an ON/OFF switch.

**Detailed explanation:**

Transistors are fundamental building blocks of modern digital circuits.

In digital systems, transistors are commonly arranged to perform switching operations.

They can operate in two distinguishable conditions:

- **ON condition:** Corresponds to one logical state.
- **OFF condition:** Corresponds to another logical state.

These two conditions can be used to represent binary information.

Millions or billions of transistors can be integrated into a single integrated circuit to perform complex digital operations.

> [!def] **Bit (binary digit):** A digit with two values, **0 and 1**.

**Simpler definition:** A bit is the smallest basic unit of digital information and can have only one of two possible values: 0 or 1.

**Detailed explanation:**

The word bit comes from the expression _binary digit_.

A bit can represent two possible conditions:

- 0 – one binary state.
- 1 – the other binary state.

For example:

| Bit | Possible interpretation |
| --- | ----------------------- |
| 0   | OFF                     |
| 1   | ON                      |

This interpretation is common in digital electronic circuits, although the actual physical voltage assigned to each logical state depends on the circuit technology.

**Important:**

A bit represents only one binary digit. Several bits can be combined to represent a larger amount of information.

| Number of bits | Number of possible combinations |
| -------------- | ------------------------------: |
| 1 bit          |                               2 |
| 2 bits         |                               4 |
| 3 bits         |                               8 |
| 4 bits         |                              16 |
| 8 bits         |                             256 |

The number of possible combinations for n bits is:

\[
N=2^n
\]

Where:

- N = number of possible combinations.
- n = number of bits.

**Worked Example 1:**

How many different combinations can be represented using 5 bits?

**Solution:**

Given:

\[
n=5
\]

Using:

\[
N=2^n
\]

Substitute:

\[
N=2^5
\]

\[
N=32
\]

**Answer: 32 different combinations.**

> [!def] **Binary code:** A group of bits used to represent discrete elements of information. Example: the decimal digits 0 to 9 are represented with a four-bit code, so **7 is represented by 0111**.

**Simpler definition:** A binary code is an arrangement of 0s and 1s used to represent information such as numbers, letters and symbols.

**Detailed explanation:**

A binary code provides a method of converting information into a form that a digital system can understand.

Different binary codes are designed for different purposes.

For example, a four-bit code can represent the ten decimal digits from 0 to 9.

Since four bits can represent:

\[
2^4=16
\]

different combinations, there are enough combinations to represent all ten decimal digits.

In Binary-Coded Decimal (BCD), each decimal digit is represented separately using four bits.

Examples:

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

**Important:** BCD is not the same as ordinary binary representation of an entire decimal number.

For example:

\[
25\_{10}=11001_2
\]

But the BCD representation of 25 is:

\[
0010\ 0101
\]

This is because BCD represents each decimal digit independently.

### How a bit pattern is interpreted

- How a pattern of bits is read as a number depends on the **code system** it belongs to.
- To show the difference, the base is written as a subscript.

A sequence of digits does not have a complete numerical meaning until its number system or code is known.

For example:

| Written as | Read in        | Value                      |
| ---------- | -------------- | -------------------------- |
| (0111)₂    | Binary system  | **7** in decimal           |
| (0111)₁₀   | Decimal system | **One hundred and eleven** |

> [!exam] **0111₂ = 7₁₀, which is not the same as 0111₁₀ (one hundred and eleven).** The base subscript is used only when it is needed for clarity.

**Further explanation:**

The subscript indicates the number base being used.

In the binary system, only two digits are allowed:

\[
0,\ 1
\]

In the decimal system, ten digits are allowed:

\[
0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9
\]

Therefore, the same sequence of symbols can represent different numerical values depending on the base.

**Example: Convert 0111₂ to decimal.**

Each binary digit is multiplied by its corresponding power of 2.

\[
0111_2
\]

\[
=(0\times2^3)+(1\times2^2)+(1\times2^1)+(1\times2^0)
\]

\[
=0+4+2+1
\]

\[
=7\_{10}
\]

**Answer:**

\[
0111*2=7*{10}
\]

- Groups of bits can also be made to represent **discrete symbols that are not numbers** (letters, special symbols, etc.), which are then used to build the system in digital format.

For example, ASCII is a character-encoding standard that assigns numerical codes to letters, digits and other characters.

The uppercase letter A is represented in 8-bit ASCII as:

\[
01000001
\]

This demonstrates that binary patterns can represent characters and not just numerical quantities.

> [!def] **Digital system (book definition):** A system that **manipulates discrete elements of information represented internally in binary form**.

**Simpler definition:** A digital system is an electronic system that processes, stores or manipulates information represented using binary digits (0 and 1).

**Detailed explanation:**

A digital system receives information, converts or encodes it into a suitable representation, processes it using digital circuits and produces an output.

The system operates using binary information because its electronic components can reliably distinguish between two logical states.

Examples include:

1. Digital computers.
2. Digital calculators.
3. Mobile phones.
4. Digital watches.
5. Digital cameras.
6. Automated control systems.

**Main characteristics of a digital system:**

- It manipulates discrete information.
- It commonly uses binary representation.
- It uses electronic components such as transistors and logic gates.
- It can store information in memory.
- It can perform arithmetic and logical operations.
- It can be designed to perform specific or general-purpose tasks.

- **Why binary?** In today's technology, binary systems are the **most practical**, because they can be **implemented with electronic components**.

**Why binary representation is preferred:**

1. Electronic circuits can conveniently distinguish between two electrical states.
2. Binary systems are less affected by small electrical disturbances when suitable voltage margins are used.
3. Binary information can be processed using simple switching circuits.
4. Binary values can be stored using electronic storage elements.
5. Complex digital operations can be constructed by combining simple binary logic circuits.

### Discrete vs continuous (quantized) information

Discrete quantities of information either **come from the nature of the data** being processed, or are **quantized from a continuous process**.

There are two important ways information can become discrete:

1. It may be inherently discrete.
2. It may originate from a continuous physical process and then be converted into discrete values.

| Inherently discrete                                                                                                          | Quantized from a continuous process                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| A **payroll schedule** – employee names, social security numbers, weekly salaries, income taxes.                             | A **research scientist** observes a continuous process but records only **specific quantities in tabular form**. |
| A paycheck is processed with discrete values: **letters** (names), **digits** (salary), **special symbols** (such as **$**). | The scientist is **quantizing** the continuous data – each number in the table becomes a discrete quantity.      |

**1. Inherently discrete information**

> [!def] **Inherently discrete information:** Information that naturally consists of separate and distinguishable values rather than a continuously varying quantity.

**Simpler definition:** Information that is already made up of separate values.

**Example:**

Consider a university examination record.

A student's record may contain:

- Student name.
- Matriculation number.
- Course code.
- Examination score.
- Grade.

These are represented using separate letters, digits and symbols.

The information is naturally represented as distinct items.

**2. Continuous information**

> [!def] **Continuous information:** Information represented by a quantity that can vary continuously over a range of possible values.

**Simpler definition:** Information that can take any value within a particular range.

**Examples:**

- Temperature.
- Sound intensity.
- Air pressure.
- Electrical voltage.
- Time.
- Speed.

For example, temperature may change from 25°C to 26°C through many intermediate values.

It may pass through:

\[
25.1,\ 25.2,\ 25.3,\ 25.4,\ldots
\]

Unlike a discrete quantity, a continuous quantity is not naturally restricted to a fixed set of separate values.

**3. Quantization**

> [!def] **Quantization:** The process of assigning a continuous measured value to one of a finite number of available discrete levels.

**Simpler definition:** Quantization means converting a continuous measurement into one of a limited number of available values.

**Detailed explanation:**

A digital system cannot directly represent every possible value of a continuous quantity using a finite number of bits.

Therefore, the measured value is assigned to an available digital level.

For example, a temperature sensor may measure:

\[
25.37^\circ C
\]

If the system is designed to represent temperature to one decimal place, the value may be quantized to:

\[
25.4^\circ C
\]

The difference between the actual value and the represented value is called quantization error.

> [!def] **Analog-to-digital converter (ADC):** A device that forms a **digital (discrete) representation of an analog (continuous) quantity**. In many cases it performs quantization **automatically**.

**Simpler definition:** An ADC is an electronic device that converts an analog signal into digital information that a computer or digital circuit can process.

**Detailed explanation:**

An ADC is important because many real-world signals are analog, while computers and digital systems process information in digital form.

The conversion process generally involves three main operations:

1. **Sampling:** Measuring the analog signal at particular time intervals.
2. **Quantization:** Assigning each measured value to one of the available discrete amplitude levels.
3. **Encoding:** Representing the quantized value using a binary code.

**Example:**

A digital thermometer measures the temperature of a room.

1. The temperature sensor produces an electrical signal related to the temperature.
2. The ADC samples the signal.
3. The measured value is quantized.
4. The value is encoded in binary.
5. The digital system processes the information.
6. The temperature is displayed on the screen.

**Important distinction:**

- Sampling discretizes the signal in time.
- Quantization discretizes its amplitude.
- Encoding represents the quantized values using binary digits.

### The digital computer

The **general-purpose digital computer** is the **best-known example** of a digital system.

A digital computer is an electronic system that receives data, processes it according to instructions, stores information and produces results.

It is general-purpose because it can perform different tasks depending on the programs it executes.

| Major part                        | Job                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Memory unit**                   | Stores **programs** as well as **input, output and intermediate data**.                                |
| **Central processing unit (CPU)** | Performs **arithmetic** and other **data-processing operations** as specified by the program.          |
| **Input device** (e.g. keyboard)  | Transfers the program and data prepared by the user **into memory**.                                   |
| **Output device** (e.g. printer)  | Receives the **results** of the computations; printed results are presented to the user.               |
| **Communication unit**            | Provides interaction with other users and systems through communication networks such as the Internet. |

**Detailed explanation of the major parts:**

**1. Memory Unit**

> [!def] **Memory Unit:** A component of a digital computer that stores programs, input data, intermediate results and final results for use during processing.

**Simpler definition:** Memory is the part of a computer that keeps information and instructions so they can be used when needed.

Memory is necessary because the computer must store both the instructions it needs to execute and the information it processes.

For example, when a calculator application performs an operation, the computer needs to hold the numbers and intermediate results during processing.

**2. Central Processing Unit (CPU)**

> [!def] **Central Processing Unit (CPU):** The principal processing component of a computer that interprets and executes program instructions and performs arithmetic and logical operations.

**Simpler definition:** The CPU is the main processing unit of a computer that carries out instructions and calculations.

The CPU performs operations such as:

- Addition.
- Subtraction.
- Multiplication.
- Comparison.
- Logical decision-making.
- Control of other computer operations.

**3. Input Device**

> [!def] **Input Device:** A hardware component used to enter data and instructions into a computer system.

**Simpler definition:** An input device allows users or other systems to send information into a computer.

Examples:

- Keyboard.
- Mouse.
- Microphone.
- Scanner.
- Touchscreen.

**4. Output Device**

> [!def] **Output Device:** A hardware component that receives processed information from a computer and presents it in a form that users or other systems can understand.

**Simpler definition:** An output device presents the results produced by a computer.

Examples:

- Monitor.
- Printer.
- Speaker.
- Projector.

**5. Communication Unit**

> [!def] **Communication Unit:** A component that enables a computer to exchange information with other computers or communication systems.

**Simpler definition:** It allows a computer to send and receive information through a network.

Examples:

- Network interface cards.
- Wireless network adapters.
- Communication interfaces.

- A digital computer can accommodate **many** input and output devices.
- A digital computer is a powerful instrument that performs not only **arithmetic computations** but also **logical operations**, and it can be **programmed to make decisions** based on **internal and external conditions**.

**Example of decision-making:**

Consider a computer program that checks whether a student's score is sufficient to pass an examination.

The program receives the student's score and compares it with the pass mark.

If:

\[
\text{Score}\geq 50
\]

The computer displays:

"PASS"

Otherwise, it displays:

"FAIL"

This is an example of a logical decision performed by a computer.

> [!exam] **Examination Practice – Digital Systems**

**Simple questions**

1. Define a digital system and identify four examples of digital systems used in everyday life.
2. Explain the meaning of a bit and determine the number of possible combinations represented by a 3-bit binary pattern.

**Challenging examination questions**

3. Explain the concept of generality in digital computers. Using a practical example, demonstrate how the same computer can perform different information-processing tasks without changing its underlying hardware.

4. A digital system uses 8 bits to represent information.
   - (a) Calculate the total number of possible binary combinations.
   - (b) Determine the number of bits required to represent at least 100 different symbols.
   - (c) Explain why the number of possible combinations increases exponentially as the number of bits increases.

5. Explain the difference between inherently discrete and continuous information. Discuss how an analog-to-digital converter makes continuous information suitable for processing by a digital computer.

---

## Why Digital Circuits Are Used {#t1-why-digital}

> [!source] **Source:** Mano & Ciletti, Section 1.1 (PDF pp. 20–21), explained in Class 1.

There are fundamental reasons why commercial products are made with digital circuits.

Digital circuits are preferred in many modern electronic systems because they provide programmability, low cost, high speed, reliability and modularity.

| Reason                 | What the book says                                                                                                                                                                                                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1. Programmability** | Like a digital computer, most digital devices are **programmable**. Changing the program lets the **same underlying hardware** be used for many applications, so its **cost of development is spread across a wider customer base**.                                                                                           |
| **2. Low cost**        | Dramatic cost reductions come from advances in **digital integrated-circuit (IC) technology**. As the number of **transistors on a piece of silicon** increases to produce complex functions, the **cost per unit decreases**, so devices are bought at increasingly reduced prices.                                           |
| **3. Speed**           | Equipment built with digital ICs can perform at **hundreds of millions of operations per second**.                                                                                                                                                                                                                             |
| **4. Reliability**     | Digital systems can operate with **extreme reliability** using **error-correcting codes**. Example: the **DVD** records video, audio and other data **without the loss of a single item**; by examining the code in **each digital sample before it is played back**, any error is **automatically identified and corrected**. |
| **5. Modularity**      | A digital system is an **interconnection of digital modules**. To understand each module you need basic knowledge of **digital circuits and their logical function**.                                                                                                                                                          |

### Detailed explanation of the reasons

**1. Programmability**

> [!def] **Programmability:** The ability of a digital system to perform different functions by changing or modifying the instructions or program executed by its hardware.

**Simpler definition:** Programmability means that a device can be instructed to perform different tasks without necessarily changing its physical components.

**Explanation:**

A programmable digital system can be configured to perform different operations through software or stored instructions.

For example, a smartphone can:

- Make telephone calls.
- Send messages.
- Browse the Internet.
- Play music.
- Perform calculations.
- Run educational applications.

The hardware provides the resources, while the software determines the operations performed.

**Importance of programmability:**

- It increases flexibility.
- It allows the same hardware to support different applications.
- It reduces the need to manufacture separate hardware for every task.
- It makes upgrading and modifying systems easier.

**2. Low cost**

> [!def] **Integrated Circuit (IC):** An electronic circuit in which interconnected electronic components, such as transistors, resistors and capacitors, are fabricated together on a single semiconductor chip.

**Simpler definition:** An integrated circuit is a tiny electronic chip containing many connected electronic components that work together to perform particular functions.

**Explanation:**

Digital circuits are commonly implemented using integrated circuits.

Modern manufacturing technology allows a large number of transistors to be placed on a small piece of semiconductor material.

As more transistors and circuit functions are integrated into a chip, complex operations can be performed within a relatively small physical space.

Mass production also reduces the average cost of manufacturing each unit.

**Importance of low cost:**

- Digital devices become more affordable.
- Manufacturers can produce complex systems economically.
- Smaller components reduce the physical size of electronic equipment.
- Integrated circuits reduce the need for many separate electronic components.

**3. Speed**

> [!def] **Speed in digital systems:** The ability of a digital circuit or system to perform operations and process information within a short period of time.

**Simpler definition:** Speed refers to how quickly a digital system can carry out its operations.

**Explanation:**

Digital integrated circuits can execute a large number of operations within a second.

The processing speed depends on factors such as:

- Clock frequency.
- Circuit architecture.
- Propagation delay.
- Number of processing units.
- Memory access time.
- Complexity of the operations.

The textbook notes that equipment built with digital integrated circuits can perform hundreds of millions of operations per second.

**Example:**

A computer processor can perform calculations, compare values and execute instructions at extremely high speeds.

This makes digital systems useful in:

- Scientific calculations.
- Real-time control systems.
- Communication networks.
- Data processing.
- Computer graphics.

**4. Reliability**

> [!def] **Reliability:** The ability of a digital system to perform its intended functions correctly and consistently over a period of time.

**Simpler definition:** Reliability means that a digital system can continue working correctly without frequent failures or errors.

**Explanation:**

Digital systems can achieve high reliability through proper circuit design, error detection and error correction.

One important technique is the use of error-correcting codes.

> [!def] **Error-Correcting Code:** A coding method that introduces additional information into data so that certain errors occurring during storage or transmission can be detected and corrected.

**Simpler definition:** An error-correcting code adds extra bits to information so that a system can identify and sometimes repair corrupted data.

**Example:**

When digital information is transmitted through a communication channel, electrical noise may alter some bits.

Suppose the original information is:

\[
1011001
\]

After transmission, an error may produce:

\[
1010001
\]

An error-correction system uses additional encoded information to determine that corruption has occurred and, where the code permits, recover the original information.

**DVD example from the textbook:**

DVD technology uses error-detection and error-correction techniques to help recover digital information affected by reading errors or imperfections.

The system examines encoded information and uses redundancy to detect and correct certain errors during playback.

**Importance of reliability:**

- It reduces the possibility of incorrect information.
- It improves data integrity.
- It supports dependable communication.
- It is important in medical equipment, banking systems and industrial control.

**5. Modularity**

> [!def] **Modularity:** The organisation of a digital system into separate functional units or modules that are interconnected to perform a larger task.

**Simpler definition:** Modularity means dividing a complex digital system into smaller sections, each responsible for a particular function.

**Explanation:**

A complex digital system can be difficult to design and understand as one large circuit.

Therefore, designers divide it into smaller functional units called modules.

Each module performs a specific operation, and the modules are connected to achieve the overall function.

For example, a simple digital computer contains several interconnected functional units:

- Processing unit.
- Memory unit.
- Input unit.
- Output unit.
- Control unit.

Each unit performs its own function but works with the others to operate the computer.

**Advantages of modularity:**

1. **Simplifies design:** Large systems become easier to develop.
2. **Simplifies testing:** Each module can be tested separately.
3. **Simplifies maintenance:** A faulty module can be identified more easily.
4. **Supports reuse:** A module designed for one system may be used in another system.
5. **Improves organisation:** Different parts of a system can be designed independently.

### What the textbook covers (as introduced in class)

| Chapters | Content                                                                                                                                   |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1 – 7    | The **basic tools of digital design**: logic gate structures, combinational circuits, sequential circuits and programmable logic devices. |
| 8        | Digital design at the **register transfer level (RTL)** using a modern HDL.                                                               |
| 9        | **Laboratory exercises** with digital circuits.                                                                                           |

**Expanded explanation of the textbook structure:**

The textbook is organised to introduce the fundamental principles of digital design before progressing to more advanced system-design techniques.

- **Chapter 1 – Digital Systems and Binary Numbers:** Explains digital systems, binary numbers, number-system conversions, binary codes and binary logic.
- **Chapter 2 – Boolean Algebra and Logic Gates:** Introduces Boolean algebra, Boolean functions, logic operations and digital gates.
- **Chapter 3 – Gate-Level Minimization:** Explains methods for simplifying Boolean expressions and implementing simplified logic circuits.
- **Chapter 4 – Combinational Logic:** Discusses circuits whose outputs depend on their present inputs, including adders, decoders, encoders and multiplexers.
- **Chapter 5 – Synchronous Sequential Logic:** Explains circuits that contain memory and operate using clock signals, including flip-flops and state machines.
- **Chapter 6 – Registers and Counters:** Explains storage and counting circuits constructed from sequential logic elements.
- **Chapter 7 – Memory and Programmable Logic:** Covers RAM, ROM, PLA, PAL and other programmable devices.
- **Chapter 8 – Design at the Register Transfer Level:** Introduces RTL and the use of hardware description languages in describing digital systems.
- **Chapter 9 – Laboratory Experiments:** Provides practical experiments involving digital integrated circuits and programmable hardware.

> [!note] **Course focus (older course notes in your materials):** A "Course Notes for CSC Courses" file lists this course under its old code **CSC 313 – Analysis and Design of Digital Systems**, lecturer **Dr. Fasina**, with **"Focus points: Chapters 1 to 6"** of the textbook outline (1 Digital Systems and Binary Numbers, 2 Boolean Algebra and Logic Gates, 3 Gate-Level Minimization, 4 Combinational Logic, 5 Synchronous Sequential Logic, 6 Registers and Counters; 7 Memory and Programmable Logic, 8 Design at the Register Transfer Level, 9 Lab/Project Work). That was a previous session's guidance – confirm this year's scope with your lecturer.

### Hardware Description Languages (HDLs)

> [!def] **Hardware description language (HDL):** A language that **resembles a programming language** and is suitable for **describing digital circuits in textual form**.

**Simpler definition:** An HDL is a specialised language used to describe the structure and behaviour of digital electronic circuits using written instructions.

**Detailed explanation:**

Traditionally, digital circuits could be designed by drawing logic diagrams and connecting individual logic gates.

However, as digital systems became more complex, describing every gate connection manually became increasingly difficult.

Hardware Description Languages provide a way to describe digital circuits using text.

An HDL describes how a digital circuit should behave or how its components are connected.

One important HDL used in the textbook is **Verilog**.

> [!def] **Verilog HDL:** A hardware description language used to model, simulate and synthesise digital electronic circuits and systems.

**Simpler definition:** Verilog is a language used to write descriptions of digital hardware so that the circuits can be tested and implemented.

- Using an HDL to **describe and simulate** the functionality of a circuit is a **major trend** in digital design methodology.
- **Uses of an HDL:**
  1. To **simulate** a digital system and **verify its operation before hardware is built**.
  2. Together with **logic synthesis tools**, to **automate the design process**.
- The book presents HDL descriptions throughout so students learn the **best practices used by industry**.

**1. Simulation**

> [!def] **Simulation:** The process of using a software tool to imitate the behaviour of a digital circuit before implementing it physically.

**Simpler definition:** Simulation allows a designer to test how a circuit will behave without first building the actual hardware.

For example, a designer can write a Verilog description of an AND gate and simulate different combinations of inputs to confirm that the output is correct.

The AND gate follows:

\[
Y=A\cdot B
\]

| A   | B   | Y   |
| --- | --- | --- |
| 0   | 0   | 0   |
| 0   | 1   | 0   |
| 1   | 0   | 0   |
| 1   | 1   | 1   |

The simulation allows the designer to check whether the circuit behaves according to the expected truth table.

**2. Logic Synthesis**

> [!def] **Logic Synthesis:** The process of converting a hardware description into a network of logic elements that can be implemented in physical hardware.

**Simpler definition:** Logic synthesis converts a written circuit description into a hardware design made up of electronic logic components.

The general design process is:

1. Write the HDL description.
2. Simulate the design.
3. Check and correct errors.
4. Apply logic synthesis.
5. Map the resulting design to a suitable hardware device.
6. Implement and test the physical circuit.

- **Warning from the book:** Ignoring these practices leads to HDL models that may **simulate** something but **cannot be synthesised**, or that **waste silicon area**, or that synthesise to hardware that **cannot operate correctly**.
- In class, Dr. Fasina also showed that **Python libraries** exist for describing hardware (a demonstration, not core examinable content).

**Important distinction:**

An HDL is not simply an ordinary programming language.

A conventional programming language generally describes instructions executed by a processor, whereas an HDL describes digital hardware that can be implemented as electronic circuits.

> [!exam] **Examination Practice – Why Digital Circuits Are Used**

**Simple questions**

1. State and explain any three reasons why digital circuits are widely used in modern electronic products.
2. Define an integrated circuit and explain how advances in integrated-circuit technology contribute to the reduction of the cost of digital devices.

**Challenging examination questions**

3. Discuss five fundamental reasons why digital circuits are preferred in modern electronic systems. For each reason, explain its importance and provide a practical example.

4. Explain the relationship between programmability, integrated-circuit technology and modularity in the development of modern digital computers.

5. A company is developing a digital medical monitoring system. Discuss how speed, reliability, programmability, low cost and modularity would influence the design and operation of the system.

---

### How the rest of the course fits together

Digital systems manipulate discrete quantities represented in binary form.

| Binary concept                                                                                                                        | Where it is studied |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| **Operands** for calculations are expressed in the **binary number system**.                                                          | Topics 2 – 3        |
| Other discrete elements (decimal digits, letters) are represented in **binary codes**.                                                | Topic 2             |
| **Digital circuits**, also called **logic circuits**, process data with **binary logic elements (logic gates)** using binary signals. | Topics 4 – 8        |
| Quantities are stored in **binary (two-valued) storage elements – flip-flops**.                                                       | Topics 10 – 11      |

**Detailed explanation:**

The different topics in digital logic design are connected. Each topic introduces a concept that is required to understand the next stage of digital system design.

**1. Binary number system**

Digital computers represent numerical information using binary digits.

The binary number system is important because digital circuits operate using two logical states.

For example:

\[
1010*2=10*{10}
\]

**2. Binary codes**

Binary codes allow information other than ordinary binary numbers to be represented digitally.

For example, letters and decimal digits can be assigned binary patterns.

**3. Logic gates**

Logic gates are electronic circuits that perform basic logical operations on binary inputs.

Examples include:

- AND gate.
- OR gate.
- NOT gate.
- NAND gate.
- NOR gate.
- XOR gate.
- XNOR gate.

These gates form the basic building blocks of digital circuits.

**4. Combinational circuits**

A combinational circuit is a digital circuit whose output depends only on its present input values.

Examples include:

- Adders.
- Subtractors.
- Multiplexers.
- Decoders.
- Encoders.
- Comparators.

**5. Sequential circuits**

Sequential circuits are digital circuits whose outputs depend on present inputs and previously stored information.

They contain memory elements and can maintain an internal state.

Examples include:

- Flip-flops.
- Registers.
- Counters.

**6. Storage elements**

Flip-flops are used to store binary information.

A flip-flop can store one bit of information.

Several flip-flops can be connected together to form registers that store multiple bits.

The purpose of Chapter 1 is to introduce these binary concepts as a **frame of reference** for the rest of the course.

> [!exam] **Past question (2025/2026 exam, Q2c, Section A):** "List five important reasons why it is important for you to study digital logic design as a computer science student."

**Model answer:**

Digital logic design is important to computer science students for the following reasons:

1. **Understanding computer hardware:** It provides knowledge of the fundamental electronic circuits and logical components that make up computers.
2. **Understanding data representation:** It explains how computers represent numbers, characters, instructions and other information using binary codes.
3. **Understanding computation:** It teaches how arithmetic and logical operations are implemented using digital circuits.
4. **Computer system design:** It provides the foundation for designing important computer components such as processors, registers, counters and memory units.
5. **Modern hardware development:** It introduces students to logic design, hardware description languages and digital circuit simulation.

**Additional points that can strengthen the answer:**

- It develops problem-solving and logical reasoning skills.
- It provides a foundation for computer architecture and organisation.
- It helps students understand how software instructions are ultimately executed by hardware.
- It introduces the principles used in designing embedded systems and digital devices.

---

## Sampling and Sampling Rate {#t1-sampling}

> [!extra] **Extra explanation – not in the uploaded lecture materials.** The 2025/2026 exam asked "What is sampling rate? Using a suitable diagram, represent a sample rate on an x and y coordinate." The uploaded materials only mention the analog-to-digital converter. The explanation below is standard background to help you answer; confirm the expected depth with your lecturer.

> [!def] **Sampling rate (sampling frequency):** The number of samples of a continuous (analog) signal that are taken per second when converting it to a digital signal. It is measured in **samples per second** or **hertz (Hz)**.

**Simpler definition:** Sampling rate is the number of times an analog signal is measured in one second during the conversion of the signal into digital information.

### Explanation

An analog signal changes continuously with time. It can take different amplitude values within a particular range.

Examples include:

- Human speech.
- Music.
- Temperature.
- Electrical signals.
- Radio signals.

Digital systems cannot directly process every possible value of a continuously changing signal. Therefore, the signal must be measured at separate time intervals.

The process is called sampling.

The sampling process works as follows:

1. An analog signal (e.g. sound or temperature) changes **continuously** with time.
2. An **ADC** measures (samples) the value of the signal at regular time intervals.
3. The time between two samples is the **sampling period**, _T_. The sampling rate is:

\[
f_s=\frac{1}{T_s}
\]

4. Each sample is then **quantized** (rounded or assigned to the nearest available level) and written as a binary number.

**Important terms:**

> [!def] **Sampling Period (Tₛ):** The time interval between two consecutive samples of a continuously varying signal.

**Simpler definition:** Sampling period is the amount of time between one measurement and the next.

> [!def] **Sampling Frequency (fₛ):** The number of samples taken from a continuous signal in one second.

**Simpler definition:** It tells us how many measurements are taken every second.

The mathematical relationship is:

\[
f_s=\frac{1}{T_s}
\]

And:

\[
T_s=\frac{1}{f_s}
\]

Where:

- \(f_s\) = sampling frequency, measured in hertz (Hz).
- \(T_s\) = sampling period, measured in seconds (s).

**Example:** If a signal is sampled every 0.001 s, the sampling rate is:

\[
f_s=\frac{1}{0.001}
\]

\[
f_s=1000\text{ Hz}
\]

**Answer: 1000 samples per second (1 kHz).**

### Diagram (x–y coordinate)

Draw time on the **x-axis** and signal amplitude on the **y-axis**.

Draw the smooth analog curve, then draw vertical lines (or dots) at equal time intervals _T_; the height of each line is the value of a sample.

![Sampling an analog signal at equal intervals T](assets/images/notes/sampling.svg)

**How to interpret the diagram:**

- The horizontal axis represents time.
- The vertical axis represents the amplitude of the signal.
- The smooth curve represents the original continuous analog signal.
- The individual sampling points represent the measured values.
- The distance between consecutive sampling points represents the sampling period.

**Relationship between sampling rate and sampling period:**

The sampling rate and sampling period are inversely proportional.

This means:

- When sampling rate increases, sampling period decreases.
- When sampling rate decreases, sampling period increases.

For example:

| Sampling rate | Sampling period |
| ------------- | --------------- |
| 100 Hz        | 0.01 s          |
| 500 Hz        | 0.002 s         |
| 1,000 Hz      | 0.001 s         |
| 2,000 Hz      | 0.0005 s        |

> [!exam] A higher sampling rate gives samples that are closer together, so the digital version follows the original signal more closely.

### Nyquist Sampling Theorem

> [!def] **Nyquist Sampling Theorem:** A band-limited continuous signal can be reconstructed from its samples under ideal conditions if the sampling frequency is greater than twice the highest frequency component present in the signal.

**Simpler definition:** To accurately capture a signal, its sampling rate must be more than twice its highest frequency.

The minimum theoretical sampling condition is:

\[
f*s>2f*{\max}
\]

Where:

- \(f_s\) = sampling frequency.
- \(f\_{\max}\) = highest frequency contained in the signal.

The quantity:

\[
2f\_{\max}
\]

is called the Nyquist rate.

**Why is this important?**

If a signal is sampled too slowly, some of its rapid changes may not be captured correctly.

This can produce a problem called aliasing.

> [!def] **Aliasing:** A distortion that occurs when a signal is sampled at an insufficient frequency, causing different signal frequencies to become indistinguishable in the sampled representation.

**Simpler definition:** Aliasing happens when a sampling rate is too low to capture the changes in a signal correctly.

A practical digital system uses appropriate filtering before sampling and generally selects a sampling frequency above the theoretical minimum.

### Guided calculations: sampling

**Example 1 — Easy: Find the sampling period.**

A sensor samples 100 times each second. Calculate its sampling period.

**Step 1: Identify the sampling frequency.**

\[
f_s=100\text{ Hz}
\]

**Step 2: Write the formula.**

\[
T_s=\frac{1}{f_s}
\]

**Step 3: Substitute the value.**

\[
T_s=\frac{1}{100}
\]

\[
T_s=0.01\text{ s}
\]

**Step 4: Convert to milliseconds.**

\[
0.01\times1000=10\text{ ms}
\]

**Answer: One sample is taken every 10 ms.**

---

**Example 2 — Easy: Find the sampling frequency.**

A system takes one sample every 2 ms. Calculate its sampling frequency.

**Step 1: Identify the sampling period.**

\[
T_s=2\text{ ms}
\]

**Step 2: Convert milliseconds to seconds.**

\[
T_s=\frac{2}{1000}
\]

\[
T_s=0.002\text{ s}
\]

**Step 3: Write the formula.**

\[
f_s=\frac{1}{T_s}
\]

**Step 4: Substitute.**

\[
f_s=\frac{1}{0.002}
\]

\[
f_s=500\text{ Hz}
\]

**Answer: 500 samples per second.**

---

**Example 3 — Examination style: Check a sampling-rate requirement.**

A signal contains frequency components up to 4 kHz. Does a sampling rate of 6 kHz satisfy the ideal Nyquist condition?

**Step 1: Identify the highest signal frequency.**

\[
f\_{\max}=4\text{ kHz}
\]

**Step 2: Calculate the Nyquist rate.**

\[
f*N=2f*{\max}
\]

\[
f_N=2(4)
\]

\[
f_N=8\text{ kHz}
\]

**Step 3: Compare the actual sampling frequency with the required rate.**

Actual sampling frequency:

\[
f_s=6\text{ kHz}
\]

Required sampling frequency:

\[
f_s>8\text{ kHz}
\]

Since:

\[
6<8
\]

**Answer: No.** The stated sampling rate is below the theoretical requirement. Aliasing may occur.

---

**Example 4 — Examination style: Calculate samples and raw storage.**

A mono signal is sampled at 8,000 samples/s and each sample is stored using 16 bits. Find the number of samples and raw data size for 5 seconds, ignoring headers and compression.

**Step 1: Identify the given information.**

Sampling frequency:

\[
f_s=8000\text{ samples/s}
\]

Duration:

\[
t=5\text{ s}
\]

Bits per sample:

\[
b=16
\]

**Step 2: Calculate the total number of samples.**

\[
N=f_s\times t
\]

\[
N=8000\times5
\]

\[
N=40,000\text{ samples}
\]

**Step 3: Calculate the total number of bits.**

\[
\text{Total bits}=N\times b
\]

\[
=40,000\times16
\]

\[
=640,000\text{ bits}
\]

**Step 4: Convert bits to bytes.**

Since:

\[
1\text{ byte}=8\text{ bits}
\]

\[
\text{Total bytes}=\frac{640,000}{8}
\]

\[
=80,000\text{ bytes}
\]

**Answer:**

- Total samples = 40,000.
- Total bits = 640,000 bits.
- Total storage = 80,000 bytes (80 kB in decimal units).

### Additional examination calculations

**Example 5 — Challenging: Determine the sampling period and total samples.**

A digital audio system operates at a sampling frequency of 44.1 kHz. Calculate:

(a) The sampling period in seconds.

(b) The sampling period in microseconds.

(c) The total number of samples collected in 3 minutes.

**Solution:**

Given:

\[
f_s=44.1\text{ kHz}=44,100\text{ Hz}
\]

**(a) Sampling period**

\[
T_s=\frac{1}{f_s}
\]

\[
T_s=\frac{1}{44,100}
\]

\[
T_s=0.000022676\text{ s}
\]

**(b) Convert to microseconds**

\[
1\text{ s}=1,000,000\text{ }\mu s
\]

\[
T_s=0.000022676\times1,000,000
\]

\[
T_s\approx22.676\ \mu s
\]

**(c) Total samples**

Convert 3 minutes to seconds:

\[
3\times60=180\text{ s}
\]

Use:

\[
N=f_s\times t
\]

\[
N=44,100\times180
\]

\[
N=7,938,000
\]

**Answer:**

- Sampling period = 0.000022676 seconds.
- Sampling period = approximately 22.676 microseconds.
- Total samples = 7,938,000.

### Common examination mistakes

- Saying a digital signal is always physically exactly 0 V or 1 V. Logic values are interpreted voltage ranges.
- Confusing sampling frequency with sampling period: one is samples per second; the other is seconds per sample.
- Forgetting to convert milliseconds to seconds before using \(T_s=1/f_s\).
- Treating the Nyquist condition as a guarantee that every practical system will reconstruct perfectly; filtering and other assumptions matter.
- Confusing sampling with quantization. Sampling concerns the time intervals at which measurements are taken, while quantization concerns the available amplitude levels.
- Forgetting to convert kilohertz into hertz when performing calculations.
- Forgetting that a byte contains eight bits when calculating digital storage requirements.

> [!exam] **Examination Practice – Sampling and Sampling Rate**

**Simple questions**

1. Define sampling rate and sampling period. State their mathematical relationship and the units used to measure them.

2. A signal is sampled 200 times per second. Calculate its sampling period in seconds and milliseconds.

**Challenging examination questions**

3. An analog signal contains frequency components up to 12 kHz.
   - (a) Determine its Nyquist rate.
   - (b) Determine whether a sampling frequency of 20 kHz is sufficient.
   - (c) Calculate the sampling period corresponding to the minimum theoretical Nyquist rate.
   - (d) Explain the consequence of sampling below the required rate.

4. A stereo audio recording system samples each channel at 48 kHz using 24 bits per sample.
   - (a) Calculate the total number of samples collected across both channels in 10 seconds.
   - (b) Calculate the total number of bits generated.
   - (c) Convert the result into bytes.
   - (d) Express the storage requirement in decimal megabytes (MB), ignoring compression and file overhead.

5. A digital measurement system records a continuous signal at a sampling frequency of 2.5 kHz for 8 seconds.
   - (a) Calculate the sampling period in milliseconds.
   - (b) Determine the total number of samples collected.
   - (c) If each sample is represented using 10 bits, calculate the total storage required in bits and bytes.
   - (d) Explain how increasing the sampling frequency affects the sampling period and the amount of data generated.

---

## Revision Summary {#t1-summary}

- Present period = **digital age**; digital systems are used in communication, business, traffic control, spacecraft guidance, medicine, weather monitoring and the Internet.
- Devices have **GUIs**; most contain an **embedded special-purpose computer**.
- Most striking property of the computer = **generality** (program + data can be changed).
- **Program** = a sequence of instructions followed by a computer when operating on given data.
- **Discrete information** = information represented by separate, distinguishable elements (10 digits, 26 letters, 52 cards, 64 squares). The word _digital_ comes from early computers handling **digits**.
- Information is carried by **signals** (voltages and currents), implemented with **transistors**.
- Two distinguishable logical values form the foundation of **binary** systems.
- **Bit** = binary digit with two possible values, 0 or 1.
- The number of combinations represented by n bits is \(2^n\).
- Groups of bits form **binary codes**, which represent numbers, letters and other symbols.
- **0111₂ = 7₁₀ ≠ 0111₁₀** (one hundred and eleven).
- **Digital system** = manipulates discrete information represented internally in binary form.
- Binary is practical because electronic circuits can reliably distinguish two logical states.
- Data are **inherently discrete** (payroll) or **quantized** from continuous data (scientist's table).
- **Quantization** assigns measured values to available discrete amplitude levels.
- An **ADC** converts analog information into digital representation through sampling, quantization and encoding.
- Computer = **memory** (programs + data), **CPU** (arithmetic and processing), **input** (keyboard), **output** (printer), **communication unit** (Internet).
- Reasons for digital circuits: **programmability, low cost (ICs), speed (hundreds of millions of operations per second), reliability (error-correcting codes – DVD), modularity**.
- **HDL** = a textual language for describing digital circuits; used to **simulate** before building and with **logic synthesis** to automate hardware design.
- **Verilog** is an example of an HDL.
- **Sampling rate** = samples taken per second (Hz).
- **Sampling period** = time between consecutive samples (seconds).
- Relationship: \(f_s=1/T_s\).
- **Nyquist sampling condition** = sampling frequency must be greater than twice the highest frequency component for ideal reconstruction of a band-limited signal.
- **Aliasing** = distortion caused by insufficient sampling frequency.

## Deep Study: How a Digital System Represents the Real World {#t1-deep-representation}

> [!source] **Source boundary:** The digital-system concepts follow Mano & Ciletti, _Digital Design_, 5th ed., Section 1.1. Sampling is also connected to the class material. The additional everyday illustrations below are explanations, not quotations from the book.

### Textbook idea, simpler meaning and explanation

> [!def] **Digital system — textbook-based definition (faithful paraphrase):** A system that processes information represented by discrete values, most commonly using binary digits, 0 and 1.

**Simpler definition:** A digital system works with information that has been represented using countable symbols, usually 0s and 1s.

A laptop, calculator, digital watch and phone are digital systems.

They receive information, represent it internally, process it and produce an output.

A digital system does not need to understand the real-world meaning of a number or letter. It only needs a reliable code for representing it.

For example, a computer does not physically store the letter A as an actual letter. It stores a binary representation associated with that character.

### The four stages of a digital information path

A digital system generally performs four important operations when handling information.

**1. Input**

Information enters the system.

Examples include:

- Pressing a key on a keyboard.
- Touching a screen.
- Measuring temperature.
- Receiving a network packet.
- Recording sound through a microphone.

**2. Representation/encoding**

The information is converted into a representation that the digital system can process.

For example:

- A letter may be represented using ASCII.
- A decimal digit may be represented using BCD.
- A numerical value may be represented using ordinary binary notation.

**3. Processing/storage**

Logic circuits operate on the binary information.

Registers and memory hold information while the system performs its operations.

Examples of processing include:

- Addition.
- Subtraction.
- Comparison.
- Logical decision-making.
- Data transformation.

**4. Output**

The system produces a result.

Examples include:

- A number displayed on a screen.
- A sound produced by a speaker.
- A file stored on a computer.
- A signal transmitted to another device.

**Important distinction:** Information and its representation are not the same thing.

The letter `A` is information; `01000001` is one possible binary code used to represent it.

Changing the code does not change the letter's meaning.

### Why binary is suitable for electronic circuits

A physical circuit needs two electrical conditions that can be distinguished reliably.

These are interpreted as logic 0 and logic 1.

Real voltages are not literally perfect zero and one; a circuit uses voltage ranges and thresholds to decide which logic value is present.

This tolerance helps digital circuits work despite small electrical variations.

**1. Noise tolerance**

> [!def] **Noise:** Unwanted electrical disturbances that interfere with the original information carried by a signal.

**Simpler definition:** Noise is unwanted interference that can affect an electrical signal.

A small electrical disturbance may not be sufficient to change a signal from one valid logical range to another.

This gives digital systems a degree of resistance to electrical noise.

**2. Regeneration**

Digital gates can restore a degraded signal to a clean logic level.

This is important because signals may become weaker or distorted as they travel through electronic circuits.

**3. Repeatability**

The same input pattern should produce the same output pattern in a deterministic logic circuit, provided the circuit is operating correctly under the same conditions.

**4. Storage**

A binary state can be held by a bistable storage element such as a latch or flip-flop.

A flip-flop stores one binary digit and maintains its state until an appropriate input or control event changes it.

### Analogue and digital quantities

An analogue quantity can take a continuous range of values.

A digital quantity is represented using a finite set of distinct values.

Temperature in the physical world varies continuously, but a digital thermometer converts a measured value into a numerical representation.

**Differences between analog and digital information:**

| Analog information                                                             | Digital information                                               |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Varies continuously.                                                           | Represented using separate discrete values.                       |
| Can take any value within a continuous range, in the ideal mathematical model. | Limited to the available representation levels.                   |
| More directly affected by accumulated signal noise and distortion.             | Can benefit from thresholding, regeneration and error correction. |
| Examples include natural sound and temperature variations.                     | Examples include binary files and digitally encoded audio.        |

A digital representation is an approximation when the original physical quantity is continuous.

The number of available bits affects how finely the range can be represented: more bits allow more distinct codes.

For an n-bit representation:

\[
L=2^n
\]

Where:

- L = number of available quantization levels.
- n = number of bits.

**Example:**

If an ADC uses 8 bits, how many different binary levels can it represent?

\[
L=2^8
\]

\[
L=256
\]

**Answer: 256 possible levels.**

### Sampling and sampling rate

> [!def] **Sampling:** Measuring a continuously varying signal at separate instants so that the measurements can be represented and processed digitally.

**Simpler definition:** Sampling is the process of taking measurements of an analog signal at particular time intervals.

> [!def] **Sampling frequency (sampling rate):** The number of samples taken in one second, measured in samples per second or hertz (Hz).

**Simpler definition:** Sampling frequency tells us how many times a signal is measured every second.

If samples are equally spaced by a time interval called the sampling period, then:

\[
f_s=\frac{1}{T_s}
\]

\[
T_s=\frac{1}{f_s}
\]

Where:

- \(f_s\) is sampling frequency.
- \(T_s\) is the time between adjacent samples.

**Why the rate matters:**

A low sampling rate can miss rapid changes in a signal.

A higher rate captures more detail in time, but it also creates more data to store or transmit.

For a band-limited signal, the sampling theorem says the sampling rate must be greater than twice the highest frequency component to permit ideal reconstruction; practical systems also need suitable filtering and design margin.

### Guided calculations: sampling

**Example 1 — Easy: Find the sampling period.**

A sensor samples 100 times each second.

1. Identify the sampling frequency:

\[
f_s=100\text{ Hz}
\]

2. Use:

\[
T_s=\frac{1}{f_s}
\]

3. Substitute:

\[
T_s=\frac{1}{100}=0.01\text{ s}
\]

4. Convert to milliseconds:

\[
0.01\times1000=10\text{ ms}
\]

**Answer: One sample is taken every 10 ms.**

**Example 2 — Easy: Find the sampling frequency.**

A system takes one sample every 2 ms.

1. Convert the period to seconds:

\[
2\text{ ms}=0.002\text{ s}
\]

2. Use:

\[
f_s=\frac{1}{T_s}
\]

3. Substitute:

\[
f_s=\frac{1}{0.002}=500\text{ Hz}
\]

**Answer: 500 samples per second.**

**Example 3 — Exam style: Check a sampling-rate requirement.**

A signal contains frequency components up to 4 kHz. Does a sampling rate of 6 kHz satisfy the ideal Nyquist condition?

1. Highest signal frequency:

\[
f\_{\max}=4\text{ kHz}
\]

2. Minimum theoretical rate must be greater than:

\[
2f\_{\max}
\]

3. Calculate:

\[
2(4)=8\text{ kHz}
\]

4. Compare:

\[
6\text{ kHz}<8\text{ kHz}
\]

**Answer: No.** The stated rate is below the theoretical requirement; aliasing may occur. A practical design would also allow filtering margin.

**Example 4 — Exam style: Calculate samples and raw storage.**

A mono signal is sampled at 8,000 samples/s and each sample is stored using 16 bits. Find the number of samples and raw data size for 5 seconds, ignoring headers and compression.

1. Samples:

\[
8,000\times5=40,000\text{ samples}
\]

2. Bits per sample:

\[
16
\]

3. Total bits:

\[
40,000\times16=640,000\text{ bits}
\]

4. Convert to bytes:

\[
\frac{640,000}{8}=80,000\text{ bytes}
\]

**Answer: 40,000 samples and 80,000 bytes (about 80 kB in decimal units).**

### Common examination mistakes

- Saying a digital signal is always physically exactly 0 V or 1 V. Logic values are interpreted voltage ranges.
- Confusing sampling frequency with sampling period: one is samples per second; the other is seconds per sample.
- Forgetting to convert milliseconds to seconds before using \(T_s=1/f_s\).
- Treating the Nyquist condition as a guarantee that every practical system will reconstruct perfectly; filtering and other assumptions matter.
- Confusing sampling, quantization and encoding.
- Forgetting that the number of possible binary combinations is determined by \(2^n\).
- Confusing BCD with ordinary binary representation.
