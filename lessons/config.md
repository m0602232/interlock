---
id: config
title: Same program, different machine
short: Settings
loop: 0
minutes: 6
can: tell which file describes the machine, the wiring and the job
yours:
  machine: Your machine is described by an INI file and one or more HAL files. These are what you will edit most.
  sensor: A new sensor means a new line in a HAL file. The program itself stays the same.
  tool: Put values such as limits and addresses in a settings file, so others can use your tool without editing code.
questions:
  - id: units
    ask: Someone changes only LINEAR_UNITS from inch to mm. How fast can X move now?
    options:
      - Just as fast, the computer converts it
      - 4 mm per second, about 25 times slower
      - 4 inches per second
    answer: 2
    why: The number 4 stays 4, but now it means millimetres. The travel limits shrink in the same way.
    card: units
  - id: which-file
    ask: You add a switch that tells LinuxCNC whether the door is closed. Where does the connection go?
    options:
      - In a HAL file
      - In the G-code program
      - In LinuxCNC's own source code
    answer: 1
    why: HAL files describe what is connected to what. G-code describes one job, and the source code is shared by every machine.
    card: three-files
  - id: too-much
    ask: You asked an AI to let the speed slider go higher. It proposes this. Do you accept?
    options:
      - Yes, both changes make the machine faster
      - No, it also removes the limit on how far X may travel
      - No, the slider can't be changed
    answer: 2
    why: The first change is what you asked for. The second lets X be sent far past the end of the machine, and you never asked for it.
    wrong:
      1: MAX_LIMIT is a position, not a speed. It stops X before the end of its travel.
      3: The slider's maximum is a normal setting. The problem is the extra change.
    card: extra-change
  - id: own-words
    kind: explain
    ask: What belongs in the INI file, the HAL file and the G-code?
    model: INI holds the machine's numbers and choices, such as units, speeds and limits. HAL holds the connections between signals. G-code holds the movements for one job.
    card: three-files
cards:
  - id: units
    front: You copy a setup from an inch machine to a metric one. What must you check besides the units line?
    back: Every number that depends on units, such as speeds, accelerations and limits.
  - id: three-files
    front: INI, HAL or G-code? A) travel limits, B) a door switch, C) drilling four holes
    back: A) INI, B) HAL, C) G-code.
  - id: extra-change
    front: An AI makes the change you asked for, and one more. What do you do?
    back: Don't accept it as it is. Ask why the extra change is there, or have it removed.
sources:
  - https://github.com/LinuxCNC/linuxcnc/blob/master/docs/src/config/ini-config.adoc
---
## One program, many machines

LinuxCNC can run a small mill, a lathe or a robot arm. The program is the same each time. What changes is a set of text files that describe the machine.

These lines come from LinuxCNC's own simulator:

```ini
[TRAJ]
LINEAR_UNITS = inch

[AXIS_X]
MAX_VELOCITY = 4
MIN_LIMIT = -10.0
MAX_LIMIT = 10.0
```

`MAX_VELOCITY` is in machine units per second. X may travel from -10 to 10.

[[ask:units]]

:::simpler
Think of a label that says "4" on a container. Change the word "litres" to "teaspoons" and the number still says 4, but it's a very different amount.
:::

## Three kinds of file

```text
INI     the machine: units, speeds, limits
HAL     the wiring: which signal goes where
G-code  the job: move here, cut there
```

[[ask:which-file]]

:::deeper
The opposite unit mistake is the dangerous one. Read numbers meant for millimetres as inches and everything becomes about 25 times faster and longer. This is why you try a changed setup in the simulator first, then with motor power off, then slowly.
:::

## Did it change only what you asked?

A change is often shown as a **diff**. Lines with `-` are removed and lines with `+` are added.

```diff
 [DISPLAY]
-MAX_LINEAR_VELOCITY = 5
+MAX_LINEAR_VELOCITY = 8

 [AXIS_X]
-MAX_LIMIT = 10.0
+MAX_LIMIT = 9999
```

[[ask:too-much]]

## Say it yourself

[[ask:own-words]]
