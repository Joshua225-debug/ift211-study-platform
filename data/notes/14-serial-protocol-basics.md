## About Serial Communication {#t14-about}

**Topic 14: Serial Protocol Basics**

> [!source] **Course:** IFT 211 – Digital Logic Design
>
> **Source status:** No dedicated lecturer slides, notes, prescribed textbook chapter, or past examination questions on this topic were available in the submitted materials. This is supplementary study material based on the topic's inclusion in the official course outline. Confirm the expected depth with your lecturer.

### Meaning of Serial Communication

Serial communication is a method of transferring digital data by sending its bits one after another, in sequence, through a communication channel.

For example, the 8-bit word 10110010 can be transmitted as eight successive bits. The receiver collects the bits in the correct order and reconstructs the original word.

A serial connection may use one data line, separate transmit and receive lines, a data line and clock line, or differential signal pairs. Therefore, serial communication does not always mean that the entire connection uses only one physical wire.

### Main Parts of a Serial Communication System

1. Transmitter: The device or circuit that sends data.
2. Communication channel: The physical or electrical path through which the signal travels.
3. Receiver: The device or circuit that accepts the transmitted data.
4. Serializer: Converts parallel data into a serial bit stream.
5. Deserializer: Reconstructs parallel data from a received serial bit stream.
6. Protocol: The agreed rules that determine how communication takes place.

### How Serial Communication Works

1. The transmitting device obtains the data to be sent.
2. If the data is stored as a parallel word, a serializer or parallel-in serial-out (PISO) shift register converts it into a serial stream.
3. The transmitter sends the bits through the communication channel in an agreed order.
4. The receiver detects and samples the incoming bits.
5. A deserializer or serial-in parallel-out (SIPO) shift register reconstructs the data word.
6. The receiving device interprets the data according to the agreed protocol.

For communication to succeed, both devices must agree on settings such as bit order, timing, and data format.

**Example**

Suppose the data word is 11001010. If the system sends the least significant bit (LSB) first, the transmission order is:

`0 → 1 → 0 → 1 → 0 → 0 → 1 → 1`

The receiver must use the same bit-order convention to reconstruct the original word.

### Why Serial Communication Is Used

- It generally requires fewer data connections than parallel communication.
- It can simplify cables and connectors.
- Many serial standards are suitable for practical communication over longer distances.
- Modern serial interfaces can achieve very high data rates.
- It avoids some timing-skew problems associated with transferring many bits simultaneously on separate wires.

Serial communication is not automatically faster than parallel communication in every situation. Performance depends on the technology, channel, distance, encoding, timing, and protocol overhead.

## Serial and Parallel Communication {#t14-serial-parallel}

### Parallel Communication

Parallel communication transfers multiple bits simultaneously through separate data lines. For example, an 8-bit parallel connection can transfer an 8-bit word using eight data lines during the same transfer interval.

### Serial Communication

Serial communication transfers the bits of a data word sequentially, one after another, over a serial data path.

### Comparison Between Serial and Parallel Communication

| Feature       | Serial communication             | Parallel communication                                 |
| ------------- | -------------------------------- | ------------------------------------------------------ |
| Data transfer | Bits sent one after another      | Several bits sent simultaneously                       |
| Data lines    | Usually fewer                    | Multiple data lines                                    |
| Wiring        | Often simpler                    | Can require more conductors                            |
| Connector     | Often smaller                    | Can be larger                                          |
| Distance      | Many standards suit longer links | High-speed links can be affected by skew               |
| Timing        | Uses agreed clocking or framing  | Multiple bits must be sampled together                 |
| Examples      | UART, SPI, I²C, USB              | Internal data buses and some legacy printer interfaces |

### Advantages of Serial Communication

1. Fewer data connections: Fewer conductors are generally required.
2. Smaller connectors: Fewer signal contacts can simplify connector design.
3. Reduced wiring complexity: Cables can be simpler.
4. Long-distance suitability: Many serial standards are designed for practical cable links.
5. High data rates: Modern serial interfaces can transmit data at very high speeds.
6. Reduced inter-line skew: A serial link does not normally need a wide group of separate data bits to arrive at exactly the same instant.

