# Portfolio post structure guide: 104-line gas sampling multiplexer

## Working title

**Building a 104-line gas sampling multiplexer**

Alternative options:

- **From 64 lines to 104: rebuilding a gas sampling system**
- **Designing and building a 104-line gas line multiplexer**
- **One system, 104 gas lines: the design, build, and continued refinement**

Use the main title to state what the project is. The post should not use a marketing-style claim such as “revolutionary” or “cutting-edge.”

## Position the post

This is a 104-line sequential gas-line switching system. It combines pneumatics, mechanical fabrication, electronics, embedded control, a touchscreen application, flow monitoring, logging, safety, and service recovery.

The page should make clear that this was not a software-only project. A central engineering theme is **taking a laboratory-scale requirement into a reliable, serviceable electromechanical system**.

Your role should be stated explicitly near the start:

> I designed and built the mechanical system, enclosures, electronics, embedded controller, touchscreen software, wiring, testing, and interface. The distributed shift-register boards used in the first system were inherited legacy hardware from an earlier 64-line multiplexer; I am now replacing that architecture with a new RS485 distributed control design.

Adjust this if any other team members or fabricators contributed.

## Short summary

Open with 2–4 sentences that cover the purpose, scale, and engineering scope:

> I designed and built a 104-line gas-line multiplexer for sequentially sampling gas lines over configurable time intervals. The system includes a 104-solenoid switching assembly, a touchscreen interface, flow monitoring and logging, a Raspberry Pi controller, and an interlocked safety system. It replaced the role of inherited legacy shift-register hardware and exposed many reliability problems that had to be solved in the mechanical, electrical, embedded, and software layers.

Keep this summary factual. Add a short “At a glance” list after it:

- **104** selectable gas lines
- **13 × 8** line arrangement, or describe the physical board arrangement only if verified
- **Configurable switching intervals** from 1 second to 24 hours
- **Touchscreen control** with line selection, start, stop, pause, and resume
- **Flow-rate monitoring and logging**
- **Safety interlock** and power-failure recovery
- **New direction:** RS485 industrial distributed controller boards

Only retain a measurement or feature if it is both implemented and verifiable. The delay range above comes from the documented command validation, not a measured user requirement.

# 1. The requirement

## Purpose

Explain the operational problem that existed before the system was built.

Prompts:

- How was gas-line sampling performed before this system?
- What made sequential, unattended switching necessary?
- What was the expected switching pattern: continuous cycling, one-time sequences, pause/resume, or both?
- How many gas lines had to be addressed and how quickly?
- Did operators need to monitor flow while switching?
- What data needed to be recorded?
- What conditions could make a wrong or failed switch dangerous or damaging?
- What had to happen after a restart or power cut?

## First-pass requirements

Present requirements as outcomes rather than a catalogue of parts.

Example structure:

### Operational requirements

- Select any of 104 gas lines individually.
- Build and run a sequence of selected lines.
- Configure switching intervals.
- Start, stop, pause, and resume operation.
- Recover safely after power loss.
- Record flow and operating data.

### Hardware requirements

- Operate 104 solenoids without leaving the wrong output active.
- Separate board/row selection from line output selection.
- Provide clear physical status and safe manual intervention.
- Fit the gas manifold and electronics into a serviceable chassis.
- Protect the electronics from the laboratory environment.

### Operator requirements

- Display operating state clearly on a touchscreen.
- Make line selection understandable, including human-readable line aliases if available.
- Show flow rates and connectivity/status information.
- Export or save a usable report.
- Prevent accidental or ambiguous control actions.

### What was not necessary at the start

This is useful if it reflects the project history. Separate “nice-to-have” ideas from requirements that had to work on day one. This gives later interface improvements a stronger narrative:

- A replacement interface was initially less important than a working, repeatable switching sequence.
- Networking and logging could be added once the core control was stable.
- Industrial distributed control was a future reliability project, not a reason to delay the first working system.

# 2. My first design thoughts

## Purpose

