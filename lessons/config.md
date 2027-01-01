---
id: config
title: Same program, different machine
short: Settings
minutes: 7
can: tell which file describes the machine, the wiring and the job
yours:
  machine: Your machine is described by an INI file and one or more HAL files. These are what you will edit most.
  sensor: A new sensor means a new line in a HAL file. The program itself stays the same.
  tool: Put values such as limits and addresses in a settings file, so others can use your tool without editing code.
questions:
  - id: units
    scene: "In the simulator, someone changes only the word inch to mm. All the numbers stay the same."
    ask: "What does LinuxCNC now use as the top speed for X?"
    options:
      - "4 inches per second, because it always counts in inches"
      - "4 mm per second, about 25 times slower"
      - "About 100 mm per second, because it converts the number"
    answer: 2
    why: "The number 4 stays 4, but now it means millimetres. The travel limits shrink in the same way. A real machine has one more number to change: SCALE, the motor steps per unit. If you forget it, the machine moves the wrong distance."
    wrong:
      1: "The unit comes from the line that was changed."
      3: "LinuxCNC takes the number as it is, and converts nothing."
    card: units
  - id: which-file
    ask: "You add a switch that tells LinuxCNC whether the machine's door is closed. In which file do you connect it?"
    options:
      - In a HAL file
      - In the G-code program
      - In LinuxCNC's own source code
    answer: 1
    why: HAL files describe what is connected to what. G-code describes one job, and the source code is shared by every machine.
    wrong:
      2: "G-code is for one job. The door belongs to the machine, whatever it makes."
      3: "You would have to change LinuxCNC itself for every machine. HAL exists so that you don't."
    card: three-files
  - id: too-much
    scene: "You want the speed slider in the window to go higher. Another LinuxCNC user sends you these two changes from their own machine."
    ask: "Do you take them both?"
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
    points:
      - "INI: the machine's numbers and limits"
      - "HAL: the connections between signals"
      - "G-code: the movements for one job"
    card: three-files
cards:
  - id: units
    front: You copy a LinuxCNC setup from an inch machine to a metric one. You change the units line to mm. What else must you check?
    back: "Every number that depends on units: speeds, accelerations, travel limits, and SCALE, the motor steps per unit."
  - id: three-files
    front: INI, HAL or G-code? A) travel limits, B) a door switch, C) drilling four holes
    back: A) INI, B) HAL, C) G-code.
  - id: extra-change
    front: "Someone sends you the change you asked for, and one more. What do you do?"
    back: "Don't take it as it is. Find out what the extra change does and why it is there, or leave it out."
sources:
  - https://github.com/LinuxCNC/linuxcnc/blob/master/docs/src/config/ini-config.adoc
---
## One program, many machines

LinuxCNC is a program that controls CNC machines. It can run a small mill, a lathe or a robot arm. The program is the same each time. What changes is a set of text files that describe the machine.

These lines come from LinuxCNC's own simulator:

```ini
[TRAJ]
LINEAR_UNITS = inch

[AXIS_X]
MAX_VELOCITY = 4
MIN_LIMIT = -10.0
MAX_LIMIT = 10.0
```

Names in square brackets are headings. `[TRAJ]` holds settings for the motion of the whole machine, and `[AXIS_X]` is about X only. `MAX_VELOCITY` is in machine units per second, so here it is 4 inches per second. X may travel from -10 to 10 inches.

[[ask:units]]

:::simpler
Think of a label that says "4" on a container. Change the word "litres" to "teaspoons" and the number still says 4, but it's a very different amount.
:::

## Three kinds of file

INI is a common kind of settings file. HAL is LinuxCNC's way to connect signals, for example from a switch or to a motor. G-code is the program for one job.

```text
INI     the machine: units, limits
HAL     the wiring: signals
G-code  the job: move here, cut there
```

[[ask:which-file]]

:::deeper
Unit mistakes can also make a machine too fast. Copy speeds and limits from a metric setup into an inch setup, and every number is about 25 times too big. A limit of 100 mm per second becomes 100 inches per second. This is why you try a changed setup in the simulator first, then with motor power off, then slowly.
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

`[DISPLAY]` holds settings for the LinuxCNC window. `MAX_LINEAR_VELOCITY` is the highest speed you can choose with the slider for moving an axis by hand. This machine's X can really travel from -10 to 10 inches.

[[ask:too-much]]

## Say it yourself

[[ask:own-words]]