### Disadvantages of Serial Communication

1. A word is normally transferred over multiple bit intervals.
2. Parallel data may need to be serialised before transmission and reconstructed at the receiver.
3. Start bits, stop bits, parity bits, headers, or other control information may reduce useful throughput.
4. The devices must follow compatible timing and framing rules.

### Advantages and Disadvantages of Parallel Communication

Parallel communication can transfer several bits during the same transfer interval and is convenient for short connections within digital systems. However, it requires more signal lines and can suffer from skew, which occurs when signals on different wires arrive at different times. Crosstalk and signal-integrity problems can also become harder to manage as speed and the number of lines increase.

### Shift Registers Used in Serial Communication

**Parallel-In Serial-Out (PISO):**

- Accepts several bits simultaneously.
- Shifts the stored bits out one after another.
- Commonly used when parallel data must be transmitted serially.

**Serial-In Parallel-Out (SIPO):**

- Accepts bits one after another.
- Stores the incoming bits in successive stages.
- Makes the collected bits available as a parallel word.
- Commonly used to reconstruct received serial data.

A PISO or SIPO register does not by itself define a complete protocol. The devices must still agree on timing, bit order, and framing.

**Example:** Sending an 8-Bit Word

1. A PISO register is loaded with an 8-bit word.
2. The transmitter shifts out one bit during each bit interval.
3. The receiver samples each bit at the correct time.
4. A SIPO register shifts each received bit into its next position.
5. After eight data bits, the receiver has reconstructed the 8-bit word.

The exact order depends on whether the system sends the most significant bit (MSB) or least significant bit (LSB) first.

## Synchronous and Asynchronous Serial Communication {#t14-sync-async}

Serial communication can be classified according to how the transmitter and receiver coordinate the timing of transmitted bits.

### Synchronous Serial Communication

Synchronous serial communication coordinates data-transfer timing using a shared or recovered clock reference. The receiver uses this timing reference to determine when to sample incoming bits.

In many synchronous interfaces, a separate clock signal is provided. For example, in a common SPI arrangement, the controller supplies SCLK and the devices transfer data according to the selected clock mode.

Some high-speed serial systems recover timing from the data signal rather than using a separate clock wire. Therefore, a separate clock conductor is common in many synchronous interfaces but is not universally required.

**Characteristics**

1. The devices use a shared or recovered timing reference.
2. Data may be transferred in blocks or continuous streams.
3. The receiver uses the clocking arrangement to identify bit-sampling points.
4. Individual characters do not necessarily need start and stop bits.
5. The design must satisfy clock timing, setup-time, hold-time, and signal-integrity requirements.

**Advantages**

- Efficient for transferring blocks of data.
- A timing reference helps the receiver identify when to sample bits.
- Can support high-speed communication.
- Can avoid the per-character start/stop overhead used in asynchronous UART framing.

**Disadvantages**

- Devices must support compatible clocking rules.
- Clock distribution or recovery adds design requirements.
- Clock skew and timing constraints must be considered.

### Asynchronous Serial Communication

Asynchronous serial communication does not use a shared clock signal to time every transmitted bit. Instead, the devices agree in advance on settings such as baud rate, number of data bits, parity, and stop bits.

The receiver detects the beginning of a frame using a start bit and samples the data according to the agreed timing.

UART is a common example.

### Structure of an Asynchronous Serial Frame

**A typical UART frame contains:**

1. Start bit: Indicates the beginning of a frame.
2. Data bits: Carry the actual information.
3. Optional parity bit: Provides a simple error-detection check.
4. Stop bit or bits: Mark the end of the frame and return the line to its idle state.

**A common configuration is 8N1:**

- 8 data bits.
- N means no parity.
- 1 stop bit.

In a common UART arrangement, the line is idle high, the start bit is low, the data bits are transmitted LSB first, and the stop bit is high. Electrical voltage levels depend on the interface. Logic-level UART and RS-232 are not electrically identical.

**Example:** 8N1 Frame