Show how you translated the requirement into an architecture. This is where the reader understands why the final system had the parts it did.

Suggested opening:

> The key decision was to separate the system into hardware selection, real-time switching, operator control, flow monitoring, and logging. This kept the solenoid logic independent from touchscreen presentation and allowed the controller to keep operating reliably in the headless environment.

## Initial block diagram

Describe or draw this flow:

```text
Touchscreen / PyQt interface
          |
          v
MQTT and USB/CSV / UART handler
          |
          v
Raspberry Pi display controller
          |
UART / 115200 baud
          |
          v
Raspberry Pi main controller
          |
  +-------+-------+
  |               |
  v               v
Shift-register  Shift-register
row selection   line selection
  |               |
  v               v
Solenoid board  Solenoid outputs
```

Only show this as a simplified architecture, not a wiring diagram. A simple real diagram or photograph is stronger than a large code listing.

## Why this architecture

Discuss the reasoning behind each decision:

- **Raspberry Pi** for a headless controller and a full interface.
- **C++** for the real-time solenoid and GPIO controller.
- **PyQt** for a 800 × 480 touchscreen application.
- **UART** to keep the display and main controller responsibilities separate.
- **JSON configuration** to make hardware mapping and pin assignments configurable.
- **Separate row and line shift-register banks** to select one board and one output deterministically.
- **A safety interlock pin** so software state did not become the only protection.
- **MQTT** for flow sensor readings and **USB/CSV** for retaining records.
- **systemd** for reliable boot-time operation.

For each decision, include the constraint or problem it addressed. Avoid describing a part merely because it was available.

# 3. What needed improvement from the previous 64-line system

## Purpose

Use this section to show judgment, not to criticize the predecessor. The existing system may have been suitable for the original task but not for the new scale or laboratory workflow.

A careful framing:

> The previous 64-line system was built around legacy shift-register boards that were available to reuse. They supplied the required basic function, but extending and maintaining that approach for a larger, continuously operated system created several reliability and serviceability concerns.

Do not claim exact weaknesses unless you can support them. Research these from your own notes, test observations, or the project record before publication. Good categories include:

### Scale

- 104 positions instead of 64
- A larger row-and-board mapping
- More wiring and more points of failure
- 104 outputs that must remain understandable to the operator

### Reliability

- Preventing spurious or unintended output activation
- Deterministic startup state
- Safe stop and clear behavior
- State recovery after power loss
- Communication and timing failures

### Maintainability

- Arbitrary wiring versus a clean internal mapping
- Clear configuration of board and solenoid relationships
- Physical access to enclosures and connections
- Diagnosis of the exact board or line that failed
- Repeatable installation and commissioning

### Safety and operator control

- The operator needed to know whether the system was running, paused, stopped, or unsafe.
- A stop action needed to remove energized output state, not only stop the timer.
- The safety interlock needed to be independent of normal sequence logic.

## Legacy versus new architecture

Use a compact comparison table:

| Area | Inherited system | First 104-line implementation | Next RS485 implementation |
|---|---|---|---|
| Output actuation | Legacy shift-register boards | Reused boards plus separate Raspberry Pi control | Distributed industrial boards |
| Wiring | Existing legacy arrangement | Existing hardware integrated with new control | Intentional distributed RS485 topology |
| Fault visibility | Add only verified facts | Software status and hardware checks | Add planned diagnostics/status |
| Replacement | Not initially designed | Preserve compatibility while testing | Modular industrial-grade replacement |

The final column should describe plans rather than completed results. This prevents the reader from confusing the current build with the finished RS485 system.

# 4. Construction and mechanical fabrication

## Purpose

Prove that this was a complete physical system, not only a controller in a box.

Begin with an overview photograph: full assembly, chassis, solenoid manifold, touchscreen, and enclosures.

Then separate the story into decisions and evidence:

### Chassis and layout

- Explain why the chassis was laid out the way it was.
- Describe access, line routing, and separation of power and signal.
- Show wide and close-up photographs.
- Include one annotated view identifying the 104-line assembly, main enclosure, display, and interface panel.

