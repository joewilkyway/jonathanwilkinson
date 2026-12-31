---
layout: post
title: "Gas Line Multiplexer"
featured: true
description: "Switches 104 gas lines over customisable intervals with a touch screen interface and flow logging."
image: /images/multiplexer_in_action.JPEG
tags: [Electronics, Embedded, Pneumatics]
---

This system switches **104 gas lines** over **configurable intervals**. It has a **touchscreen interface** and **logs flow**.

> **Jump to a section**
>
> - [1. The initial requirement](#requirement)
> - [2. The design and implementation](#design)
> - [3. Problems and failures I overcame](#problems)
> - [4. Testing and verification](#testing)
> - [5. Future improvements](#future)
> - [6. The result](#result)
{: .post-toc role="navigation" aria-label="On this page"}

## Building a 104-line gas sampling multiplexer
This project was a gas-line switching system for sequential analysis, replacing trivial manual labour. It combined **pneumatics**, **mechanical fabrication**, **embedded control**, **MEMS flow monitoring**, and **logging**.

- 104 selectable gas lines
- Safety shutoff valve
- Configurable switching intervals from 1 second to 24 hours
- Touchscreen control with line selection, start, stop, pause, and resume
- Flow-rate monitoring and logging
- Power-failure recovery

![A photo of the control box being assembled](../images/multiplexer_in_action.JPEG){: .post-image-small .post-image-center}
{: .taped-photo}

# 1. The initial requirement {#requirement}
{: .pencil-underline}

## The problem
Before this system, a researcher or technical staff member had to **manually unplug and plug lines** into an analyser. Due to the analyser's settling time, it could only be switched every 4–6 minutes. Evidently, the labour involved was costly, but it also meant that the gases could only be analysed during **working hours** and sporadically. It could not be done during the Christmas break, nor was it easy to log manually.

I had also worked with a previous **64-line, solenoid-based multiplexer**. It had its own issues, including:
- No interface other than SSH via a tablet
- Only allowing sequences to be set in ascending order and not handling complex sequences (e.g. lines 1, 2, 3, 1, 4, 8, 2, 4)
- No flow logging/monitoring capabilities
- No logging of switching times for synchronisation with the analysers
- No recovery from power outage

## The plan
The plan was to make a system that was capable of:
- Sequentially swap 104 gas lines to a single output
- Handle arbitrary sequences of lines with configurable timings
- Allow both the logging and monitoring of the flow of all 104 lines simultaneously and continuously
- Have an interface on the device for easy control
- Recover from power outages, such that it would continue operation when power returned
- Display any fault in an easy-to-understand format
- Divert every non-active line to a pull-through manifold 

However, that was only the surface of what was yet to come. The electronics enclosures had to be **durable** and **easy to repair and debug**. The chassis would have to withstand the weight of **104 3-way solenoid valves**, alongside all the electronics and enclosures, while fitting within the available space. It would also have to keep time and sync with a local server for synchronisation with other equipment.

**Every step of the way there was a problem to solve.**

# 2. The design and implementation {#design}
{: .pencil-underline}

## Electronics
### Control
I knew that the best interface would be a simple touchscreen interface, but I also knew that it would be prudent to **physically separate** the control of the machine and the interface for reliability. I therefore decided that the control system and interface would run on **two separate Raspberry Pis**. 

The reason I chose the Raspberry Pi was simply familiarity and documentation. There are plenty of other low-power computers with configurable GPIO and communication peripherals.

I knew that these two systems could communicate effectively over a short distance using simple **UART** and a **custom protocol**.

![A photo of the control box being assembled](../images/mutiplexer/inside_the_multiplexer.JPEG){: .post-image-medium .post-image-center}
{: .taped-photo}

### Activating solenoids
The prior 64-line multiplexer used **shift registers** alongside **MOSFETs** and **flyback diodes** to activate each solenoid valve. MOSFETs are textbook components for this, but shift registers in a distributed system with no line repeaters or termination are risky, as was the potential for ground return issues. These were issues present on the prior system.

I wanted to replace these entirely with a **digital communication scheme** and a **self-correcting protocol**. However, because there were leftover PCBs from the prior multiplexer, I chose to use them in my project. (This eventually proved to be a mistake that I would rectify.)

So for a year, the 104-line system used simple shift registers to activate optocouplers which in turn activated MOSFETs and turned on the required solenoids.

![Flow diagram showing how UART commands, shift-register bit patterns and 3-way solenoids route one gas line to the analyser while the others continue to the manifold](../images/mutiplexer/multiplexer-control-flow.svg){: .post-image-wide .post-image-center}

Another issue with the previous system was **galvanic isolation**. The boards were designed to separate logic and the 12 V power via optocouplers; however, a dual-rail power supply was used, so they were not isolated. My design was eventually adapted to use **two separate power supplies** to ensure galvanic isolation. This meant noisy inductive loads (solenoids) were separated from the logic rails completely.

Additionally, the prior system wired each shift register board successively by row. This meant that the first shift register controlled the first row, then the wiring had to go across the entire width of the backplate and connect to the second row. This would have meant the shift register data, clock and latch lines reached in excess of **13 metres**. With **software mapping** of solenoids, this was made redundant, and in my system the shift registers were wired to their nearest neighbour regardless of the actual row order. This was then corrected for and mapped within the software.

For further signal integrity, I implemented **line buffers** that also stepped up the voltage from **3.3 V to 5 V**. This meant the shift registers operated on 5 V, which has a higher margin for valid voltage levels than 3.3 V.

### Flow rate measuring
The next question was flow logging; however, this was already partially solved by **ESP32-based PCBs** that read from eight **MEMS flow meters** and sent this data via **MQTT** to a broker. These boards were already implemented across the lab and communicated with a central broker, so I simply decided to use them. This meant the Pi only had to read these topics, present the data and then log it. This will be covered further in the software section of this post.

> **Side note**
>
> I am prevented from providing schematics or the exact electronic components used.
{: .taped-note}

## Fabrication
Prior to this, most of my electronics enclosures had been 3D printed; however, these took a long time to print and were not very durable.

The solution was simple: **mill prefabricated ABS boxes** and fit inlays for easy mounting. This meant that I could program a **CNC mill** to cut holes for connectors and mounting, and repeat the process for the 14 electronics enclosures required by this project. Not only would this provide greater precision than 3D printing (for panel-mount connectors), but it also sped up fabrication.

![A photo of milling an electronics enclosure](../images/mutiplexer/making_enclosures.jpeg){: .post-image-medium .post-image-center}
{: .taped-photo}

Each box had to have several connectors for the power for each solenoid, the data lines, and the power rails. In total, each box had 12 circular connectors across 13 solenoid control boxes. There were eight two-pin connectors, two six-pin connectors, and an additional two two-pin connectors for 12 V power. Each connector on the inside had to have leads soldered and then screwed into terminals on the PCB. All cables were cut manually and soldered to each connector, which then had to be assembled. This totalled **more than a thousand soldered connections** and hundreds of cut and stripped wires.

![A photo of the internal wiring of a shift register PCB](../images/mutiplexer/inside_multiplexer_enclosure.jpeg){: .post-image-small .post-image-center}
{: .taped-photo}

Each enclosure had a 3D-printed inlay with heat-moulded threaded inserts, which was glued into the enclosure.

These enclosures could then be screwed onto a large, custom, **laser-cut aluminium sheet** alongside the solenoids. The entire system had to be **3D-modelled** to test clearances and allow room for human servicing.

![A photo of the enclosure wired up](../images/mutiplexer/electronics_box_on_multiplexer.jpeg){: .post-image-medium .post-image-center}
{: .taped-photo}

The solenoids were arranged in eight rows of thirteen columns, with line selector solenoids in a column beside them and a master shutoff solenoid at the outlet. Each solenoid needed a large sample inlet hole cut into the aluminium backplate. This was then fitted with a rubber gasket to prevent damage to the inlet tubes. The solenoid also had two outlets: one to a manifold and one to the line-select solenoids. This allowed the gas sample to be **continuously pulled** regardless of whether it was being analysed.

My plan was then to make a frame from **extruded aluminium**, which would provide support and allow cables to be routed. The prior system was not very rigid, so I chose a thicker aluminium sheet and larger extruded aluminium profiles, alongside a support bar that ran across the bottom. I also wanted it to be on wheels because it was going to be a heavy machine that would need to be moved in the future.

The flow meter PCBs had a complex geometry, and thus their enclosures were 3D printed. These enclosures were bolted to the aluminium backplate.

* ![Flowmeter on outside of multiplexer](../images/mutiplexer/flowmeter_on_multiplexer.jpeg)

  The flowmeter and its housing

* ![Flowmeter on outside of multiplexer another angle](../images/mutiplexer/flowmeter_on_multiplexer_2.jpeg)
{: .post-collage aria-label="Flowmeters on the multiplexer"}

The Raspberry Pi and touchscreen were mounted to the side of the chassis in a 3D-printed enclosure at slightly lower than eye height.

All of these enclosures and the chassis were modelled using **Autodesk Fusion** CAD software.

### Notes on componentry
I am skipping over details as I do not want this post to encapsulate every detail, nor do I want it to run too lengthy.

There were so many decisions, such as the procurement of connectors, fixtures, power supplies, and many other components. The backplate required extensive 3D modelling to ensure clearances and serviceability. The milling required test runs, tool changes, and manual deburring. The electronics required debugging, design, and testing. However, throughout this post, I will gloss over many minutiae and focus on the larger picture.

## Interface
### First steps
The largest upgrade to this system was a **touchscreen interface**. At first it was exceptionally crude and could not log flow rates, but it was still a huge quality-of-life upgrade.

The first interface was split into three tabs:
- Home
- Solenoid Selection
- Parameter configuration

#### Home Screen
The home screen was simply a terminal where status and error messages were posted alongside control buttons (start,stop,pause...etc).

![Old Home Screen](../images/mutiplexer/screenshots/08-old_home_screen.jpg){: .post-image-medium .post-image-center}
{: .ui-screenshot}

#### Solenoid Selection
One of the two ways an operator can control the sequence is to simply highlight all of the solenoids they want to sequence through. Although this doesn't allow complex sequences, it is adequate for most uses.

![Line selection screen](../images/mutiplexer/screenshots/03-line-selection.png){: .post-image-medium .post-image-center}
{: .ui-screenshot}

#### Parameter Configuration
The configuration tab allows for the switching duration to be changed (how long one line is selected for). It also allows for a rather interesting feature I implemented which is choosing between the solenoid selection screen or a **customised csv based configuration** provided via USB. The configuration CSV allows **any permutation** or combination of lines in any order to be selected, this may be useful if one wanted to sample another line more frequently.

![Parameter Configuration Screen](../images/mutiplexer/screenshots/02-configuration.png){: .post-image-medium .post-image-center}
{: .ui-screenshot}

### Improving the UI
The home screen as stated was basic, and had a multitude of issues. Such as the terminal would become crowded and error messages would become buried by status messages. I needed to think of what the researchers needed. What they needed was **certainty at a glance**.

The other issue was logging flow rates and I thought it would be useful to see **live flow rates** for flow rate adjustments on the fly. Before live flow rates, the researchers had to unplug every single line and successively connect a flowmeter.

#### Traffic Lights
The age-old way to make a user interface accessible is by using real-world analogues, such as **traffic lights**.

* ![Home screen showing an idle system and disconnected broker](../images/mutiplexer/screenshots/01-idle.png)

  Idle, with the broker disconnected

* ![Home screen showing the system running, connected and receiving flow meter readings](../images/mutiplexer/screenshots/04-running.png)

  Running, with flow meters reporting

* ![Home screen showing an idle system and the time of the last report](../images/mutiplexer/screenshots/06-stopped-report.png)

  Stopped, with the last report time shown

* ![Home screen showing an error because no solenoids are selected](../images/mutiplexer/screenshots/07-invalid-selection.png)

  An invalid selection highlighted
{: .photo-carousel aria-label="Multiplexer home screen states"}

As one can see, the traffic-light method with easy-to-read diagnostic text allows anyone to see exactly what the machine is doing at any time. This is quite a lot of data to condense into a single 7-inch touchscreen.

#### Flow rates
Displaying this many flow rates on such a small display whilst staying user-friendly was a difficult process. In the end, I settled on a **scrollable grid** that could be **filtered by a flow range**.

![Flow rate screen](../images/mutiplexer/screenshots/05-flow-rates.png){: .post-image-medium .post-image-center}
{: .ui-screenshot}

But I quickly realised that if flow rates sat on the edge of filterable range and fluctuated, the whole grid would change rapidly making it difficult to track visually. So I added a pause button, but also a **"slow filter" button** which would only update the filter every thirty seconds. 

If a flow rate was drastically outside the range it shows up more red than others for quick calibration back into the allowable range.

## Control System
The main control Raspberry Pi was separate from the display/interface Pi for stability. I am much more familiar with C++ and wanted to use **explicit state ownership** and **RAII** (resource acquisition is initialisation) to keep the controller predictable during long periods of operation.

The C++ application was separated into parts:
- The shift-register manager
- The line and board selection managers
- UART communication and protocol
- Sequence timer
- The sequence buffer
- Safety interlock
- Saved and recovered system state

Which seems like quite a lot of things to manage, however having **distinct responsibilities** allows for reliability. Instead of explaining lots of code I will run through the sequence of logic from start to end with code snippets.

### From startup to switching a line

The application starts by loading the hardware configuration, initialising GPIO and UART, and clearing every solenoid output. It then creates the command manager and checks whether a running sequence was saved before a power interruption.

```cpp
system.solenoid_manager.close_all_solenoids();
system.row_select_manager.close_all_solenoids();

CommandManager cmd_manager(system);
bool recovered = system.load_state();
```
{: .typing-code}

Once initialised, the main loop checks for UART commands and advances the sequence timer. Commands are sent to the main controller in a simple format such as `SET DELAY 300` or `SET EXECUTE_BUFFER 1`.

```cpp
while (true) {
    cmd_manager.check_and_handle_commands();
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
}
```

The command manager validates incoming values and builds the selected sequence as a buffer. Starting the timer immediately activates the first line, then repeats at the configured interval.

```cpp
int solenoid_no = ctx.solenoid_buffer[ctx.buffer_counter];
int board_no = ctx.solenoid_manager.get_board_number(solenoid_no);

ctx.row_select_manager.set_solenoid(board_no);
ctx.solenoid_manager.set_solenoid(solenoid_no);
ctx.buffer_counter++;
ctx.save_state();
```

The control software resolves a line number to its position in a continuous shift-register chain, clears the output bank and shifts a single bit to the corresponding solenoid. The software state is rebuilt as a **one-hot state**, so it represents the physical hardware rather than assuming an output was toggled.

```cpp
shift_register.clear_output();
shift_register.shift_out_one_bit(pos);
shift_register.latch_output();
```

Finally, stop, clear and power-failure paths update the hardware and software state together. All outputs are cleared and the safety interlock is disabled when a sequence stops or the system starts without a valid recovered state.

```cpp
ctx.solenoid_manager.close_all_solenoids();
ctx.row_select_manager.close_all_solenoids();
ctx.set_safety_pin_low();
```

This structure keeps the sequence, physical output state, safety interlock and saved restart state aligned, which is essential for a system intended to **run unattended**.

## Communication protocol

> **UART rule:** one command in, one newline-terminated reply out.
{: .taped-note}

The two Raspberry Pis communicate over UART using simple text commands. The interface Pi sends an operation, parameter and optional value, while the control Pi replies with an `OK`, `ERROR`, or requested value. The interface Pi initiates requests and the control Pi responds to them.

```text
SET DELAY 300
SET CREATE_BUFFER 104
SET ADD_TO_BUFFER 1
SET EXECUTE_BUFFER 1
```

Every request is handled as a single exchange. The display Pi clears stale UART input, pauses its background reader, sends the command, and waits one line for a reply. A **lock** keeps multi-command sequences from overlapping.

```python
reply = uart.transact("SET DELAY 300")
```

This matters because it lets the system **detect communication problems** rather than assuming they succeeded. A missing reply indicates a timeout or connection failure, an `ERROR` reply identifies a rejected command, and an unexpected reply can be rejected by the display software.

Before starting a sequence, the display requires a successful `OK` reply at every stage. It **retries the complete sequence** up to three times; after a failed attempt it clears the controller buffer and waits briefly before trying again.

```text
SET CREATE_BUFFER <count>
SET ADD_TO_BUFFER <line>
SET EXECUTE_BUFFER 1
```

If it receives no reply or the reply is not `OK`, it reports the fault and does not mark the sequence as started. `STOP` stops the timer and closes all solenoid outputs, while `CLEAR` removes the sequence buffer and also closes the solenoid and board-selection outputs.

# 3. Problems and failures I overcame {#problems}
{: .pencil-underline}

I encountered several types of issues, ranging from bugs in the code to loose connections. At one point the interface Pi kept browning out, so I checked the system systematically. First I replaced the power supply, then the Pi, then I double-checked the resistance of the power lines. It turned out to be a **poorly crimped connector**.

> It is important, throughout all these bugs and problems, to approach things systematically and to try the easiest solution first. This saves valuable time and headaches.
{: .taped-note}

Several solenoids have failed since because water was accidentally sucked through the pipes. Thankfully I designed this system to be **easily repairable and modular**. Although this problem was not caused by the design of the system, the design allowed for the solution.

Quite a few problems were found in operation, as this project had a quick turnaround of only **2–3 months**. For instance, the USB became corrupted after a few months as there was no unmount procedure. I had to add that to the home screen to prevent reads and writes occurring during removal. Another small issue was UART parsing, which would sometimes cause the machine to fail to start. It ended up being a one-line code bug that only occurred every few months when restarting the machine.

This leads to a final lesson: no project will ever be perfect unless it is iterated upon indefinitely. With a **systematic, iterative process**, I am satisfied with reliable and functional rather than perfect.

# 4. Testing and verification {#testing}
{: .pencil-underline}

The testing process involved **systematic isolation**: test the simplest function first, remove variables, and then investigate more complicated interactions.

## Hardware commissioning
- Checked every physical line against the software mapping; the wiring was not arranged in numerical order.
- Tested each solenoid directly at the outlet.
- Verified board selection and individual solenoid selection separately.
- Repeated stop and clear commands to confirm that every output became inactive.

## Sequence testing
- Started with direct, single-line selections.
- Tested switching intervals and mappings.
- Tested arbitrary sequences, repeated lines and jumps between boards.
- Sent invalid solenoid numbers, buffer sizes and sequence values to check validation.

## Communication testing
- Tested valid and invalid text commands over the UART link.
- Tested fragmented commands that arrived in multiple reads.
- Tested multiple commands received together.
- Confirmed that incomplete commands remained buffered until a newline arrived.
- Required an `OK` response after buffer creation, each line addition and sequence execution.
- Retried failed sequence starts and cleared partial buffers.

## Power and recovery testing
- Tested clean shutdown and unexpected restart states.
- Confirmed that the controller saved the interval, buffer, position and current solenoid.
- Checked that an interrupted running sequence resumed from the saved position.
- Confirmed that a clean stopped state did not restart automatically.
- Verified that an operator did not need to rebuild a sequence after recovery.

## Flow and interface testing
- Checked line selection, configuration, start, stop, pause and resume states.
- Tested USB and MQTT connection changes.
- Checked normal and out-of-range flow readings.
- Double-checked flows with another flow meter
- Verified that idle, running, stopped and fault states were clear without relying on terminal text.

# 5. Future improvements {#future}
{: .pencil-underline}

## RS485 Solenoid Control
The largest future improvement is **replacing the shift-register boards**. This improvement has already been designed but has not been implemented because the multiplexer is in consistent use.

This improvement is a digitally controlled embedded **RS485 solenoid actuation board**. Simply put, the shift registers are replaced with a microcontroller and an RS485 transceiver, which allows a communication protocol to control the solenoids.

The main reason for this is enhanced reliability. Periodically, there is a solenoid fault that appears to be caused by interference with the shift-register logic lines. A communication protocol could use **CRC** (cyclic redundancy checks) to **detect corrupted messages** and confirm that a command was received, although it cannot confirm that the solenoid itself operated correctly.

Other advantages include:
- **Better noise immunity:** differential signalling with proper termination allows for more reliable communication.
- **Modular:** a board could be replaced with the others functioning.
- **Addressing**: a specific board can be addressed.
- **Diagnostics:** Each board can report back with data.
- **Safer state handling:** The protocol can define safe states for disconnection, timeouts and power loss.
- **Less dependence on matched power supply behaviour**

### The implementation
This may seem like a massive change to the system, but its implementation is rather simple.

I have designed the board to be functionally very similar: the same board layout and similar connection points. It will use the same wiring and be galvanically isolated. The control Pi will also need a USB RS485 transceiver, along with suitable termination, biasing and wiring practices.

![A render of the replacement RS485 solenoid control board](../images/mutiplexer/replacement_multiplexer_board.jpeg){: .annotated-photo}

1. {: data-x="50" data-y="24"} Eight solenoid outputs along the top of the board.
2. {: data-x="51" data-y="72"} The RP2040 microcontroller.
3. {: data-x="9" data-y="60"} The A and B connections for RS485 communication.
{: .photo-notes}

As can be seen, I chose to embed an **RP2040** directly onto the board, alongside the RS485 transceiver. This meant adding all the peripherals the RP2040 needs, such as a flash chip and crystal oscillator. It was prudent to add two **low-noise LDO power regulators**, one for the microcontroller and one for the transceiver. This is mainly for reliability and reduced noise for both devices.

Overall, I think this will address the most difficult remaining electrical reliability problems without changing the machine fundamentally.

# 6. The result {#result}
{: .pencil-underline}

The completed system can select and sequence **all 104 gas lines**, control the switching interval, and provide a touchscreen interface for start, stop, pause and resume operations. It also monitors flow, stores switching data and can restore a sequence that was saved as running after a restart.

This project resulted in a complete system spanning the chassis, milled enclosures, wiring, electronics, communication, software and operator interface. Through construction and testing, I improved the signal wiring, isolated the logic and solenoid power, made the hardware and software states agree, and added recovery and diagnostic features.

The system is still being improved, but the majority of its remaining unreliability comes from the inherited shift-register boards rather than the central controller. The designed RS485 replacement is therefore the next step: keeping the existing machine layout while making each solenoid board **modular, addressable and able to report its state**.

> This project taught me that a reliable system is not defined by one clever component or piece of software. It is created by aligning the mechanical design, electronics, control software, interface and failure behaviour so that each part works together.
{: .taped-note}