| Field       | Number of bits |
| ----------- | -------------- |
| Start bit   | 1              |
| Data bits   | 8              |
| Parity bits | 0              |
| Stop bits   | 1              |
| Total       | 10 bits        |

One 8-bit data character therefore requires ten transmitted bit intervals in 8N1 framing.

**Advantages**

1. A separate shared clock line is not required for a basic UART link.
2. The arrangement is relatively simple for low- and moderate-speed communication.
3. Devices can send frames when data is available.
4. UART hardware is widely available in microcontrollers and embedded systems.

**Disadvantages**

1. Start and stop bits add overhead.
2. Devices must use compatible timing settings.
3. Differences between their clock rates can cause sampling errors.
4. It is not suitable for every high-speed application without additional design measures.

### Comparison Between Synchronous and Asynchronous Communication

| Feature             | Synchronous                         | Asynchronous                                                   |
| ------------------- | ----------------------------------- | -------------------------------------------------------------- |
| Timing              | Shared or recovered clock reference | Agreed timing settings and frame boundaries                    |
| Separate clock line | Common, but not always required     | Not required in a basic UART link                              |
| Framing             | Often transfers blocks or streams   | Commonly uses start and stop bits for each frame               |
| Overhead            | Can be lower for large data blocks  | Start and stop bits add overhead                               |
| Sampling            | Coordinated by clocking arrangement | Receiver estimates bit timing from the start bit and baud rate |
| Example             | SPI                                 | UART                                                           |

### Bit Rate and Baud Rate

Bit rate is the number of bits transmitted per second. Its unit is bits per second (bit/s or bps).

\[
R_b=\frac{N}{t}
\]

**Where:**

- \(R_b\) = bit rate in bit/s.
- \(N\) = number of transmitted bits.
- \(t\) = time in seconds.

Baud rate is the number of signal symbols transmitted per second. Its unit is baud. A symbol may represent one bit or multiple bits, depending on the signalling method.

In a simple binary UART signal, one symbol normally represents one bit, so the symbol rate and line bit rate are numerically equal. In systems that encode multiple bits per symbol, the bit rate can be greater than the baud rate.

Do not automatically use the terms interchangeably.

### Important Formulas

\[
T_b=\frac{1}{R_b}
\]

\[
t=\frac{N}{R_b}
\]

Where \(T_b\) is the duration of one bit, \(R_b\) is the bit rate, \(t\) is transmission time, and \(N\) is the number of transmitted bits.

### Worked Example 1: Finding Bit Rate

A serial link takes 1 millisecond to transmit each bit. Calculate the bit rate.

**Step 1:** Convert the bit interval to seconds.

\[
T_b=1\text{ ms}=1\times10^{-3}\text{ s}
\]

**Step 2:** Apply the formula.

\[
R_b=\frac{1}{T_b}
=\frac{1}{1\times10^{-3}}
=1000\text{ bit/s}
\]

**Answer:**

\[
\boxed{R_b=1,000\text{ bit/s}=1\text{ kbit/s}}
\]

### Worked Example 2: Finding Transmission Time

A device transmits 800 bits over a serial link operating at 4,000 bit/s. Calculate the ideal transmission time, ignoring protocol overhead.

\[
t=\frac{N}{R_b}
=\frac{800}{4000}
=0.2\text{ s}
\]

**Answer:**

\[
\boxed{t=0.2\text{ seconds}}
\]

If the 800 bits represent payload data and the protocol adds framing bits, the actual transmission time will be longer.

### Worked Example 3: UART Transmission Time

A computer sends 100 characters using 8N1 UART at 9,600 bit/s. Assume one 8-bit character per frame and no gaps.

**Step 1:** Find the frame length.

\[
1\text{ start}+8\text{ data}+1\text{ stop}=10\text{ bits}
\]

**Step 2:** Find the total transmitted bits.

\[
N=100\times10=1000\text{ bits}
\]

**Step 3:** Calculate the time.

\[
t=\frac{1000}{9600}
\approx0.10417\text{ s}
\]

**Answer:**

\[
\boxed{t\approx104.17\text{ ms}}
\]