### Enclosures

Explain the milled enclosures and any commercial or custom parts:

- The enclosure that protects the main controller and power supply
- Shift-register enclosures
- Cable entry and strain relief
- Mounting and service access
- Display and interface mounting

Use the CAD/STL/DXF drawings if they demonstrate the fabrication process. A polished photograph should be accompanied by one construction or fabrication image.

### Pneumatic and tube routing

- Describe how the solenoid manifold and tube routing were organized.
- Explain repeatable line identification and serviceability.
- Show a route from gas source to solenoid to sample line if that can be photographed safely.
- Identify what is not shown for safety or confidentiality.

### Interface and operator position

- Explain why the touchscreen is mounted where it is.
- Describe visibility, access, start/stop placement, and safe physical separation.
- Use the new interface screenshot as the key operator-facing evidence.

## Construction caption examples

- “The full assembly, with the touchscreen accessible from the operator position and the solenoid manifold open for inspection.”
- “The milled main enclosure with the Raspberry Pi, power distribution, and UART interface mounted for service access.”
- “The completed shift-register arrangement. Each board is linked to a mapped set of solenoids rather than relying on wire order.”

# 5. Electronics

## Purpose

Explain the electrical architecture and show responsible engineering decisions.

### Core control

- Raspberry Pi 3B main controller
- Raspberry Pi touchscreen/display unit
- pigpio GPIO timing
- 74HC595 shift registers
- Separate row/board and line shift-register banks
- UART link between display and main controller
- Safety interlock GPIO

### Power and interconnections

Describe the power architecture at a level appropriate for public release:

- How power is supplied
- How solenoid power is separated or protected
- How grounds and cable entries are handled
- What fails safe when the controller loses power
- Which information is safe to omit from a public schematic

### Electronics evidence

Use only artifacts that help the reader understand the system:

- One simplified wiring diagram
- The main enclosure interior
- A shift-register board and wiring image
- A schematic or PCB section
- A terminal/status photograph
- A short excerpt of the JSON mapping or pin configuration

Avoid publishing a complete sensitive or dangerous power schematic unless it is appropriate to release.

# 6. Software and code

## Purpose

The code section should explain what the software solves, not become a repository dump.

## Main controller

Explain the C++ application using four small subsections:

### Configuration

- Hardware mappings are loaded from JSON.
- Board numbers map to eight physical solenoids.
- Row-selection mappings map board numbers to the corresponding board outputs.
- Pin assignments and UART settings are configurable.

### Solenoid control

Explain the one-output-at-a-time model:

> Selecting a solenoid first selects the corresponding board, clears the output bank, shifts out the one active position, and latches it. This makes the software output state deterministic instead of toggling an assumed hardware state.

One short code excerpt is enough, for example:

```cpp
shift_register.clear_output();
shift_register.shift_out_one_bit(pos);
shift_register.latch_output();
```

Do not paste the complete method. Explain why clearing the bank prevents the state from drifting from the physical hardware.

### Sequencing and timers

- Buffer of selected solenoids
- Configurable switching interval
- Start, stop, pause, continue, and direct selection
- Immediate callback on timer start
- Saved execution position and sequence state

### Safety and recovery

- Both output banks clear during startup.
- The safety pin is configured and disabled unless operation is intentionally recovered.
- Stop and clear explicitly disable outputs and the interlock.
- Running state and buffer position can be restored after a restart.

## Touchscreen application

Explain the PyQt interface using a workflow rather than a feature list:

1. The application establishes UART, USB, NTP, and MQTT state.
2. The operator sees system, USB, network, and flow status.
3. The operator selects or aliases the required lines.
4. The switching interval and sequence are set.
5. Start, pause, continue, and stop actions pass through the hardware thread.
6. Flow values are monitored and exported as reports.

Use the `multiplexer_new_interface.JPEG` and `multiplexer_flow_software.JPEG` screenshots to show two moments in this workflow.

## Communication and thread safety

