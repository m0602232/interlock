---
id: linuxcnc-start
kind: check
adaptive: true
title: "Your starting point: LinuxCNC"
minutes: 4
before:
  - ask: Have you used LinuxCNC, on a machine or as a simulator?
    options:
      - text: "No"
        new: all
      - text: Yes, but I haven't changed its files myself
        new: [config, hal]
      - text: Yes, and I have edited INI or HAL files
questions:
  - id: window
    level: 1
    lesson: running
    ask: "What does that tell you about the machine's movement?"
    scene: "LinuxCNC is moving a milling machine through a cut. Suddenly its window on the screen freezes, and no button answers."
    options:
      - "Nothing, it may well continue"
      - "It has stopped, since the window controls it"
      - "It stops at the end of the current line of the program"
    answer: 1
    why: "The window and the motion control are separate processes. Use the physical emergency stop."
  - id: own-script
    level: 2
    lesson: running
    scene: "You want a lamp beside your machine that shows whether LinuxCNC is in emergency stop. For that you write a small program of your own, which runs on the same PC."
    ask: "How does your program find out?"
    options:
      - "It asks LinuxCNC while it runs"
      - "It reads LinuxCNC's settings file, the INI file, again and again"
      - "It reads the program for the workpiece, the G-code"
    answer: 1
    why: "LinuxCNC has an interface for Python that other programs can ask. The INI file holds fixed settings, and not what is happening now."
  - id: log
    level: 1
    lesson: terminal
    scene: "Your machine has a coolant pump that must not run when its tank is empty. You wrote a file named `coolant.hal` for that. Now LinuxCNC won't start, and prints `coolant.hal:12: Pin 'not.0.input' does not exist`. The number 12 is the line in the file. These are lines 10 to 13."
    ask: "What is the likely cause?"
    read:
      - "`loadrt not` loads a ready-made part named `not`. It turns TRUE into FALSE, and FALSE into TRUE."
      - "`addf not.0 servo-thread` makes LinuxCNC run that part again and again."
      - "`net tank-empty ...` connects the signal `tank-empty` to a pin, which is a connection point of a part."
    code: |2
      loadrt not
      addf not.0 servo-thread
      net tank-empty not.0.input
      net tank-ok    not.0.out
    options:
      - "The pin has another name"
      - "The part called `not` isn't installed"
      - "Line 12 comes too early in the file"
    answer: 1
    why: "Line 10 loaded the part called `not`, and nothing complained. But that part has no pin with this name. It is called `not.0.in`."
  - id: clean-start
    level: 2
    lesson: terminal
    scene: "On your LinuxCNC PC, the folder `~/linuxcnc/configs` holds the settings of all your machines. Something is wrong, and you want to begin again with an empty folder. A forum post tells you to type this command: `rm -rf ~/linuxcnc/configs`. It deletes the folder and everything in it."
    ask: "Which command also gives you a clean start, but with a way back?"
    options:
      - "`mv ~/linuxcnc/configs ~/old-configs`"
      - "`rm -r ~/linuxcnc/configs`"
      - "`sudo rm -rf ~/linuxcnc/configs`"
    answer: 1
    why: "`mv` moves the folder to a new name. LinuxCNC no longer finds it, but you still have it. `rm` deletes, with or without the `f`, and there is no recycle bin. `sudo` only does the same with more rights."
  - id: units
    level: 1
    lesson: config
    scene: "LinuxCNC reads a machine's settings from a text file, the INI file. Yours is for a machine that measures in inches. The line `MAX_VELOCITY = 4` sets its highest speed to 4 inches per second. You copy the file for another machine, which measures in millimetres. You change only the line `LINEAR_UNITS`, from inch to mm."
    ask: "What does the line `MAX_VELOCITY = 4` mean in the new file?"
    options:
      - "4 mm per second"
      - "4 inches per second, as before"
      - "About 100 mm per second, because LinuxCNC converts it"
    answer: 1
    why: "The number stays, but its unit changes. LinuxCNC doesn't convert it."
  - id: which-number
    level: 2
    lesson: config
    scene: "LinuxCNC refuses to run a program. It says that a move along the X axis would go past the end of the machine. You measure, and the machine can really travel 100 mm farther than LinuxCNC believes."
    ask: "Which file has the wrong number?"
    options:
      - "The INI file"
      - "The HAL file"
      - "The G-code file"
    answer: 1
    why: "How far a machine can travel belongs to the machine itself, so it is in the INI file. The HAL file holds the connections between signals, and the G-code holds the movements for one job."
  - id: pump
    level: 1
    lesson: hal
    scene: "A machine has a coolant pump, which must not run when its tank is empty. These lines decide whether it runs. Two signals come from elsewhere: `pump-request` is TRUE, because someone wants coolant. `tank-empty` is FALSE, because there is coolant in the tank. Neither has changed since the start."
    ask: "What is the signal `pump-run`?"
    read:
      - "`loadrt not` loads a ready-made part named `not`. It turns TRUE into FALSE, and FALSE into TRUE."
      - "`loadrt and2` loads a ready-made part named `and2`. Its output is TRUE only when both inputs are TRUE."
      - "`addf not.0 slow` makes LinuxCNC run that part again and again."
      - "`net tank-empty not.0.in` connects the signal `tank-empty` to the part's input."
      - "Names with `.in`, `.in0` and `.in1` are inputs, and `.out` is an output."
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
    why: "`not` turns FALSE into TRUE, so both inputs of `and2` are TRUE. The pump runs on request while the tank isn't empty."
  - id: second-gate
    level: 2
    lesson: hal
    scene: "A machine's spindle may turn only when three things are true: the door is closed, someone has pressed start, and the lubrication is working. These lines decide that, and nothing is left out. The three signals `door-closed`, `start-request` and `lube-ok` come from elsewhere, and all three are TRUE."
    ask: "What is the signal `spindle-permit`?"
    read:
      - "`loadrt and2 count=2` loads two parts, named `and2.0` and `and2.1`. The output of each is TRUE only when both of its inputs are TRUE."
      - "`addf and2.0 slow` puts `and2.0` on the list of parts that LinuxCNC runs again and again."
      - "`net` connects a signal to one or more pins. `.in0` and `.in1` are inputs, and `.out` is an output."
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
    why: "There are two parts, but only `and2.0` has an `addf` line. `and2.1` is never run, so its output never changes from FALSE."
---
## What do you know already?

Each task is a small story of its own, about a machine that LinuxCNC controls. You aren't supposed to recognise any of them.

There is one task for each lesson. If you solve it and are sure, you get a harder one. Two right answers put a lesson aside as "probably known".

Some tasks show lines from a HAL file. HAL is the part of LinuxCNC that connects signals, such as switches and pumps. A list explains what the lines mean. If you don't understand a task, choose "Not sure".