The 100 characters contain 800 payload bits, but 1,000 bits are transmitted because each frame includes a start and stop bit.

### Worked Example 4: Payload Rate with Parity

A UART link operates at 19,200 bit/s using one start bit, eight data bits, one parity bit, and one stop bit.

**Step 1:** Find the frame length.

\[
N_f=1+8+1+1=11\text{ bits}
\]

**Step 2:** Find the frames per second.

\[
F=\frac{19200}{11}\approx1745.45\text{ frames/s}
\]

**Step 3:** Find the payload rate.

\[
R\_{\text{payload}}=1745.45\times8
\approx13963.6\text{ bit/s}
\]

**Answers:**

\[
\boxed{11\text{ bits per frame}}
\]

\[
\boxed{1745.45\text{ frames/s approximately}}
\]

\[
\boxed{13.96\text{ kbit/s payload rate approximately}}
\]

The line bit rate is 19,200 bit/s, but the useful data rate is lower because each frame contains three non-payload bits.

## Common Serial Communication Protocols {#t14-protocols}

A communication protocol is a set of agreed rules that allows digital devices to exchange information correctly.

**A protocol may define:**

- How communication begins and ends.
- How bits are timed and sampled.
- The meaning and order of transmitted bits.
- How devices are selected or addressed.
- How errors are detected or handled.
- Electrical or physical signalling requirements.

### 1. UART

UART stands for Universal Asynchronous Receiver/Transmitter. It is a hardware communication interface used for asynchronous serial communication.

UART commonly uses separate transmit and receive lines:

- TX: Transmit data.
- RX: Receive data.

A basic connection between two UART devices normally connects TX of Device A to RX of Device B, RX of Device A to TX of Device B, and a common ground where required by the electrical interface.

The devices must use compatible baud rates and frame settings.

### UART Characteristics

1. It is commonly asynchronous.
2. It usually uses start and stop bits to frame each character.
3. It may use an optional parity bit.
4. It commonly sends the least significant data bit first.
5. It is widely used in microcontrollers, embedded systems, and serial console connections.

**RS-232**

RS-232 is a serial interface standard that specifies electrical and interface characteristics. It is often used with UART-style asynchronous framing, but UART and RS-232 are not the same thing.

- UART describes the logic and framing functions of a serial transmitter and receiver.
- RS-232 describes electrical signalling and interface characteristics.

A UART may operate at low-voltage logic levels, while RS-232 uses different voltage levels and signal conventions. A suitable level converter is required when connecting electrically incompatible interfaces.

### 2. SPI

SPI stands for Serial Peripheral Interface. It is a synchronous serial interface commonly used to connect a controller to peripherals such as sensors, displays, memory devices, and converters.

**A common SPI connection uses four signal names:**

| Signal   | Meaning                    | Function                                   |
| -------- | -------------------------- | ------------------------------------------ |
| SCLK     | Serial Clock               | Provides the clock signal                  |
| MOSI     | Master Out, Slave In       | Carries data from controller to peripheral |
| MISO     | Master In, Slave Out       | Carries data from peripheral to controller |
| SS or CS | Slave Select / Chip Select | Selects the peripheral                     |

The terms master and slave are common in older SPI descriptions; some newer documentation uses controller and peripheral.

### SPI Characteristics

1. It is synchronous.
2. It commonly uses a separate clock signal.
3. It can support full-duplex transfer because data can move in both directions at the same time using MOSI and MISO.
4. A controller commonly selects a peripheral using a chip-select signal.
5. The number of chip-select lines may increase when more peripherals are connected, unless another selection arrangement is used.

### SPI Clock Modes

SPI devices must agree on clock polarity (CPOL) and clock phase (CPHA). These determine the clock's idle level and which clock edge is used for sampling or changing data. A mismatch can cause the receiver to sample data at the wrong time.

### 3. I²C

I²C stands for Inter-Integrated Circuit. It is a synchronous serial bus commonly used for communication between integrated circuits on the same board or within a device.

**A basic I²C bus uses two signal lines:**