One paragraph should explain why the display controller avoids blocking the UI:

> UART, USB, NTP, MQTT, and CSV operations are placed behind handlers and worker threads. This keeps status updates and reporting separate from the touchscreen event loop and prevents slow or unavailable peripherals from freezing the interface.

## Code evidence

Link to the repository at the relevant files and only include an excerpt when it demonstrates a decision:

- Main C++ entry point
- Solenoid/shift-register logic
- System state and recovery
- UART command handling
- PyQt main window
- Flow calibration widget
- CSV/USB logging

# 7. Problems and failures I overcame

## Purpose

This is the strongest section of the post if it shows diagnosis, testing, and consequences. Use 4–6 real cases rather than an exhaustive bug list.

## A. The software state did not match the physical output

### The problem

Output state could drift from the actual shift-register state after clearing or external changes.

### The diagnosis

An implementation that treated selection as toggling the saved state could alternate the state even when the physical register was cleared. The software therefore could claim that an output was active or inactive incorrectly.

### The fix

- Selection now clears the output bank and writes one bit.
- Software state is rewritten as a complete one-hot state.
- All-off operations clear both hardware and software state.
- Output changes are protected with a mutex.

### Evidence

Use a before/after state diagram or a short code excerpt. Describe the test: repeated selection and stop/clear commands produce only the selected output and no residual outputs.

## B. Stop and clear could leave solenoids energized

### The problem

Stopping the timer or clearing the buffer did not necessarily remove the last physical output.

### The diagnosis

Timer and buffer state were separate from output hardware state.

### The fix

- Stop and clear close both output banks.
- Both the row and line managers are cleared.
- The safety interlock is forced low.
- Sequence state is saved safely.

### Why this matters

This is a genuine safety-oriented decision. Describe the consequence plainly: stopping must be a hardware action as well as a software action.

## C. Power loss could discard the running sequence

### The problem

A restart could lose the switching interval, buffer position, and active state.

### The fix

- Save the running state, interval, buffer position, current solenoid, and buffer.
- Restore only after the command manager has initialized.
- Resume the timer and interlock if the saved state was active.

### Evidence

Use a state-recovery flowchart and, if tested, state the exact test conditions. Do not say that recovery is power-failure proven unless the system has been tested under a real power cut.

## D. UART commands could be split or combined

### The problem

UART reads are not guaranteed to contain exactly one command. Partial commands could be lost and one read could contain several commands.

### The fix

- Keep a receive buffer.
- Extract complete newline-terminated commands.
- Retain partial commands until more data arrives.
- Return multiple commands one at a time.

### Evidence

A short timing/fragmentation diagram is more useful than the implementation. Explain that this issue made the control link reliable under both slow and bursty communication.

## E. Timing and startup behavior were not dependable

Possible cases to include only if verified:

- Shift-register clock timing and settling
- Timer startup waiting for the first interval
- UART speed or mode setup
- pigpio initialization and systemd startup
- Missing build dependencies or wrong absolute service paths

For each one, use the same four-part pattern: symptom, diagnosis, fix, verification.

## F. The interface exposed real peripheral failures

Potential examples:

- USB unplug/removal cycles
- NTP or MQTT connection status
- Flow sensor stale or missing data
- 104-selection scalability
- Thread safety and UI responsiveness

Use screenshots or status-state diagrams rather than every failure in prose.

# 8. Testing and verification

Show evidence at the level of the test, not merely the result.

Possible tests:

- Select every one of 104 solenoids and verify the expected physical line.
- Repeatedly start, stop, clear, and switch lines.
- Cycle the controller power and verify the saved-state behavior.
- Exercise UART commands in fragments and bursts.
- Run long-duration sequences and check for timing drift.
- Unmount and reconnect USB storage.
- Disconnect and reconnect MQTT and network time services.
- Calibrate and compare flow readings.
- Test a 800 × 480 kiosk display and touchscreen layout.

Use a “what I tested / what I observed / what changed” table.

Example:

