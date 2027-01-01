---
id: running
title: What is actually running?
short: Programs
loop: 0
minutes: 5
can: explain which programs work together when a machine runs
yours:
  machine: On your machine, this tells you whether a fault is in the window, the logic or the wiring.
  sensor: Your sensor reader will be one more process beside the others. If it crashes, motion should not.
  tool: Your tool will be its own process that talks to LinuxCNC, not a change inside it.
questions:
  - id: one-or-many
    ask: You start LinuxCNC and one window opens. What is running?
    options:
      - One program, the one in the window
      - Several programs working together
      - Nothing yet, until you press Start
    answer: 2
    why: The window is only the part you can see. Several other programs start with it.
    card: process
  - id: frozen-window
    ask: The machine is cutting and the LinuxCNC window freezes. What should you assume?
    options:
      - The machine has stopped too
      - The machine may still be moving
      - The computer has switched itself off
    answer: 2
    why: The window and the motion control are separate processes. One can freeze while the other carries on. Use the physical emergency stop, not the mouse.
    card: frozen
  - id: where-to-look
    ask: The Home button in the window does nothing, but homing works from another control panel. Where do you look first?
    options:
      - The window program and its settings
      - The motor wiring
      - The motion control program
    answer: 1
    why: Homing itself works, so motors and motion control are fine. Only the path through the window is broken.
    card: narrow
  - id: own-words
    kind: explain
    ask: Explain the difference between a program and a process, as if to a friend.
    model: A program is a file stored on disk. A process is that program running right now. One program can have several processes, or none.
    card: process
cards:
  - id: process
    front: A file named axis is on the disk, but nothing is running. Is it a program or a process?
    back: A program. It becomes a process only while it runs.
  - id: frozen
    front: The control window freezes during a cut. Has motion stopped?
    back: You can't know. Motion runs in another process. Use the physical emergency stop.
  - id: narrow
    front: A function fails from one button but works from another. What does that tell you?
    back: The function works. The fault is in the path from the first button.
sources:
  - https://github.com/LinuxCNC/linuxcnc
---
## One window, one program?

You click the LinuxCNC icon. A window opens with buttons, numbers and a picture of the part.

Guess before you read on. Being wrong here costs nothing and helps you remember.

[[ask:one-or-many]]

## What really starts

This is from a real LinuxCNC simulator, shortened to four lines:

```text
axis       the window you see and click
milltask   reads G-code and decides what comes next
io         looks after tools, coolant and emergency stop state
rtapi_app  runs the fast control loop, over and over
```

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