| Signal | Meaning      | Function                             |
| ------ | ------------ | ------------------------------------ |
| SDA    | Serial Data  | Carries data and address information |
| SCL    | Serial Clock | Carries the clock signal             |

### I²C Characteristics

1. It uses two main signal lines: SDA and SCL.
2. Devices communicate using addresses.
3. Multiple compatible devices can share the same bus.
4. The bus commonly uses open-drain or open-collector outputs with pull-up resistors.
5. It supports acknowledgement and not-acknowledgement signalling.
6. Depending on the implementation, it can support multiple controllers and multiple targets.

### Why Pull-Up Resistors Are Used

I²C devices generally pull a bus line low to transmit a logic 0. They release the line to allow the pull-up resistor to bring it high. This allows multiple devices to share the bus without one actively driving the line high while another drives it low.

The resistor value depends on bus capacitance, supply voltage, speed, and device requirements.

### 4. USB

USB stands for Universal Serial Bus. It is a widely used serial interface for connecting computers and peripherals such as keyboards, mice, storage devices, cameras, and phones.

USB is more than a simple two-wire data connection. Its specifications define connector types, electrical signalling, communication protocols, device discovery, power delivery, and data-transfer behaviour.

Some USB versions use differential data signalling over a pair of conductors. USB systems can also include additional conductors for power and ground.

### USB Characteristics

1. It is a serial communication standard.
2. It supports communication between a host and connected devices.
3. It supports device identification and configuration.
4. It can transfer data and, depending on the specification and device, supply electrical power.
5. Different USB generations support different data rates and capabilities.

### Comparison of Common Serial Protocols

| Protocol | Timing type                                        | Common signal lines                  | Typical use                                          |
| -------- | -------------------------------------------------- | ------------------------------------ | ---------------------------------------------------- |
| UART     | Asynchronous                                       | TX, RX                               | Serial console and microcontroller communication     |
| SPI      | Synchronous                                        | SCLK, MOSI, MISO, CS/SS              | Communication with nearby peripherals                |
| I²C      | Synchronous                                        | SDA, SCL                             | Communication among integrated circuits              |
| USB      | Specification-defined serial timing and signalling | Depends on USB version and connector | Computer peripherals and general device connectivity |

### Important Differences

- UART is commonly asynchronous and uses start/stop framing.
- SPI is commonly synchronous and uses a clock line.
- I²C uses SDA and SCL and identifies devices using addresses.
- USB is a comprehensive serial interface standard with defined physical, protocol, and device-management features.
- UART is not the same as RS-232: UART concerns serial data handling, while RS-232 concerns electrical interface characteristics.
- Not all serial protocols use the same voltage levels, frame structure, or wiring.

## Revision Summary {#t14-summary}

### Key Definitions

**Serial communication:** A method of transmitting data bits sequentially over a communication channel.

**Parallel communication:** A method of transmitting multiple data bits simultaneously over separate data lines.

**Synchronous serial communication:** Serial communication in which the transmitter and receiver coordinate bit timing using a shared or recovered clock reference.

**Asynchronous serial communication:** Serial communication in which devices do not use a shared clock to time every bit; they agree on timing settings and use frame boundaries, commonly start and stop bits.

**Bit rate:** The number of bits transmitted per second.

**Baud rate:** The number of signal symbols transmitted per second.

**Protocol:** A set of rules governing communication between devices.

**Serializer:** A circuit that converts parallel data into serial data.

**Deserializer:** A circuit that converts serial data into parallel data.

### Important Formulas

\[
R_b=\frac{N}{t}
\]

\[
T_b=\frac{1}{R_b}
\]

\[
t=\frac{N}{R_b}
\]

**For frame-based communication:**

\[
\text{Total transmitted bits}
=
\text{Number of frames}\times\text{Bits per frame}
\]

\[
R\_{\text{payload}}
=
\text{Frames per second}\times\text{Payload bits per frame}
\]

**For a UART frame:**

\[
\text{Frame length}
=
\text{Start bits}+\text{Data bits}+\text{Parity bits}+\text{Stop bits}
\]

### Quick Comparison