| Test | Observation | Change made |
|---|---|---|
| Repeated stop and clear | Output could remain in an earlier selected state | Added explicit row and line close operations plus interlock low |
| Restart during sequence | Buffered position was lost | Added persistent state and startup recovery |
| Fragmented UART read | A split command was missed | Added receive buffering and newline parsing |

Do not add a test that you did not perform.

# 9. The result

## Purpose

Describe the system at the level of real operation.

Good paragraph pattern:

> The completed system can select individual gas lines, build a sequence, switch at a configurable interval, stop or pause safely, monitor flow, and save operating reports. The operator can see system, network, USB, and flow status on the touchscreen rather than relying on terminal output. The controller restores or fails safely when its state is uncertain.

Then include visible results:

- Full assembly in operation
- Touchscreen home page
- Line-selection view
- Flow calibration view
- Logged report or data view
- One close-up of the fabricated enclosure

Keep qualitative claims tied to the evidence. If the system served a specific experiment or laboratory process, include that context and a verified outcome.

# 10. Improving the interface

## Purpose

Make current improvement work a continuation of the case study, not a separate project.

Explain which interface limitations remain:

- Dense 104-line selection needs faster review and selection patterns.
- Running state must remain obvious at all times.
- Status needs to distinguish expected, degraded, and unavailable conditions.
- Fault information should identify the affected system or line.
- USB, network, MQTT, and flow states should be easier to interpret.
- Pause/continue/stop behavior should be visually unambiguous.
- Reports need to remain usable after an experiment.

Show an old versus new interface if appropriate:

| Current concern | Interface direction |
|---|---|
| Small or ambiguous status text | High-contrast status regions and explicit states |
| Selection across 104 lines | Strong grouping, aliases, search/filter, and clear selection count |
| Fault diagnosis | Distinguish system, communication, USB, sensor, and hardware faults |
| Operator confidence | Persistent start/stop state, confirmation, and visible interlock state |

Use screenshots and explain why the change improves a real task. Do not include a mock-up as if it were running software.

## Interface design principles

- Industrial readability at a 800 × 480 or larger touchscreen size
- Minimum reliance on fine mouse-like controls
- Clear separation of configuration and active operation
- Large high-contrast controls
- Explicit state rather than implied status
- No control that appears to succeed without hardware confirmation

# 11. Replacing the legacy boards with distributed RS485 control

## Purpose

End the engineering story with the next decision and why it follows from the current problems.

Explain the limitations of the 104-line system’s legacy board arrangement only with claims you have verified. Then describe the replacement goal:

> The next stage is to replace the inherited shift-register board arrangement with distributed industrial control modules connected over RS485. The objective is not merely to replace an interface: it is to create a modular, diagnosable, serviceable network of actuating nodes.

## Architecture for the new board

Describe only the design intent:

- One or more distributed RS485 nodes
- Board-local solenoid actuation
- Local power and switching protection
- Node and channel addressing
- Health/status reporting
- Explicit safe-state behavior
- Diagnostic information for open, short, communication, or power faults if the design includes them
- Isolation and wiring practices appropriate to the environment
- Central host that retains sequence and operator responsibilities

Use a block diagram for the proposed system:

```text
Raspberry Pi / operator display
             |
             v
RS485 host interface
             |
             v
Addressed distributed control nodes
        |       |       |
        v       v       v
Solenoid    Solenoid    Solenoid
groups      groups      groups
```

## Why RS485

Discuss from the requirements and trade-offs:

- Longer, robust communication than direct local GPIO wiring
- One data path instead of many board-level GPIO connections
- Distributed nodes can be replaced or isolated
- Addressing is more scalable
- Differential signalling and industrial protocols can improve noise tolerance
- More complexity in addressing, termination, grounding, diagnostics, and software

Do not claim that RS485 is inherently safer or more reliable. Explain which failure mode it is intended to address and what new failure modes it introduces.

## Board design status

Clearly label which information is completed, in progress, or planned:

