---
id: linuxcnc-start
kind: check
adaptive: true
title: "Your starting point: LinuxCNC"
minutes: 4
before:
  ask: Have you used LinuxCNC, on a machine or as a simulator?
  options:
    - text: "No"
      new: all
    - text: Yes, but I haven't changed its files myself
    - text: Yes, and I have edited INI or HAL files
questions:
  - id: window
    level: 1
    lesson: running
    ask: "The LinuxCNC window freezes during a cut. What do you know about the motion?"
    options:
      - "Nothing, it may well continue"
      - "It has stopped, since the window controls it"
      - "It stops at the end of the current line"
    answer: 1
    why: "The window and the motion control are separate processes. Use the physical emergency stop."
  - id: own-script
    level: 2
    lesson: running
    scene: "You write a small script of your own. It should tell you whether the machine is in emergency stop."
    ask: "Where does the script get that from?"
    options:
      - "It asks LinuxCNC while it runs"
      - "It reads the INI file again and again"
      - "It reads the G-code program that is loaded"
    answer: 1
    why: "LinuxCNC has a Python interface that other programs can ask. The INI file holds fixed settings, and not what is happening now."
  - id: log
    level: 1
    lesson: terminal
    scene: "You wrote coolant.hal to switch a coolant pump. LinuxCNC won't start and prints: coolant.hal:12: Pin 'not.0.input' does not exist. These are lines 10 to 13 of the file."
    ask: "What is the likely cause?"
    code: |2
      loadrt not
      addf not.0 servo-thread
      net tank-empty not.0.input
      net tank-ok    not.0.out
    options:
      - "The pin has another name"
      - "The not component isn't installed"
      - "Line 12 runs before the thread has started"
    answer: 1
    why: "Line 10 loaded the part called not, and nothing complained. But that part has no pin with this name. It is called not.0.in."
  - id: clean-start
    level: 2
    lesson: terminal
    scene: "Your machine setups are in ~/linuxcnc/configs. To get a clean start, a forum post tells you to enter: rm -rf ~/linuxcnc/configs"
    ask: "Which command gives the same clean start, with a way back?"
    options:
      - "mv ~/linuxcnc/configs ~/old-configs"
      - "rm -r ~/linuxcnc/configs, without the f"
      - "sudo rm -rf ~/linuxcnc/configs, as administrator"
    answer: 1
    why: "mv gives the folder another name, so LinuxCNC no longer finds it, but you still have it. Without -f, rm still deletes, and there is no recycle bin."
  - id: units
    level: 1
    lesson: config
    scene: "LinuxCNC reads a machine's settings from its INI file. On an inch machine, MAX_VELOCITY = 4 meant 4 inches per second. You copy the file for a metric machine and change only LINEAR_UNITS, from inch to mm."
    ask: "What about MAX_VELOCITY = 4 now?"
    options:
      - "It means 4 mm per second"
      - "It still means 4 inches per second"
      - "LinuxCNC converts it to about 100 mm per second"
    answer: 1
    why: "The number stays, but its unit changes. LinuxCNC doesn't convert it."
  - id: which-number
    level: 2
    lesson: config
    scene: "LinuxCNC refuses to run a program, because a move would go past the limit of X. You measure the machine: X can really travel 100 mm farther than LinuxCNC believes."
    ask: "Where is the wrong number?"
    options:
      - "In the INI file"
      - "In the HAL file, at the limit switch"
      - "In the G-code, at the move that was refused"
    answer: 1
    why: "Travel limits belong to the machine, so they are in the INI file. HAL holds connections, and G-code holds one job."
  - id: pump
    level: 1
    lesson: hal
    scene: "These lines of a HAL file decide whether a coolant pump runs. Other lines set tank-empty and pump-request. Since the start, pump-request has been TRUE and tank-empty has been FALSE."
    ask: "What is pump-run?"
    code: |2
      loadrt not
      loadrt and2
      addf not.0 slow
      addf and2.0 slow
      net tank-empty   not.0.in
      net tank-ok      not.0.out and2.0.in0
      net pump-request and2.0.in1
      net pump-run     and2.0.out
    options:
      - "TRUE"
      - "FALSE"
      - "It stays undefined"
    answer: 1
    why: "not turns FALSE into TRUE, so both inputs of and2 are TRUE. The pump runs on request while the tank isn't empty."
  - id: second-gate
    level: 2
    lesson: hal
    scene: "These HAL lines decide whether a spindle may turn. All the lines for the two gates are shown. Only the three inputs, door-closed, start-request and lube-ok, are set elsewhere. All three are TRUE."
    ask: "What is spindle-permit?"
    code: |
      loadrt and2 count=2
      addf and2.0 slow
      net door-closed    and2.0.in0
      net start-request  and2.0.in1
      net door-and-start and2.0.out and2.1.in0
      net lube-ok        and2.1.in1
      net spindle-permit and2.1.out
    options: ["FALSE, and it never changes", "TRUE, one cycle later than usual", "TRUE, as soon as all three are TRUE"]
    answer: 1
    why: There are two gates, but only the first has an addf line. The second is never run.
---
## What do you know already?

There is one task for each lesson. If you solve it and are sure, you get a harder one. Two right answers put a lesson aside as "probably known".

Some tasks show lines from a HAL file. HAL is the part of LinuxCNC that connects signals, such as switches and pumps.