| Concept      | Main point                                  |
| ------------ | ------------------------------------------- |
| Serial       | Bits sent one after another                 |
| Parallel     | Multiple bits sent simultaneously           |
| PISO         | Parallel input, serial output               |
| SIPO         | Serial input, parallel output               |
| Synchronous  | Shared or recovered timing reference        |
| Asynchronous | Agreed timing settings and frame boundaries |
| UART         | Common asynchronous serial interface        |
| SPI          | Common synchronous peripheral interface     |
| I²C          | Two-line addressed serial bus               |
| USB          | General-purpose serial interface standard   |

### Common Mistakes to Avoid

1. Confusing serial with asynchronous: Serial describes how bits are transferred. A serial link can be synchronous or asynchronous.
2. Claiming serial communication is always slower: Modern serial interfaces can achieve very high data rates.
3. Confusing UART and RS-232: UART describes serial transmission and reception logic; RS-232 specifies electrical interface characteristics.
4. Forgetting framing overhead: Start, parity, and stop bits may increase the transmitted bit count beyond the payload size.
5. Treating baud rate and bit rate as always identical: They are equal in simple one-bit-per-symbol signalling, but not in every system.
6. Assuming every synchronous protocol has a separate clock wire: Some systems recover timing from the data signal.
7. Assuming every serial link uses one physical wire: A serial interface may use separate transmit and receive lines, a clock line, differential pairs, and power or ground conductors.
8. Ignoring bit order: The transmitter and receiver must agree on whether the MSB or LSB is sent first.
9. Assuming all UART electrical connections are RS-232: Logic-level UART and RS-232 signalling are different.
10. Ignoring SPI clock settings: Devices must agree on clock polarity and phase.

## Deep Study: Additional Explanations and Examination Practice {#t14-deep-serial}

### 1. Data Rate and Useful Throughput

The line bit rate is the number of bits transmitted over the communication link per second. However, not every transmitted bit necessarily carries user data.

An 8N1 UART frame transmits ten bits to carry eight data bits.

\[
\text{Efficiency}
=
\frac{\text{Payload bits}}{\text{Total frame bits}}\times100\%
\]

**For 8N1:**

\[
\text{Efficiency}
=
\frac{8}{10}\times100\%=80\%
\]

Therefore, 80% of the transmitted bits carry payload data, before considering additional protocol overhead or idle gaps.

For a frame containing one start bit, eight data bits, one parity bit, and one stop bit:

\[
\text{Efficiency}
=
\frac{8}{11}\times100\%
\approx72.73\%
\]

### 2. Simplex, Half-Duplex, and Full-Duplex Communication

These terms describe the direction in which data can travel.

**Simplex:** Data travels in one direction only.

**Half-duplex:** Data can travel in both directions, but not simultaneously. Devices take turns transmitting.

**Full-duplex:** Data can travel in both directions at the same time.

| Mode        | Direction                      | Simultaneous two-way transfer? |
| ----------- | ------------------------------ | ------------------------------ |
| Simplex     | One direction only             | No                             |
| Half-duplex | Both directions, one at a time | No                             |
| Full-duplex | Both directions                | Yes                            |

A UART connection using separate TX and RX lines can support simultaneous transmission and reception. Do not confuse simplex/half-duplex/full-duplex with synchronous/asynchronous: the first group describes direction, while the second describes timing.

### 3. Parity in Asynchronous Serial Communication

A parity bit provides a simple error-detection check.

**Even parity:** The parity bit is selected so that the total number of 1s in the data and parity bit is even.

**Odd parity:** The parity bit is selected so that the total number of 1s in the data and parity bit is odd.

**Example:** The data bits are 10110000. There are three 1s.

- For even parity, the parity bit is 1, making four 1s.
- For odd parity, the parity bit is 0, leaving three 1s.

Parity can detect some transmission errors, but it cannot locate the exact incorrect bit. It also fails to detect an even number of bit changes in the protected group.

### 4. UART Receiver Sampling

A UART receiver detects the transition from the idle state to the start bit. It then uses its local timing reference to sample the incoming data at expected points.