- **Proposed:** distributed topology and RS485 host
- **In progress:** schematic, PCB layout, power protection, or enclosure
- **Completed:** requirement analysis, architecture, or parts selection

Add a photograph or schematic only if it exists. Otherwise add a “work in progress” render or diagram labeled as such.

# 12. Brief conclusion

Bring the story back to judgment and learning:

> The system proved that 104 gas lines could be controlled through a combination of a real-time controller, separate selection hardware, and a touchscreen operator interface. The difficult work was not only adding 104 outputs. It was keeping the physical and software states synchronized, making stop and restart behavior safe, maintaining communications, and improving the interface based on real use. The current RS485 design addresses the weakest inherited hardware while treating distributed control as a maintainability problem rather than only a communication upgrade.

Suggested reflection themes:

- State and safety are system properties, not isolated code features.
- Stable interfaces depend on clear hardware mappings.
- Long-lived systems need boot, stop, recovery, logging, and diagnostics.
- Mechanical layout influences testing and service.
- Interface work is secondary to reliable hardware behavior but essential to safe use.

# Proposed page outline

```markdown
# Building a 104-line gas sampling multiplexer

## Summary

## 1. The requirement
### Operational requirements
### Hardware and safety requirements

## 2. My first design thoughts
### Initial architecture
### Why I chose the major components

## 3. Improving on the legacy 64-line system
### What was inherited
### What needed to scale, become safer, or become easier to maintain

## 4. Construction
### Chassis and enclosures
### Pneumatic and cable routing
### Display and operator position

## 5. Electronics
### Controller and shift registers
### Power and interconnections
### Safety and interlock

## 6. Software
### C++ main controller
### PyQt touchscreen interface
### UART, MQTT, USB, and CSV

## 7. Problems I overcame
### Output state drift
### Stop and clear safety
### Power-failure recovery
### UART framing
### Timing and startup
### Peripheral and interface reliability

## 8. Testing and verification

## 9. Result

## 10. Improving the interface

## 11. The next industrial control generation
### RS485 distributed node concept
### Board design work
### Remaining work

## 12. What I learned
```

# Evidence and media map

Use this order when selecting photographs and screenshots:

1. Full system in operation
2. Wide assembly showing scale and chassis
3. Close-up of the solenoid manifold or line routing
4. Milled enclosure exterior
5. Milled enclosure interior
6. Shift-register and wiring implementation
7. Touchscreen home status
8. Touchscreen line selection
9. Flow calibration/report view
10. CAD/STL/DXF or fabrication image
11. Simplified architecture diagram
12. Before/after interface screenshots
13. RS485 schematic or PCB in progress
14. One testing or commissioning photograph

Do not fill the page with repeated photographs of the same exterior. Alternate:

- process
- component
- full system
- operator interface
- test evidence
- future design

# Text style

- Write in first person for decisions and actions.
- Use short paragraphs.
- Explain why before listing what.
- Put one idea in each paragraph.
- Introduce every image or code block with a sentence explaining what to notice.
- Use a descriptive caption, not “photo of PCB.”
- Use bullets for independent facts and paragraphs for causality.
- Use active verbs: selected, mapped, isolated, recovered, tested, redesigned.
- Mark design proposals as future work.
- Avoid unsupported claims about reliability, safety certification, or industrial suitability.
- If a code repository contains credentials or private deployment paths, remove or redact them before linking excerpts.

# Credibility checklist before publishing

- Is my individual role clear?
- Is the predecessor system discussed accurately and respectfully?
- Are every safety claim supportable?
- Are the 104-line and 64-line facts correct?
- Are “C++,” “PyQt,” “UART,” “MQTT,” “RS485,” and “shift-register” details accurate in the article?
- Have I distinguished measured results from assumptions?
- Does every photograph or diagram have meaningful alt text?
- Do all screenshots show the current interface, and are mock-ups labelled?
- Does the article include at least one real decision/trade-off?
- Does the page explain both the completed system and the work still in progress?
- Can a reader understand the sequence by scanning headings alone?
