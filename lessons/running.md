---
id: running
title: What is actually running?
short: Programs
minutes: 6
can: explain which programs work together when a machine runs
yours:
  machine: On your machine, this tells you whether a fault is in the window, the logic or the wiring.
  sensor: Your sensor reader will be one more process beside the others. If it crashes, motion should not.
  tool: Your tool will be its own process that talks to LinuxCNC, not a change inside it.
questions:
  - id: four-names
    scene: "You start the LinuxCNC simulator, and one window opens. Then you let the PC list the programs that are running. Before the start, none of these four was in the list: axis, milltask, io and rtapi_app."
    ask: "What explains the four names?"
    options:
      - "LinuxCNC consists of several programs"
      - "LinuxCNC was started four times by mistake"
      - "They belong to the PC, and not to LinuxCNC"
    answer: 1
    why: "The window is only the part that you see. The others start with it and do their work in the background."
    wrong:
      2: "Then the same name would appear four times."
      3: "They weren't there before you started LinuxCNC."
    card: process
  - id: frozen-window
    scene: "The machine is cutting, and the LinuxCNC window freezes."
    ask: "Which of the four programs has a problem for certain?"
    options:
      - "Only axis"
      - "axis and milltask"
      - "All four"
    answer: 1
    why: "axis draws the window, and the window is all that you can see. The others may be working as usual, so the machine may still be moving. Don't use the mouse. Use the physical emergency stop."
    wrong:
      2: "milltask may be fine. A frozen window can't tell you."
      3: "If rtapi_app had stopped, the machine would stand still. From the window you can't see that."
    card: frozen
  - id: where-to-look
    scene: "Your machine has the LinuxCNC window, and also a separate box with real buttons. The Home button in the window does nothing. The Home button on the box works."
    ask: "Where do you look first?"
    options:
      - The window program and its settings
      - The motor wiring
      - The motion control program
    answer: 1
    why: Homing itself works, so motors and motion control are fine. Only the path through the window is broken.
    wrong:
      2: "The button on the box makes the motors move, so the wiring works."
      3: "Motion control did its job when the other button asked for it."
    card: narrow
  - id: own-words
    kind: explain
    ask: Explain the difference between a program and a process, as if to a friend.
    model: A program is a file stored on disk. A process is that program running right now. One program can have several processes, or none.
    points:
      - "A program is a file that waits on the disk"
      - "A process is a program that is running"
    card: process
cards:
  - id: process
    front: "LinuxCNC's window program is a file named axis. The file is on the disk, but nobody has started it. Is it a program or a process?"
    back: A program. It becomes a process only while it runs.
  - id: frozen
    front: "LinuxCNC is cutting a part, and its window on the PC freezes. Can you be sure that the machine has stopped?"
    back: "No. Motion runs in another process and may continue. Use the physical emergency stop."
  - id: narrow
    front: "Homing doesn't start from the button in the LinuxCNC window, but it works from a separate button box. What does that tell you about the fault?"
    back: "Homing itself works. The fault is in the path from the window's button."
sources:
  - https://github.com/LinuxCNC/linuxcnc
---
## One window, one program?

LinuxCNC is a program that turns a PC into the control of a CNC machine. You click its icon. A window opens with buttons, numbers and a picture of the part.

Guess before you read on. Being wrong here costs nothing and helps you remember.

[[ask:four-names]]

## What really starts

LinuxCNC can also run as a simulator, with no machine connected. These are four of the programs that run at the same time while the simulator is open:

```text
axis       the window you see and click
milltask   reads the G-code
io         tools, coolant, stop button
rtapi_app  the fast control loop
```

The fast control loop works out where each motor should be, about a thousand times a second.

Each one is a **process**: a program that is running right now. A **program** is only a file on the disk until someone starts it.

:::simpler
A program is a recipe in a book. A process is someone cooking it. The recipe can sit on the shelf all year, and two cooks can use it at once.
:::

## Why split it up?

Drawing a picture on the screen can be late by a tenth of a second and nobody minds. Motor control can't. So the fast loop lives apart from the window.

That split has a consequence you should know before you go near a machine.

[[ask:frozen-window]]

## Use the split to find faults

Separate parts mean you can test them separately. This is most of what fault-finding is, in software and in machines.

[[ask:where-to-look]]

:::deeper
Programs need an agreed way to talk to each other. That is called an **API**. LinuxCNC has one for Python, so a small script can ask for the machine's state:

```python
import linuxcnc
machine = linuxcnc.stat()
machine.poll()          # fetch fresh values
print(machine.estop)    # 1 means emergency stop is active
```

The ready-made `linuxcnc` part is a **library**: code written once, for other programs to use.
:::

## Say it yourself

[[ask:own-words]]