**In a common UART arrangement:**

- The idle line is high.
- The start bit is low.
- Data bits follow the start bit.
- Data is commonly transmitted LSB first.
- The stop bit is high.

The receiver often samples near the middle of each bit period to reduce the risk of sampling close to a transition.

Because the transmitter and receiver do not share a clock, their baud-rate settings must be sufficiently close. Excessive timing difference can cause the receiver to sample the wrong bit or fail to recognise a valid stop bit.

### 5. Worked Example: Bit Duration

A serial link operates at 115,200 bit/s. Calculate the duration of one bit.

\[
T_b=\frac{1}{R_b}
=\frac{1}{115200}
\approx0.0000086806\text{ s}
\]

**Converting to microseconds:**

\[
T_b\approx8.68\ \mu s
\]

**Answer:**

\[
\boxed{T_b\approx8.68\ \mu s}
\]

### 6. Worked Example: Number of UART Transmitted Bits

A device transmits 2,400 bytes using 8N1 framing. Calculate the total number of transmitted bits, ignoring gaps.

**Step 1:** Find the number of data bits.

\[
2400\times8=19200\text{ data bits}
\]

**Step 2:** Find the frame length.

\[
1\text{ start}+8\text{ data}+1\text{ stop}=10\text{ bits}
\]

**Step 3:** Find the number of frames.

One byte is carried in each frame, so there are 2,400 frames.

**Step 4:** Calculate total transmitted bits.

\[
N=2400\times10
\]

\[
\boxed{N=24000\text{ transmitted bits}}
\]

### 7. Worked Example: Transmission Time with UART Overhead

Using the previous example, suppose the UART operates at 9,600 bit/s. Calculate the ideal time.

\[
t=\frac{N}{R_b}
=\frac{24000}{9600}
=2.5\text{ s}
\]

**Answer:**

\[
\boxed{t=2.5\text{ seconds}}
\]

The calculation includes start and stop bits and assumes no additional idle gaps or higher-level protocol overhead.

### 8. Choosing a Suitable Serial Protocol

- UART is useful for straightforward asynchronous communication between two devices, such as a microcontroller and a serial console.
- SPI is useful when a controller needs a clocked connection to nearby peripherals and higher throughput or full-duplex transfer is useful.
- I²C is useful when several compatible integrated circuits need to share a two-wire bus using device addresses.
- USB is useful for standardised connections between computers and a wide range of peripherals, including device discovery and configuration.

There is no single best protocol for every application. Selection depends on speed, distance, number of devices, wiring, cost, power, complexity, and compatibility.

## Examination Questions and Worked Solutions

### Question 1 — Foundational: Definitions

(a) Define serial communication.<br>
(b) State two differences between serial and parallel communication.<br>
(c) Name the two shift-register arrangements used for parallel-to-serial and serial-to-parallel conversion.

**Solution**

(a) Serial communication is a method of transmitting binary data by sending its bits sequentially, one after another, through a communication channel.

(b)

1. Serial communication sends bits one after another, while parallel communication sends several bits simultaneously over separate data lines.
2. Serial communication generally requires fewer data connections, while parallel communication requires multiple data lines.

(c)

- PISO (Parallel-In Serial-Out) converts parallel data to serial data.
- SIPO (Serial-In Parallel-Out) converts serial data to parallel data.

### Question 2 — Foundational: Synchronous and Asynchronous Communication

(a) Explain synchronous serial communication.<br>
(b) Explain asynchronous serial communication.<br>
(c) Give one example of each.

**Solution**

(a) Synchronous serial communication coordinates data-transfer timing using a shared or recovered clock reference. The receiver uses this timing reference to determine when to sample incoming bits. SPI is an example.

(b) Asynchronous serial communication does not use a shared clock to time every transmitted bit. Devices agree on settings such as baud rate and frame format. A start bit commonly identifies the beginning of a frame, while stop bits indicate its end. UART is an example.

### Question 3 — Intermediate: UART Frame and Transmission Time

A UART sends 250 characters using 8N1 at 19,200 bit/s. Assume one 8-bit character per frame and no gaps.

**Calculate:**

(a) Bits in one frame.<br>
(b) Total transmitted bits.<br>
(c) Ideal transmission time.

**Solution**

(a) Frame length

\[
N_f=1+8+0+1=10\text{ bits}
\]

(b) Total transmitted bits

\[
N=250\times10=2500\text{ bits}
\]

(c) Transmission time

\[
t=\frac{N}{R_b}
=\frac{2500}{19200}
\approx0.130208\text{ s}
\]

\[
\boxed{t\approx130.21\text{ ms}}
\]

### Question 4 — Challenging: Frame Efficiency and Payload Rate

A serial communication system operates at 38,400 bit/s. It uses one start bit, eight data bits, one parity bit, and two stop bits per frame.

**Calculate:**

(a) The number of bits in one frame.<br>
(b) The maximum number of complete frames per second.<br>
(c) The payload bit rate.<br>
(d) The frame efficiency.

**Solution**

(a) Frame length

\[
N_f=1+8+1+2=12\text{ bits}
\]

(b) Frames per second

\[
F=\frac{38400}{12}=3200\text{ frames/s}
\]

(c) Payload rate

Each frame carries eight data bits.

\[
R\_{\text{payload}}=3200\times8
=25600\text{ bit/s}
\]

(d) Frame efficiency

\[
\text{Efficiency}=\frac{8}{12}\times100\%
\approx66.67\%
\]

**Answers:**

\[
\boxed{12\text{ bits/frame}}
\]

\[
\boxed{3200\text{ frames/s}}
\]

\[
\boxed{25600\text{ bit/s payload}}
\]

\[
\boxed{66.67\%\text{ efficiency}}
\]

### Question 5 — Challenging: Protocol Selection

A microcontroller must communicate with three peripherals:

- A display that requires a clocked serial connection.
- A sensor that supports a two-wire addressed bus.
- A computer terminal used for debugging through a basic asynchronous serial connection.

(a) Recommend a suitable protocol for each device.<br>
(b) State the main signal lines used by each protocol.<br>
(c) Explain why one protocol is not necessarily the best choice for all three devices.

**Solution**

(a) Recommended protocols

1. Display: SPI.
2. Sensor: I²C.
3. Computer terminal: UART.

(b) Main signal lines

1. SPI: SCLK, MOSI, MISO, and CS/SS. A display may not use every signal if it only receives data.
2. I²C: SDA and SCL.
3. UART: TX and RX. A common ground is also needed where required by the electrical interface.

(c) Explanation

The devices have different communication requirements. SPI provides clocked serial transfer and is commonly used for peripherals such as displays. I²C allows multiple addressed devices to share two main signal lines. UART provides straightforward asynchronous communication and is commonly used for serial debugging. The protocol should be selected according to device support and system requirements.

## Final Revision Checklist

**Before an examination, make sure you can:**

- [ ] Define serial communication and parallel communication.
- [ ] Explain how serial data is transmitted and reconstructed.
- [ ] Distinguish serial communication from asynchronous communication.
- [ ] Compare serial and parallel communication.
- [ ] Explain PISO and SIPO shift registers.
- [ ] Explain synchronous and asynchronous serial communication.
- [ ] Draw or identify the fields in a UART frame.
- [ ] Explain the meaning of 8N1.
- [ ] Distinguish bit rate from baud rate.
- [ ] Calculate bit duration, transmission time, frame length, and payload rate.
- [ ] Explain simplex, half-duplex, and full-duplex communication.
- [ ] Describe UART, SPI, I²C, and USB.
- [ ] Identify the main signal lines used by SPI and I²C.
- [ ] Distinguish UART from RS-232.
- [ ] Explain how framing overhead affects useful throughput.
- [ ] State common errors and limitations of parity checking.

> [!important] **Scope reminder:** This topic is included in the official IFT 211 course outline, but no dedicated lecturer notes or past examination questions for Serial Protocol Basics were available in the submitted materials. Treat the detailed protocol descriptions and worked examples as supplementary preparation, and confirm with your lecturer which protocol details and calculations are examinable.
